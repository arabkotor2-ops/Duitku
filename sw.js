/* Duitku Service Worker — offline-first + notifikasi lokal */
const CACHE = 'duitku-v3';
const SHELL = ['./', './index.html', './style.css', './app.js', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

/* ── Install: cache app shell ── */
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

/* ── Activate: bersihkan cache lama ── */
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
  );
});

/* ── Fetch: cache-first untuk shell, network-first untuk Firebase ── */
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  /* Firebase API: network-first (data harus fresh) */
  if (url.hostname.includes('firebaseio.com')) {
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
    return;
  }
  /* Font: stale-while-revalidate */
  if (url.hostname.includes('fonts.')) {
    e.respondWith(
      caches.match(e.request).then(cached => {
        const fetched = fetch(e.request).then(res => {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
          return res;
        }).catch(() => cached);
        return cached || fetched;
      })
    );
    return;
  }
  /* Shell: cache-first, fallback network */
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request).then(res => {
      if (res.ok) {
        const clone = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, clone));
      }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});

/* ── Push (siap untuk FCM di masa depan) ── */
self.addEventListener('push', e => {
  let data = {};
  try { data = e.data ? e.data.json() : {}; } catch {}
  const title = data.title || 'Duitku';
  const options = {
    body: data.body || 'Ada pengingat keuangan untukmu.',
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    data: { url: data.url || './' }
  };
  e.waitUntil(self.registration.showNotification(title, options));
});

/* ── Klik notifikasi → buka app ── */
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = e.notification.data?.url || './';
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clients => {
      for (const c of clients) {
        if ('focus' in c) { c.navigate(url); return c.focus(); }
      }
      return self.clients.openWindow(url);
    })
  );
});

/* ── Periodic Sync: cek tagihan jatuh tempo (jika didukung browser) ── */
self.addEventListener('periodicsync', e => {
  if (e.tag !== 'duitku-bills') return;
  e.waitUntil(
    fetch('./?sync=1').then(r => r.json()).catch(() => null).then(data => {
      if (!data) return;
      const dueToday = (data.bill || []).filter(b => b.paid !== 'lunas' && b.due === new Date().toISOString().slice(0, 10));
      const dueSoon = (data.bill || []).filter(b => {
        if (b.paid === 'lunas') return false;
        const diff = Math.round((new Date(b.due) - new Date()) / 864e5);
        return diff > 0 && diff <= 2;
      });
      if (dueToday.length) {
        self.registration.showNotification('💰 Tagihan jatuh tempo hari ini', {
          body: dueToday.map(b => b.name + ' ¥' + b.amount.toLocaleString()).join('\n'),
          icon: 'icon-192.png',
          badge: 'icon-192.png'
        });
      } else if (dueSoon.length) {
        self.registration.showNotification('📅 Tagihan segera jatuh tempo', {
          body: dueSoon.map(b => b.name + ' (H-' + Math.round((new Date(b.due) - new Date()) / 864e5) + ')').join('\n'),
          icon: 'icon-192.png',
          badge: 'icon-192.png'
        });
      }
    })
  );
});
