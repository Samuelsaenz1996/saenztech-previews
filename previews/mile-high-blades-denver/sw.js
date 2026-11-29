/* v2 — Mile High Blades app: keeps pages fresh (always from the network) and shows a friendly screen when offline. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).catch(() => new Response(
    '<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#0a0c11;color:#fff;font:700 18px system-ui;text-align:center;padding:24px"><div><p style="font-size:44px;margin:0">✂️</p><p>You’re offline.<br>Sin conexión.</p><p style="font-weight:400;color:#9aa1ad">Call us: (720) 628-2481</p></div>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
