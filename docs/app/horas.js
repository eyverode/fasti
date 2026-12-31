// Cálculo de huecos. Todo en milisegundos UTC; la zona solo entra al leer el horario del anfitrión.
const formatos = new Map();
const formato = (zona) => {
  if (!formatos.has(zona)) formatos.set(zona, new Intl.DateTimeFormat('en-US', { timeZone: zona, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }));
  return formatos.get(zona);
};
export const MIN = 60e3, DIA = 864e5;

export const zonaValida = (z) => { try { return typeof z === 'string' && z.length < 64 && !!formato(z); } catch { return false; } };

/** Diferencia con UTC, en ms, que hay en `zona` en ese instante. */
export function desfase(ms, zona) {
  const p = {};
  for (const { type, value } of formato(zona).formatToParts(ms)) p[type] = +value;
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000;
}
/** Fecha y hora de pared en `zona` → instante. Dos pasadas: la primera puede caer al otro lado de un cambio de hora. */
export function aUtc(fecha, hora, zona) {
  const pared = Date.parse(`${fecha}T${hora}:00Z`);
  return pared - desfase(pared - desfase(pared, zona), zona);
}
export const fechaEn = (ms, zona) => new Date(ms + desfase(ms, zona)).toISOString().slice(0, 10);

/**
 * Inicios libres de un tipo de cita.
 * `horario`: { 1: [['09:00','13:00']], … } con 0 = domingo. `ocupadas`: [{ inicio, ocupa }], donde `ocupa` ya incluye el descanso.
 */
export function huecos({ tipo, horario, bloqueos = [], zona, ocupadas = [], ahora = Date.now() }) {
  const libres = [], dura = tipo.minutos * MIN, descanso = tipo.descanso * MIN;
  const primero = ahora + tipo.antelacion * MIN, hoy = Date.parse(fechaEn(ahora, zona));
  for (let d = 0; d <= tipo.dias; d++) {
    const dia = new Date(hoy + d * DIA), fecha = dia.toISOString().slice(0, 10);
    if (bloqueos.includes(fecha)) continue;
    for (const [de, a] of horario[dia.getUTCDay()] ?? []) {
      const fin = aUtc(fecha, a, zona);
      for (let t = aUtc(fecha, de, zona); t + dura <= fin; t += tipo.paso * MIN)
        if (t >= primero && !ocupadas.some((o) => t < o.ocupa && o.inicio < t + dura + descanso)) libres.push(t);
    }
  }
  return libres;
}
