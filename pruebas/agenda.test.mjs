import test from 'node:test'; import assert from 'node:assert/strict';
import { aUtc, fechaEn, huecos, MIN, DIA } from '../src/horas.mjs';
import { calendario } from '../src/ics.mjs'; import { crear } from '../src/app.mjs'; import { baseLocal } from '../src/local.mjs'; import { DUENO, FIREBASE, LLAVES, sesionDe } from './firma.mjs';
const iso = (ms) => new Date(ms).toISOString().slice(0, 16);
const tipo = { minutos: 30, paso: 30, descanso: 0, antelacion: 0, dias: 7 };

test('hora de pared a UTC, también en los cambios de hora', () => {
  assert.equal(iso(aUtc('2027-01-04', '09:00', 'America/Bogota')), '2027-01-04T14:00');
  assert.equal(iso(aUtc('2027-03-13', '09:00', 'America/New_York')), '2027-03-13T14:00');
  assert.equal(iso(aUtc('2027-03-14', '09:00', 'America/New_York')), '2027-03-14T13:00');
  assert.equal(iso(aUtc('2027-01-04', '24:00', 'America/Bogota')), '2027-01-05T05:00');
  assert.equal(fechaEn(Date.parse('2027-01-05T03:00Z'), 'America/Bogota'), '2027-01-04');
});
test('el horario no se corre una hora cuando cambia la hora oficial', () => {
  const h = huecos({ tipo, zona: 'Europe/Madrid', horario: { 0: [['10:00', '11:00']] }, ahora: Date.parse('2027-03-27T12:00Z') });
  assert.deepEqual(h.map(iso), ['2027-03-28T08:00', '2027-03-28T08:30']);
});
test('huecos: antelación, bloqueos, descanso y horizonte', () => {
  const ahora = Date.parse('2027-01-04T14:10Z'), base = { zona: 'America/Bogota', horario: { 1: [['09:00', '11:00']], 2: [['09:00', '10:00']] }, ahora };
  assert.deepEqual(huecos({ ...base, tipo: { ...tipo, dias: 0, antelacion: 60 } }).map(iso), ['2027-01-04T15:30']);
  assert.equal(huecos({ ...base, tipo, bloqueos: ['2027-01-05'] }).some((t) => iso(t).startsWith('2027-01-05')), false);
  const con = huecos({ ...base, tipo: { ...tipo, dias: 0, descanso: 15 }, ocupadas: [{ inicio: Date.parse('2027-01-04T15:00Z'), ocupa: Date.parse('2027-01-04T15:30Z') }] });
  assert.deepEqual(con.map(iso), ['2027-01-04T15:30']);
});
test('el calendario escapa lo que escribe la gente y pliega las líneas', () => {
  const s = calendario('A', [{ id: 'x', cambios: 0, cambiada: 0, inicio: 0, fin: 1, estado: 'activa', titulo: 'Ana\r\nATTENDEE:malo; ñ'.repeat(6) }]);
  assert.equal(/^ATTENDEE/m.test(s), false); assert.ok(s.split('\r\n').every((l) => Buffer.byteLength(l) <= 75));
});

const CLAVE = 'clave-de-prueba-larga';
function montar(env = {}) {
  const app = crear({ db: baseLocal(':memory:'), env: { CLAVE, FIREBASE, DUENO, LLAVES, SITIO: 'https://sitio', ...env } });
  let ip = 0;
  return async (metodo, ruta, datos, cab = {}) => { const r = await app(new Request(`http://a${ruta}`, { method: metodo, headers: { 'cf-connecting-ip': `10.0.0.${ip++}`, ...(datos ? { 'content-type': 'application/json' } : {}), ...cab }, body: datos && JSON.stringify(datos) })); const t = await r.text(); return { estado: r.status, r, t, d: r.headers.get('content-type').includes('json') ? JSON.parse(t) : null }; };
}
const persona = { nombre: 'Ana', correo: 'ana@ejemplo.com', zona: 'Europe/Madrid', tipo: '15min' };

