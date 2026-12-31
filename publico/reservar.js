import { h, $, $$, API, api, fmt, diaEn, minutosDia, hora, ciudad, dialogo } from './comun.js';
import { LOGO, reloj, mueve, sigue, corre } from './marca.js';
import { foto, anima, ruedan, tiembla, sinMovimiento } from './mueve.js';
import { suena, cambiaSonido, conSonido } from './sonido.js';
const T = {
  es: { otro: 'English', elige: 'Elige una hora', gira: 'Gira las agujas o toca una hora.', sigue: 'Continuar', sonido: 'Sonido', horaDe: 'Hora', minutos: 'Minutos', tu: 'Tú', zona: 'Cambiar tu zona horaria', buscar: 'Busca tu ciudad', nada: 'Ninguna zona con ese nombre.', antes: 'Semanas anteriores', luego: 'Semanas siguientes', manana: 'Mañana', tarde: 'Tarde', noche: 'Noche',
    min: (n) => `${n} minutos`, listo: 'Casi está', nombre: 'Tu nombre', correo: 'Tu correo', nota: '¿Algo que deba saber antes?', opcional: 'Opcional', reservar: 'Reservar', guardando: 'Guardando…', volver: 'Elegir otra hora',
    hecho: 'Hecho', cancelada: 'Cita cancelada', pasada: 'Esta cita ya pasó', guarda: 'Con este enlace la mueves o la cancelas, sin cuenta.', copiar: 'Copiar enlace', copiado: 'Copiado', aqui: 'Añádela a tu calendario: aquí no enviamos correos.', archivo: 'Apple u Outlook', entrar: 'Entrar a la llamada', sinEnlace: (n) => `${n} te dará el enlace de la llamada.`,
    mover: 'Cambiar la hora', cancelar: 'Cancelar la cita', seguro: '¿Cancelar la cita?', pierde: 'La hora queda libre para otra persona.', si: 'Sí, cancelar', no: 'Conservarla', nueva: 'Reservar otra hora', confirmar: 'Cambiar a esta hora', con: 'con', quien: (n) => `Habla con ${n}`,
    vacio: 'No quedan horas libres por ahora', vacioP: (n) => `${n} no tiene huecos en las próximas semanas. Vuelve a mirar en unos días.`, reintentar: 'Volver a probar',
    e: { ocupada: 'Esa hora ya no está. Las demás siguen aquí, y tus datos también.', nombre: 'Escribe tu nombre.', correo: 'Revisa el correo: falta algo.', nota: 'La nota es demasiado larga.', demasiados: 'Demasiados intentos. Espera un rato y vuelve a probar.', red: 'No hay conexión. No se ha guardado nada.', tipo: 'Este tipo de cita ya no existe.', cita: 'No encontramos esta cita. Revisa que el enlace esté completo.', cerrada: 'Esta cita ya no se puede cambiar.', otro: 'Algo falló de nuestro lado. Vuelve a probar.' } },
  en: { otro: 'Español', elige: 'Pick a time', gira: 'Turn the hands or tap a time.', sigue: 'Continue', sonido: 'Sound', horaDe: 'Hour', minutos: 'Minutes', tu: 'You', zona: 'Change your time zone', buscar: 'Find your city', nada: 'No time zone with that name.', antes: 'Earlier weeks', luego: 'Later weeks', manana: 'Morning', tarde: 'Afternoon', noche: 'Evening',
    min: (n) => `${n} minutes`, listo: 'Almost there', nombre: 'Your name', correo: 'Your email', nota: 'Anything I should know first?', opcional: 'Optional', reservar: 'Book', guardando: 'Saving…', volver: 'Pick another time',
    hecho: 'Done', cancelada: 'Booking cancelled', pasada: 'This booking is over', guarda: 'Use this link to move or cancel it, no account needed.', copiar: 'Copy link', copiado: 'Copied', aqui: 'Add it to your calendar: we don’t send emails.', archivo: 'Apple or Outlook', entrar: 'Join the call', sinEnlace: (n) => `${n} will give you the call link.`,
    mover: 'Change the time', cancelar: 'Cancel booking', seguro: 'Cancel this booking?', pierde: 'The time opens up for someone else.', si: 'Yes, cancel', no: 'Keep it', nueva: 'Book another time', confirmar: 'Move to this time', con: 'with', quien: (n) => `Talk to ${n}`,
    vacio: 'No open times right now', vacioP: (n) => `${n} has nothing open in the coming weeks. Check back in a few days.`, reintentar: 'Try again',
    e: { ocupada: 'That time is gone. The rest are still here, and so are your details.', nombre: 'Enter your name.', correo: 'Check your email: something is missing.', nota: 'The note is too long.', demasiados: 'Too many attempts. Wait a while and try again.', red: 'You’re offline. Nothing was saved.', tipo: 'This type of booking no longer exists.', cita: 'We can’t find this booking. Check that the link is complete.', cerrada: 'This booking can no longer be changed.', otro: 'Something failed on our side. Try again.' } },
};
const guardado = (k) => { try { return localStorage.getItem(k); } catch { return null; } }, guarda = (k, v) => { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento se sigue igual */ } };
/** Abierta dentro de otra web (insertar.js): la página que la abre dice idioma y tema, y pone la ventana y su botón de cerrar. */
const dentro = window !== window.parent, pide = new URLSearchParams(dentro ? location.search : ''), seguir = dentro ? location.search : '', avisa = (m) => dentro && window.parent.postMessage(`fasti:${m}`, '*');
if (dentro) { document.documentElement.classList.add('dentro'); document.documentElement.dataset.tema = pide.get('tema') ?? ''; }
const app = $('#app'), local = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
let idioma = (T[pide.get('idioma')] && pide.get('idioma')) || (guardado('idioma') ?? (navigator.language.startsWith('es') ? 'es' : 'en')), t = T[idioma], zona = local;
const e = { anfitrion: null, tipo: null, huecos: [], dia: '', inicio: null, hr: null, paso: 'hora', error: '', datos: {}, cita: null, llave: '' };
const loc = () => (navigator.language.startsWith(idioma) ? navigator.language : idioma);
const error = (x) => t.e[x.message] ?? t.e.otro;
const titulo = (x) => (idioma === 'en' && x.ingles) || x.titulo || x.nombre;
const larga = (ms, z = zona) => fmt(loc(), z, { weekday: 'long', day: 'numeric', month: 'long' }).format(ms);
const partes = (ms) => { const p = fmt(loc(), zona, { hour: 'numeric', minute: '2-digit' }).formatToParts(ms), d = p.find((x) => x.type === 'dayPeriod')?.value; return h`${p.filter((x) => x.type !== 'dayPeriod' && x.value.trim()).map((x) => h`<span>${x.value}</span>`)}${d && h`<small>${d}</small>`}`; };
const horaSola = (ms) => { const p = fmt(loc(), zona, { hour: 'numeric' }).formatToParts(ms), d = p.find((x) => x.type === 'dayPeriod')?.value; return h`${p.find((x) => x.type === 'hour').value}${d && h`<small>${d}</small>`}`; };
const hrDe = (ms) => Math.floor(minutosDia(ms, zona) / 60);

