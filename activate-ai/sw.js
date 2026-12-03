// Clean-up 03.12.2026: the deck is open now. Browsers that still run the old password service worker
// pick up this file, drop the old worker and reload the page from the network.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url.replace(/\/d\/(index\.html)?(?=#|$)/, '/'));
})()));
