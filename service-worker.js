/* Service Worker de DESATIVAÇÃO — Apps CTV Campo (desativados em 03/12/2026).
   Substitui o service worker antigo nos aparelhos: apaga o app guardado
   (caches "ctv-campo-*"), sai do controle das páginas e se desregistra, para que
   o app não abra mais nem sem internet. NÃO apaga dados (localStorage/IndexedDB).
   O código original dos apps está no histórico do git (commit 3fb9731). */
const CACHE_VERSION = 'ctv-campo-desativado-v137';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('message', e => { if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting(); });

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('ctv-campo-')).map(k => caches.delete(k)));
    await self.clients.claim();
    const janelas = await self.clients.matchAll({ type: 'window' });
    await self.registration.unregister();
    // recarrega as telas abertas: sem service worker, vem a página "desativado" da rede
    janelas.forEach(c => { try { c.navigate(c.url); } catch (_) {} });
  })());
});
// Sem handler de fetch: nada é servido do cache.
