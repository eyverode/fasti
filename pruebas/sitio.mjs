// Recorre la web del proyecto (docs/) en Chrome sin ventana y guarda capturas: node pruebas/sitio.mjs <carpeta> (playwright en NODE_PATH o en PW)
import { createServer } from 'node:http'; import { readFileSync, mkdirSync } from 'node:fs'; import { extname } from 'node:path'; import assert from 'node:assert/strict';
const { chromium } = await import(process.env.PW ?? 'playwright'), o = process.argv[2]; mkdirSync(o, { recursive: true });
const TIPO = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4', '.jpg': 'image/jpeg', '.png': 'image/png', '.vtt': 'text/vtt' };
const s = createServer((q, r) => { let p = new URL(q.url, 'http://x').pathname.replace(/^\/fasti\//, ''); if (!p || p.endsWith('/')) p += 'index.html'; for (const f of [p, `${p}.html`]) try { const b = readFileSync(new URL(`../docs/${f}`, import.meta.url)); r.writeHead(200, { 'content-type': TIPO[extname(f)] ?? 'text/plain' }); return r.end(b); } catch { /* siguiente */ } r.writeHead(404); r.end(); }).listen(0);
await new Promise((x) => s.once('listening', x)); const u = `http://127.0.0.1:${s.address().port}/fasti/`, b = await chromium.launch({ channel: 'chrome' }), fallos = [];
await Promise.all([[1440, 900, 'en-US', 'America/New_York', ''], [390, 844, 'es-CO', 'America/Bogota', 'es/'], [1280, 640, 'es-ES', 'Europe/Madrid', 'es/'], [360, 640, 'en-US', 'Asia/Tokyo', ''], [820, 1180, 'en-GB', 'Europe/London', ''], [1920, 1080, 'en-US', 'Asia/Kolkata', '']].map(async ([w, h, locale, timezoneId, ruta]) => {
  const c = await b.newContext({ viewport: { width: w, height: h }, locale, timezoneId, hasTouch: w < 900 }), p = await c.newPage(), n = `${w}`; p.setDefaultTimeout(8000); await p.route('https://fastihq.web.app/**', (x) => x.abort()); // la agenda real solo se deja abrir desde eyver.top
  p.on('console', (m) => m.type() === 'error' && !/film-en|404|fastihq/.test(m.text() + m.location().url) && fallos.push(`${n} ${m.text().slice(0, 200)}`)); p.on('pageerror', (x) => fallos.push(`${n} ${x.message}`));
  try {
    await p.goto(u + ruta); await p.waitForSelector('.day.on'); await p.waitForTimeout(1300); await p.screenshot({ path: `${o}/${n}-1.png` });
    for (const [i, espera] of [[1, true], [2, true], [3, false], [0, true]]) { await p.locator('.tries button').nth(i).click(); const t = await p.locator('.tries button').nth(i).textContent(); await p.waitForFunction((x) => document.querySelector('#when').value === x, t); await p.waitForTimeout(150); assert.equal((await p.locator('.day.on').count()) === 1, espera, `«${t}»`); if (i === 3) await p.screenshot({ path: `${o}/${n}-2.png` }); }
    await p.fill('#when', 'monday at 12:30'); await p.keyboard.press('Enter'); assert.match(await p.locator('#answer b').textContent(), /11:45|13:00|1:00/, 'ocupada: la más cercana');
    const antes = await p.locator('#zones').innerText(); await p.locator('#slide').focus(); await p.keyboard.press('ArrowRight'); await p.locator('.cities button').nth(2).click(); assert.notEqual(await p.locator('#zones').innerText(), antes);
    const fuera = await p.evaluate(() => [...document.querySelectorAll('main *:not(.tries *, .clock *, .band i, .film *)')].filter((x) => { const r = x.getBoundingClientRect(); return r.width && (r.right > innerWidth + 1 || r.left < -1); }).map((x) => x.tagName + '.' + x.className).slice(0, 5)); if (fuera.length) fallos.push(`${n} se sale: ${fuera}`);
    for (const x of await p.locator('[data-route]').all()) { await x.scrollIntoViewIfNeeded(); await p.waitForTimeout(120); } await p.waitForTimeout(1300);
    await p.screenshot({ path: `${o}/${n}-todo.png`, fullPage: true });
    if (w === 1440) { await p.goto(`${u}story`); await p.waitForFunction(() => location.pathname.endsWith('/story') && scrollY > 500); }
  } catch (x) { fallos.push(`${n} ${x.message.split('\n').slice(0, 3).join(' ')}`); await p.screenshot({ path: `${o}/${n}-fallo.png` }); }
}));
await b.close(); s.close(); console.log(fallos.length ? fallos.join('\n') : 'bien'); process.exit(fallos.length ? 1 : 0);
