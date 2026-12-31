/* Word World service worker: cache the game shell so it works offline */
var CACHE = 'word-world-v4';
var ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];
self.addEventListener('install', function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(ASSETS).catch(function(){}); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }));
  self.clients.claim();
});
function store(req, res){
  /* res.type 'opaque' = the CDN script and fonts, whose status is hidden from us */
  if (res.ok || res.type === 'opaque'){
    var copy = res.clone();
    caches.open(CACHE).then(function(c){ return c.put(req, copy); }).catch(function(){});
  }
  return res;
}
self.addEventListener('fetch', function(e){
  var req = e.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin === self.location.origin){
    /* game files: newest version first, the saved copy when offline */
    e.respondWith(
      fetch(req).then(function(res){ return store(req, res); }).catch(function(){
        return caches.match(req).then(function(hit){
          return hit || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error());
        });
      })
    );
    return;
  }
  /* libraries and fonts never change: saved copy first */
  e.respondWith(caches.match(req).then(function(hit){
    return hit || fetch(req).then(function(res){ return store(req, res); });
  }));
});
