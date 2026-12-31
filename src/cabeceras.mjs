/** Defensas de la API: solo la web de `sitio` puede leerla desde un navegador. `/mcp` se deja abierto: no usa cookies y su permiso va en la dirección o en la cabecera. */
export function protegida(r, pet, sitio) {
  const s = new Response(r.body, r), h = s.headers, mcp = new URL(pet.url).pathname.startsWith('/mcp');
  h.set('content-security-policy', "default-src 'none'; frame-ancestors 'none'"); h.set('x-content-type-options', 'nosniff'); h.set('referrer-policy', 'no-referrer');
  if (mcp) h.set('access-control-allow-origin', '*'); else { h.set('vary', 'Origin'); if (sitio && pet.headers.get('origin') === sitio) h.set('access-control-allow-origin', sitio); }
  return s;
}
export const permiso = () => new Response(null, { status: 204, headers: { 'access-control-allow-methods': 'GET, POST, PUT, PATCH, DELETE', 'access-control-allow-headers': 'content-type, authorization, mcp-protocol-version, mcp-method, mcp-name', 'access-control-max-age': '86400' } });