/** Las dos zonas, una bajo otra, con la misma raya: se ve si es de día para los dos. */
function franja(ms, a) {
  const mia = minutosDia(ms, zona), suya = minutosDia(ms, a.zona), dif = (((mia - suya) / 60 + 36) % 24) - 12, otroDia = diaEn(ms, zona) !== diaEn(ms, a.zona);
  const fila = (n, z, d) => h`<div class="z"><span>${n}, ${z === zona && !d ? h`<button type="button" class="enl zona" data-a="zona" aria-label="${ciudad(z)}. ${t.zona}">${ciudad(z)}</button>` : ciudad(z)}</span><b>${hora(ms, z, loc())}${z === a.zona && otroDia && ` (${fmt(loc(), z, { weekday: 'short', day: 'numeric' }).format(ms)})`}</b></div><div class="barra" aria-hidden="true" data-x="${mia / 1440}" data-d="${d}"><span><i></i></span><u></u></div>`;
  return h`<div class="franja">${fila(t.tu, zona, 0)}${dif || otroDia ? fila(a.nombre, a.zona, dif) : ''}</div>`;
}
const pintaFranja = () => $$('.barra').forEach((b) => { b.style.setProperty('--x', b.dataset.x); b.style.setProperty('--d', b.dataset.d); });
const botonZona = () => h`<button type="button" class="enl zona" data-a="zona">${t.zona}</button>`;
const lado = (a, titulo, extra) => h`<div class="quien"><div class="de"><p>${a.nombre}</p><h1>${titulo}</h1></div><div class="dial${e.paso === 'hora' && ' libre'}">${reloj(e.fiesta && 'fiesta')}</div>
  <div class="cuando">${e.inicio ? h`<p class="gran">${partes(e.inicio)}</p><p class="fecha">${larga(e.inicio)}</p>` : h`<p class="gran vac">${t.elige}</p><p class="fecha nota">${t.gira}</p>`}</div>
  ${e.inicio && franja(e.inicio, a)}${extra}${!e.inicio && botonZona()}</div>`;
