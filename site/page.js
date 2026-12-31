import { entiende } from './app/cuando.js';
import { huecos, DIA } from './app/horas.js';
import { suena, cambiaSonido, conSonido } from './app/sonido.js';
import { svgGlass } from './app/vidrio.js';

const $ = (s) => document.querySelector(s), all = (s) => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)'), lang = document.documentElement.lang;
svgGlass($('header nav'), { refract: 12 });

/* ---- Clean addresses: /fasti/film, and going back works ---- */
const go = (route, behavior = calm.matches ? 'auto' : 'smooth') => {
  const to = document.querySelector(`[data-route="${CSS.escape(route)}"]`);
  if (!to) return scrollTo({ top: 0, behavior });
  to.tabIndex = -1; to.scrollIntoView({ behavior }); to.focus({ preventScroll: true });
};
for (const a of all('[data-link]')) a.onclick = (e) => {
  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault(); if (a.href !== location.href) history.pushState(null, '', a.href); go(a.getAttribute('href'));
};
onpopstate = () => go(location.pathname.split('/').pop());
let from = ''; try { from = sessionStorage.fastiRoute || ''; sessionStorage.removeItem('fastiRoute'); } catch { /* starts at the top */ }
if (from && document.querySelector(`[data-route="${CSS.escape(from)}"]`)) { history.replaceState(null, '', from); go(from, 'instant'); }
// GitHub stars, from a file on this same domain: the page asks nobody else
if (location.hostname === 'eyver.top') fetch('/stars.json').then((r) => r.json()).then(({ fasti: n }) => { if (n > 0) $('[data-count]').textContent = '★ ' + n; }).catch(() => {});

/* ---- Sound ---- */
const mute = $('#mute'), says = (on) => { mute.setAttribute('aria-pressed', String(!on)); mute.setAttribute('aria-label', on ? mute.dataset.on : mute.dataset.off); };
says(conSonido); mute.onclick = () => says(cambiaSonido());
document.addEventListener('click', (e) => { if (e.target.closest('a, button:not(#mute)')) suena('madera', { v: .22 }); });

/* ---- Clocks: the hands always take the short way round ---- */
const near = (a, b) => a + ((((b - a) % 360) + 540) % 360) - 180;
function clock(svg) {
  const h = svg.querySelector('.h'), m = svg.querySelector('.m'), at = [-32, 32];
  const put = (a, b) => { at[0] = near(at[0], a); at[1] = near(at[1], b); h.style.transform = `rotate(${at[0]}deg)`; m.style.transform = `rotate(${at[1]}deg)`; };
  put(-32, 32); svg.classList.add('check');
  return { time(min) { svg.classList.remove('check'); put(min / 2, min * 6); }, check() { svg.classList.add('check'); put(-32, 32); } };
}

