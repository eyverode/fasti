const fecha = (ms) => new Date(ms).toISOString().replace(/[-:]|\.\d+/g, '');
const texto = (s) => String(s).replace(/\\/g, '\\\\').replace(/\r?\n|\r/g, '\\n').replace(/[,;]/g, '\\$&');
// RFC 5545: ninguna línea pasa de 75 octetos; se corta por caracteres enteros.
function plegar(linea) {
  let salida = '', largo = 0;
  for (const c of linea) {
    const n = new TextEncoder().encode(c).length;
    if (largo + n > 74) { salida += '\r\n '; largo = 1; }
    salida += c; largo += n;
  }
  return salida;
}
/** `citas`: [{ id, inicio, fin, cambios, estado, titulo, detalle, lugar }] */
export const calendario = (nombre, citas) => ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Fasti//ES', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', `X-WR-CALNAME:${texto(nombre)}`,
  ...citas.flatMap((c) => ['BEGIN:VEVENT', `UID:${c.id}@fasti`, `SEQUENCE:${c.cambios}`, `DTSTAMP:${fecha(c.cambiada)}`, `DTSTART:${fecha(c.inicio)}`, `DTEND:${fecha(c.fin)}`,
    `SUMMARY:${texto(c.titulo)}`, ...(c.detalle ? [`DESCRIPTION:${texto(c.detalle)}`] : []), ...(c.lugar ? [`LOCATION:${texto(c.lugar)}`] : []),
    `STATUS:${c.estado === 'activa' ? 'CONFIRMED' : 'CANCELLED'}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:-PT15M', `DESCRIPTION:${texto(c.titulo)}`, 'END:VALARM', 'END:VEVENT']),
  'END:VCALENDAR', ''].map(plegar).join('\r\n');
