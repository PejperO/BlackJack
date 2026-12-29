/*
 * Praca bez internetu. Gra otwiera się od razu z pamięci, a chwilę później sprawdza w tle, czy na serwerze są nowsze
 * pliki; pokażą się przy następnym otwarciu. Listą plików są odnośniki z index.html, więc nie trzeba jej tu powtarzać.
 */
const CACHE = 'blackjack'; // na tej samej domenie są inne gry ze swoją pamięcią, cudzych nie ruszamy
const PAGE = './';

/** Pobiera plik do końca. Bez czytania treści połączenia zostają zajęte i przy tylu plikach naraz wszystko staje. */
async function get(path) {
  const response = await fetch(path, { cache: 'no-cache' });
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  return new Response(await response.blob(), { headers: { 'Content-Type': response.headers.get('Content-Type') || '' } });
}

/** Pobiera wszystko naraz i dopiero cały komplet zapisuje, żeby stary plik nie spotkał się z nowym. */
async function refresh() {
  const page = await get(PAGE), html = await page.clone().text();
  const links = [...html.matchAll(/(?:href|src)="([^":]+)"/g)].map(([, path]) => path); // z dwukropkiem to obce adresy
  const paths = [...new Set(links)], files = await Promise.all(paths.map(get)), cache = await caches.open(CACHE);
  await Promise.all([[PAGE, page], ...paths.map((path, i) => [path, files[i]])].map(([path, file]) => cache.put(path, file)));
  const used = new Set([PAGE, ...paths].map((path) => new URL(path, self.registration.scope).href));
  for (const request of await cache.keys()) if (!used.has(request.url)) await cache.delete(request);
}

async function saved(key, request = key) {
  const cache = await caches.open(CACHE);
  return (await cache.match(key, { ignoreSearch: true })) || fetch(request);
}

self.addEventListener('install', (event) => { self.skipWaiting(); event.waitUntil(refresh()); });
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
  const { request } = event, { origin, pathname } = new URL(request.url), root = new URL(PAGE, self.registration.scope).pathname;
  if (request.method !== 'GET' || origin !== self.location.origin) return;
  if (pathname !== root && pathname !== `${root}index.html`) { event.respondWith(saved(request)); return; }
  event.respondWith(saved(PAGE, request));
  // dopiero gdy gra się wczyta, bo podmiana w trakcie pomieszałaby wersje
  event.waitUntil(new Promise((done) => { setTimeout(done, 6000); }).then(refresh).catch(() => {}));
});
