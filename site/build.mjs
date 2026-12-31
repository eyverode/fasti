// Writes docs/ (English, and Spanish in es/) from the texts below: node site/build.mjs
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const root = new URL('..', import.meta.url), at = (p) => new URL(p, root), read = (p) => readFileSync(at(p), 'utf8');
const REPO = 'https://github.com/eyverode/fasti', SITE = 'https://eyver.top/fasti/', APP = 'https://fastihq.web.app', MCP = 'https://fasti.eyverode.workers.dev/mcp';
const LIVY = 'https://cts.perseids.org/read/latinLit/phi0914/phi001/perseus-eng3/9.46.1-10.1.5';
const Q = { cal: 'https://github.com/calcom/cal.diy/issues/16017', calendly: 'https://community.calendly.com/how-do-i-40/how-are-time-zone-issues-still-a-problem-for-a-scheduling-platform-6182', hn: 'https://news.ycombinator.com/item?id=42952100' };
const TRACKS = { en: 'English', zh: '简体中文', de: 'Deutsch', es: 'Español', fr: 'Français', ja: '日本語', ko: '한국어', pt: 'Português', ru: 'Русский' };

const T = {
  en: {
    desc: 'A free, open source booking page. People pick a time without an account, and any AI assistant can book it from a plain sentence.',
    skip: 'Skip to content', other: 'Español', otherHref: 'es/', film: 'Film', ai: 'Assistants', run: 'Run it', code: 'Code', book: 'Book a call', on: 'Sound is on. Turn it off', off: 'Sound is off. Turn it on',
    h1: 'The days you’re open.', ask: 'When?', tries: ['tomorrow at 3', 'Friday morning', 'next Tuesday at noon', 'the 31st of June'], first: 'tomorrow at 3', monday: 'Monday at 3',
    demo: 'Example calendar, open Monday to Friday. Fasti’s own code is reading what you type, here in your browser.',
    say: { free: 'It’s open.', slot: 'First opening in that stretch.', near: 'Not open then. Closest:', none: 'I’d rather ask than guess. Try a day and an hour.', far: 'That’s outside the next 60 days.', past: 'That moment has passed.' },
    zH: 'One time. Two clocks.', zP: 'Whoever books sees their hour and yours, one above the other, before they confirm. Drag the line and look for a time that’s daylight for both.', you: 'You', slide: 'Time of day', cities: 'The other person’s city',
    aH: 'Say it. It’s booked.', aP: ['Connect an assistant that speaks MCP and ask in your own words, in English or Spanish. The server works out the date, so the model doesn’t need to know what day it is.', 'If the hour is taken or the sentence is unclear, nothing gets booked. You get the closest openings instead.', 'The address below is my real calendar: anyone’s assistant can book fifteen minutes with me, with no account. Your own copy of Fasti gets its own.'],
    me: 'Book 15 minutes with eyverode on Monday at 10. I’m Ana, ana@example.com', copy: 'Copy', copied: 'Copied', others: 'Claude, ChatGPT and others: add a remote MCP connector with this address and no sign-in.', trans: 'Answer of the server, translated from Spanish.',
    fH: 'Three o’clock whose time?', fA: 'Film: a tangle of messages about the time of a call turns into one sentence and a booking in Fasti',
    rH: 'Why it works this way.', rP: 'Three people who had a bad day with a calendar.',
    said: [
      ['“This has happened a number of times recently and has resulted in numerous no-shows.”', 'animoller, on meetings saved at two different times in Cal.com', Q.cal, 'A booking is saved as one instant. Each person’s hour is worked out from it, and both are on screen the whole way through.'],
      ['“We’re now having to question booking times and confirm them manually, which defeats a significant part of the reason we use Calendly in the first place.”', 'Hayley63363, Calendly Community', Q.calendly, 'Whoever books keeps a private link to that booking. It always shows the current time in their zone and yours, and it’s where they move it or cancel it.'],
      ['“I tried scheduling an event in google calendar through gemini, and it got the date wrong, the time wrong, and the timezone wrong.”', 'SuperHeavy256, Hacker News', Q.hn, 'In Fasti the model passes your words along and ordinary code reads them. “Tuesday the 6th” gets no booking if the 6th is a Wednesday.'],
    ],
    nH: 'What it doesn’t do.', limits: ['It doesn’t read your Google Calendar. If you’re busy there, close that day in the panel. Your bookings do show up in your calendar, through a private feed.', 'It doesn’t email the person who books. They add the event to their calendar and keep the link.', 'One person per calendar: no teams, no round-robin, no payments.', 'It speaks English and Spanish, but the owner’s panel and the assistant’s answers are only in Spanish for now.'],
    iH: 'Yours, on free plans.', steps: ['Download the code. It has no dependencies; you need Node 24.', 'Run <code>npm start</code> and open <code>localhost:4180</code>.', 'Put your own project names in six files. The README lists them.', 'Deploy the page to Firebase and the bookings to Cloudflare.'],
    dl: 'Download Fasti', free: 'Free and open source, MIT. A small calendar fits in the free plans of both services.', src: 'See the code', self: 'README.md#run-your-own',
    wH: 'He published the list.', story: ['In early Rome you could only bring a case on certain days, the <i>dies fasti</i>. The priests knew which ones. Everyone else had to ask.', `In 304 BC Gnaeus Flavius, a clerk and the son of a freedman, <a href="${LIVY}">posted the calendar around the Forum</a> so that people could see for themselves when they could act.`, 'A booking page is the same favour. The F in the logo is the letter Romans put next to those days.'],
    by: 'Made by', font: 'Font: Albert Sans, OFL', credits: 'Credits', md: 'README.md#acknowledgements',
  },
  es: {
    desc: 'Una página de reservas gratis y de código abierto. La gente elige una hora sin cuenta, y cualquier asistente de IA la reserva a partir de una frase normal.',
    skip: 'Ir al contenido', other: 'English', otherHref: '../', film: 'Video', ai: 'Asistentes', run: 'Tu copia', code: 'Código', book: 'Reservar', on: 'El sonido está activado. Quitarlo', off: 'El sonido está quitado. Activarlo',
    h1: 'Los días que sí.', ask: '¿Cuándo?', tries: ['mañana a las 3', 'el viernes por la mañana', 'el martes al mediodía', 'el 31 de junio'], first: 'mañana a las 3', monday: 'el lunes a las 3',
    demo: 'Agenda de ejemplo, abierta de lunes a viernes. Lo que escribes lo lee el propio código de Fasti, aquí en tu navegador.',
    say: { free: 'Está libre.', slot: 'La primera hora libre de ese rato.', near: 'Ahí no. Lo más cercano:', none: 'Prefiero preguntar que adivinar. Prueba con un día y una hora.', far: 'Eso pasa de los próximos 60 días.', past: 'Ese momento ya pasó.' },
    zH: 'Una hora. Dos relojes.', zP: 'Quien reserva ve su hora y la tuya, una sobre otra, antes de confirmar. Arrastra la línea y busca una hora que sea de día para los dos.', you: 'Tú', slide: 'Hora del día', cities: 'Ciudad de la otra persona',
    aH: 'Lo dices y queda.', aP: ['Conecta un asistente que hable MCP y pídelo con tus palabras, en español o en inglés. La fecha la calcula el servidor, así que el modelo no necesita saber qué día es hoy.', 'Si la hora está ocupada o la frase no está clara, no se reserva nada. Te devuelve las horas libres más cercanas.', 'La dirección de abajo es mi agenda de verdad: el asistente de cualquiera puede reservar quince minutos conmigo, sin cuenta. Tu copia de Fasti tiene la suya.'],
    me: 'Agéndame 15 minutos con eyverode el lunes a las 10. Soy Ana, ana@example.com', copy: 'Copiar', copied: 'Copiado', others: 'Claude, ChatGPT y otros: añade un conector MCP remoto con esta dirección y sin autenticación.', trans: 'Respuesta del servidor.',
    fH: '¿Las tres de quién?', fA: 'Video en inglés con subtítulos: un enredo de mensajes sobre la hora de una llamada se convierte en una frase y una reserva en Fasti',
    rH: 'Por qué funciona así.', rP: 'Tres personas que tuvieron un mal día con una agenda. Traducido del inglés.',
    said: [
      ['«Ha pasado varias veces últimamente y ha acabado en muchas citas a las que nadie llegó.»', 'animoller, sobre reuniones guardadas a dos horas distintas en Cal.com', Q.cal, 'Una cita se guarda como un solo instante. La hora de cada persona sale de ahí, y las dos están en pantalla todo el tiempo.'],
      ['«Ahora tenemos que dudar de las horas reservadas y confirmarlas a mano, que es buena parte de la razón por la que usamos Calendly.»', 'Hayley63363, Calendly Community', Q.calendly, 'Quien reserva se queda con un enlace privado a su cita. Siempre enseña la hora actual en su zona y en la tuya, y desde ahí la mueve o la cancela.'],
      ['«Intenté agendar un evento en Google Calendar con Gemini y se equivocó de fecha, de hora y de zona horaria.»', 'SuperHeavy256, Hacker News', Q.hn, 'En Fasti el modelo pasa tus palabras y las lee código normal. «El martes 6» no reserva nada si el 6 cae en miércoles.'],
    ],
    nH: 'Lo que no hace.', limits: ['No lee tu Google Calendar. Si tienes algo allí, cierra ese día en el panel. Tus citas sí salen en tu calendario, con un enlace privado.', 'No le escribe a quien reserva. Esa persona añade la cita a su calendario y guarda el enlace.', 'Una persona por agenda: sin equipos, sin turnos y sin pagos.', 'Habla español e inglés, pero el panel del dueño y las respuestas al asistente están solo en español por ahora.'],
    iH: 'La tuya, en planes gratis.', steps: ['Descarga el código. No tiene dependencias; necesitas Node 24.', 'Ejecuta <code>npm start</code> y abre <code>localhost:4180</code>.', 'Pon los nombres de tus proyectos en seis archivos. El README los enumera.', 'Despliega la página en Firebase y las reservas en Cloudflare.'],
    dl: 'Descargar Fasti', free: 'Gratis y de código abierto, MIT. Una agenda pequeña cabe en los planes gratuitos de los dos servicios.', src: 'Ver el código', self: 'README-ES.md#tu-propia-copia',
    wH: 'Publicó la lista.', story: ['En la Roma antigua solo se podía llevar un asunto ante el juez ciertos días, los <i>dies fasti</i>. Los sacerdotes sabían cuáles. Los demás tenían que preguntar.', `En el 304 a. C. Cneo Flavio, escribano e hijo de un liberto, <a href="${LIVY}">colgó el calendario alrededor del Foro</a> para que cada uno viera cuándo podía actuar.`, 'Una página de reservas es el mismo favor. La F del logo es la letra que los romanos ponían junto a esos días.'],
    by: 'Hecho por', font: 'Letra: Albert Sans, OFL', credits: 'Créditos', md: 'README-ES.md#agradecimientos',
  },
};
// What the real server answered to the sentence in the page, asked on 31 December 2026 to a local copy
const ANSWER = { en: 'Booked: 15-minute call with eyverode, Monday, January 4, 2027, 10:00 AM (America/Bogota).\nTo move or cancel it: fastihq.web.app/c/…', es: 'Reservada: Llamada de 15 minutos con eyverode, lunes, 4 de enero de 2027, 10:00 a. m. (America/Bogota).\nPara cambiarla o cancelarla: fastihq.web.app/c/…' };
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
// Every part has a clean address: /fasti/film, never #film. A small page of the same name brings people here
const ROUTES = ['zones', 'assistants', 'film', 'reviews', 'limits', 'run', 'story'];
const CSP = `default-src 'none'; script-src 'self' ${APP}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; media-src 'self'; connect-src 'self'; frame-src ${APP}; base-uri 'none'; form-action 'none'`;
const F = 'M20 6h60a14 14 0 0 1 14 14v60a14 14 0 0 1-14 14H20A14 14 0 0 1 6 80V20A14 14 0 0 1 20 6zM31 24v55h17V60h26V46H48V39h46V24z';
const mark = (c = '') => `<svg class="mark ${c}" viewBox="0 0 100 100" aria-hidden="true"><path fill-rule="evenodd" d="${F}"/></svg>`;
const hand = (k, l) => `<path class="${k}" d="M-12 0L-6.5 ${-l}H6.5L12 0A12 12 0 0 1 -12 0Z"/>`;
const clock = (id) => `<svg class="clock" id="${id}" viewBox="0 0 200 200" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<path class="tick" d="M100 4V${i % 3 ? 11 : 18}" transform="rotate(${i * 30} 100 100)"/>`).join('')}<g transform="translate(100 100)"><g class="hands">${hand('h', 50)}${hand('m', 80)}<circle r="4.4"/></g></g></svg>`;
const copy = (t, text, small) => `<div class="copy"><code>${text}</code><button type="button" data-copy="${attr(small ?? text)}" data-done="${t.copied}">${t.copy}</button></div>`;

const page = (l, t, up) => `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<title>Fasti</title>
<meta name="description" content="${attr(t.desc)}">
<meta name="theme-color" content="#a3201a">
<meta property="og:title" content="Fasti"><meta property="og:description" content="${attr(t.desc)}"><meta property="og:image" content="${SITE}og.jpg"><meta property="og:url" content="${SITE}${l === 'es' ? 'es/' : ''}"><meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${SITE}${l === 'es' ? 'es/' : ''}"><link rel="alternate" hreflang="en" href="${SITE}"><link rel="alternate" hreflang="es" href="${SITE}es/">
<link rel="icon" href="${up}icon.svg"><link rel="apple-touch-icon" href="${up}icon-180.png"><link rel="preload" href="${up}albert-sans.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${up}style.css">
</head>
<body>
<a class="skip" href="zones" data-link>${t.skip}</a>
<header><nav>
<a class="name" href="./" data-link aria-label="Fasti">${mark()}<span>Fasti</span></a>
<a class="wide" href="film" data-link>${t.film}</a><a class="wide" href="assistants" data-link>${t.ai}</a><a class="wide" href="run" data-link>${t.run}</a>
<a href="${REPO}">${t.code} <b data-count></b></a>
<a href="${t.otherHref}" lang="${l === 'en' ? 'es' : 'en'}" aria-label="${t.other}">${l === 'en' ? 'ES' : 'EN'}</a>
<button type="button" id="mute" data-on="${t.on}" data-off="${t.off}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="o" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.3a8 8 0 0 1 0 11.4"/><path class="x" d="m16 9.5 5 5M21 9.5l-5 5"/></svg></button>
<a class="get" href="${APP}/15min">${t.book}</a></nav></header>
<main>
<section class="hero" id="hero" data-say="${attr(JSON.stringify(t.say))}">
  <div class="top"><div class="ask"><h1>${t.h1}</h1>
    <form id="ask"><label for="when">${t.ask}</label><input id="when" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="80" enterkeyhint="go" value="${attr(t.first)}" data-monday="${attr(t.monday)}"></form>
    <p id="answer" aria-live="polite"></p>
    <div class="tries">${t.tries.map((x) => `<button type="button">${x}</button>`).join('')}</div></div>
    <div class="dial">${clock('big')}</div></div>
  <div class="days" id="days" aria-hidden="true"></div>
  <p class="note">${t.demo}</p>
