import { h, $, $$, api, sesion, fmt, diaEn, minutosDia, hora, ciudad, dialogo } from './comun.js';
import { svgGlass } from './vidrio.js';
import { LOGO, SIGNO, reloj, mueve } from './marca.js';
const app = $('#app'), DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const ERR = { apagada: 'Falta activar la API de Google Meet en el proyecto de Google Cloud. Si acabas de hacerlo, espera unos minutos.', meet: 'Google no dejó crear la sala. Vuelve a probar y acepta el permiso de Meet.', cuenta: 'Esa cuenta no es la de esta agenda.', ventana: 'El navegador cerró la ventana de Google. Permite las ventanas emergentes y vuelve a probar.', demasiados: 'Demasiados intentos. Espera un rato.', red: 'No hay conexión. No se ha guardado nada.', horario: 'Revisa las horas: van de menos a más, sin cruzarse, como 09:00.', direccion: 'La dirección lleva solo minúsculas, números y guiones, y no se repite.', enlace: 'El enlace debe empezar por https://', nombre: 'Falta un nombre.', sesion: 'Esa cuenta no es la de esta agenda.', minutos: 'La duración va de 5 a 480 minutos.', paso: 'El salto entre horas va de 5 a 480 minutos.', descanso: 'El descanso va de 0 a 240 minutos.', antelacion: 'El aviso previo va de 0 a 720 horas.', dias: 'Se puede abrir la agenda de 1 a 90 días.' };
const error = (x) => ERR[x.message] ?? 'Algo falló. Vuelve a probar.';
let p = null, sucio = false, mes = '';
const clon = (x) => structuredClone(x);

// Tu cuenta: Google por Firebase. El servidor comprueba el permiso en cada petición.
const FB = 'https://www.gstatic.com/firebasejs/12.10.0/firebase-', CONF = { apiKey: 'AIzaSyBE4gbmkTbatL-4lBxjGDS0lPXQQahI6r8', authDomain: 'fastihq.firebaseapp.com', projectId: 'fastihq', appId: '1:517171572300:web:9a3cb561ed681db0410ee9' };
let fb, auth;
async function cuenta() { const [a, m] = await Promise.all([import(`${FB}app.js`), import(`${FB}auth.js`)]); fb = m; auth = m.getAuth(a.initializeApp(CONF)); await auth.authStateReady(); sesion.token = () => auth.currentUser?.getIdToken(); }

// Una sala de Meet por tipo de cita. El permiso solo deja crear salas, y su token no se guarda ni sale de este navegador.
async function salas(tipos) {
  const g = new fb.GoogleAuthProvider(); g.addScope('https://www.googleapis.com/auth/meetings.space.created'); g.setCustomParameters({ login_hint: auth.currentUser.email });
  const t = fb.GoogleAuthProvider.credentialFromResult(await fb.reauthenticateWithPopup(auth.currentUser, g))?.accessToken;
  for (const x of tipos) { const r = await fetch('https://meet.googleapis.com/v2/spaces', { method: 'POST', headers: { authorization: `Bearer ${t}`, 'content-type': 'application/json' }, body: '{}', signal: AbortSignal.timeout(15000) }); const d = await r.json(); if (!r.ok) throw new Error(JSON.stringify(d).includes('SERVICE_DISABLED') ? 'apagada' : 'meet'); x.enlace = d.meetingUri; }
}

