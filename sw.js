/* Luôn lấy bản mới từ mạng; chỉ dùng bản lưu khi mất mạng */
var C="qltt-v1";
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin||new URL(r.url).pathname.indexOf("/__/")===0)return;
 e.respondWith(fetch(r).then(function(x){if(x.ok){var y=x.clone();caches.open(C).then(function(c){c.put(r,y)})}return x}).catch(function(){return caches.match(r).then(function(m){return m||Response.error()})}))});