</section>
<section class="part night" data-route="zones"><div class="two"><h2>${t.zH}</h2><p class="say">${t.zP}</p></div>
  <div class="zones" id="zones" data-you="${t.you}"><figure>${clock('mine')}<figcaption><b></b><span></span></figcaption></figure><figure>${clock('theirs')}<figcaption><b></b><span></span></figcaption></figure></div>
  <div class="bands"><div class="band"><i></i></div><div class="band"><i></i></div><input type="range" id="slide" min="0" max="1425" step="15" value="900" aria-label="${t.slide}"></div>
  <div class="cities" role="group" aria-label="${t.cities}">${[['Bogotá', 'America/Bogota'], ['New York', 'America/New_York'], ['Madrid', 'Europe/Madrid'], ['Nairobi', 'Africa/Nairobi'], ['Mumbai', 'Asia/Kolkata'], ['Tokyo', 'Asia/Tokyo'], ['Sydney', 'Australia/Sydney']].map(([n, z]) => `<button type="button" data-zone="${z}" aria-pressed="${n === 'Tokyo'}">${l === 'es' ? { 'New York': 'Nueva York', Tokyo: 'Tokio', Sydney: 'Sídney', Mumbai: 'Bombay' }[n] ?? n : n}</button>`).join('')}</div>
