const CACHE_NAME = 'trapashow-v1';
const ASSETS = [
  '/',
  '/p/manifest.html' // URL da sua página de manifesto que criamos
];

// Instalação: Salva itens básicos no cache
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// Estratégia: Tenta buscar na rede, se falhar, busca no cache
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request);
    })
  );
});
