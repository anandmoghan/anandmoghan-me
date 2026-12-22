// Served for every /apps/<id>-sw.js (firebase.json rewrite). The apps moved to apps.anandmoghan.me; an app
// installed from the old address fetches this as its update, drops its saved pages, ends its push
// subscription by unregistering, and reloads into the redirect.
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const app = new URL(self.registration.scope).pathname.split("/").pop();
      const keys = await caches.keys();
      await Promise.all(keys.filter((key) => key.startsWith(`${app}-`)).map((key) => caches.delete(key)));
      const pages = await self.clients.matchAll({ type: "window" });
      await self.registration.unregister();
      await Promise.all(pages.map((page) => page.navigate(page.url)));
    })(),
  );
});