</section>
<section class="part paper" data-route="assistants"><div class="two"><div><h2>${t.aH}</h2>${t.aP.map((p) => `<p class="say">${p}</p>`).join('')}</div>
  <div class="talk"><p class="me">${t.me}</p><div class="it">${mark()}<p>${ANSWER[l].replace('\n', '<br>')}</p></div><small>${t.trans}</small>
  ${copy(t, MCP)}${copy(t, 'claude mcp add --transport http fasti …/mcp', `claude mcp add --scope user --transport http fasti ${MCP}`)}<small>${t.others}</small></div></div></section>
<section class="part red" data-route="film"><h2>${t.fH}</h2><div class="film"><video data-sonido controls muted playsinline preload="none" poster="${up}film-en.jpg" src="${up}film-en.mp4" aria-label="${t.fA}">${existsSync(at('docs/film-en.en.vtt')) ? Object.entries(TRACKS).map(([k, n]) => `<track kind="subtitles" srclang="${k}" label="${n}" src="${up}film-en.${k}.vtt">`).join('') : ''}</video></div></section>
<section class="part paper" data-route="reviews"><div class="two"><h2>${t.rH}</h2><p class="say">${t.rP}</p></div><div class="said">${t.said.map(([q, who, url, a]) => `<figure><div><blockquote cite="${url}">${q}</blockquote><figcaption><a href="${url}">${who}</a></figcaption></div><p>${a}</p></figure>`).join('')}</div></section>
<section class="part night" data-route="limits"><div class="two"><h2>${t.nH}</h2><ul class="plain">${t.limits.map((x) => `<li>${x}</li>`).join('')}</ul></div></section>
<section class="part paper" data-route="run"><div class="two"><div><h2>${t.iH}</h2><div class="do"><a class="cta" href="${REPO}/releases/latest/download/fasti.zip">${t.dl}</a><a href="${REPO}/blob/main/${t.self}">${t.src}</a></div><p class="low">${t.free}</p></div><ol class="steps">${t.steps.map((x) => `<li><span>${x}</span></li>`).join('')}</ol></div></section>
<section class="part red story" data-route="story"><div class="two"><div><h2>${t.wH}</h2>${t.story.map((p) => `<p class="say">${p}</p>`).join('')}</div>${mark('huge')}</div></section>
</main>
<footer><span>${t.by} <a href="https://eyver.top/">eyverode</a></span><a href="${REPO}/blob/main/LICENSE">MIT</a><a href="${up}albert-sans-OFL.txt">${t.font}</a><a href="${REPO}/blob/main/${t.md}">${t.credits}</a></footer>
<script src="${up}autoplay.js" data-acento="#ffd3cd" data-icono="#ffffff" data-fondo="#171210" defer></script>
<script src="${APP}/insertar.js" data-agenda="${APP}/15min" async></script>
<script type="module" src="${up}page.js"></script>
</body>
</html>
`;

for (const d of ['es', 'app', 'son']) mkdirSync(at(`docs/${d}/`), { recursive: true });
writeFileSync(at('docs/index.html'), page('en', T.en, '')); writeFileSync(at('docs/es/index.html'), page('es', T.es, '../')); writeFileSync(at('docs/.nojekyll'), '');
for (const r of ROUTES) for (const dir of ['', 'es/']) writeFileSync(at(`docs/${dir}${r}.html`), `<!doctype html>
<html lang="${dir ? 'es' : 'en'}">
<meta charset="utf-8">
<title>Fasti</title>
<link rel="canonical" href="${SITE}${dir}">
<meta property="og:title" content="Fasti"><meta property="og:image" content="${SITE}og.jpg">
<script>try { sessionStorage.fastiRoute = '${r}' } catch {} location.replace('./')</script>
<noscript><meta http-equiv="refresh" content="0;url=./"></noscript>
</html>
`);
for (const f of ['page.js', 'style.css', 'autoplay.js', 'liquid-glass-LICENSE.txt']) copyFileSync(at('site/' + f), at('docs/' + f));
// The page runs Fasti's own files: how it reads a sentence, how it finds an opening, how it sounds
for (const f of ['cuando.mjs', 'horas.mjs']) copyFileSync(at('src/' + f), at('docs/app/' + f.replace('.mjs', '.js')));
writeFileSync(at('docs/app/cuando.js'), read('src/cuando.mjs').replace('./horas.mjs', './horas.js'));
writeFileSync(at('docs/app/sonido.js'), read('publico/sonido.js').replace('`/son/${n}.mp3`', 'new URL(`../son/${n}.mp3`, import.meta.url)').replaceAll("'sonido'", "'fastiSound'"));
copyFileSync(at('publico/vidrio.js'), at('docs/app/vidrio.js'));
for (const f of ['tic.mp3', 'madera.mp3', 'campana.mp3', 'LICENCIAS.txt']) copyFileSync(at('publico/son/' + f), at('docs/son/' + f));
for (const [a, b] of [['albert-sans.woff2', 'albert-sans.woff2'], ['OFL-albert-sans.txt', 'albert-sans-OFL.txt'], ['icono.svg', 'icon.svg'], ['icono-180.png', 'icon-180.png']]) copyFileSync(at('publico/' + a), at('docs/' + b));