function entrar(msj = '') {
  app.className = 'entrar'; app.innerHTML = h`${SIGNO}<h1>Tu agenda</h1><p class="nota">Entra con la cuenta de Google de esta agenda.</p><p class="mal" role="alert">${msj}</p><div><button type="button" class="b"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 12.2c0-.7-.1-1.300-.2-2H12v3.900h5.400a4.600 4.600 0 0 1-2 3v2.500h3.200c1.900-1.700 3-4.300 3-7.400zM12 22c2.700 0 5-.9 6.600-2.400l-3.200-2.500c-.9.6-2 1-3.400 1-2.600 0-4.800-1.800-5.600-4.100H3.100v2.600A10 10 0 0 0 12 22zM6.400 14a6 6 0 0 1 0-3.900V7.500H3.100a10 10 0 0 0 0 9zM12 5.900c1.500 0 2.800.5 3.800 1.500l2.900-2.900A10 10 0 0 0 3.100 7.500L6.400 10c.8-2.300 3-4.100 5.600-4.100z"/></svg>Continuar con Google</button></div>`.html; app.removeAttribute('aria-busy'); $('.b').focus();
  $('.b').onclick = async () => {
    const dice = (m) => { const a = $('.entrar [role=alert]'); if (a) a.textContent = m; }; dice('');
    try { const g = new fb.GoogleAuthProvider(); g.setCustomParameters({ prompt: 'select_account' }); await fb.signInWithPopup(auth, g); await carga(); }
    catch (x) { if (x.code !== 'auth/cancelled-popup-request') dice(x.code === 'auth/popup-blocked' || x.code === 'auth/popup-closed-by-user' ? ERR.ventana : ERR.red); }
  };
}
async function carga() { try { p = await api('GET', '/api/panel'); mes ||= diaEn(Date.now(), p.ajustes.zona).slice(0, 7); app.className = ''; pinta(); } catch (x) { if (x.message === 'sesion') await fb.signOut(auth); entrar(error(x)); } }