const cab = () => h`<header class="cab">${LOGO}<span class="fila"><button type="button" class="fl son" data-a="sonido" aria-label="${t.sonido}" aria-pressed="${String(conSonido)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5V5.5L7.5 9.5z"/><path class="on" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/><path class="no" d="M16 9.5l5 5M21 9.5l-5 5"/></svg></button><button type="button" class="enl" data-a="idioma" lang="${idioma === 'es' ? 'en' : 'es'}">${t.otro}</button></span></header>`;

/** Cinco semanas seguidas desde la primera con sitio: a fin de mes no se queda en tres días. */
function calendario() {
  const porDia = new Set(e.huecos.map((x) => diaEn(x, zona))), orden = [...porDia].sort(), PAG = 35 * 864e5, utc = (o) => fmt(loc(), 'UTC', o);
  if (!porDia.has(e.dia)) e.dia = orden[0];
  const lunes = Date.parse(orden[0]) - ((new Date(orden[0]).getUTCDay() + 6) % 7) * 864e5, pag = (d) => Math.floor((Date.parse(d) - lunes) / PAG), i = pag(e.dia), paginas = [...new Set(orden.map(pag))];
  const primero = (n) => orden.find((d) => pag(d) === n), k = paginas.indexOf(i), de = lunes + i * PAG, a = de + PAG - 864e5;
  const flecha = (d, n, lbl) => h`<button type="button" class="fl" data-ir="${n === undefined ? '' : primero(n)}" aria-label="${lbl}"${n === undefined ? h` disabled` : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></button>`;
  const delDia = e.huecos.filter((x) => diaEn(x, zona) === e.dia), hrs = [...new Set(delDia.map(hrDe))], sueltas = delDia.length <= 8 || hrs.length === delDia.length; // pocas horas: se ven todas de una vez
  if (!hrs.includes(e.hr)) e.hr = e.inicio && diaEn(e.inicio, zona) === e.dia ? hrDe(e.inicio) : hrs[0];
  const min = sueltas ? delDia : delDia.filter((x) => hrDe(x) === e.hr);
  return h`<div class="panelh"><div class="cal"><div class="mes"><h2>${utc({ month: 'short', day: 'numeric' }).formatRange(de, a)}</h2>${paginas.length > 1 && h`<div class="fila">${flecha('M15 5l-7 7 7 7', paginas[k - 1], t.antes)}${flecha('M9 5l7 7-7 7', paginas[k + 1], t.luego)}</div>`}</div>
    <div class="dias" data-de="${new Date(de).toISOString().slice(0, 10)}">${Array.from({ length: 7 }, (_, d) => h`<span aria-hidden="true">${utc({ weekday: 'short' }).format(de + d * 864e5)}</span>`)}${Array.from({ length: 35 }, (_, d) => {
    const ms = de + d * 864e5, f = new Date(ms).toISOString().slice(0, 10), n = +f.slice(8);
    return h`<button type="button" data-dia="${f}" aria-pressed="${String(f === e.dia)}" aria-label="${utc({ weekday: 'long', day: 'numeric', month: 'long' }).format(ms)}"${porDia.has(f) ? '' : h` disabled`}><small>${utc({ weekday: 'short' }).format(ms)}</small>${n}${n === 1 && h`<em>${utc({ month: 'short' }).format(ms)}</em>`}</button>`; })}</div>
    </div><div class="horas">${!sueltas && h`<div class="hrs" role="group" aria-label="${t.horaDe}" data-k="${hrs.join()}">${hrs.map((n) => h`<button type="button" data-hr="${n}" aria-pressed="${String(n === e.hr)}">${horaSola(delDia.find((x) => hrDe(x) === n))}</button>`)}</div>`}
      <div class="min" role="group" aria-label="${t.minutos}" data-k="${min[0]}">${min.map((x) => h`<button type="button" data-h="${x}" aria-pressed="${String(x === e.inicio)}">${partes(x)}</button>`)}</div></div></div>`;
}
const datos = () => h`<form class="datos" novalidate><h2>${t.listo}</h2><p class="mal" role="alert">${e.error}</p>
  <label>${t.nombre}<input name="nombre" autocomplete="name" maxlength="80" value="${e.datos.nombre ?? ''}"></label>
  <label>${t.correo}<input name="correo" type="email" autocomplete="email" inputmode="email" maxlength="200" value="${e.datos.correo ?? ''}"></label>
  <label><span>${t.nota}<small>${t.opcional}</small></span><textarea name="nota" maxlength="1000">${e.datos.nota ?? ''}</textarea></label>
  <div class="trampa" aria-hidden="true"><input name="web" tabindex="-1" autocomplete="off"></div>
  <div class="fila"><button class="b"><i></i>${t.reservar}, ${hora(e.inicio, zona, loc())}</button><button type="button" class="enl" data-a="volver">${t.volver}</button></div></form>`;
