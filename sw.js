var C="honest-smart-digital-quiz-v5";
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.add("./")}).catch(function(){}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C&&(x.indexOf("hsdq")===0||x.indexOf("honest")===0)}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);if(u.origin!==location.origin||u.pathname.indexOf(new URL("./",location.href).pathname)!==0)return;
e.respondWith(fetch(r,{cache:"no-cache"}).then(function(n){var cp=n.clone();if(n.ok)caches.open(C).then(function(c){c.put(r,cp)});return n}).catch(function(){return caches.open(C).then(function(c){return c.match(r).then(function(m){return m||c.match("./")})})}))});
