import test from 'node:test'; import assert from 'node:assert/strict';
import { crear } from '../src/app.mjs'; import { baseLocal } from '../src/local.mjs'; import { protegida } from '../src/cabeceras.mjs'; import { DUENO, FIREBASE, LLAVES, sesionDe } from './firma.mjs';
const V = '2026-07-28', quien = { nombre: 'Ana', correo: 'ana@ejemplo.com' };
function montar() {
  const app = crear({ db: baseLocal(':memory:'), env: { CLAVE: 'clave-de-prueba-larga', FIREBASE, DUENO, LLAVES, SITIO: 'https://sitio' } });
  const crudo = (ruta, cuerpo, cab = {}, method = 'POST') => app(new Request(`https://api${ruta}`, { method, headers: { 'content-type': 'application/json', ...cab }, body: cuerpo && (typeof cuerpo === 'string' ? cuerpo : JSON.stringify(cuerpo)) }));
  const viejo = async (method, params, ruta = '/mcp') => (await crudo(ruta, { jsonrpc: '2.0', id: 1, method, params }, { 'mcp-protocol-version': '2025-06-18' })).json();
  const usa = async (name, args, ruta) => (await viejo('tools/call', { name, arguments: args }, ruta)).result;
  const mia = async () => new URL((await (await app(new Request('https://api/api/panel', { headers: { authorization: `Bearer ${await sesionDe()}` } }))).json()).ia).pathname;
  return { app, crudo, viejo, usa, mia };
}
test('saludo y lista para clientes de antes', async () => {
  const { crudo, viejo } = montar(), r = (await viejo('initialize', { protocolVersion: '2025-06-18', capabilities: {} })).result;
  assert.equal(r.protocolVersion, '2025-06-18'); assert.equal(r.serverInfo.name, 'fasti'); assert.equal((await viejo('initialize', { protocolVersion: '1999-01-01' })).result.protocolVersion, '2025-11-25');
  assert.equal((await crudo('/mcp', { jsonrpc: '2.0', method: 'notifications/initialized' })).status, 202); assert.equal((await crudo('/mcp', null, {}, 'GET')).status, 405);
  assert.deepEqual((await viejo('tools/list')).result.tools.map((x) => x.name), ['horas_libres', 'reservar', 'cambiar', 'cancelar']); assert.equal((await viejo('nada')).error.code, -32601);
  assert.equal((await crudo('/mcp', '{')).status, 400); assert.equal((await crudo('/mcp', { jsonrpc: '2.0', id: 1, method: 'ping' }, { 'mcp-protocol-version': '1999-01-01' })).status, 400);
});
test('protocolo 2026-07-28: sin saludo, con cabeceras que cuadran', async () => {
  const { crudo } = montar(), va = (method, params = {}, cab = {}, v = V) => crudo('/mcp', { jsonrpc: '2.0', id: 7, method, params: { ...params, _meta: { 'io.modelcontextprotocol/protocolVersion': v, 'io.modelcontextprotocol/clientCapabilities': {} } } }, { 'mcp-protocol-version': v, 'mcp-method': method, ...(params.name && { 'mcp-name': params.name }), ...cab });
  const d = (await (await va('server/discover')).json()).result; assert.deepEqual(d.supportedVersions, [V]); assert.equal(d.resultType, 'complete'); assert.equal(d.cacheScope, 'public'); assert.ok(d.ttlMs > 0);
  const l = (await (await va('tools/list')).json()).result; assert.equal(l.tools.length, 4); assert.equal(l._meta['io.modelcontextprotocol/serverInfo'].name, 'fasti');
  const c = (await (await va('tools/call', { name: 'horas_libres', arguments: {} })).json()).result; assert.equal(c.resultType, 'complete'); assert.equal(c.isError, false); assert.ok(c.structuredContent.dias.length);
  const mal = await va('tools/list', {}, { 'mcp-method': 'otra' }); assert.equal(mal.status, 400); assert.equal((await mal.json()).error.code, -32020);
  const v = await va('tools/list', {}, {}, '2030-01-01'); assert.equal(v.status, 400); assert.deepEqual((await v.json()).error.data, { supported: [V], requested: '2030-01-01' });
  const n = await va('no/existe'); assert.equal(n.status, 404); assert.equal((await n.json()).error.code, -32601);
});
test('reservar, chocar, cambiar y cancelar con palabras', async () => {
  const { usa } = montar(), r = await usa('reservar', { cuando: 'lo antes posible', ...quien }); assert.equal(r.isError, false, r.content[0].text);
  const c = r.structuredContent; assert.match(c.cita, /^https:\/\/sitio\/c\/[0-9a-f]{40}$/); assert.match(c.calendario, /^https:\/\/api\/api\/citas\/[0-9a-f]{40}\/cita\.ics$/);
  const choca = await usa('reservar', { cuando: c.inicio, ...quien }); assert.equal(choca.isError, true); assert.equal(choca.structuredContent.cercanas.length, 5); assert.equal(choca.structuredContent.cercanas.some((x) => x.inicio === c.inicio), false);
  const m = await usa('cambiar', { cita: c.cita, cuando: choca.structuredContent.cercanas[2].inicio }); assert.equal(m.structuredContent.inicio, choca.structuredContent.cercanas[2].inicio);
  assert.equal((await usa('cancelar', { cita: c.cita })).structuredContent.estado, 'cancelada'); assert.equal((await usa('reservar', { cuando: c.inicio, ...quien })).isError, false);
});
test('sin entender o sin datos no reserva nada', async () => {
  const { usa, app } = montar(), libres = async () => (await (await app(new Request('https://api/api/huecos/15min'))).json()).huecos.length, antes = await libres();
  for (const a of [{ cuando: 'cuando quieras', ...quien }, { cuando: 'lo antes posible', nombre: 'Ana' }, { cuando: 'lo antes posible', nombre: 'Ana', correo: 'ana' }, { cuando: 'domingo a las 3', ...quien }, { cuando: 5, ...quien }, { cuando: 'lo antes posible', ...quien, zona: 'Luna/Mar' }, { cuando: 'lo antes posible', ...quien, tipo: '../panel' }]) assert.equal((await usa('reservar', a)).isError, true, JSON.stringify(a));
  assert.equal(await libres(), antes); assert.match((await usa('reservar', { cuando: 'cuando quieras', ...quien })).content[0].text, /ISO local/);
  for (const cita of ['x', '0123456789abcdef', 'https://sitio/c/../../panel', `/c/${'a'.repeat(40)}`]) assert.equal((await usa('cancelar', { cita })).isError, true);
});
test('la conexión del dueño ve y mueve sus citas; la pública no', async () => {
  const { crudo, viejo, usa, mia, app } = montar(), k = await mia(); assert.match(k, /^\/mcp\/[0-9a-f]{64}$/);
  assert.equal((await viejo('tools/list', {}, k)).result.tools.at(-1).name, 'mis_citas'); assert.equal((await viejo('tools/call', { name: 'mis_citas' })).error.code, -32602);
  assert.equal((await usa('reservar', { cuando: 'lo antes posible', nombre: 'Juan' }, k)).isError, false); // sin correo: el del dueño
  const [c] = (await usa('mis_citas', {}, k)).structuredContent.citas; assert.equal(c.nombre, 'Juan'); assert.equal(c.correo, DUENO);
  assert.equal((await usa('cancelar', { cita: c.id })).isError, true); // el id sin clave no sirve
  const otra = (await usa('reservar', { cuando: c.inicio, nombre: 'Eva' }, k)).structuredContent.cercanas[3].inicio; assert.equal((await usa('cambiar', { cita: c.id, cuando: otra }, k)).structuredContent.inicio, otra);
  assert.equal((await usa('cancelar', { cita: c.id }, k)).isError, false); assert.equal((await usa('cancelar', { cita: c.id }, k)).isError, true); assert.equal((await usa('mis_citas', {}, k)).structuredContent.citas.length, 0);
  assert.equal((await crudo(`/mcp/${'0'.repeat(64)}`, { jsonrpc: '2.0', id: 1, method: 'tools/list' })).status, 401);
  const r = await app(new Request('https://api/api/panel/ia', { method: 'POST', headers: { authorization: `Bearer ${await sesionDe()}` } })), nueva = new URL((await r.json()).ia).pathname; assert.notEqual(nueva, k);
  assert.equal((await crudo(k, { jsonrpc: '2.0', id: 1, method: 'tools/list' })).status, 401); assert.equal((await crudo(nueva, { jsonrpc: '2.0', id: 1, method: 'tools/list' })).status, 200);
});
test('el freno de reservas también cuenta por MCP, y no al dueño', async () => {
  const { usa, mia } = montar(), k = await mia(); let u; for (let i = 0; i < 9; i++) u = await usa('reservar', { cuando: 'lo antes posible', ...quien }); assert.match(u.content[0].text, /Demasiados/);
  for (let i = 0; i < 9; i++) assert.equal((await usa('reservar', { cuando: 'lo antes posible', ...quien }, k)).isError, false);
});
test('solo la web de Fasti lee la API desde un navegador', () => {
  const de = (ruta, origin) => protegida(new Response('{}'), new Request(`https://api${ruta}`, { headers: { origin } }), 'https://sitio').headers.get('access-control-allow-origin');
  assert.equal(de('/api/panel', 'https://sitio'), 'https://sitio'); assert.equal(de('/api/panel', 'https://malo'), null); assert.equal(de('/mcp', 'https://otro'), '*');
});