const aviso = (titulo, texto, accion) => h`<div class="res"><div class="datos"><h2>${titulo}</h2><p>${texto}</p>${accion}</div></div>`;

function google(c) { const f = (ms) => new Date(ms).toISOString().replace(/[-:]|\.\d+/g, ''); return `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: 'TEMPLATE', text: `${titulo(c)} ${t.con} ${c.anfitrion}`, dates: `${f(c.inicio)}/${f(c.fin)}`, details: c.enlace, location: c.enlace })}`; }
function vistaCita() {
  const c = e.cita, a = { nombre: c.anfitrion, zona: c.zonaAnfitrion }, viva = c.estado === 'activa' && c.fin > Date.now(); e.inicio = c.inicio;
  return h`<div class="res" data-vista="cita-${c.estado}">${lado(a, titulo(c))}<div class="datos"><h2>${c.estado !== 'activa' ? t.cancelada : viva ? t.hecho : t.pasada}</h2><p class="mal" role="alert">${e.error}</p>
    ${viva ? h`<div class="bloque">${c.enlace ? h`<a class="b" href="${c.enlace}" target="_blank" rel="noopener">${t.entrar}</a>` : h`<p>${t.sinEnlace(c.anfitrion)}</p>`}</div>
      <div class="bloque"><p>${t.aqui}</p><div class="fila"><a class="b s" href="${google(c)}" target="_blank" rel="noopener">Google Calendar</a><a class="b s" href="${API}/api/citas/${e.llave}/cita.ics">${t.archivo}</a></div></div>
      <div class="bloque"><p>${t.guarda}</p><div class="fila"><button type="button" class="b s" data-a="copiar">${t.copiar}</button>${c.inicio > Date.now() && h`<button type="button" class="enl" data-a="mover">${t.mover}</button><button type="button" class="b q" data-a="cancelar">${t.cancelar}</button>`}</div></div>`
    : h`<div><a class="b" href="/${c.tipo}${seguir}">${t.nueva}</a></div>`}</div></div>`;
}
/** Adónde apuntan las agujas: la hora elegida, el visto al reservar, o caídas si se canceló. */
const primera = () => e.huecos.find((x) => diaEn(x, zona) === e.dia) ?? e.huecos[0];
const apunta = (ms = e.inicio) => { const c = e.paso === 'cita' && e.cita, s = $('.quien .rel'); s?.classList.toggle('cae', !!c && c.estado !== 'activa'); mueve(s, c ? (c.estado !== 'activa' ? 'caidas' : 'visto') : ms || primera() ? minutosDia(ms || primera(), zona) : 'visto'); };
function pinta(foco) {
  const antes = foto();
  t = T[idioma]; document.documentElement.lang = idioma; let v;
  if (e.paso === 'cita') v = vistaCita();
  else if (e.paso === 'fallo') v = aviso(e.error, '', h`<div><a class="b" href="/${seguir}">${t.nueva}</a></div>`);
  else if (e.paso === 'red') v = aviso(e.error, '', h`<div><button type="button" class="b" data-a="reintentar">${t.reintentar}</button></div>`);
  else if (e.paso === 'tipos') v = h`<div class="res"><div class="quien"><h1>${t.quien(e.anfitrion.nombre)}</h1></div><nav class="tipos">${e.anfitrion.tipos.map((x) => h`<a href="/${x.id}${seguir}">${titulo(x)}<span>${t.min(x.minutos)}</span></a>`)}</nav></div>`;
  else if (!e.huecos.length) v = aviso(t.vacio, t.vacioP(e.anfitrion.nombre), h`<div><button type="button" class="b" data-a="reintentar">${t.reintentar}</button></div>`);
  else {
    const pie = e.cita ? h`<div class="pie fila"><button type="button" class="b" data-a="confirmar"${e.inicio === e.cita.inicio ? h` disabled` : ''}>${t.confirmar}</button><button type="button" class="enl" data-a="volver">${t.no}</button></div>`
      : e.paso === 'hora' && e.inicio && h`<div class="pie fila"><button type="button" class="b" data-a="sigue">${t.sigue}</button></div>`;
    v = h`<div class="res" data-vista="${e.paso}">${lado(e.anfitrion, titulo(e.tipo), e.tipo.descripcion && h`<p class="desc">${e.tipo.descripcion}</p>`)}${e.paso === 'datos' ? datos() : calendario()}${pie}${e.paso === 'hora' && h`<p class="mal toca" role="alert">${e.error}</p>`}</div>`;
  }
  app.innerHTML = cab().html + v.html; app.removeAttribute('aria-busy'); pintaFranja(); apunta(); avisa('lista');
  anima(antes); e.fiesta = false; if (foco) $(foco)?.focus({ preventScroll: true });
}
let vistos = 0; // cuándo se pidieron las horas
async function cargaHuecos(ya) { e.huecos = (await (ya ?? api('GET', e.cita ? `/api/citas/${e.llave}/huecos` : `/api/huecos/${e.tipo.id}`))).huecos; vistos = Date.now(); if (!e.huecos.includes(e.inicio) && e.inicio !== e.cita?.inicio) e.inicio = null; }
async function empieza() {
  e.error = ''; const ruta = location.pathname.split('/').filter(Boolean);
  try {
    if (ruta[0] === 'c' && ruta[1]) { e.llave = ruta[1]; e.cita = await api('GET', `/api/citas/${encodeURIComponent(e.llave)}`); e.paso = 'cita'; return pinta(); }
    // Las horas se piden a la vez que la agenda: una espera en lugar de dos.
    const ya = await window.pronto; window.pronto = null; // las pidió sitio.js; solo valen la primera vez
    const horas = ya ?? (ruta[0] && api('GET', `/api/huecos/${encodeURIComponent(ruta[0])}`)); horas?.catch?.(() => {});
    e.anfitrion = ya ? ya.agenda : await api('GET', '/api/agenda'); const { tipos } = e.anfitrion;
    e.tipo = ruta[0] ? tipos.find((x) => x.id === ruta[0]) : tipos.length === 1 ? tipos[0] : null;
    if (ruta[0] && !e.tipo) throw new Error('tipo');
    if (!e.tipo) { e.paso = 'tipos'; return pinta(); }
    await cargaHuecos(horas || undefined); e.paso = 'hora'; pinta();
  } catch (x) { e.error = error(x); e.paso = ['tipo', 'cita'].includes(x.message) ? 'fallo' : 'red'; pinta(); }
}
async function eligeZona() {
  const todas = Intl.supportedValuesOf('timeZone'), ahora = Date.now(), limpio = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/_/g, ' ');
  const v = await dialogo(h`<h2>${t.zona}</h2><input type="text" autocomplete="off" aria-label="${t.buscar}" placeholder="${t.buscar}"><div class="zonas"></div>`, (d) => {
    const lista = () => { const b = limpio($('input', d).value), r = (b ? todas.filter((z) => limpio(z).includes(b)) : [...new Set([zona, local, ...todas])]).slice(0, 60); $('.zonas', d).innerHTML = (r.length ? h`${r.map((z) => h`<button type="button" data-v="${z}">${z.replace(/_/g, ' ').replace(/\//g, ', ')}<span>${hora(ahora, z, loc())}</span></button>`)}` : h`<p class="nota">${t.nada}</p>`).html; };
    $('input', d).oninput = lista; lista();
  });
  if (v) { zona = v; if (e.inicio) e.dia = diaEn(e.inicio, zona); } pinta('[data-a=zona]');
}
const acciones = {
  idioma() { idioma = idioma === 'es' ? 'en' : 'es'; guarda('idioma', idioma); e.error = ''; pinta('[data-a=idioma]'); }, zona: eligeZona,
  sonido(b) { b.setAttribute('aria-pressed', String(cambiaSonido())); }, sigue() { e.error = ''; e.paso = 'datos'; suena('madera', { tono: 1.25 }); pinta('[name=nombre]'); },
  volver() { e.error = ''; suena('madera', { v: 0.2, tono: 0.85 }); if (e.cita) { e.paso = 'cita'; } else e.paso = 'hora'; pinta(); }, reintentar: empieza,
  async copiar(b) { try { await navigator.clipboard.writeText(location.href); b.textContent = t.copiado; } catch { await dialogo(h`<h2>${t.copiar}</h2><input readonly value="${location.href}">`, (d) => $('input', d).select()); } },
  async mover() { try { e.anfitrion = { nombre: e.cita.anfitrion, zona: e.cita.zonaAnfitrion }; e.tipo = { nombre: e.cita.titulo, ingles: e.cita.ingles }; await cargaHuecos(); e.error = ''; e.dia = diaEn(e.cita.inicio, zona); e.paso = 'hora'; } catch (x) { e.error = error(x); } pinta(); },
  async confirmar(b) { b.disabled = true; const para = vuela(); try { e.cita = await api('PATCH', `/api/citas/${e.llave}`, { inicio: e.inicio }); e.error = ''; e.paso = 'cita'; hecho(); } catch (x) { e.error = error(x); if (x.message === 'ocupada') { e.inicio = null; await cargaHuecos().catch(() => {}); } mal(); } para(); pinta(); },
  async cancelar() { if (await dialogo(h`<h2>${t.seguro}</h2><p>${t.pierde}</p><div class="fila"><button type="button" class="b" data-v="no" autofocus>${t.no}</button><button type="button" class="b q" data-v="si">${t.si}</button></div>`) !== 'si') return; try { e.cita = await api('DELETE', `/api/citas/${e.llave}`); e.error = ''; cae(); } catch (x) { e.error = error(x); } pinta(); },
};
/** Las agujas corren mientras se guarda; la campana y el visto llegan solo si de verdad quedó guardado. */
const vuela = () => (sinMovimiento() ? () => {} : corre($('.quien .rel'), minutosDia(e.inicio, zona), () => suena('tic', { v: 0.14, tono: 1.15 })));
const hecho = () => { e.fiesta = true; suena('madera', { v: 0.26, tono: 1.3 }); suena('campana', { v: 0.26, tono: 1.5, en: 0.24 }); suena('campana', { v: 0.16, tono: 2.25, en: 0.38 }); };
const cae = () => [[0.34, 0.3, 0.8], [0.62, 0.16, 0.86], [0.8, 0.08, 0.9]].forEach(([en, v, tono]) => suena('madera', { en, v, tono })); // los tres botes de las agujas
const mal = () => { suena('madera', { v: 0.26, tono: 0.62 }); suena('madera', { v: 0.2, tono: 0.56, en: 0.12 }); };
app.addEventListener('click', (ev) => {
  const b = ev.target.closest('button'); if (!b) return; const { a, dia, h: x, hr, ir } = b.dataset;
  if (a) return acciones[a](b);
  if (ir) { e.dia = ir; suena('madera', { v: 0.2, tono: 0.95 }); pinta('.dias [aria-pressed=true]'); }
  if (dia) { e.dia = dia; suena('madera', { v: 0.24, tono: 1.05 }); pinta(`[data-dia="${dia}"]`); }
  if (hr) { e.hr = +hr; suena('tic', { v: 0.4, tono: 0.8 }); pinta(`[data-hr="${hr}"]`); }
  if (x) { e.inicio = +x; e.error = ''; suena('tic', { v: 0.45 }); suena('madera', { v: 0.26, tono: 1.25, en: 0.05 }); if (e.cita) pinta(`[data-h="${x}"]`); else { e.paso = 'datos'; pinta('[name=nombre]'); } }
});
/* Girar el reloj: la aguja larga corre de cuarto en cuarto, la corta de hora en hora. Los botones hacen lo mismo con el teclado. */
app.addEventListener('pointerdown', (ev) => {
  const dial = ev.target.closest('.dial.libre'); if (!dial || ev.button) return; ev.preventDefault();
  const svg = $('.rel', dial), delDia = e.huecos.filter((x) => diaEn(x, zona) === e.dia), m = delDia.map((x) => minutosDia(x, zona)), c = svg.getBoundingClientRect(), cx = c.x + c.width / 2, cy = c.y + c.height / 2;
  const angulo = (p) => (Math.atan2(p.clientX - cx, cy - p.clientY) * 180) / Math.PI, vuelta = (d) => ((d % 360) + 540) % 360 - 180;
  let k = Math.max(0, delDia.indexOf(e.inicio)), min = m[k], antes = angulo(ev); const corta = e.inicio && Math.abs(vuelta(antes - min / 2)) < Math.abs(vuelta(antes - min * 6)) && Math.hypot(ev.clientX - cx, ev.clientY - cy) < c.width * 0.3;
  const ensena = () => { const cifras = $$('.gran span').map((n) => n.textContent), g = $('.gran'); g.classList.remove('vac'); g.innerHTML = partes(delDia[k]).html; $('.fecha').textContent = larga(delDia[k]); if (cifras.length < 2) ruedan([]); };
  dial.setPointerCapture(ev.pointerId); dial.classList.add('mano'); sigue(svg, min); ensena(); suena('tic', { v: 0.3 });
  const va = (p) => {
    const a = angulo(p), d = vuelta(a - antes); antes = a; min = Math.min(m.at(-1) + 5, Math.max(m[0] - 5, min + (corta ? d * 2 : d / 6))); sigue(svg, min);
    const n = m.reduce((b, x, i) => (Math.abs(x - min) < Math.abs(m[b] - min) ? i : b), 0);
    if (n !== k) { k = n; const enPunto = m[k] % 60 === 0; suena('tic', { v: enPunto ? 0.5 : 0.3, tono: enPunto ? 0.78 : 1.05 }); navigator.vibrate?.(enPunto ? 9 : 4); ensena(); }
  };
  const suelta = () => { dial.removeEventListener('pointermove', va); e.inicio = delDia[k]; e.hr = hrDe(e.inicio); e.error = ''; suena('madera', { v: 0.22, tono: 1.25 }); pinta(); };
  dial.addEventListener('pointermove', va); dial.addEventListener('lostpointercapture', suelta, { once: true });
});
// Pasar por una hora la enseña en el reloj antes de elegirla.
for (const [ev, f] of [['pointerover', 0], ['focusin', 0], ['pointerout', 1], ['focusout', 1]]) app.addEventListener(ev, (x) => { const b = x.target.closest('[data-h]'); if (b && x.pointerType !== 'touch') apunta(f ? e.inicio : +b.dataset.h); });
app.addEventListener('input', (ev) => { const i = ev.target; if (!i.name) return; e.datos[i.name] = i.value; if (i.getAttribute('aria-invalid') === 'true') { i.removeAttribute('aria-invalid'); $('[role=alert]').textContent = ''; } });
app.addEventListener('submit', async (ev) => {
  ev.preventDefault(); const b = $('.b', ev.target), d = Object.fromEntries(new FormData(ev.target)), falta = !d.nombre.trim() ? 'nombre' : !/^\s*[^\s@]+@[^\s@]+\.[^\s@]+\s*$/.test(d.correo) ? 'correo' : '';
  const marca = (c) => { mal(); tiembla($(`[name=${c}]`, ev.target)); $('[role=alert]', ev.target).textContent = t.e[c]; $$('input', ev.target).forEach((i) => i.setAttribute('aria-invalid', i.name === c)); $(`[name=${c}]`, ev.target).focus(); };
  if (falta) return marca(falta);
  b.disabled = true; b.textContent = t.guardando; const para = vuela();
  try { const { llave } = await api('POST', '/api/citas', { ...d, tipo: e.tipo.id, inicio: e.inicio, zona }); history.replaceState(null, '', `/c/${llave}`); hecho(); para(); await empieza(); }
  catch (x) { para(); e.error = error(x); if (x.message === 'ocupada') { e.paso = 'hora'; e.inicio = null; await cargaHuecos().catch(() => {}); mal(); } pinta(); if (['nombre', 'correo', 'nota'].includes(x.message)) marca(x.message); }
});
empieza();
// Al volver a la vista tras un rato, las horas se piden otra vez: alguien pudo llevarse una.
const refresca = async () => { if (document.hidden || $('.dial.mano') || e.paso !== 'hora' || Date.now() - vistos < 60000 || $('dialog')) return; const antes = `${e.huecos}`; await cargaHuecos().catch(() => {}); if (e.paso === 'hora' && `${e.huecos}` !== antes) pinta(); };
document.addEventListener('visibilitychange', refresca);
if (dentro) {
  addEventListener('message', (ev) => { if (ev.source === window.parent && ev.data === 'fasti:abierta') refresca(); });
  addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && !$('dialog')) avisa('cerrar'); });
}
