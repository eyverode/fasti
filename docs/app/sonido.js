/** Sonidos de un reloj de verdad: el tic de las agujas, la madera de la caja y la campana. Se cargan al estar la página en calma y solo suenan tras un gesto. */
const guardado = () => { try { return localStorage.getItem('fastiSound'); } catch { return null; } };
export let conSonido = guardado() !== 'no';
let ctx = null, salida = null, ultimo = 0; const listos = {};
async function carga(n) {
  try {
    const b = await new OfflineAudioContext(1, 1, 44100).decodeAudioData(await (await fetch(new URL(`../son/${n}.mp3`, import.meta.url))).arrayBuffer()), d = b.getChannelData(0);
    listos[n] = { b, de: Math.max(0, d.findIndex((x) => Math.abs(x) > 0.02)) / b.sampleRate }; // el MP3 trae un silencio delante: se salta para que suene en su cuadro
  } catch { /* sin sonido se reserva igual */ }
}
let pedidos = false; const pide = () => { if (!pedidos && conSonido) { pedidos = true; ['tic', 'madera', 'campana'].forEach(carga); } };
(window.requestIdleCallback ?? ((f) => setTimeout(f, 400)))(pide);
function despierta() {
  if (!conSonido || !window.AudioContext) return; pide();
  if (!ctx) { ctx = new AudioContext({ latencyHint: 'interactive' }); salida = ctx.createDynamicsCompressor(); salida.connect(ctx.destination); }
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
}
for (const k of ['pointerdown', 'pointerup', 'keydown']) addEventListener(k, despierta, { capture: true, passive: true });
/** `v` volumen, `tono` 1 = el original, `en` segundos de espera. */
export function suena(n, { v = 0.3, tono = 1, en = 0 } = {}) {
  const s = listos[n]; if (!conSonido || !ctx || !s) return;
  if (n === 'tic') { const t = performance.now(); if (!en && t - ultimo < 28) return; ultimo = t; }
  const f = ctx.createBufferSource(), g = ctx.createGain(); f.buffer = s.b; f.playbackRate.value = tono * (0.985 + Math.random() * 0.03); g.gain.value = v;
  f.connect(g).connect(salida); f.start(ctx.currentTime + en, s.de);
}
export function cambiaSonido() { conSonido = !conSonido; try { localStorage.setItem('fastiSound', conSonido ? 'si' : 'no'); } catch { /* dura lo que la visita */ } despierta(); if (conSonido) suena('madera'); return conSonido; }
