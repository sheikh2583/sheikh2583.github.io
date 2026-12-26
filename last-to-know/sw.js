// The game has moved. This replaces the old offline worker, which would keep opening a saved copy, and then removes itself.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) {
      if (new URL(client.url).pathname.startsWith(new URL(self.registration.scope).pathname)) await client.navigate(client.url).catch(() => {});
    }
  })());
});
