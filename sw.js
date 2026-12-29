const CACHE='chessforge-v59';
const FILES=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./stockfish-19-lite-single.js","./stockfish-19-lite-single.wasm"];
const LIB='https://cdnjs.cloudflare.com/ajax/libs/chess.js/0.10.3/chess.min.js';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{await c.addAll(FILES);try{await c.put(LIB,await fetch(LIB,{mode:'no-cors'}))}catch(_){}}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=e.request.url;if(new URL(u).origin===location.origin||u===LIB)e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))) });
