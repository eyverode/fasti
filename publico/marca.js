import { h } from './comun.js';
/** El signo: una hoja de calendario con la F dentro. En Roma, los días «fasti» eran los que sí. */
export const SIGNO = { html: '<svg class="signo" viewBox="0 0 100 100" aria-hidden="true"><path fill-rule="evenodd" d="M20 6h60a14 14 0 0 1 14 14v60a14 14 0 0 1-14 14H20A14 14 0 0 1 6 80V20A14 14 0 0 1 20 6zM31 24v55h17V60h26V46H48V39h46V24z"/></svg>' };
export const LOGO = h`<span class="logo">${SIGNO}Fasti</span>`;

/** Las dos agujas. En reposo dan la primera hora libre; con una elegida la marcan; al reservar se cierran en un visto; al cancelar caen. */
const lanza = (k, l) => h`<path class="${k}" d="M-12 0L-6.5 ${-l}H6.5L12 0A12 12 0 0 1 -12 0Z"/>`;
export const reloj = (clase = '') => h`<svg class="rel ${clase}" viewBox="0 0 200 200" aria-hidden="true"><g class="ras">${Array.from({ length: 12 }, (_, i) => h`<path class="ra" d="M100 4V${i % 3 ? 11 : 18}" transform="rotate(${i * 30} 100 100)"/>`)}</g><g transform="translate(100 100) scale(.95)"><g class="gi">${lanza('ho', 50)}${lanza('mi', 80)}<circle r="4.4"/></g></g></svg>`;
const cerca = (de, a) => de + ((((a - de) % 360) + 540) % 360) - 180;
const angulos = new Map(); // al repintar, las agujas salen de donde estaban
/** `hacia`: minutos del día, 'visto' o 'caidas'. `pieza` nombra el reloj entre repintados. */
export function mueve(svg, hacia, pieza = 'uno') {
  if (!svg) return;
  const quietas = typeof hacia === 'string', [a, b] = hacia === 'visto' ? [-32, 32] : hacia === 'caidas' ? [180, 180] : [hacia / 2, hacia * 6], ho = svg.querySelector('.ho'), mi = svg.querySelector('.mi'), pon = ([x, y]) => { ho.style.transform = `rotate(${x}deg)`; mi.style.transform = `rotate(${y}deg)`; };
  const de = angulos.get(pieza) ?? { a: [-32, 32], quietas: true }, fin = [cerca(de.a[0], a), cerca(de.a[1], b)];
  if (!svg.dataset.listo) { svg.dataset.listo = '1'; svg.classList.add('ya'); pon(de.a); svg.classList.toggle('visto', de.quietas); svg.getBoundingClientRect(); svg.classList.remove('ya'); }
  if (svg.classList.contains('ya')) { svg.getBoundingClientRect(); svg.classList.remove('ya'); }
  pon(fin); svg.classList.toggle('visto', quietas); angulos.set(pieza, { a: fin, quietas });
}
/** Con el dedo puesto, las agujas van con él, sin curva. `mueve` las suelta. */
export function sigue(svg, min, pieza = 'uno') {
  const de = angulos.get(pieza) ?? { a: [-32, 32] }, a = [cerca(de.a[0], min / 2), cerca(de.a[1], min * 6)]; svg.classList.add('ya'); svg.classList.remove('visto');
  svg.querySelector('.ho').style.transform = `rotate(${a[0]}deg)`; svg.querySelector('.mi').style.transform = `rotate(${a[1]}deg)`; angulos.set(pieza, { a, quietas: false });
}
/** Mientras se guarda, el tiempo corre: devuelve cómo pararlo. `cuarto` avisa en cada cuarto de vuelta. */
export function corre(svg, min, cuarto) {
  let id = 0, m = min, t0 = 0, vel = 0, q = Math.floor(m / 15);
  const paso = (t) => { const dt = Math.min(50, t - (t0 || t)); t0 = t; vel = Math.min(0.075, vel + dt * 0.00018); m += vel * dt; sigue(svg, m); if (Math.floor(m / 15) !== q) { q = Math.floor(m / 15); cuarto(); } id = requestAnimationFrame(paso); };
  id = requestAnimationFrame(paso); return () => cancelAnimationFrame(id);
}
