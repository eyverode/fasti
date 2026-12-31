// Fasti en este equipo, sin instalar nada: node src/local.mjs  →  http://localhost:4180
import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { randomBytes } from 'node:crypto';
import { crear } from './app.mjs';
import { permiso, protegida } from './cabeceras.mjs';

const raiz = join(fileURLToPath(import.meta.url), '../..'), publico = join(raiz, 'publico');
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };

/** node:sqlite con la forma que espera app.mjs. */
export function baseLocal(archivo) {
  const s = new DatabaseSync(archivo); s.exec(readFileSync(join(raiz, 'src/esquema.sql'), 'utf8'));
  const orden = (sql, v = []) => ({ bind: (...x) => orden(sql, x), first: async () => s.prepare(sql).get(...v) ?? null, all: async () => ({ results: s.prepare(sql).all(...v) }), run: async () => ({ meta: { changes: Number(s.prepare(sql).run(...v).changes) } }) });
  return { prepare: orden, batch: async (l) => { s.exec('BEGIN'); try { const r = []; for (const o of l) r.push(await o.run()); s.exec('COMMIT'); return r; } catch (e) { s.exec('ROLLBACK'); throw e; } } };
}
// La página sale con las mismas cabeceras que en Firebase: se leen de firebase.json.
const REGLAS = JSON.parse(readFileSync(join(raiz, 'firebase.json'), 'utf8')).hosting.headers;
const cabeceras = (ruta, sitios) => Object.fromEntries(REGLAS.filter((x) => new RegExp(x.regex).test(ruta)).flatMap((x) => x.headers.map((c) => [c.key.toLowerCase(), sitios ? c.value.replace(/https:\/\/monad\.lat.*$/, sitios) : c.value])));
/** `sitios`: webs que pueden abrirla dentro, en las pruebas. */
export function servir({ db, env, puerto }) {
  const app = crear({ db, env });
  const servidor = createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`); let r;
    if (/^\/(api\/|mcp(\/|$))/.test(url.pathname)) {
      const trozos = []; for await (const t of req) trozos.push(t);
      const pet = new Request(url, { method: req.method, headers: req.headers, body: trozos.length ? Buffer.concat(trozos) : undefined });
      r = protegida(pet.method === 'OPTIONS' ? permiso() : await app(pet), pet, env.SITIO);
    } else {
      // Igual que en Firebase: archivo si existe, /panel → panel.html, y lo demás es la página de reservar.
      const pedido = normalize(decodeURIComponent(url.pathname)), ruta = /^[\\/]panel$/.test(pedido) ? '/panel.html' : pedido;
      const archivo = [ruta, '/index.html'].map((x) => join(publico, x)).find((x) => x.startsWith(publico) && extname(x) && existsSync(x));
      r = new Response(await readFile(archivo), { headers: { 'content-type': TIPOS[extname(archivo)] ?? 'application/octet-stream', ...cabeceras(url.pathname, env.SITIOS), 'cache-control': 'no-store' } });
    }
    res.writeHead(r.status, Object.fromEntries(r.headers)); res.end(Buffer.from(await r.arrayBuffer()));
  });
  return new Promise((ok) => servidor.listen(puerto, '127.0.0.1', () => ok(servidor)));
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const vars = join(raiz, '.dev.vars');
  if (!existsSync(vars)) writeFileSync(vars, `CLAVE=${randomBytes(24).toString('base64url')}\nFORMSPREE=\nFIREBASE=fastihq\nDUENO=\n`, { mode: 0o600 });
  const env = Object.fromEntries(readFileSync(vars, 'utf8').split('\n').filter((l) => l.includes('=')).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).trim()]));
  const puerto = +(process.env.PORT ?? 4180); env.SITIO = `http://localhost:${puerto}`;
  await servir({ db: baseLocal(join(raiz, 'agenda.db')), env, puerto });
  console.log(`Fasti: ${env.SITIO}\nPanel: /panel (entra el correo que pongas en DUENO, en .dev.vars)\nMCP:   /mcp`);
}
