// Fonctionnement hors ligne : réseau d'abord, copie locale si pas de connexion.
const CACHE = "ftth-v32";
const FICHIERS = ["./", "index.html", "style.css", "app.js", "fibres.js", "histoire.js", "otdr.js", "otdr-vue.js", "materiel.js", "flag-us.svg", "flag-dz.svg", "flag-fr.svg", "olt.svg", "ont.svg", "bng.svg", "alimentation.svg",
  "coupleur.svg", "cable.svg", "odf.svg", "pbo.svg", "connectique.svg", "monomode.svg", "multimode.svg", "cable_souterrain.svg", "cable_aerien.svg", "cable_interieur.svg", "sc_apc.svg", "sc_upc.svg", "lc.svg", "fc.svg", "st.svg", 
  "i18n.js", "questions.js", "questions.en.js",
  "questions.ar.js", "manifest.json", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(noms => Promise.all(noms.filter(n => n.startsWith("ftth-") && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== self.location.origin) return; // jamais de contenu tiers dans le cache
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && r.type === "basic") { const copie = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copie)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
