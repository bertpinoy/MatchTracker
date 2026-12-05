// Offline cache: the app keeps working at the pitch without signal.
// Always asks the server for the newest version first (bypassing the 10-minute
// browser cache GitHub Pages sets) and only falls back to the cache when offline.
const CACHE = 'matchtracker-v175';
const FILES = ['./', './index.html', './handleiding.html', './privacy.html', './opslag.js', './clubs.js', './versie.js', './nieuw.html', './nieuw.js', './home.html', './manifest.webmanifest', './logo.png', './brand/icon-192.png',
  ...['H01-tegenstanders', 'H02-scorebord', 'H03-acties', 'H04-wie-scoorde', 'H05-op-het-veld', 'H06-live-delen',
      'H07-ouder-scorebord', 'H08-verloop', 'H09-mijn-wedstrijden', 'H10-aanwezig', 'H11-uitslag', 'H12-ploegen', 'H13-posities', 'H14-veld3d', 'H15-clubdashboard'].map(n => `./docs/handleiding/${n}.png`)];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const req = e.request;
  // only our own files; Firebase (live link) and other sites go straight to the network
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req.url, {cache: 'no-cache'})           // revalidate with the server every time
      .then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; })
      .catch(() => caches.match(req, {ignoreSearch: true}))   // offline: also serves index.html?volg=...
  );
});
