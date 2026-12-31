import { huecos, zonaValida, MIN, DIA } from './horas.mjs';
import { calendario } from './ics.mjs';
import { correoDe } from './cuenta.mjs';
import { mcp } from './mcp.mjs';

const INICIAL = {
  ajustes: { nombre: 'eyverode', zona: 'America/Bogota', bloqueos: [], horario: Object.fromEntries([1, 2, 3, 4, 5].map((d) => [d, [['09:00', '17:00']]])) },
  tipo: { id: '15min', nombre: 'Llamada de 15 minutos', ingles: '15-minute call', descripcion: '', minutos: 15, paso: 15, descanso: 0, antelacion: 120, dias: 30, enlace: '', activo: true },
};
class Fallo extends Error { constructor(estado, codigo) { super(codigo); this.estado = estado; } }
const falla = (estado, codigo) => { throw new Fallo(estado, codigo); };
const json = (datos, estado = 200, cabeceras = {}) => new Response(JSON.stringify(datos), { status: estado, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...cabeceras } });
const ics = (cuerpo) => new Response(cuerpo, { headers: { 'content-type': 'text/calendar; charset=utf-8', 'content-disposition': 'attachment; filename="cita.ics"', 'cache-control': 'no-store' } });

const bytes = (s) => new TextEncoder().encode(s);
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
const resumen = async (s) => hex(await crypto.subtle.digest('SHA-256', bytes(s)));
const azar = () => hex(crypto.getRandomValues(new Uint8Array(20)));
async function firma(clave, texto) {
  const k = await crypto.subtle.importKey('raw', bytes(clave), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', k, bytes(texto)));
}
// Comparar resúmenes de largo fijo sin salir antes: el tiempo no revela cuánto se acertó.
async function iguales(a, b) {
  const [x, y] = await Promise.all([resumen(a), resumen(b)]);
  let d = 0; for (let i = 0; i < x.length; i++) d |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return d === 0;
}

const linea = (v, max, codigo, minimo = 0) => { const s = typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim() : ''; return s.length < minimo || s.length > max ? falla(400, codigo) : s; };
const parrafo = (v, max, codigo) => { const s = typeof v === 'string' ? v.replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, ' ').trim() : ''; return s.length > max ? falla(400, codigo) : s; };
const entero = (v, min, max, codigo) => (Number.isInteger(v) && v >= min && v <= max ? v : falla(400, codigo));
// Una conexión IPv6 tiene un /64 entero: se cuenta el bloque, no cada dirección.
const red = (ip) => { if (!ip.includes(':') || ip.includes('.')) return ip; const [a, b] = ip.split('::').map((p) => (p ? p.split(':') : [])); return [...a, ...(b ? [...Array(Math.max(0, 8 - a.length - b.length)).fill('0'), ...b] : [])].slice(0, 4).map((x) => parseInt(x, 16).toString(16)).join(':'); };
const enlace = (v) => { const s = linea(v ?? '', 500, 'enlace'); if (!s) return ''; try { return new URL(s).protocol === 'https:' ? s : falla(400, 'enlace'); } catch { return falla(400, 'enlace'); } };

function validarAjustes(a) {
  const HORA = /^(?:[01]\d|2[0-3]):[0-5]\d$|^24:00$/, horario = {};
  for (let d = 0; d < 7; d++) {
    const tramos = a?.horario?.[d] ?? [];
    if (!Array.isArray(tramos) || tramos.length > 6) falla(400, 'horario');
    let ultimo = '';
    for (const t of tramos) { if (!Array.isArray(t) || t.length !== 2 || !t.every((h) => HORA.test(h)) || t[0] >= t[1] || t[0] < ultimo) falla(400, 'horario'); ultimo = t[1]; }
    if (tramos.length) horario[d] = tramos;
  }
  const bloqueos = [...new Set(a?.bloqueos ?? [])];
  if (bloqueos.length > 730 || !bloqueos.every((f) => /^\d{4}-\d\d-\d\d$/.test(f) && !Number.isNaN(Date.parse(f)))) falla(400, 'bloqueos');
  return { nombre: linea(a?.nombre, 80, 'nombre', 1), zona: zonaValida(a?.zona) ? a.zona : falla(400, 'zona'), horario, bloqueos: bloqueos.sort() };
}
const RESERVADAS = ['panel', 'api', 'c'];
const validarTipo = (t) => ({
  id: typeof t?.id === 'string' && /^[a-z0-9][a-z0-9-]{0,39}$/.test(t.id) && !RESERVADAS.includes(t.id) ? t.id : falla(400, 'direccion'),
  nombre: linea(t.nombre, 80, 'nombre', 1), ingles: linea(t.ingles ?? '', 80, 'nombre'), descripcion: parrafo(t.descripcion ?? '', 600, 'descripcion'),
  minutos: entero(t.minutos, 5, 480, 'minutos'), paso: entero(t.paso, 5, 480, 'paso'), descanso: entero(t.descanso, 0, 240, 'descanso'),
  antelacion: entero(t.antelacion, 0, 43200, 'antelacion'), dias: entero(t.dias, 1, 90, 'dias'), enlace: enlace(t.enlace), activo: t.activo !== false,
});

