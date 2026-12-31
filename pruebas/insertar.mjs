// La agenda abierta dentro de otra web, en Chrome sin ventana: node pruebas/insertar.mjs <carpeta> (playwright en PW)
import { mkdirSync } from 'node:fs'; import { createServer } from 'node:http'; import assert from 'node:assert/strict'; import { baseLocal, servir } from '../src/local.mjs';
const { chromium } = await import(process.env.PW ?? 'playwright'), o = process.argv[2], CLAVE = 'clave-de-prueba-larga', fallos = []; mkdirSync(o, { recursive: true });
const env = { CLAVE }, s = await servir({ db: baseLocal(':memory:'), env, puerto: 0 }), u = `http://127.0.0.1:${s.address().port}`;
const pagina = (oscura) => `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;font:18px system-ui;background:${oscura ? '#08090B' : '#F5F6F8'};color:${oscura ? '#fff' : '#111'};height:2600px;padding:24px}.b{display:inline-block;margin-top:220px;padding:14px 26px;border-radius:26px;background:#1C1F25;color:#fff;text-decoration:none}</style><h1>Otra web</h1><a class="b" href="${u}/15min" target="_blank" rel="noopener">Agenda una llamada →</a> <a class="p" href="${u}/panel">Panel</a><script src="${u}/insertar.js" async></script></html>`;
const web = createServer((q, r) => { r.setHeader('content-type', 'text/html'); r.end(q.url === '/marco' ? `<iframe src="${u}/panel"></iframe>` : pagina(q.url === '/oscura')); });
await new Promise((ok) => web.listen(0, '127.0.0.1', ok)); const w = `http://127.0.0.1:${web.address().port}`; env.SITIOS = w;
const b = await chromium.launch({ channel: 'chrome' });
await Promise.all([[1440, 900, ''], [1280, 600, 'oscura'], [390, 664, ''], [320, 568, 'oscura'], [820, 1100, '']].map(async ([ancho, alto, ruta], i) => {
  const tactil = ancho < 800, c = await b.newContext({ viewport: { width: ancho, height: alto }, locale: 'es-CO', timezoneId: 'America/Bogota', hasTouch: tactil, isMobile: tactil }), p = await c.newPage(), n = `${ancho}`; p.setDefaultTimeout(6000);
  p.on('console', (m) => m.type() === 'error' && fallos.push(`${n} ${m.text()}`)); p.on('pageerror', (x) => fallos.push(`${n} ${x.message}`));
  const foto = (k) => p.screenshot({ path: `${o}/${n}-${k}.png` }), d = p.locator('dialog'), f = p.frameLocator('iframe'), abierta = (si) => (si ? p.locator('dialog.ab.lista').waitFor() : d.waitFor({ state: 'hidden' }));
  try {
    await p.goto(`${w}/${ruta}`); await p.waitForFunction(() => window.fasti);
    if (i === 0) { await p.click('.b', { noWaitAfter: true }); await p.waitForTimeout(110); await foto('0crece'); } else await p.click('.b');
    await abierta(true); await f.locator('[data-h]').first().waitFor(); await p.waitForTimeout(600); await foto('1hora');
    const marco = p.frames().find((x) => x.url().startsWith(u)), sale = () => marco.evaluate(() => document.documentElement.scrollWidth - innerWidth), hora = await f.locator('[data-h]').last().boundingBox(); if (await marco.evaluate(() => document.documentElement.scrollHeight - innerHeight) > 0) fallos.push(`${n} hay que bajar`);
    if (hora.y + hora.height > alto) fallos.push(`${n} la primera hora queda fuera de la ventana`); if (await sale() > 0) fallos.push(`${n} se sale a lo ancho`);
    assert.equal(await marco.evaluate(() => getComputedStyle(document.documentElement).colorScheme), ruta ? 'dark' : 'light');
    await f.locator('.dias button:not([disabled])').nth(1 + i).click(); await f.locator('[data-h]').nth(2).click(); await f.locator('[name=nombre]').fill('Persona de prueba');
    await p.keyboard.press('Escape'); await abierta(false); // Esc desde dentro cierra, y lo escrito sigue ahí
    assert.equal(await p.evaluate(() => document.documentElement.style.overflow), ''); await p.click('.b'); await abierta(true); assert.equal(await f.locator('[name=nombre]').inputValue(), 'Persona de prueba');
    await f.locator('[name=correo]').fill('persona@ejemplo.com'); await p.waitForTimeout(500); await foto('2datos'); await f.locator('form .b').click(); await f.locator('[data-a=mover]').waitFor(); await p.waitForTimeout(900); await foto('3hecho'); if (await sale() > 0) fallos.push(`${n} hecho se sale a lo ancho`);
    if (tactil) { await p.mouse.move(60, 30); await p.mouse.down(); await p.mouse.move(60, 120, { steps: 4 }); await foto('4arrastra'); await p.mouse.move(60, 260, { steps: 4 }); await p.mouse.up(); } else await p.mouse.click(6, 6);
    await abierta(false);
    await p.click('.b'); await p.waitForTimeout(60); await p.keyboard.press('Escape'); await p.waitForTimeout(80); await p.evaluate(() => document.querySelector('.b').click()); await p.waitForTimeout(700); await abierta(true); // reabrir a mitad del cierre
    await p.locator('dialog button').click(); await abierta(false); assert.equal(c.pages().length, 1, 'abrió otra pestaña'); assert.equal(p.url(), `${w}/${ruta}`);
    await p.evaluate((x) => fasti.abre(x), `${u}/15min`); await abierta(true); await p.keyboard.press('Escape'); await abierta(false); // desde código, sin botón
    if (!i) { const [otra] = await Promise.all([c.waitForEvent('page'), p.click('.b', { modifiers: ['ControlOrMeta'] })]); assert.ok(otra.url().includes('/15min') || otra.url() === 'about:blank'); await otra.close(); }
  } catch (x) { fallos.push(`${n} ${x.message.split('\n').slice(0, 3).join(' ')}`); await foto('fallo'); }
}));
const cab = async (r) => (await fetch(u + r)).headers.get('content-security-policy'); assert.match(await cab('/panel'), /frame-ancestors 'none'/); assert.match(await cab('/api/agenda'), /frame-ancestors 'none'/); assert.ok((await cab('/15min')).endsWith(`frame-ancestors ${w}`), await cab('/15min'));
await b.close(); for (const x of [s, web]) { x.close(); x.closeAllConnections(); } console.log(fallos.length ? fallos.join('\n') : 'bien'); process.exit(fallos.length ? 1 : 0);
