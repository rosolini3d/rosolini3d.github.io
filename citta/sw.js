// Copia locale della citta': cio' che si e' gia' scaricato non si scarica piu', nemmeno alla visita dopo. I nomi con ?v= (o con l'impronta) non cambiano mai contenuto.
const DOVE = 'rosolini-3d';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const ferma = u => u.searchParams.has('v') || /-[A-Z0-9]{8}\.js$/.test(u.pathname);
const chiave = u => u.pathname.replace(/-[A-Z0-9]{8}\.js$/, '.js'); // stesso file, versioni diverse
async function conserva(req, u, r) {
  try {
    const c = await caches.open(DOVE); await c.put(req, r);
    if (ferma(u)) for (const k of await c.keys(ferma(u) && u.search ? u.origin + u.pathname : undefined, { ignoreSearch: true })) { const v = new URL(k.url); if (v.href !== u.href && chiave(v) === chiave(u)) await c.delete(k); }
  } catch { /* spazio finito o navigazione privata: si va avanti senza */ }
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || e.request.headers.has('range')) return;
  if (ferma(u)) e.respondWith((async () => {
    const pronto = await caches.match(e.request.url); if (pronto) return pronto;
    const r = await fetch(e.request); if (r.status === 200) e.waitUntil(conserva(e.request.url, u, r.clone())); return r;
  })());
  else if (e.request.mode === 'navigate' || /\.(css|html)$/.test(u.pathname)) e.respondWith((async () => { // la pagina: prima la rete, cosi' le novita' arrivano subito; senza rete, la copia
    try { const r = await fetch(e.request); if (r.status === 200) e.waitUntil(conserva(u.origin + u.pathname, u, r.clone())); return r; }
    catch (x) { const c = await caches.match(u.origin + u.pathname); if (c) return c; throw x; }
  })());
});
