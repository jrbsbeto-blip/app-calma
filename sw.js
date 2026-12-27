const CACHE_NAME = 'calma-app-v2';
const ARQUIVOS = ['index.html', 'style.css', 'app.js', 'mascote.jpg', 'sons/rain_noise.mp3', 
    'sons/brown_noise.mp3', 'sons/waves_noise.mp3'];
self.addEventListener('install', evento => {
    evento.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ARQUIVOS)));
});

self.addEventListener('fetch', evento => {
    evento.respondWith(caches.match(evento.request).then(resposta => resposta || fetch(evento.request)));
});
