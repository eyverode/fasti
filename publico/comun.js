/** Escapa todo lo interpolado; `crudo` marca lo que ya es HTML propio. */
const ENT = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const pone = (v) => (v == null || v === false ? '' : Array.isArray(v) ? v.map(pone).join('') : v.html !== undefined ? v.html : String(v).replace(/[&<>"']/g, (c) => ENT[c]));
export const h = (t, ...v) => ({ html: t.reduce((a, s, i) => a + pone(v[i - 1]) + s) });
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const API = window.API;
/** `sesion.token`: la pone el panel; da el permiso vigente del dueño. */
export const sesion = { token: null };
export async function api(metodo, ruta, datos) {
  let r; try { const t = await sesion.token?.(); r = await fetch(API + ruta, { method: metodo, headers: { ...(datos && { 'content-type': 'application/json' }), ...(t && { authorization: `Bearer ${t}` }) }, body: datos && JSON.stringify(datos), signal: AbortSignal.timeout(15000) }); } catch { throw new Error('red'); }
  const d = await r.json().catch(() => ({ error: 'interno' })); if (!r.ok) throw new Error(d.error); return d;
}
const cache = new Map();
export const fmt = (idioma, zona, o) => { const k = idioma + zona + JSON.stringify(o); if (!cache.has(k)) cache.set(k, new Intl.DateTimeFormat(idioma, { timeZone: zona, ...o })); return cache.get(k); };
export const diaEn = (ms, zona) => fmt('en-CA', zona, { year: 'numeric', month: '2-digit', day: '2-digit' }).format(ms);
export const minutosDia = (ms, z) => { const p = Object.fromEntries(fmt('en-GB', z, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(ms).map((x) => [x.type, +x.value])); return p.hour * 60 + p.minute; };
export const hora = (ms, zona, idioma) => fmt(idioma, zona, { hour: 'numeric', minute: '2-digit' }).format(ms);
export const ciudad = (z) => z.split('/').pop().replace(/_/g, ' ');
/** Diálogo propio: devuelve el valor del botón pulsado, o '' al cerrar. */
export function dialogo(contenido, alAbrir) {
  const d = document.createElement('dialog'); d.innerHTML = contenido.html; document.body.append(d);
  d.addEventListener('click', (e) => { if (e.target === d) d.close(''); const b = e.target.closest('[data-v]'); if (b) d.close(b.dataset.v); });
  d.showModal(); alAbrir?.(d);
  return new Promise((ok) => d.addEventListener('close', () => { ok(d.returnValue); d.remove(); }));
}
