self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

// TACTIQ tetap memakai server untuk login, pembayaran, dan validasi akses.
// Halaman akun dan data transaksi tidak disimpan secara offline.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(fetch(event.request));
});
