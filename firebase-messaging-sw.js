/* 牙材叫貨系統：手機推播背景程式（v713）。跟 index.html 放在同一個資料夾。
   不載入 Firebase，自己顯示通知；不快取網頁，網頁更新照常。 */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let p = {};
  try { p = e.data ? e.data.json() : {}; } catch (er) {}
  const d = p.data || p.notification || p;
  const title = d.title || '牙材叫貨系統';
  e.waitUntil(self.registration.showNotification(title, {
    body: d.body || '', tag: d.tag || undefined, renotify: !!d.tag,
    icon: 'icon-192.png', badge: 'icon-192.png', vibrate: [200, 100, 200],
    data: { url: d.url || './' },
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL(e.notification.data && e.notification.data.url || './', self.registration.scope).href;
  e.waitUntil((async () => {
    const L = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of L) if (c.url.startsWith(self.registration.scope)) { await c.focus(); try { await c.navigate(url); } catch (er) {} return; }
    await self.clients.openWindow(url);
  })());
});
