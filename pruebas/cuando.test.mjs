import { readFileSync } from 'node:fs';
import test from 'node:test'; import assert from 'node:assert/strict'; import { entiende } from '../src/cuando.mjs';
// Jueves 31 de diciembre de 2026, 10:00 en Bogotá.
const Z = 'America/Bogota', AHORA = Date.parse('2026-12-31T15:00Z'), b = (ms) => new Date(ms - 5 * 36e5).toISOString().slice(0, 16);
const dice = (t) => { const r = entiende(t, Z, AHORA); return !r ? null : r.exactas ? b(r.exactas[0]) : `${b(r.desde)}/${b(r.hasta)}`; };
for (const [t, r] of Object.entries({
  'mañana a las 3 y media': '2027-01-01T15:30', 'mañana a las 3 de la tarde': '2027-01-01T15:00', 'mañana 10am': '2027-01-01T10:00', 'Mañana a las 10 a. m.': '2027-01-01T10:00', 'pasado mañana a la una': '2027-01-02T13:00',
  'hoy a las 4': '2026-12-31T16:00', 'a las 4': '2026-12-31T16:00', 'a las 9': '2026-12-31T21:00', 'a las 9 de la mañana': '2027-01-01T09:00', 'el lunes a las 11': '2027-01-04T11:00', 'lunes 11:15': '2027-01-04T11:15', 'el jueves a las 2': '2027-01-07T14:00',
  'el martes 5 a las 10': '2027-01-05T10:00', 'martes 5 a las 10': '2027-01-05T10:00', 'lunes 11 am': '2027-01-04T11:00', '5 de enero a las 10:30': '2027-01-05T10:30', 'cinco de enero a las tres de la tarde': '2027-01-05T15:00', 'el 8 a las 9 y cuarto': '2027-01-08T09:15', 'el viernes al mediodía': '2027-01-01T12:00', 'el lunes a las 4 menos cuarto': '2027-01-04T15:45',
  'next friday at noon': '2027-01-01T12:00', 'tomorrow at 2pm': '2027-01-01T14:00', 'January 5th at 10:30 am': '2027-01-05T10:30', 'monday at 3': '2027-01-04T15:00', '2027-01-05T10:00': '2027-01-05T10:00', '2027-01-05T15:00:00Z': '2027-01-05T10:00', '2027-01-05 10:00': '2027-01-05T10:00',
  'mañana': '2027-01-01T00:00/2027-01-02T00:00', 'mañana por la mañana': '2027-01-01T00:00/2027-01-01T12:00', 'el lunes por la tarde': '2027-01-04T12:00/2027-01-04T19:00', 'esta tarde': '2026-12-31T12:00/2026-12-31T19:00', 'la próxima semana': '2027-01-04T00:00/2027-01-11T00:00', 'el miércoles de la próxima semana a las 3': '2027-01-06T15:00',
  'mañana después de las 2': '2027-01-01T14:00/2027-01-02T00:00', 'el lunes antes de las 11': '2027-01-04T00:00/2027-01-04T11:00', 'el lunes entre las 2 y las 4': '2027-01-04T14:00/2027-01-04T16:00', 'tomorrow between 9 and 11': '2027-01-01T09:00/2027-01-01T11:00', 'Friday morning': '2027-01-01T00:00/2027-01-01T12:00', 'monday afternoon at 3': '2027-01-04T15:00', 'tomorrow evening': '2027-01-01T18:00/2027-01-02T00:00', 'en 2 horas': '2026-12-31T12:00/2027-01-07T10:00',
})) test(`entiende «${t}»`, () => assert.equal(dice(t), r));
test('lo antes posible busca desde ahora', () => { assert.equal(entiende('lo antes posible', Z, AHORA).desde, AHORA); assert.equal(entiende('ASAP', Z, AHORA).desde, AHORA); });
for (const t of ['', 'cuando quieras', 'el martes no', 'lunes o martes a las 3', 'el lunes o el martes', 'martes 6 de enero', '31 de febrero a las 10', 'mañana a las 25', 'mañana a las 3 cancela todo', '5/1 a las 3', 'borra la agenda', 'good morning', 'morning or afternoon']) test(`no adivina «${t}»`, () => assert.equal(dice(t), null));
for (const [t, r] of Object.entries({
  'tomorrow at half past 3': '2027-01-01T15:30', 'half past one tomorrow': '2027-01-01T13:30', 'quarter past 10 tomorrow': '2027-01-01T10:15', 'tomorrow at a quarter to four': '2027-01-01T15:45', 'after half past 3 tomorrow': '2027-01-01T15:30/2027-01-02T00:00',
})) test(`entiende «${t}»`, () => assert.equal(dice(t), r));
for (const t of ['half past tomorrow', 'tomorrow at half past 25', 'tomorrow at half 3']) test(`no adivina «${t}»`, () => assert.equal(entiende(t, Z, AHORA), null));
test('las frases que prometen los README se entienden', () => {
  for (const [f, re] of [['README.md', /Understands (.+)/], ['README-ES.md', /Entiende (.+)/]]) {
    const frases = [...readFileSync(new URL(`../${f}`, import.meta.url), 'utf8').match(re)[1].matchAll(/[“«]([^”»]+)[”»]/g)].map((x) => x[1]);
    assert.ok(frases.length >= 4); for (const t of frases) assert.ok(entiende(t, Z, AHORA), t);
  }
});
