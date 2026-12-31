// «mañana a las 3 y media», «el lunes por la tarde», «5 de enero 10am», «lo antes posible», «next friday at noon», 2027-01-05T10:00
import { aUtc, fechaEn, DIA, MIN } from './horas.mjs';
const SEM = [['domingo', 'sunday', 'sun'], ['lunes', 'monday', 'mon'], ['martes', 'tuesday', 'tue'], ['miercoles', 'wednesday', 'wed'], ['jueves', 'thursday', 'thu'], ['viernes', 'friday', 'fri'], ['sabado', 'saturday', 'sat']];
const MES = [['enero', 'january', 'jan'], ['febrero', 'february', 'feb'], ['marzo', 'march', 'mar'], ['abril', 'april', 'apr'], ['mayo', 'may'], ['junio', 'june', 'jun'], ['julio', 'july', 'jul'], ['agosto', 'august', 'aug'], ['septiembre', 'setiembre', 'september', 'sep', 'sept'], ['octubre', 'october', 'oct'], ['noviembre', 'november', 'nov'], ['diciembre', 'december', 'dec']];
const NUM = { una: 1, one: 1, dos: 2, two: 2, tres: 3, three: 3, cuatro: 4, four: 4, cinco: 5, five: 5, seis: 6, six: 6, siete: 7, seven: 7, ocho: 8, eight: 8, nueve: 9, nine: 9, diez: 10, ten: 10, once: 11, eleven: 11, doce: 12, twelve: 12 };
const MESES = MES.flat().join('|'), cual = (tabla, x) => tabla.findIndex((l) => l.includes(x));
const PARTES = { manana: [0, 12], tarde: [12, 19], noche: [18, 24] };
const HORA = String.raw`(\d{1,2})(?:[:.](\d{2})|\s*h(\d{2})?)?\s*(y media|y cuarto|menos cuarto)?\s*(am|pm)?`;

/**
 * Texto → { exactas: [ms] } (una hora concreta; la primera es la lectura más natural), { desde, hasta } (un rato: vale cualquier hueco dentro), o null si no está claro.
 * Prefiere no entender a entender mal: con dudas devuelve null y quien pregunta manda la fecha en ISO.
 */
