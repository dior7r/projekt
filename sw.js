const CACHE = 'thailand-v7-2026-12-18';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png',
  './docs/bp-dior-1.bin', './docs/bp-dior-2.bin', './docs/bp-dior-pdf.bin', './docs/bp-eron-1.bin', './docs/bp-eron-2.bin', './docs/bp-eron-pdf.bin', './docs/bp-dior-3.bin', './docs/bp-dior-4.bin', './docs/bp-eron-3.bin', './docs/bp-eron-4.bin', './docs/tdac-dior-1.bin', './docs/tdac-dior-2.bin', './docs/tdac-dior-pdf.bin', './docs/tdac-eron-1.bin', './docs/tdac-eron-2.bin', './docs/tdac-eron-pdf.bin', './docs/condor-1.bin', './docs/condor-2.bin', './docs/condor-3.bin', './docs/condor-4.bin', './docs/condor-pdf.bin', './docs/pg165-dior-1.bin', './docs/pg165-dior-2.bin', './docs/pg165-dior-pdf.bin', './docs/pg257-dior-1.bin', './docs/pg257-dior-2.bin', './docs/pg257-dior-pdf.bin', './docs/pg165-eron-1.bin', './docs/pg165-eron-2.bin', './docs/pg165-eron-pdf.bin', './docs/pg257-eron-1.bin', './docs/pg257-eron-2.bin', './docs/pg257-eron-pdf.bin', './docs/bkk-name-1.bin', './docs/jasmine-1.bin', './docs/jasmine-pdf.bin', './docs/burasari-1.bin', './docs/burasari-2.bin', './docs/burasari-3.bin', './docs/burasari-pdf.bin'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('./index.html'))));
});
