// Rose çevrimdışı önbellek. Sürüm her derlemede değişir; yeni sürüm gelince eski önbellek silinir.
const V='rose-9da6dd0c15',PRE=["./", "gmkey.json", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "manifest.webmanifest", "models/Barbarian.json", "models/Knight.json", "models/Mage.json", "models/Rogue.json", "models/Rogue_Hooded.json", "models/Skeleton_Mage.json", "models/Skeleton_Minion.json", "models/Skeleton_Rogue.json", "models/Skeleton_Warrior.json", "models/anims.json", "mp.js", "vendor/addons/libs/meshopt_decoder.module.js", "vendor/addons/loaders/GLTFLoader.js", "vendor/addons/utils/BufferGeometryUtils.js", "vendor/addons/utils/SkeletonUtils.js", "vendor/three.module.min.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin){e.respondWith(caches.open(V).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}).catch(()=>m))));return}
 if(/\/(prototip|maymun-zindani|seytan-kulesi|orumcek-zindani)\//.test(u.pathname))return;/* ayrı sayfalar: oyunun çevrimdışı kopyasına karışmaz */
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{caches.open(V).then(c=>c.put('./',res.clone()));return res}).catch(()=>caches.match('./')));return}
 /* özel 3D modeller büyük olduğu için kurulumda değil, ilk kullanıldıklarında saklanır */
 if(u.pathname.includes('/models/rose/')){e.respondWith(caches.open(V).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r)))});
