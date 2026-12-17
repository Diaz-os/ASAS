// Service worker do "Asas do Brasil": deixa o site funcionar offline.
// Ao mudar qualquer arquivo do site, aumente VERSAO para os usuários receberem a atualização.
const VERSAO = "asas-v9-1";
const ARQUIVOS = [
  "./", "./index.html", "./style.css", "./manifest.json",
  "./dados.js", "./dados2.js", "./dados3.js", "./planos2.js", "./fluxo.js", "./script.js", "./estudo.js",
  "./questoes.js", "./treino.js", "./hangar.js", "./dados-mapa.js", "./mapa.js", "./planejador.js", "./fraseologia.js",
  "./diario.js", "./extras.js", "./pwa.js",
  "./questoes2.js", "./fraseo-extra.js", "./espaco-extra.js", "./simulado.js", "./ils.js", "./backup.js", "./lateral.js", "./tema.js", "./aulas.js", "./aeronaves.js", "./trafego.js", "./validades.js", "./radiovoz.js", "./pouso.js", "./checklist.js", "./espaco.js", "./decisao.js", "./meteo.js", "./noticias.js",
  "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSAO).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.mode === "navigate") {
    // páginas: tenta a rede (para ver atualizações) e cai para o cache sem internet
    e.respondWith(fetch(req).then((r) => { const cp = r.clone(); caches.open(VERSAO).then((c) => c.put("./index.html", cp)); return r; }).catch(() => caches.match("./index.html")));
    return;
  }
  // demais arquivos: cache primeiro, rede como reserva
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => { const cp = r.clone(); caches.open(VERSAO).then((c) => c.put(req, cp)); return r; })));
});