/* ---- Hero: the sentence is read by Fasti's own code and lands on a day ---- */
const hero = $('#hero'), say = JSON.parse(hero.dataset.say), when = $('#when'), answer = $('#answer'), days = $('#days'), big = clock($('#big'));
const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC', f = (o, z = zone) => new Intl.DateTimeFormat(navigator.language.startsWith(lang) ? navigator.language : lang, { timeZone: z, ...o });
const dayOf = (ms) => new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(ms), minutes = (ms, z) => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: z, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(ms).map((x) => [x.type, +x.value])); return p.hour * 60 + p.minute; };
const RULE = { tipo: { minutos: 15, paso: 15, descanso: 0, antelacion: 60, dias: 60 }, zona: zone, bloqueos: [], horario: Object.fromEntries([1, 2, 3, 4, 5].map((d) => [d, [['09:00', '12:00'], ['13:00', '17:00']]])), ocupadas: [] };
let week = null, chosen = '', open = [];
function paint(first) {
  const today = dayOf(Date.now()), free = new Set(open.map(dayOf)), moved = week !== first; week = first;
  if (moved) days.innerHTML = Array.from({ length: 21 }, (_, i) => { const ms = first + i * DIA, d = new Date(ms).toISOString().slice(0, 10), n = +d.slice(8); return `<div class="day${free.has(d) ? ' open' : ''}${d < today ? ' gone' : ''}" data-day="${d}" style="--i:${i}"><small>${i < 7 || n === 1 ? f(i < 7 && n !== 1 ? { weekday: 'short' } : { month: 'short' }, 'UTC').format(ms) : ''}</small><b>${n}</b><span></span></div>`; }).join('');
  for (const x of days.children) { const on = x.dataset.day === chosen; x.classList.toggle('on', on); if (!on) x.lastElementChild.textContent = ''; }
}
const monday = (d) => Date.parse(d) - ((new Date(d).getUTCDay() + 6) % 7) * DIA;
function read(loud) {
  const now = Date.now(), q = entiende(when.value, zone, now); open = huecos({ ...RULE, ahora: now });
  let at = null, text;
  if (!q) text = say.none;
  else if (q.exactas) {
    at = q.exactas.find((x) => open.includes(x)); text = say.free;
    if (!at) { const want = q.exactas[0]; if (want < now) text = say.past; else if (want > now + 60 * DIA) text = say.far; else { at = open.reduce((a, b) => (Math.abs(b - want) < Math.abs(a - want) ? b : a)); text = say.near; } }
  } else { at = open.find((x) => x >= q.desde && x < q.hasta); text = say.slot; if (!at) { at = open.find((x) => x >= q.desde) ?? null; text = at ? say.near : say.far; } }
  chosen = at ? dayOf(at) : ''; const base = monday(dayOf(now)), target = at ? monday(chosen) : base;
  paint(target < base + 21 * DIA ? base : target); hero.classList.toggle('lost', !at);
  if (at) {
    const hour = f({ hour: 'numeric', minute: '2-digit' }).format(at), long = f({ weekday: 'long', day: 'numeric', month: 'long' }).format(at);
    answer.innerHTML = text === say.near ? '<span></span> <b></b>' : '<b></b> <span></span>'; $('#answer b').textContent = `${long[0].toUpperCase()}${long.slice(1)}, ${hour}`; $('#answer span').textContent = text;
    const cell = days.querySelector('.on span'); if (cell) cell.textContent = innerWidth < 900 ? hour.replace(/\s*[ap]\.?\s*m\.?/i, '') : hour; big.time(minutes(at, zone));
  } else { answer.innerHTML = '<b></b>'; answer.firstChild.textContent = text; big.check(); $('#big').classList.remove('check'); }
  if (loud) suena(at && text !== say.near ? 'campana' : 'madera', { v: at ? .16 : .3 });
}
let wait = 0;
when.oninput = () => { suena('tic', { v: .2 }); clearTimeout(wait); wait = setTimeout(() => read(true), 380); };
$('#ask').onsubmit = (e) => { e.preventDefault(); clearTimeout(wait); read(true); };
let typing = 0;
for (const b of all('.tries button')) b.onclick = () => {
  clearInterval(typing); clearTimeout(wait); const s = b.textContent; if (calm.matches) { when.value = s; return read(true); }
  let i = 0; when.value = ''; typing = setInterval(() => { when.value = s.slice(0, ++i); suena('tic', { v: .14, tono: 1.1 }); if (i >= s.length) { clearInterval(typing); read(true); } }, 34);
};
// Tomorrow may be a closed day: open with a sentence that lands
read(false); if ($('#answer span')?.textContent !== say.free) { when.value = when.dataset.monday; read(false); }

/* ---- Two clocks ---- */
const box = $('#zones'), mine = clock($('#mine')), theirs = clock($('#theirs')), caps = all('#zones figcaption'), slide = $('#slide'), bands = all('.band');
let other = 'Asia/Tokyo';
if (zone === other) { other = 'Europe/Madrid'; for (const b of all('.cities button')) b.setAttribute('aria-pressed', String(b.dataset.zone === other)); }
const start = () => { const now = Date.now(); return now - minutes(now, zone) * 6e4 - (now % 6e4); };
function zones() {
  const ms = start() + slide.value * 6e4, name = (z) => (all('.cities button').find((b) => b.dataset.zone === z)?.textContent) ?? z.split('/').pop().replaceAll('_', ' ');
  [[mine, zone, `${box.dataset.you}, ${name(zone)}`], [theirs, other, name(other)]].forEach(([c, z, who], i) => {
    const m = minutes(ms, z); c.time(m); const [b, s] = caps[i].children; b.textContent = f({ hour: 'numeric', minute: '2-digit' }, z).format(ms); s.textContent = `${who}. ${f({ weekday: 'long' }, z).format(ms)}`;
    bands[i].style.setProperty('--shift', (m - slide.value) / 1440); b.closest('figure').classList.toggle('dark', m < 420 || m >= 1260);
  });
  slide.setAttribute('aria-valuetext', `${caps[0].textContent}; ${caps[1].textContent}`); slide.parentElement.style.setProperty('--x', slide.value / 1440);
}
slide.oninput = () => { suena('tic', { v: .24 }); zones(); };
for (const b of all('.cities button')) b.onclick = () => { other = b.dataset.zone; for (const x of all('.cities button')) x.setAttribute('aria-pressed', String(x === b)); zones(); };
zones();

/* ---- Copy ---- */
for (const b of all('[data-copy]')) b.onclick = async () => { const was = b.textContent; try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = b.dataset.done; suena('campana', { v: .14 }); setTimeout(() => { b.textContent = was; }, 1600); } catch { getSelection().selectAllChildren(b.previousElementSibling); } };

/* ---- The conversation arrives when you do ---- */
const talk = $('.talk'); if (!calm.matches) { talk.classList.add('wait'); new IntersectionObserver(([e], o) => { if (e.isIntersecting) { talk.classList.remove('wait'); o.disconnect(); } }, { threshold: .35 }).observe(talk); }
