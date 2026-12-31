// Quién entra al panel: comprueba el token de Firebase Auth sin dependencias.
const URL_LLAVES = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
let guardadas = { hasta: 0, keys: [] };
async function llaves(env) {
  if (env.LLAVES) return env.LLAVES; // las pruebas firman con las suyas
  if (guardadas.hasta < Date.now()) {
    const r = await fetch(URL_LLAVES, { signal: AbortSignal.timeout(8000) }); if (!r.ok) throw new Error(`llaves ${r.status}`);
    guardadas = { keys: (await r.json()).keys, hasta: Date.now() + Math.min(21600, +(r.headers.get('cache-control')?.match(/max-age=(\d+)/)?.[1] ?? 600)) * 1000 };
  }
  return guardadas.keys;
}
const trozo = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const leer = (s) => JSON.parse(new TextDecoder().decode(trozo(s)));

/** Correo verificado del token, o '' si algo no cuadra. */
export async function correoDe(token, env) {
  const p = token.split('.'); if (p.length !== 3) return '';
  let cab, d, sello; try { cab = leer(p[0]); d = leer(p[1]); sello = trozo(p[2]); } catch { return ''; }
  const ahora = Date.now() / 1000, id = env.FIREBASE;
  if (cab.alg !== 'RS256' || !id || d.aud !== id || d.iss !== `https://securetoken.google.com/${id}` || !d.sub || !(d.exp > ahora) || !(d.iat <= ahora + 60)) return '';
  const jwk = (await llaves(env)).find((k) => k.kid === cab.kid); if (!jwk) return '';
  const k = await crypto.subtle.importKey('jwk', { kty: 'RSA', n: jwk.n, e: jwk.e }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  return (await crypto.subtle.verify('RSASSA-PKCS1-v1_5', k, sello, new TextEncoder().encode(`${p[0]}.${p[1]}`))) && d.email_verified === true ? String(d.email ?? '').toLowerCase() : '';
}
