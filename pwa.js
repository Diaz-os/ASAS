// Instalação como aplicativo (PWA) e funcionamento offline
(function () {
  const box = document.getElementById("instalar-box");
  const web = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
  let evento = null;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;

  if ("serviceWorker" in navigator && web) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
  function pinta(html) { if (box) { box.innerHTML = html; box.hidden = false; } }
  if (!box || standalone) return;

  if (!web) {
    pinta(`<b>📲 Quer usar como aplicativo, até sem internet?</b><p>Este site está aberto direto do arquivo. Para instalar como app e usar offline, publique a pasta em um endereço <b>https</b> (ex.: GitHub Pages ou Netlify, ambos gratuitos) ou abra por um servidor local (<code>localhost</code>). Depois, o navegador oferece “Instalar”.</p>`);
    return;
  }
  if (ios) {
    pinta(`<b>📲 Instalar no iPhone/iPad</b><p>Toque em <b>Compartilhar</b> e depois em <b>Adicionar à Tela de Início</b>. Depois de abrir uma vez, o site também funciona offline.</p>`);
  }
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault(); evento = e;
    pinta(`<b>📲 Instale o Asas do Brasil como aplicativo</b><p>Abre em tela cheia, com ícone próprio, e funciona <b>sem internet</b>.</p><button class="btn-grande" id="pwa-instalar">Instalar app</button>`);
    box.querySelector("#pwa-instalar").onclick = async () => { evento.prompt(); try { await evento.userChoice; } catch (x) {} evento = null; box.hidden = true; };
  });
  window.addEventListener("appinstalled", () => { if (box) box.hidden = true; if (typeof toast === "function") toast("App instalado!"); });
})();
