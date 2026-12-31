/* Fasti dentro de tu página: <script src="https://fastihq.web.app/insertar.js" async></script>
   Cualquier enlace a la agenda se abre aquí mismo: el botón crece hasta ser la ventana y al cerrar vuelve a su sitio.
   Sin este archivo, o con Ctrl o el botón central, el enlace sigue siendo un enlace. */
(() => {
  const guion = document.currentScript, ORIGEN = new URL(guion.src).origin, SEL = `a[href^="${ORIGEN}/"]`;
  if (window.fasti || !window.HTMLDialogElement) return;
  /** Para abrirla desde un botón: fasti.abre('https://…/15min', boton) */
  window.fasti = { abre: (href, boton) => abre({ href }, boton) };
  const quieto = matchMedia('(prefers-reduced-motion: reduce)'), CLARO = '#f7f7f5', OSCURO = '#171210';
  let v = null; // la ventana: se conserva al cerrar, con lo que la persona llevaba escrito

  const raiz = () => document.documentElement;
  const idioma = () => (/^es/i.test(raiz().lang || navigator.language) ? 'es' : 'en');
  /** Claro u oscuro según el fondo real de la página, no según el sistema. */
  function tema() {
    const c = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    for (const n of [document.body, raiz()]) {
      c.clearRect(0, 0, 1, 1); c.fillStyle = getComputedStyle(n).backgroundColor; c.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = c.getImageData(0, 0, 1, 1).data; if (a > 127) return r * 0.3 + g * 0.59 + b * 0.11 < 110 ? 'oscuro' : 'claro';
    }
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro';
  }
  const ESTILO = `
    :host{all:initial}
    dialog{--curva:cubic-bezier(.32,.72,0,1);--x:max(24px,(100vw - 1080px)/2);--y:max(24px,(100dvh - 780px)/2);--r:28px;position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;overflow:hidden;background:var(--papel);color:var(--tinta);font:500 16px/1.4 system-ui,sans-serif;
      clip-path:inset(var(--y) var(--x) var(--y) var(--x) round var(--r));transition:clip-path .46s var(--curva),background-color .3s,transform .4s var(--curva),opacity .2s}
    dialog.sale{transition-duration:.34s,.3s,.3s,.2s}dialog.mano,dialog.mano::backdrop{transition:none}
    dialog::backdrop{background:#07090C;opacity:0;transition:opacity .34s}dialog.ab::backdrop{opacity:.62}
    .hoja{position:absolute;inset:var(--y) var(--x);opacity:0;transition:opacity .12s}.ab .hoja{opacity:1;transition:opacity .24s .12s}
    iframe{position:absolute;inset:0;width:100%;height:100%;border:0;opacity:0;transition:opacity .22s}.lista iframe{opacity:1}
    button{position:absolute;top:10px;right:14px;width:44px;height:44px;border:0;border-radius:50%;padding:0;display:grid;place-items:center;cursor:pointer;background:var(--suave);color:inherit;transition:transform .14s}button:active{transform:scale(.94)}
    button svg{width:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}:focus-visible{outline:3px solid var(--marca);outline-offset:2px}
    .espera{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:20px}.lista .espera{display:none}
    .espera svg{width:64px;opacity:0;fill:var(--marca);animation:ve .2s .4s forwards,late 1.4s .6s ease-in-out infinite}.espera a{color:inherit;visibility:hidden;text-underline-offset:4px;padding:12px}.ab .espera a{animation:ya 0s 7s forwards}
    .asa{display:none}@keyframes ve{to{opacity:1}}@keyframes ya{to{visibility:visible}}@keyframes late{50%{transform:scale(.9)}}
    @media(max-width:820px){dialog{--x:0px;--y:max(10px,env(safe-area-inset-top));--r:26px;clip-path:inset(var(--y) 0 0 0 round var(--r) var(--r) 0 0)}.hoja{inset:var(--y) 0 0}
      iframe{top:16px;height:calc(100% - 16px)}button{top:17px;right:12px}
      .asa{display:block;position:absolute;inset:0 150px auto 0;height:60px;touch-action:none;cursor:grab}.asa::after{content:"";position:absolute;top:8px;left:calc(50vw - 19px);width:38px;height:5px;border-radius:3px;background:currentColor;opacity:.28}}
    @media(prefers-reduced-motion:reduce){dialog{transition:opacity .15s}dialog:not(.ab){opacity:0}.espera svg{animation:ve .2s .4s forwards}}`;

  /** Crea la ventana sin enseñarla: al pasar el ratón o al primer toque ya está cargando. */
  function prepara(enlace) {
    const t = tema(), url = new URL(enlace.href), i = idioma(); url.searchParams.set('tema', t); url.searchParams.set('idioma', i);
    if (v?.url === url.href) return v; if (v?.d.open) return v; v?.caja.remove();
    const es = i === 'es', caja = document.createElement('div'), s = caja.attachShadow({ mode: 'open' }), o = t === 'oscuro';
    s.innerHTML = `<style>${ESTILO}</style><dialog aria-label="${es ? 'Agenda' : 'Booking'}"><div class="hoja"><div class="espera"><svg viewBox="0 0 100 100" aria-hidden="true"><path fill-rule="evenodd" d="M20 6h60a14 14 0 0 1 14 14v60a14 14 0 0 1-14 14H20A14 14 0 0 1 6 80V20A14 14 0 0 1 20 6zM31 24v55h17V60h26V46H48V39h46V24z"/></svg><a target="_blank" rel="noopener">${es ? 'Abrir la agenda en otra pestaña' : 'Open the calendar in a new tab'}</a></div><iframe allow="clipboard-write; autoplay" title="${es ? 'Elige una hora' : 'Pick a time'}"></iframe><div class="asa"></div><button type="button" aria-label="${es ? 'Cerrar' : 'Close'}"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15"/></svg></button></div></dialog>`;
    const d = s.querySelector('dialog'), marco = s.querySelector('iframe');
    for (const [k, x] of Object.entries({ papel: o ? OSCURO : CLARO, tinta: o ? '#f6eeec' : '#1c1210', suave: o ? '#2e2523' : '#e9e8e6', marca: o ? '#ff8f80' : '#a3201a' })) d.style.setProperty(`--${k}`, x);
    s.querySelector('a').href = enlace.href; marco.src = url.href;
    d.addEventListener('cancel', (e) => { e.preventDefault(); cierra(); }); d.addEventListener('close', () => d.open || limpia(d)); // el navegador también puede cerrarla solo
    d.addEventListener('click', (e) => { if (e.target === d) cierra(); }); s.querySelector('button').onclick = () => cierra();
    arrastra(s.querySelector('.asa'), d); document.body.append(caja);
    return (v = { url: url.href, caja, d, marco, boton: null });
  }

  const limpia = (d) => { d.classList.remove('sale', 'ab'); d.style.clipPath = d.style.backgroundColor = d.style.transform = ''; suelta(); };
  let previo = null;
  function sujeta() { const h = raiz(), ancho = innerWidth - h.clientWidth; previo = [h.style.overflow, h.style.paddingRight]; h.style.overflow = 'hidden'; if (ancho) h.style.paddingRight = `${ancho}px`; }
  function suelta() { if (previo) [raiz().style.overflow, raiz().style.paddingRight] = previo; previo = null; }

  /** El recorte con la forma del botón: de ahí sale la ventana y ahí vuelve. */
  function forma(b) {
    const r = b?.isConnected && b.getBoundingClientRect();
    if (!r || !r.width || r.bottom < 0 || r.top > innerHeight) return `inset(${innerHeight * 0.46}px ${innerWidth * 0.4}px round 28px)`;
    return `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round ${Math.min(parseFloat(getComputedStyle(b).borderTopLeftRadius) || 0, r.height / 2)}px)`;
  }
  const color = (b) => { const c = b?.isConnected ? getComputedStyle(b).backgroundColor : ''; return /, 0\)$|^transparent$|\/ 0\)$/.test(c) ? '' : c; };

  function abre(enlace, boton = enlace) {
    const { d, marco } = prepara(enlace); v.boton = boton; if (d.open && !d.classList.contains('sale')) return;
    if (!d.open) {
      if (!quieto.matches) { d.classList.add('mano'); d.style.clipPath = forma(boton); d.style.backgroundColor = color(boton); }
      d.showModal(); sujeta(); d.getBoundingClientRect(); d.classList.remove('mano');
    }
    d.classList.remove('sale'); d.classList.add('ab'); d.style.clipPath = d.style.backgroundColor = d.style.transform = '';
    marco.contentWindow?.postMessage('fasti:abierta', ORIGEN);
  }
  /** `abajo`: la hoja se soltó hacia abajo y sigue por donde iba el dedo. */
  function cierra(abajo) {
    const { d, boton } = v; if (!d.open || d.classList.contains('sale')) return;
    d.classList.add('sale'); d.classList.remove('ab');
    if (abajo) d.style.transform = 'translateY(100%)'; else if (!quieto.matches) { d.style.clipPath = forma(boton); d.style.backgroundColor = color(boton); }
    // Si se vuelve a abrir a mitad del cierre, «sale» ya no está y no se cierra.
    setTimeout(() => { if (d.classList.contains('sale')) { d.close(); limpia(d); } }, quieto.matches ? 150 : 340);
  }
  function arrastra(asa, d) {
    let y0 = 0, y = 0, t = 0, vel = 0, on = false;
    asa.addEventListener('pointerdown', (e) => { on = true; y0 = e.clientY; y = 0; vel = 0; t = e.timeStamp; asa.setPointerCapture(e.pointerId); d.classList.add('mano'); });
    asa.addEventListener('pointermove', (e) => { if (!on) return; const n = Math.max(0, e.clientY - y0); vel = (n - y) / Math.max(1, e.timeStamp - t); y = n; t = e.timeStamp; d.style.transform = `translateY(${y}px)`; });
    const fin = () => { if (!on) return; on = false; d.classList.remove('mano'); d.getBoundingClientRect(); if (y > 140 || vel > 0.5) cierra(true); else d.style.transform = ''; };
    asa.addEventListener('pointerup', fin); asa.addEventListener('pointercancel', () => { y = vel = 0; fin(); });
  }

  const enlaceDe = (e) => { const a = e.target.closest?.(SEL); return a && !new URL(a.href).pathname.startsWith('/panel') ? a : null; };
  addEventListener('message', (e) => { if (!v || e.origin !== ORIGEN || e.source !== v.marco.contentWindow) return; if (e.data === 'fasti:lista') v.d.classList.add('lista'); if (e.data === 'fasti:cerrar') cierra(); });
  document.addEventListener('click', (e) => { const a = !e.defaultPrevented && e.button === 0 && !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) && enlaceDe(e); if (a) { e.preventDefault(); abre(a); } });
  for (const k of ['pointerover', 'focusin']) document.addEventListener(k, (e) => { const a = enlaceDe(e); if (a) prepara(a); }, { passive: true });
  // Con la primera señal de que hay alguien en la página se va cargando sin estorbar: al pulsar ya está lista.
  // `data-agenda` en el <script> dice cuál cuando se abre desde botones y no desde enlaces.
  const SENAS = ['pointermove', 'touchstart', 'keydown', 'scroll'], calma = window.requestIdleCallback ?? ((f) => setTimeout(f, 300));
  const alguien = () => { for (const k of SENAS) removeEventListener(k, alguien); calma(() => { const a = guion.dataset.agenda ? { href: guion.dataset.agenda } : document.querySelector(SEL); if (a && !v) prepara(a); }); };
  if (!navigator.connection?.saveData) for (const k of SENAS) addEventListener(k, alguien, { passive: true });
})();