/** `db`: prepare(sql).bind(...).first() / .all() / .run(). `env`: CLAVE (firma lo que no se guarda), FORMSPREE, SITIO (la web), FIREBASE (id del proyecto), DUENO (su correo). */
export function crear({ db, env, despues = (p) => p }) {
  const q = (sql, ...v) => db.prepare(sql).bind(...v);
  const ajustes = async () => { const f = await q('SELECT datos FROM ajustes WHERE id = 1').first(); return f ? JSON.parse(f.datos) : INICIAL.ajustes; };
  const tipos = async () => { const { results: r } = await q('SELECT datos FROM tipos ORDER BY orden, id').all(); return r.length ? r.map((f) => JSON.parse(f.datos)) : [INICIAL.tipo]; };
  const tipoActivo = async (id) => (await tipos()).find((t) => t.id === id && t.activo) ?? falla(404, 'tipo');
  const libres = async (tipo, ahora, salvo = '') => {
    const { results } = await q("SELECT inicio, ocupa FROM citas WHERE estado = 'activa' AND ocupa > ? AND id <> ?", ahora, salvo).all();
    return huecos({ tipo, ...(await ajustes()), ocupadas: results, ahora });
  };
  async function limite(pet, accion, max, ventana) {
    const ahora = Date.now(), quien = await firma(env.CLAVE, `${accion}|${red(pet.headers.get('cf-connecting-ip') ?? 'local')}`);
    await q('DELETE FROM intentos WHERE hora < ?', ahora - DIA).run();
    const { n } = await q('SELECT COUNT(*) AS n FROM intentos WHERE quien = ? AND hora > ?', quien, ahora - ventana).first();
    if (n >= max) falla(429, 'demasiados');
    await q('INSERT INTO intentos (quien, hora) VALUES (?, ?)', quien, ahora).run();
  }
  async function avisar(cita, asunto) {
    if (!env.FORMSPREE) return;
    const { nombre, zona } = await ajustes(), cuando = (z) => new Intl.DateTimeFormat('es', { timeZone: z, dateStyle: 'full', timeStyle: 'short' }).format(cita.inicio);
    try {
      const r = await fetch(env.FORMSPREE, { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' }, signal: AbortSignal.timeout(10000),
        body: JSON.stringify({ _subject: `${asunto}: ${cita.nombre}, ${cuando(zona)}`, para: nombre, cita: cita.titulo, hora: cuando(zona), hora_de_quien_reserva: `${cuando(cita.zona)} (${cita.zona})`, nombre: cita.nombre, email: cita.correo, nota: cita.nota }) });
      if (!r.ok) throw new Error(`Formspree ${r.status}`);
      await q('UPDATE citas SET avisada = 1 WHERE id = ?', cita.id).run();
    } catch (e) { console.error('aviso sin enviar', cita.id, e.message); }
  }
  const porLlave = async (llave) => (await q('SELECT * FROM citas WHERE llave = ?', await resumen(llave)).first()) ?? falla(404, 'cita');
  const publica = async (c) => ({ tipo: c.tipo, titulo: c.titulo, ingles: (await tipos()).find((t) => t.id === c.tipo)?.ingles ?? '', inicio: c.inicio, fin: c.fin, nombre: c.nombre, zona: c.zona, estado: c.estado, anfitrion: (await ajustes()).nombre, zonaAnfitrion: (await ajustes()).zona, enlace: (await tipos()).find((t) => t.id === c.tipo)?.enlace ?? '' });

  /** La clave de las IA sale de CLAVE y de un número: al subirlo, la anterior deja de valer. */
  const claveIa = async () => firma(env.CLAVE, `ia|${(await ajustes()).ia ?? 0}`);
  /** Es el dueño si trae su sesión de Google (Firebase) o la clave de sus IA. */
  async function esDueno(pet) {
    const t = pet.headers.get('authorization')?.match(/^Bearer (\S{1,4096})$/i)?.[1]; if (!t) return false;
    if (await iguales(t, await claveIa())) return true;
    return !!env.DUENO && (await correoDe(t, env)) === env.DUENO.toLowerCase();
  }
  const sesion = async (pet) => { if (!(await esDueno(pet))) falla(401, 'sesion'); };
  const cuerpo = async (pet) => {
    if (!pet.headers.get('content-type')?.startsWith('application/json')) falla(415, 'formato');
    const t = await pet.text(); if (t.length > 50000) falla(413, 'largo');
    try { const o = JSON.parse(t); return o && typeof o === 'object' ? o : falla(400, 'formato'); } catch { return falla(400, 'formato'); }
  };

  const rutas = {
    'GET /api/agenda': async () => { const a = await ajustes(); return json({ nombre: a.nombre, zona: a.zona, tipos: (await tipos()).filter((t) => t.activo).map(({ id, nombre, ingles, descripcion, minutos }) => ({ id, nombre, ingles, descripcion, minutos })) }); },
    'GET /api/huecos/:id': async (_, id) => json({ huecos: await libres(await tipoActivo(id), Date.now()) }),
    // Todo lo que pinta la primera pantalla, para que viaje dentro de la página (conDatos).
    'GET /api/inicio/:id': async (_, id) => json({ agenda: await (await rutas['GET /api/agenda']()).json(), ...(await (await rutas['GET /api/huecos/:id'](_, id)).json()) }),
    'POST /api/citas': async (pet) => {
      const d = await cuerpo(pet); if (d.web) falla(400, 'formato'); // campo trampa: una persona no lo ve
      const nombre = linea(d.nombre, 80, 'nombre', 1), correo = linea(d.correo, 200, 'correo', 5), nota = parrafo(d.nota ?? '', 1000, 'nota');
      if (!/^[^\s@?,;<>]+@[^\s@?,;<>&#]+\.[^\s@?,;<>&#]+$/.test(correo)) falla(400, 'correo');
      if (!zonaValida(d.zona)) falla(400, 'zona');
      if (!(await esDueno(pet))) await limite(pet, 'reservar', 8, 60 * MIN);
      const t = await tipoActivo(d.tipo), ahora = Date.now();
      if (!(await libres(t, ahora)).includes(d.inicio)) falla(409, 'ocupada');
      const llave = azar(), fin = d.inicio + t.minutos * MIN, c = { id: azar().slice(0, 16), titulo: t.nombre, tipo: t.id, inicio: d.inicio, fin, nombre, correo, nota, zona: d.zona };
      // Comprobar y guardar en la misma orden: dos reservas a la vez no pueden ganar las dos.
      const r = await q(`INSERT INTO citas (id, llave, tipo, titulo, inicio, fin, ocupa, nombre, correo, nota, zona, cambiada)
        SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12 WHERE NOT EXISTS (SELECT 1 FROM citas WHERE estado = 'activa' AND inicio < ?7 AND ocupa > ?5)`,
      c.id, await resumen(llave), t.id, t.nombre, c.inicio, fin, fin + t.descanso * MIN, nombre, correo, nota, d.zona, ahora).run();
      if (!r.meta.changes) falla(409, 'ocupada');
      despues(avisar(c, 'Cita nueva'));
      return json({ llave }, 201);
    },
    'GET /api/citas/:id': async (_, llave) => json(await publica(await porLlave(llave))),
    'GET /api/citas/:id/huecos': async (_, llave) => { const c = await porLlave(llave); return json({ huecos: await libres(await tipoActivo(c.tipo), Date.now(), c.id) }); },
    'PATCH /api/citas/:id': async (pet, llave) => { const c = await porLlave(llave); return json(await publica(await mover(c, (await cuerpo(pet)).inicio, () => limite(pet, 'cambiar', 20, 60 * MIN)))); },
    'DELETE /api/citas/:id': async (_, llave) => {
      const c = await porLlave(llave); if (c.inicio < Date.now()) falla(410, 'cerrada');
      if (c.estado === 'activa') { await anular(c.id); despues(avisar(c, 'Cita cancelada')); }
      return json(await publica({ ...c, estado: 'cancelada' }));
    },
    'GET /api/citas/:id/cita.ics': async (_, llave) => { const c = await porLlave(llave), p = await publica(c); return ics(calendario(p.anfitrion, [{ ...c, titulo: `${c.titulo} con ${p.anfitrion}`, detalle: p.enlace, lugar: p.enlace }])); },

    'GET /api/panel': async (pet) => {
      await sesion(pet);
      const { results: citas } = await q('SELECT id, tipo, titulo, inicio, fin, nombre, correo, nota, zona, estado, avisada FROM citas WHERE fin > ? ORDER BY inicio', Date.now() - 30 * DIA).all();
      return json({ ajustes: await ajustes(), tipos: await tipos(), citas, avisos: !!env.FORMSPREE, calendario: `${new URL(pet.url).origin}/api/calendario/${await firma(env.CLAVE, 'calendario')}/agenda.ics`, ia: `${new URL(pet.url).origin}/mcp/${await claveIa()}` });
    },
    'PUT /api/panel/ajustes': async (pet) => { await sesion(pet); return json(await guardaAjustes({ ...validarAjustes(await cuerpo(pet)), ia: (await ajustes()).ia ?? 0 })); },
    'POST /api/panel/ia': async (pet) => { await sesion(pet); const a = await ajustes(); await guardaAjustes({ ...a, ia: (a.ia ?? 0) + 1 }); return json({ ia: `${new URL(pet.url).origin}/mcp/${await claveIa()}` }); },
    'PUT /api/panel/tipos': async (pet) => {
      await sesion(pet); const { tipos: lista } = await cuerpo(pet);
      if (!Array.isArray(lista) || !lista.length || lista.length > 30) falla(400, 'tipos');
      const t = lista.map(validarTipo); if (new Set(t.map((x) => x.id)).size !== t.length) falla(400, 'direccion');
      await db.batch([q('DELETE FROM tipos'), ...t.map((x, i) => q('INSERT INTO tipos (id, datos, orden) VALUES (?, ?, ?)', x.id, JSON.stringify(x), i))]);
      return json({ tipos: t });
    },
    'PATCH /api/panel/citas/:id': async (pet, id) => { await sesion(pet); const c = (await q('SELECT * FROM citas WHERE id = ?', id).first()) ?? falla(404, 'cita'); return json(await publica(await mover(c, (await cuerpo(pet)).inicio))); },
    'DELETE /api/panel/citas/:id': async (pet, id) => { await sesion(pet); if (!(await anular(id)).meta.changes) falla(404, 'cita'); return json({}); },
    'GET /api/calendario/:id/agenda.ics': async (_, f) => {
      if (!(await iguales(f, await firma(env.CLAVE, 'calendario')))) falla(404, 'calendario');
      const { results } = await q('SELECT * FROM citas WHERE fin > ? ORDER BY inicio', Date.now() - 30 * DIA).all(), t = await tipos();
      return ics(calendario('Fasti', results.map((c) => ({ ...c, titulo: `${c.nombre}: ${c.titulo}`, detalle: [c.correo, c.nota].filter(Boolean).join('\n'), lugar: t.find((x) => x.id === c.tipo)?.enlace }))));
    },
  };
  const guardaAjustes = async (a) => { await q('INSERT INTO ajustes (id, datos) VALUES (1, ?1) ON CONFLICT (id) DO UPDATE SET datos = ?1', JSON.stringify(a)).run(); return a; };
  async function mover(c, inicio, frena) {
    const ahora = Date.now(); if (c.estado !== 'activa' || c.inicio < ahora) falla(410, 'cerrada');
    await frena?.();
    const t = await tipoActivo(c.tipo), fin = inicio + t.minutos * MIN;
    if (!(await libres(t, ahora, c.id)).includes(inicio)) falla(409, 'ocupada');
    const r = await q(`UPDATE citas SET inicio = ?1, fin = ?2, ocupa = ?3, cambios = cambios + 1, cambiada = ?4, avisada = 0 WHERE id = ?5 AND estado = 'activa'
      AND NOT EXISTS (SELECT 1 FROM citas o WHERE o.id <> ?5 AND o.estado = 'activa' AND o.inicio < ?3 AND o.ocupa > ?1)`, inicio, fin, fin + t.descanso * MIN, ahora, c.id).run();
    if (!r.meta.changes) falla(409, 'ocupada');
    despues(avisar({ ...c, inicio }, 'Cita movida'));
    return { ...c, inicio, fin };
  }
  const anular = (id) => q("UPDATE citas SET estado = 'cancelada', cambios = cambios + 1, cambiada = ? WHERE id = ? AND estado = 'activa'", Date.now(), id).run();
  const tabla = Object.entries(rutas).map(([k, f]) => { const [metodo, ruta] = k.split(' '); return [metodo, new RegExp(`^${ruta.replace('.', '\\.').replace(':id', '([\\w-]{1,80})')}$`), f]; });

  const atiende = async (pet) => {
    const { pathname } = new URL(pet.url);
    try {
      for (const [m, r, f] of tabla) { const x = m === pet.method && pathname.match(r); if (x) return await f(pet, x[1]); }
      return json({ error: 'ruta' }, 404);
    } catch (e) {
      if (e instanceof Fallo) return json({ error: e.message }, e.estado);
      console.error(e); return json({ error: 'interno' }, 500);
    }
  };
  return async (pet) => {
    if (!env.CLAVE || env.CLAVE.length < 12) return json({ error: 'sin-configurar' }, 503);
    const { pathname } = new URL(pet.url);
    return /^\/mcp(\/|$)/.test(pathname) ? mcp(pet, { atiende, esDueno, env }) : atiende(pet);
  };
}