test('veinte personas a la vez por el mismo hueco: gana una', async () => {
  const p = montar(), [inicio] = (await p('GET', '/api/huecos/15min')).d.huecos;
  const e = (await Promise.all(Array.from({ length: 20 }, () => p('POST', '/api/citas', { ...persona, inicio })))).map((x) => x.estado);
  assert.equal(e.filter((x) => x === 201).length, 1); assert.equal(e.filter((x) => x === 409).length, 19);
});
test('reservar, mover y cancelar solo con el enlace', async () => {
  const p = montar(), h = (await p('GET', '/api/huecos/15min')).d.huecos;
  const { llave } = (await p('POST', '/api/citas', { ...persona, inicio: h[0] })).d, u = `/api/citas/${llave}`;
  assert.equal((await p('GET', '/api/huecos/15min')).d.huecos.includes(h[0]), false);
  assert.equal((await p('PATCH', u, { inicio: h[3] })).d.inicio, h[3]);
  assert.ok((await p('GET', '/api/huecos/15min')).d.huecos.includes(h[0]));
  const otra = (await p('POST', '/api/citas', { ...persona, inicio: h[0] })).d.llave;
  assert.equal((await p('PATCH', u, { inicio: h[0] })).estado, 409);
  assert.match((await p('GET', `${u}/cita.ics`)).t, /SEQUENCE:1/);
  assert.equal((await p('DELETE', u)).d.estado, 'cancelada'); assert.equal((await p('PATCH', u, { inicio: h[5] })).estado, 410);
  assert.equal((await p('GET', `/api/citas/${otra}`)).d.estado, 'activa'); assert.equal((await p('GET', '/api/citas/no-existe')).estado, 404);
  assert.equal(JSON.stringify((await p('GET', `/api/citas/${otra}`)).d).includes('ana@'), false);
});
test('la primera pantalla llega en una sola petición', async () => {
  const p = montar(), { d } = await p('GET', '/api/inicio/15min'); assert.equal(d.agenda.tipos[0].ingles, '15-minute call'); assert.deepEqual(d.huecos, (await p('GET', '/api/huecos/15min')).d.huecos);
});
test('lo que no vale se rechaza', async () => {
  const p = montar(), [inicio] = (await p('GET', '/api/huecos/15min')).d.huecos;
  for (const mal of [{ nombre: '' }, { correo: 'ana' }, { zona: 'Luna/Mar' }, { web: 'x' }, { nota: 'x'.repeat(1001) }]) assert.equal((await p('POST', '/api/citas', { ...persona, inicio, ...mal })).estado, 400);
  assert.equal((await p('POST', '/api/citas', { ...persona, inicio: inicio + 7 * MIN })).estado, 409);
  assert.equal((await p('POST', '/api/citas', { ...persona, inicio: inicio - 30 * DIA })).estado, 409);
  assert.equal((await p('POST', '/api/citas', { ...persona, inicio, tipo: 'otro' })).estado, 404);
});
test('al panel solo entra la cuenta del dueño', async () => {
  const p = montar(), va = async (o) => (await p('GET', '/api/panel', null, { authorization: `Bearer ${await sesionDe(o)}` })).estado;
  assert.equal((await p('GET', '/api/panel')).estado, 401); assert.equal(await va(), 200);
  const ahora = Math.floor(Date.now() / 1000);
  for (const mal of [{ email: 'otra@ejemplo.com' }, { email_verified: false }, { exp: ahora - 5 }, { aud: 'otro' }, { iss: 'https://securetoken.google.com/otro' }, { iat: ahora + 900 }, { sub: '' }]) assert.equal(await va(mal), 401, JSON.stringify(mal));
  assert.equal(await va({ cab: { alg: 'none' } }), 401); assert.equal(await va({ cab: { kid: 'otra' } }), 401); assert.equal(await va({ rota: true }), 401);
});
test('el panel valida lo que guarda', async () => {
  const p = montar(), yo = { authorization: `Bearer ${await sesionDe()}` }, { d } = await p('GET', '/api/panel', null, yo); assert.equal(d.tipos.length, 1);
  assert.equal((await p('PUT', '/api/panel/ajustes', { ...d.ajustes, horario: { 1: [['10:00', '09:00']] } }, yo)).estado, 400);
  assert.equal((await p('PUT', '/api/panel/tipos', { tipos: [{ ...d.tipos[0], enlace: 'javascript:alert(1)' }] }, yo)).estado, 400);
  assert.equal((await p('PUT', '/api/panel/tipos', { tipos: [{ ...d.tipos[0], id: 'panel' }] }, yo)).estado, 400);
  assert.equal((await p('PUT', '/api/panel/ajustes', { ...d.ajustes, horario: {} }, yo)).estado, 200);
  assert.equal((await p('PUT', '/api/panel/ajustes', d.ajustes)).estado, 401);
  assert.deepEqual((await p('GET', '/api/huecos/15min')).d.huecos, []);
  assert.equal((await p('GET', new URL(d.calendario).pathname)).estado, 200); assert.equal((await p('GET', '/api/calendario/x/agenda.ics')).estado, 404);
});
test('sin clave larga no arranca, y un aviso caído no tumba la reserva', async () => {
  assert.equal((await montar({ CLAVE: 'corta' })('GET', '/api/agenda')).estado, 503);
  const p = montar({ FORMSPREE: 'http://127.0.0.1:9/' }), [inicio] = (await p('GET', '/api/huecos/15min')).d.huecos; assert.equal((await p('POST', '/api/citas', { ...persona, inicio })).estado, 201);
});

test('el freno cuenta el /64 de IPv6 y el correo no cuela destinatarios', async () => {
  const p = montar(), pide = (ip) => p('POST', '/api/citas', { ...persona, inicio: 1 }, { 'cf-connecting-ip': ip });
  for (let i = 1; i <= 8; i++) assert.equal((await pide(`2001:db8::${i}`)).estado, 409);
  assert.equal((await pide('2001:0db8:0:0:ffff::1')).estado, 429);
  assert.equal((await pide('2001:db8:0:1::1')).estado, 409);
  const [inicio] = (await p('GET', '/api/huecos/15min')).d.huecos;
  assert.equal((await p('POST', '/api/citas', { ...persona, inicio, correo: 'a@b.co?bcc=x@y.co' })).estado, 400);
});