export function entiende(texto, zona, ahora = Date.now()) {
  let s = ` ${String(texto ?? '').slice(0, 200).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/([ap])\.?\s?m\b\.?/g, '$1m').replace(/[,;¿?¡!]/g, ' ').replace(/\s+/g, ' ').trim()} `;
  const iso = s.trim().match(/^(\d{4}-\d\d-\d\d)[t ](\d\d:\d\d)(?::\d\d(?:\.\d+)?)?\s?(z|[+-]\d\d:?\d\d)?$/);
  if (iso) { const t = iso[3] ? Date.parse(`${iso[1]}T${iso[2]}:00${iso[3].toUpperCase()}`) : aUtc(iso[1], iso[2], zona); return Number.isNaN(t) ? null : { exactas: [t] }; }
  if (/ (no|not|menos el|excepto|salvo|except|o el|o la|or) /.test(s)) return null;

  const hoy = Date.parse(fechaEn(ahora, zona)), dia = (n) => new Date(hoy + n * DIA).toISOString().slice(0, 10), saca = (re) => { const m = s.match(re); if (m) s = s.replace(re, ' '); return m; };
  // «half past 3» y «quarter to 4» se leen como «at 3 y media» y «at 4 menos cuarto».
  s = s.replace(/ (?:at )?(?:a )?(half past|quarter (?:past|after|to)) (\w+)(?= )/g, (_, x, n) => ` at ${n} ${{ half: 'y media', to: 'menos cuarto' }[x === 'half past' ? 'half' : x.slice(8)] ?? 'y cuarto'}`).replace(/ (after|from|before|between|and|to) at /g, ' $1 ');
  for (const [p, n] of Object.entries(NUM)) s = s.replace(new RegExp(` ${p}(?= )`, 'g'), (m, i) => (n > 1 || / (a la|at)$/.test(s.slice(0, i)) ? ` ${n}` : m));
  if (saca(/ (lo antes posible|lo mas pronto posible|cuanto antes|la primera hora libre|primer hueco|primer cupo|proximo cupo|as soon as possible|asap|earliest|first available) /) && !s.trim()) return { desde: ahora, hasta: ahora + 90 * DIA };
  const lapso = saca(/ (?:en|dentro de|in) (\d{1,3}) (minutos?|min|horas?|hours?|minutes?) /);
  if (lapso) return s.trim() ? null : { desde: ahora + lapso[1] * (/^[hH]/.test(lapso[2]) ? 60 : 1) * MIN, hasta: ahora + 7 * DIA };

  // El rato del día va antes que el día: «mañana por la mañana».
  let parte = saca(/ (?:(?:en|por|de|a|esta|in the|this) (?:la )?)(manana|tarde|noche|morning|afternoon|evening)(?= )/)?.[1] ?? saca(/ (morning|afternoon|evening)(?= )/)?.[1] ?? (saca(/ tonight(?= )/) && 'esta noche'), deHoy = parte === 'esta noche';
  const conEsta = /\besta (manana|tarde|noche)\b|\bthis (morning|afternoon|evening)\b/.test(String(texto).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase());
  parte = { morning: 'manana', afternoon: 'tarde', evening: 'noche', 'esta noche': 'noche' }[parte] ?? parte; deHoy ||= conEsta;

  let fecha = null, semana = null, m;
  if ((m = saca(/ (\d{4}-\d\d-\d\d)(?= )/))) fecha = m[1];
  else if (saca(/ (pasado manana|day after tomorrow)(?= )/)) fecha = dia(2);
  else if (saca(/ (manana|tomorrow)(?= )/)) fecha = dia(1);
  else if (saca(/ (hoy|today)(?= )/) || deHoy) fecha = dia(0);
  else if ((m = saca(/ (?:en|dentro de|in) (\d{1,2}) (?:dias?|days?)(?= )/))) fecha = dia(+m[1]);
  else {
    const otra = saca(/ (?:de )?(?:la )?(proxima semana|semana que viene|semana proxima|next week)(?= )/), ds = s.match(new RegExp(` (${SEM.flat().join('|')})(?= )`, 'g')) ?? [];
    if (ds.length > 1) return null;
    const lunes = 7 - ((new Date(hoy).getUTCDay() + 6) % 7), d = ds.length ? cual(SEM, ds[0].trim()) : -1; if (ds.length) s = s.replace(ds[0], ' el'); // «martes 5» → «el 5»
    const conMes = saca(new RegExp(` (?:dia )?(\\d{1,2})(?:st|nd|rd|th)?(?: de| of)? (${MESES})(?:(?: de| del)? (\\d{4}))?(?= )`)) ?? (() => { const x = saca(new RegExp(` (${MESES}) (\\d{1,2})(?:st|nd|rd|th)?(?: (\\d{4}))?(?= )`)); return x && [x[0], x[2], x[1], x[3]]; })();
    const suelto = !conMes && saca(/ (?:el|dia|the) (?:dia )?(\d{1,2})(?:st|nd|rd|th)?(?= )(?! ?(?:am|pm|:))/), a0 = +dia(0).slice(0, 4), m0 = +dia(0).slice(5, 7);
    const arma = (a, mm, dd) => { const f = `${a}-${String(mm).padStart(2, '0')}-${String(dd).padStart(2, '0')}`, t = Date.parse(f); return !Number.isNaN(t) && new Date(t).toISOString().slice(0, 10) === f ? f : null; };
    if (conMes) { const mm = cual(MES, conMes[2]) + 1, a = +(conMes[3] ?? a0); fecha = arma(a, mm, conMes[1]); if (fecha && !conMes[3] && fecha < dia(0)) fecha = arma(a + 1, mm, conMes[1]); if (!fecha) return null; }
    else if (suelto) { for (let i = 0; i < 12 && !(fecha >= dia(0) && fecha); i++) fecha = arma(a0 + Math.floor((m0 - 1 + i) / 12), ((m0 - 1 + i) % 12) + 1, suelto[1]); if (!fecha) return null; }
    else if (d >= 0) { const n = (d - new Date(hoy).getUTCDay() + 7) % 7 || 7; fecha = dia(otra ? lunes + ((d + 6) % 7) : n); }
    else if (otra) semana = [dia(lunes), dia(lunes + 6)];
    if (d >= 0 && (conMes || suelto) && new Date(fecha).getUTCDay() !== d) return null; // «martes 5» y el 5 es lunes: mejor preguntar
  }

  const horas = (h, min, extra, mer) => {
    h = +h; min = +(min || 0); if (extra) { min = extra === 'y media' ? 30 : extra === 'y cuarto' ? 15 : 45; if (extra === 'menos cuarto') h -= 1; }
    if (h > 23 || min > 59 || (mer && (h < 1 || h > 12))) return null;
    const alta = h < 12 ? h + 12 : h, baja = h === 12 ? 0 : h;
    const l = mer === 'am' ? [baja] : mer === 'pm' ? [alta] : parte === 'manana' ? [h] : parte ? [h === 12 && parte === 'noche' ? 0 : alta] : h === 0 || h > 12 ? [h] : h < 7 ? [alta, h] : h === 12 ? [12] : [h, alta];
    return l.map((x) => x * 60 + min);
  };
  const resto = () => s.replace(/ (el|la|on|para|de|the)(?= )/g, '').trim();
  const enDia = (f, minutos) => aUtc(f, `${String(Math.floor(minutos / 60)).padStart(2, '0')}:${String(minutos % 60).padStart(2, '0')}`, zona);
  const rato = (de, a) => {
    const f = fecha ?? (semana ? null : enDia(dia(0), a) > ahora ? dia(0) : dia(1));
    return f ? { desde: enDia(f, de), hasta: enDia(f, a) } : null;
  };
  if ((m = saca(new RegExp(` (?:entre|between|de|from) (?:las? )?${HORA} (?:y|and|a|to) (?:las? )?${HORA}(?= )`)))) {
    const b = horas(m[6], m[7] ?? m[8], m[9], m[10]), a = horas(m[1], m[2] ?? m[3], m[4], m[5] ?? m[10]); if (!a || !b || resto()) return null;
    const de = a[0], hasta = b.find((x) => x > de); return hasta ? rato(de, hasta) : null;
  }
  if ((m = saca(new RegExp(` (despues de|a partir de|desde|after|from|antes de|before) (?:las? )?${HORA}(?= )`)))) {
    const h = horas(m[2], m[3] ?? m[4], m[5], m[6]); if (!h || resto()) return null;
    return /^(antes|before)/.test(m[1]) ? rato(0, h[0]) : rato(h[0], 1440);
  }
  let h = null;
  if (saca(/ (?:al? |at )?(mediodia|noon)(?= )/)) h = [720];
  else if ((m = saca(new RegExp(` (?:a las?|las?|at) ${HORA}(?: en punto| o'?clock)?(?= )`)) ?? saca(/ (\d{1,2})(?:[:.](\d{2}))?()()\s*(am|pm)(?= )/) ?? saca(/ (\d{1,2}):(\d{2})()()()(?= )/))) { h = horas(m[1], m[2] ?? m[3], m[4], m[5]); if (!h) return null; }
  // Si sobra una palabra que podría cambiar el sentido, no se adivina.
  if (s.replace(/ (el|la|los|las|en|para|por|a|de|del|on|the|at|this|next|este|esta|proximo|proxima|que viene|dia|semana|favor|please|in)(?= )/g, '').replace(/ (el|la|para|por|a|de|on|the|at|dia|que|viene)(?= )/g, '').trim()) return null;
  if (h) {
    if (semana) return null;
    const cuando = (f) => h.map((x) => enDia(f, x));
    if (fecha) return { exactas: cuando(fecha) };
    const futuras = [...cuando(dia(0)).filter((t) => t > ahora), ...cuando(dia(1))]; return { exactas: futuras.slice(0, 1) };
  }
  const [de, a] = PARTES[parte] ?? [0, 24];
  if (semana) return parte ? null : { desde: enDia(semana[0], 0), hasta: enDia(semana[1], 1440) };
  return fecha || parte ? rato(de * 60, a * 60) : null;
}
