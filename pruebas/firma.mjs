/** Sesiones de Firebase firmadas con una llave de mentira: el servidor las comprueba igual que las de verdad. */
const { publicKey, privateKey } = await crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
export const DUENO = 'duena@ejemplo.com', FIREBASE = 'prueba', LLAVES = [{ ...(await crypto.subtle.exportKey('jwk', publicKey)), kid: 'k1' }];
const b64 = (x) => Buffer.from(typeof x === 'string' ? x : JSON.stringify(x)).toString('base64url');
export async function sesionDe({ cab = {}, rota, ...d } = {}) {
  const ahora = Math.floor(Date.now() / 1000), t = `${b64({ alg: 'RS256', kid: 'k1', ...cab })}.${b64({ iss: `https://securetoken.google.com/${FIREBASE}`, aud: FIREBASE, sub: 'u1', iat: ahora - 5, exp: ahora + 3600, email: DUENO, email_verified: true, ...d })}`;
  const f = Buffer.from(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', privateKey, Buffer.from(t))); if (rota) f[9] ^= 1; return `${t}.${f.toString('base64url')}`;
}