function listaCitas() {
  const z = p.ajustes.zona, ahora = Date.now(), hoy = p.citas.filter((c) => c.fin > ahora);
  const una = (c) => h`<li><div><p class="h${c.estado === 'activa' ? '' : ' no'}">${hora(c.inicio, z, 'es')}</p><p class="nota">${fmt('es', z, { weekday: 'short', day: 'numeric', month: 'short' }).format(c.inicio)}</p></div>
    <div><p><b>${c.nombre}</b>, <a href="mailto:${c.correo}">${c.correo}</a></p><p class="nota">${c.titulo}${c.zona !== z && `. Allí son las ${hora(c.inicio, c.zona, 'es')} (${ciudad(c.zona)})`}</p>${c.nota && h`<p>${c.nota}</p>`}${p.avisos && !c.avisada && c.estado === 'activa' ? h`<p class="mal">El aviso por correo no salió.</p>` : ''}</div>
    ${c.estado === 'activa' ? h`<button type="button" class="b q" data-anula="${c.id}" aria-label="Cancelar la cita de ${c.nombre}">Cancelar</button>` : h`<span class="nota">Cancelada</span>`}</li>`;
  return hoy.length ? h`<ul class="citas">${hoy.map(una)}</ul>` : h`<p>Nadie ha reservado todavía. Comparte tu enlace y aparecerán aquí.</p>`;
}
function calendario() {
  const uno = new Date(`${mes}-01T00:00Z`), total = new Date(Date.UTC(uno.getUTCFullYear(), uno.getUTCMonth() + 1, 0)).getUTCDate(), hoy = diaEn(Date.now(), p.ajustes.zona);
  const mueve = (n) => new Date(Date.UTC(uno.getUTCFullYear(), uno.getUTCMonth() + n, 1)).toISOString().slice(0, 7), fl = (d, n, l, no) => h`<button type="button" class="fl" data-mes="${mueve(n)}" aria-label="${l}"${no ? h` disabled` : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></button>`;
  return h`<div class="mes"><h3>${fmt('es', 'UTC', { month: 'long', year: 'numeric' }).format(uno)}</h3><div class="fila">${fl('M15 5l-7 7 7 7', -1, 'Mes anterior', mes <= hoy.slice(0, 7))}${fl('M9 5l7 7-7 7', 1, 'Mes siguiente')}</div></div>
   <div class="dias">${['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d) => h`<span aria-hidden="true">${d}</span>`)}${Array.from({ length: (uno.getUTCDay() + 6) % 7 }, () => h`<i class="hueco"></i>`)}${Array.from({ length: total }, (_, i) => { const f = `${mes}-${String(i + 1).padStart(2, '0')}`, c = p.ajustes.bloqueos.includes(f); return h`<button type="button" data-cierra="${f}" class="${c && 'cer'}" aria-pressed="${String(c)}" aria-label="${c ? 'Abrir' : 'Cerrar'} el ${i + 1}"${f < hoy ? h` disabled` : ''}>${i + 1}</button>`; })}</div>`;
}
const semana = () => [1, 2, 3, 4, 5, 6, 0].map((d) => { const l = p.ajustes.horario[d] ?? []; return h`<div><b>${DIAS[d]}</b><div class="fila">${l.length ? '' : h`<span class="nota">Cerrado</span>`}${l.map((x, i) => h`<span class="tr"><input data-t="${d}.${i}.0" value="${x[0]}" inputmode="numeric" aria-label="${DIAS[d]}, desde"><span>a</span><input data-t="${d}.${i}.1" value="${x[1]}" inputmode="numeric" aria-label="${DIAS[d]}, hasta"><button type="button" class="fl" data-quita="${d}.${i}" aria-label="Quitar este tramo del ${DIAS[d]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></span>`)}<button type="button" class="enl" data-mas="${d}">Añadir horas</button></div></div>`; });
const num = (i, k, n, v) => h`<label>${n}<input data-n="${i}.${k}" inputmode="numeric" value="${v}"></label>`;
const tipo = (x, i) => h`<div class="tipo"><div class="dos"><label>Nombre<input data-x="${i}.nombre" maxlength="80" value="${x.nombre}"></label><label>Dirección<input data-x="${i}.id" maxlength="40" value="${x.id}" autocapitalize="none" spellcheck="false"></label></div>
  <label>Enlace de la llamada<small>Meet, Zoom o el que uses. Solo lo ve quien ya reservó.</small><input data-x="${i}.enlace" type="url" value="${x.enlace}" placeholder="https://"></label><div><button type="button" class="enl" data-meet="${i}">${x.enlace ? 'Cambiarlo por una sala nueva de Google Meet' : 'Crear sala de Google Meet'}</button></div>
  <label>Nombre en inglés<small>Opcional</small><input data-x="${i}.ingles" maxlength="80" value="${x.ingles ?? ''}"></label>
  <label>Descripción<textarea data-x="${i}.descripcion" maxlength="600">${x.descripcion}</textarea></label>
  <div class="tres">${num(i, 'minutos', 'Dura (min)', x.minutos)}${num(i, 'descanso', 'Descanso después (min)', x.descanso)}${num(i, 'antelacion', 'Aviso previo (horas)', x.antelacion / 60)}${num(i, 'dias', 'Abierta (días)', x.dias)}</div>
  <div class="fila"><a class="enl" href="/${x.id}" target="_blank">Ver la página</a><button type="button" class="enl" data-copia="${x.id}">Copiar enlace</button><button type="button" class="enl" data-activo="${i}">${x.activo ? 'Ocultar' : 'Volver a mostrar'}</button>${p.tipos.length > 1 && h`<button type="button" class="b q" data-borra="${i}">Eliminar</button>`}</div></div>`;
function pinta() {
  const y = scrollY, faltan = [!p.avisos && 'Los avisos por correo están sin conectar: mira aquí las citas nuevas.', p.tipos.some((x) => x.activo && !x.enlace) && h`<p>Falta el enlace de la llamada. Con Google Meet queda puesto en un paso.</p><button type="button" class="b" data-meet="">Conectar Google Meet</button>`, !Object.keys(p.ajustes.horario).length && 'No tienes ninguna hora abierta: nadie puede reservar.'].filter(Boolean);
  const sig = p.citas.find((c) => c.estado === 'activa' && c.fin > Date.now());
  app.innerHTML = h`<header class="cab">${LOGO}</header><nav class="nav" aria-label="Secciones"><a href="#citas">Citas</a><a href="#horario">Horario</a><a href="#tipos">Tipos</a><a href="#ia">IA</a></nav>
   <section id="citas"><div class="prox"><h1>${(() => { const n = p.citas.filter((c) => c.estado === 'activa' && c.fin > Date.now()).length; return n ? `${n} ${n === 1 ? 'cita' : 'citas'} por delante` : 'Agenda libre'; })()}</h1>${reloj()}</div>${faltan.length ? h`<ul class="aviso">${faltan.map((x) => h`<li>${x}</li>`)}</ul>` : ''}${listaCitas()}
    <div class="fila"><button type="button" class="b s" data-copia-cal>Copiar enlace para tu calendario</button><button type="button" class="enl" data-salir>Cerrar sesión</button></div><p class="nota">Con ese enlace, Google Calendar o Apple muestran tus citas. No lo compartas: lleva los datos de quien reserva.</p></section>
   <section id="horario"><h2>Horario</h2><div class="dos"><label>Cómo te ven<input data-j="nombre" maxlength="80" value="${p.ajustes.nombre}"></label><label>Tu zona horaria<input data-j="zona" value="${p.ajustes.zona}" list="zonas" autocapitalize="none" spellcheck="false"></label></div><div class="sem">${semana()}</div><h3>Días cerrados</h3><p class="nota">Toca un día para cerrarlo. Las citas que ya tenga siguen en pie.</p><div class="bloq">${calendario()}</div></section>
   <section id="tipos"><h2>Tipos de cita</h2>${p.tipos.map(tipo)}<div><button type="button" class="b s" data-nuevo>Añadir un tipo</button></div></section>
   <section id="ia"><h2>Agenda hablando</h2><p>Conecta Claude, ChatGPT o cualquier IA que admita MCP y escríbele como a una persona: «agéndame con Ana mañana a las 3».</p>
    <div class="bloque"><h3>Tu conexión</h3><p class="nota">Ve tus citas, reserva, cambia y cancela. Es como una contraseña: pégala solo en tus propias IA.</p><div class="fila"><button type="button" class="b" data-ia="url">Copiar dirección</button><button type="button" class="b s" data-ia="claude">Copiar orden para Claude Code</button><button type="button" class="b q" data-ia="nueva">Cambiar la dirección</button></div></div>
    <div class="bloque"><h3>La que puedes compartir</h3><p class="nota">Solo ve horas libres y reserva, igual que tu página.</p><div class="fila"><button type="button" class="b s" data-ia="publica">Copiar dirección pública</button></div></div></section>
   <div class="barra-g" ${sucio ? '' : h`hidden`}><span role="status">Cambios sin guardar</span><button type="button" class="b" data-guarda>Guardar</button></div>`.html;
  svgGlass($('.nav')); mueve($('.prox .rel'), sig ? minutosDia(sig.inicio, p.ajustes.zona) : 'visto'); app.removeAttribute('aria-busy'); scrollTo(0, y); marca();
}
const marca = () => { const s = $$('section'), a = s.findLast((x) => x.getBoundingClientRect().top < innerHeight * 0.4) ?? s[0]; $$('.nav a').forEach((x) => (x.hash === `#${a?.id}` ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'))); };
addEventListener('scroll', marca, { passive: true });
const cambia = (redibuja) => { sucio = true; if (redibuja) pinta(); else $('.barra-g').hidden = false; };
const comoHora = (s) => { const m = s.trim().match(/^(\d{1,2})[:.h]?(\d{2})?$/); return m ? `${m[1].padStart(2, '0')}:${m[2] ?? '00'}` : s; };
async function copia(b, texto) { try { await navigator.clipboard.writeText(texto); const v = b.textContent; b.textContent = 'Copiado'; setTimeout(() => (b.textContent = v), 1500); } catch { await dialogo(h`<h2>Copia el enlace</h2><input readonly value="${texto}">`, (d) => $('input', d).select()); } }

app.addEventListener('change', (ev) => {
  const { t, x, n, j } = ev.target.dataset, v = ev.target.value;
  if (t) { const [d, i, k] = t.split('.'); p.ajustes.horario[d][i][k] = ev.target.value = comoHora(v); }
  if (x) { const [i, k] = x.split('.'); p.tipos[i][k] = v.trim(); }
  if (n) { const [i, k] = n.split('.'), y = Number(v.replace(',', '.')); p.tipos[i][k] = k === 'antelacion' ? Math.round(y * 60) : y; if (k === 'minutos') p.tipos[i].paso = y; }
  if (j) p.ajustes[j] = v.trim();
});
app.addEventListener('input', (ev) => { if (Object.keys(ev.target.dataset).length) cambia(); });
app.addEventListener('click', async (ev) => {
  const b = ev.target.closest('button'); if (!b || !p) return; const d = b.dataset;
  if (d.mas) { const l = (p.ajustes.horario[d.mas] ??= []); l.push(l.length ? [l.at(-1)[1], '24:00'] : ['09:00', '17:00']); cambia(true); }
  if (d.quita) { const [k, i] = d.quita.split('.'); p.ajustes.horario[k].splice(i, 1); if (!p.ajustes.horario[k].length) delete p.ajustes.horario[k]; cambia(true); }
  if (d.cierra) { const l = p.ajustes.bloqueos; p.ajustes.bloqueos = l.includes(d.cierra) ? l.filter((x) => x !== d.cierra) : [...l, d.cierra]; cambia(true); $(`[data-cierra="${d.cierra}"]`).focus({ preventScroll: true }); }
  if (d.mes) { mes = d.mes; pinta(); }
  if (d.activo) { p.tipos[d.activo].activo = !p.tipos[d.activo].activo; cambia(true); }
  if (d.borra) { p.tipos.splice(d.borra, 1); cambia(true); }
  if ('nuevo' in d) { let n = 30; while (p.tipos.some((x) => x.id === `${n}min`)) n += 15; p.tipos.push({ ...clon(p.tipos[0]), id: `${n}min`, nombre: `Llamada de ${n} minutos`, ingles: `${n}-minute call`, descripcion: '', minutos: n, paso: n, activo: true }); cambia(true); }
  if ('meet' in d) {
    b.disabled = true; const limpio = !sucio;
    try { await salas(d.meet ? [p.tipos[d.meet]] : p.tipos.filter((x) => x.activo && !x.enlace)); if (limpio) p.tipos = (await api('PUT', '/api/panel/tipos', { tipos: p.tipos })).tipos; else sucio = true; pinta(); }
    catch (x) { b.disabled = false; if (x.code !== 'auth/cancelled-popup-request') dialogo(h`<h2>${/^auth\/popup/.test(x.code) ? ERR.ventana : x.code ? ERR.meet : error(x)}</h2><button type="button" class="b" data-v="">Cerrar</button>`); }
  }
  if (d.copia) copia(b, `${location.origin}/${d.copia}`);
  if (d.ia === 'url') copia(b, p.ia);
  if (d.ia === 'publica') copia(b, p.ia.replace(/\/[0-9a-f]+$/, ''));
  if (d.ia === 'claude') copia(b, `claude mcp add --scope user --transport http fasti ${p.ia}`);
  if (d.ia === 'nueva') { if (await dialogo(h`<h2>¿Cambiar la dirección?</h2><p>Las IA que ya conectaste dejan de entrar hasta que pegues la nueva.</p><div class="fila"><button type="button" class="b" data-v="no" autofocus>Dejarla</button><button type="button" class="b q" data-v="si">Sí, cambiarla</button></div>`) !== 'si') return; try { p.ia = (await api('POST', '/api/panel/ia')).ia; const v = b.textContent; b.textContent = 'Cambiada'; setTimeout(() => (b.textContent = v), 1500); } catch (x) { dialogo(h`<h2>${error(x)}</h2><button type="button" class="b" data-v="">Cerrar</button>`); } }
  if ('copiaCal' in d) copia(b, p.calendario);
  if ('salir' in d) { p = null; await fb.signOut(auth); entrar(); }
  if (d.anula) { const c = p.citas.find((x) => x.id === d.anula); if (await dialogo(h`<h2>¿Cancelar la cita de ${c.nombre}?</h2><p>La página no le avisa: escríbele a ${c.correo}.</p><div class="fila"><button type="button" class="b" data-v="no" autofocus>Conservarla</button><button type="button" class="b q" data-v="si">Sí, cancelar</button></div>`) !== 'si') return; try { await api('DELETE', `/api/panel/citas/${c.id}`); c.estado = 'cancelada'; pinta(); } catch (x) { dialogo(h`<h2>${error(x)}</h2><button type="button" class="b" data-v="">Cerrar</button>`); } }
  if ('guarda' in d) { b.disabled = true; try { p.ajustes = await api('PUT', '/api/panel/ajustes', p.ajustes); p.tipos = (await api('PUT', '/api/panel/tipos', { tipos: p.tipos })).tipos; sucio = false; pinta(); } catch (x) { b.disabled = false; if (x.message === 'sesion') return entrar('La sesión terminó. Entra otra vez.'); $('.barra-g span').textContent = x.message === 'zona' ? 'Esa zona horaria no existe. Ejemplo: America/Bogota.' : error(x); } }
});
addEventListener('beforeunload', (ev) => { if (sucio) ev.preventDefault(); });
try { await cuenta(); if (auth.currentUser) await carga(); else entrar(); } catch { app.innerHTML = h`<p class="mal">${ERR.red}</p>`.html; app.removeAttribute('aria-busy'); }
