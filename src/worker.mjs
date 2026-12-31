import { DurableObject } from 'cloudflare:workers';
import { crear } from './app.mjs';
import { permiso, protegida } from './cabeceras.mjs';
import ESQUEMA from './esquema.sql';

/** La agenda entera vive en un solo objeto: las consultas no salen de él y no hay dos reservas a la vez. */
export class Libro extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); const { sql } = ctx.storage; sql.exec(ESQUEMA);
    const orden = (texto, v = []) => ({ bind: (...x) => orden(texto, x), first: async () => sql.exec(texto, ...v).toArray()[0] ?? null, all: async () => ({ results: sql.exec(texto, ...v).toArray() }), run: async () => corre(texto, v) });
    const corre = (texto, v) => { const c = sql.exec(texto, ...v); c.toArray(); return { meta: { changes: c.rowsWritten } }; }; // rowsWritten cuenta también índices: aquí solo importa si es 0
    this.app = crear({ db: { prepare: orden, batch: (l) => ctx.storage.transaction(async () => { const r = []; for (const o of l) r.push(await o.run()); return r; }) }, env, despues: (p) => ctx.waitUntil(p) });
  }
  fetch(pet) { return this.app(pet); }
}
export default {
  async fetch(pet, env) {
    const { pathname, search } = new URL(pet.url);
    if (!/^\/(api\/|mcp(\/|$))/.test(pathname)) return Response.redirect(env.SITIO + pathname + search, 302); // la web vive en Firebase
    return protegida(pet.method === 'OPTIONS' ? permiso() : await env.LIBRO.getByName('agenda', { locationHint: 'enam' }).fetch(pet), pet, env.SITIO);
  },
};
