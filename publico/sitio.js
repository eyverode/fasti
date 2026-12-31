// Va antes que los módulos: dice dónde está la API y pide ya las horas de esta página, sin esperar al resto.
window.API = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? '' : 'https://fasti.eyverode.workers.dev';
{ const t = location.pathname.match(/^\/(?!panel$)([a-z0-9][a-z0-9-]*)$/)?.[1]; if (t) window.pronto = fetch(`${window.API}/api/inicio/${t}`, { signal: AbortSignal.timeout(15000) }).then((r) => (r.ok ? r.json() : null)).catch(() => null); }
