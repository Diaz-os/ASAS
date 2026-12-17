// ==========================================================
// METAR e TAF: busca ao vivo (quando o navegador permitir) + plano B que sempre funciona
// Fonte dos dados ao vivo: NOAA Aviation Weather Center (aviationweather.gov), API pública sem chave.
// Atenção: esse servidor NÃO libera acesso direto de sites de terceiros (CORS). Por isso há 3 caminhos:
//   1) busca direta (pode falhar), 2) proxy próprio opcional (worker-proxy.js), 3) colar o texto.
// ==========================================================
(function () {
  const root = document.getElementById("mt-app");
  if (!root) return;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const lista = window.MapaBR ? window.MapaBR.lista() : [];
  let fav = ler("asas.mt.fav", ["SBBR", "SBGR", "SBSP", "SBBI"]);
  const proxy = () => (ler("asas.proxy", "") || "").trim().replace(/\/$/, "");

  root.innerHTML = `
    <div class="fr-linha"><input id="mt-icao" list="mt-dl" placeholder="ICAO (ex.: SBBR)" maxlength="4" style="max-width:9em;text-transform:uppercase" autocomplete="off">
      <datalist id="mt-dl">${lista.map((a) => `<option value="${a.icao}">${esc(a.nome)} · ${esc(a.cidade)}/${a.uf}</option>`).join("")}</datalist>
      <button class="btn-grande" id="mt-busca">☁️ Buscar METAR e TAF</button><button class="btn-peq" id="mt-fav">★ Favoritar</button></div>
    <div class="chips" id="mt-favs"></div>
    <div id="mt-res"></div>
    <details class="como-funciona"><summary>⚙️ Proxy próprio (opcional, para o “ao vivo” funcionar sempre)</summary>
      <p>O servidor da NOAA não permite que um site estático leia os dados direto do navegador. Se a busca direta falhar, você pode publicar de graça o arquivo <b>worker-proxy.js</b> (que vai junto com o site) no <b>Cloudflare Workers</b> e colar aqui o endereço do seu worker. Ele só aceita buscar em sites da lista permitida.</p>
      <div class="fr-linha"><input id="mt-proxy" type="text" placeholder="https://seu-worker.seu-usuario.workers.dev" style="flex:1 1 300px"><button class="btn-peq" id="mt-proxy-ok">Salvar</button></div></details>
    <div class="fr-bloco"><h4>Plano B: cole o METAR/TAF</h4><p>Abra a consulta oficial (REDEMET, AISWEB ou <a href="https://aviationweather.gov/data/metar/" target="_blank" rel="noopener">aviationweather.gov</a>), copie o texto e cole aqui para traduzir.</p>
      <textarea id="mt-cola" rows="3" spellcheck="false" placeholder="METAR SBGR 131800Z 09008KT 9999 FEW030 BKN100 27/18 Q1015="></textarea>
      <div class="fr-linha"><button class="btn-peq" id="mt-dec">Decodificar no Hangar</button></div></div>`;
  const $ = (s) => root.querySelector(s);
  $("#mt-proxy").value = proxy();
  $("#mt-proxy-ok").onclick = () => { guardar("asas.proxy", $("#mt-proxy").value.trim()); toast("Proxy salvo."); };
  $("#mt-dec").onclick = () => { const t = $("#mt-cola").value.trim(); if (!t) return toast("Cole um METAR primeiro."); abrirAba("hangar"); if (window.HangarMetar) window.HangarMetar(t.split("\n")[0]); };

  function favs() { $("#mt-favs").innerHTML = fav.map((f) => `<button type="button" class="chip" data-f="${f}">${f}</button>`).join(""); $("#mt-favs").querySelectorAll("[data-f]").forEach((b) => b.onclick = () => { $("#mt-icao").value = b.dataset.f; buscar(); }); }
  $("#mt-fav").onclick = () => { const i = $("#mt-icao").value.trim().toUpperCase(); if (!/^[A-Z]{4}$/.test(i)) return toast("Digite um ICAO de 4 letras."); if (!fav.includes(i)) fav.push(i); else fav = fav.filter((x) => x !== i); guardar("asas.mt.fav", fav); favs(); };

  async function pega(url) {
    const p = proxy(); const alvo = p ? `${p}/?url=${encodeURIComponent(url)}` : url;
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 9000);
    try { const r = await fetch(alvo, { signal: ctl.signal }); if (!r.ok) throw new Error("HTTP " + r.status); return await r.text(); } finally { clearTimeout(t); }
  }
  const taf = (t) => esc(t).replace(/\s(BECMG|TEMPO|FM\d{6}|PROB\d{2})/g, "<br>&nbsp;&nbsp;$1");

  async function buscar() {
    const icao = $("#mt-icao").value.trim().toUpperCase(); const out = $("#mt-res");
    if (!/^[A-Z]{4}$/.test(icao)) { out.innerHTML = `<p class="aviso">Digite um código ICAO de 4 letras.</p>`; return; }
    out.innerHTML = `<p class="legenda">Buscando…</p>`;
    try {
      const [m, t] = await Promise.all([pega(`https://aviationweather.gov/api/data/metar?ids=${icao}&format=raw`), pega(`https://aviationweather.gov/api/data/taf?ids=${icao}&format=raw`)]);
      const M = m.trim(), T = t.trim();
      out.innerHTML = `<div class="fr-bloco"><h4>${icao}${window.MapaBR && window.MapaBR.porIcao[icao] ? " · " + esc(window.MapaBR.porIcao[icao].nome) : ""}</h4>
        <p><b>METAR</b></p><pre class="mt-pre">${M ? esc(M) : "Sem METAR recente para este aeródromo."}</pre>${M ? `<button class="btn-peq" id="mt-d1">Decodificar em português</button>` : ""}
        <p><b>TAF</b></p><pre class="mt-pre">${T ? taf(T) : "Sem TAF para este aeródromo (muitos aeródromos pequenos não têm)."}</pre>
        <p class="legenda">Dados da NOAA (aviationweather.gov), em ${new Date().toLocaleTimeString("pt-BR")}. Para decidir um voo real, use o briefing oficial (REDEMET/AISWEB).</p></div>`;
      const d = out.querySelector("#mt-d1"); if (d) d.onclick = () => { abrirAba("hangar"); if (window.HangarMetar) window.HangarMetar(M.split("\n")[0]); };
    } catch (e) {
      out.innerHTML = `<div class="fr-bloco"><p class="aviso"><b>Não consegui buscar ao vivo.</b> ${proxy() ? "O proxy configurado não respondeu." : "Isto é esperado: o servidor da NOAA bloqueia leituras diretas a partir de sites. Você tem duas saídas:"}</p>
        <ul><li>Abra a consulta oficial: <a href="https://aviationweather.gov/data/metar/?ids=${icao}&taf=1" target="_blank" rel="noopener">aviationweather.gov · ${icao}</a> (ou REDEMET/AISWEB para aeródromos brasileiros), copie o METAR e cole no “Plano B” abaixo.</li><li>Ou configure seu proxy gratuito (abaixo) para o botão buscar funcionar sozinho.</li></ul></div>`;
    }
  }
  $("#mt-busca").onclick = buscar; $("#mt-icao").onkeydown = (e) => { if (e.key === "Enter") buscar(); };
  favs();
})();
