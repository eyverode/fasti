import { $, $$ } from './comun.js';
/** Lo que cambia entre dos repintados se mueve desde donde estaba. Todo con WAAPI: se interrumpe sin saltos y sin tocar el diseño. */
const quieto = matchMedia('(prefers-reduced-motion: reduce)'), SALE = 'cubic-bezier(.23,1,.32,1)', HOJA = 'cubic-bezier(.32,.72,0,1)';
const entra = (n, x, y, i = 0, d = 340) => n?.animate([{ opacity: 0, transform: `translate(${x}px,${y}px)` }, { opacity: 1, transform: 'none' }], { duration: d, delay: i, easing: SALE, fill: 'backwards' });
const caja = (s) => $(s)?.getBoundingClientRect();
const PILAS = ['.dias', '.hrs', '.min'];
export const foto = () => ({ pilas: PILAS.map((s) => [s, caja(`${s} [aria-pressed=true]`)]), cifras: $$('.gran span').map((n) => n.textContent), dia: $('.dias')?.dataset.de, horas: $('.hrs')?.dataset.k, min: $('.min')?.dataset.k, vista: $('.res')?.dataset.vista });
/** `antes`: lo que devolvió foto() justo antes de repintar. */
export function anima(antes) {
  if (quieto.matches) return; const r = $('.res'); if (!r) return; const vista = r.dataset.vista;
  if (!antes.vista) { // primera vez: el reloj ya se mueve solo; lo demás entra a su alrededor
    [...$$('.quien > *:not(.dial)'), ...$$('.panelh > *, .datos > *, .tipos > *, .pie > *')].forEach((n, i) => entra(n, 0, 14, 40 + i * 38, 460));
    $$('.dias button').forEach((n, i) => n.animate([{ opacity: 0, scale: 0.8 }, { opacity: getComputedStyle(n).opacity, scale: 1 }], { duration: 320, delay: 120 + ((i % 7) + Math.floor(i / 7)) * 22, easing: SALE, fill: 'backwards' })); return;
  }
  if (antes.vista !== vista) { const d = vista === 'hora' ? -1 : 1; $$('.panelh > *, .datos > *').forEach((n, i) => entra(n, 36 * d, 0, i * 34, 420)); }
  for (const [s, a] of antes.pilas) {
    const n = $(`${s} [aria-pressed=true]`), b = n?.getBoundingClientRect(); if (!a || !b || antes.vista !== vista || (s === '.dias' && antes.dia !== $(s).dataset.de) || (Math.abs(a.x - b.x) < 1 && Math.abs(a.y - b.y) < 1)) continue;
    n.animate([{ transform: `translate(${a.x - b.x}px,${a.y - b.y}px) scale(${a.width / b.width},${a.height / b.height})` }, { transform: 'none' }], { duration: 320, easing: HOJA, pseudoElement: '::before' });
    n.animate([{ color: getComputedStyle(document.body).color }, { color: getComputedStyle(n).color }], { duration: 200, easing: 'ease-out' });
  }
  if (antes.vista === vista) {
    const de = $('.dias')?.dataset.de, h = $('.hrs')?.dataset.k, m = $('.min')?.dataset.k;
    if (antes.dia && de && antes.dia !== de) entra($('.dias'), de > antes.dia ? 48 : -48, 0);
    if (antes.horas && h && antes.horas !== h) $$('.hrs button').forEach((n, i) => entra(n, 0, 6, i * 14, 240));
    if (antes.min && m && antes.min !== m) $$('.min button').forEach((n, i) => entra(n, 0, 10, i * 28, 280));
  }
  ruedan(antes.cifras);
}
/** Cada parte de la hora que cambia sube a su sitio, como en un reloj de tarjetas. */
export function ruedan(antes) {
  if (quieto.matches) return;
  $$('.gran span').forEach((n, i) => { if (antes[i] !== n.textContent && n.textContent !== ':') n.animate([{ opacity: 0, transform: 'translateY(.34em)' }, { opacity: 1, transform: 'none' }], { duration: 300, delay: i * 26, easing: SALE, fill: 'backwards' }); });
}
export const tiembla = (n) => quieto.matches || n?.animate([0, -7, 6, -4, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 320, easing: 'ease-out' });
export const sinMovimiento = () => quieto.matches;
