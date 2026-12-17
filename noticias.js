// ==========================================================
// Notícias e fontes oficiais. Os "destaques" abaixo foram coletados manualmente em 16/12/2026.
// O painel de feeds ao vivo só funciona com o proxy próprio (worker-proxy.js) e um endereço de feed RSS que você informar.
// ==========================================================
(function () {
  const root = document.getElementById("nt-app");
  if (!root) return;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const DEST = [
    ["Aeroclubes", "Febraero alerta: pelo menos 25 aeroclubes enfrentam risco de despejo", "17/11/2026", "Agência iNFRA", "https://agenciainfra.com/blog/?p=50437", "Relevante para quem busca escola: confirme que o aeroclube segue operando."],
    ["Aeroclubes", "Aeroclube de Canela tinha até 30/11/2026 para desocupar a área", "11/2026", "Click Petróleo e Gás (a partir de CNN Brasil)", "https://clickpetroleoegas.com.br/brasil-pode-enfrentar-apagao-na-formacao-de-pilotos-e-mecanicos-25-aeroclubes-correm-risco-de-fechamento-ou-despejo-e-setor-teme-crise-na-aviacao-rmrm97/", "Veja o que aconteceu desde então antes de ir."],
    ["Licenças", "ANAC divulga proposta de emenda ao RBAC 61 (licenças, habilitações e certificados)", "02/2026", "ANAC Informa (fev/2026)", "https://www.gov.br/anac/pt-br/noticias/newsletter/AnacInformaEdiodefevereirode2026.pdf", "O RBAC 61 define requisitos de PP, PC e demais licenças. Acompanhe mudanças."],
    ["Diário de bordo", "ANAC ampliou o prazo para adoção dos novos modelos de Diário de Bordo", "2026", "Página inicial da ANAC", "https://www.gov.br/anac/pt-br", "Relacionado à aba Diário de bordo do site."],
    ["ANAC", "Newsletter mensal ANAC Informa (resumo das principais notícias da Agência)", "mensal", "ANAC", "https://www.gov.br/anac/pt-br/noticias/newsletter/AnacInformaEdiodeagostode2026.pdf", "Exemplo: edição de agosto de 2026. As outras seguem o mesmo padrão de endereço."],
  ];
  const FONTES = [
    ["ANAC · Notícias", "https://www.gov.br/anac/pt-br/noticias", "Regulação, licenças, concursos e passageiros."],
    ["ANAC · Página inicial", "https://www.gov.br/anac/pt-br", "Serviços, legislação (RBAC), consultas públicas."],
    ["Agência iNFRA", "https://agenciainfra.com/blog/tag/febraero/", "Notícias de infraestrutura e aviação (tag Febraero)."],
    ["Federação Brasileira de Voo em Planadores", "https://planadores.org.br/", "Aeroclubes filiados e competições."],
    ["Consulta pública sobre RBAC 141 (escolas)", "https://www.gov.br/pt-br/servicos/obter-certificacao-para-centro-de-instrucao-de-aviacao-civil", "Como uma escola é certificada pela ANAC."],
  ];
  let feeds = ler("asas.nt.feeds", []);
  const prox = () => (ler("asas.proxy", "") || "").trim().replace(/\/$/, "");
  root.innerHTML = `
    <h4 class="subtitulo-painel">Destaques (coletados em 16/12/2026)</h4>
    <div class="nt-lista">${DEST.map((d) => `<article class="nt-item"><span class="nt-tag">${esc(d[0])}</span><h5><a href="${d[4]}" target="_blank" rel="noopener">${esc(d[1])}</a></h5><p>${esc(d[5])}</p><small>${esc(d[3])} · ${esc(d[2])}</small></article>`).join("")}</div>
    <h4 class="subtitulo-painel">Fontes oficiais para acompanhar</h4>
    <ul class="nt-fontes">${FONTES.map((f) => `<li><a href="${f[1]}" target="_blank" rel="noopener">${esc(f[0])}</a> <small>${esc(f[2])}</small></li>`).join("")}</ul>
    <h4 class="subtitulo-painel">Meus feeds (RSS) ao vivo</h4>
    <p class="legenda">Cole o endereço de um feed RSS/Atom (se o site oferecer). Requer o proxy próprio configurado na aba Meteorologia.</p>
    <div class="fr-linha"><input id="nt-url" type="text" placeholder="https://site-de-noticias/feed" style="flex:1 1 300px"><button class="btn-peq" id="nt-add">Adicionar</button></div>
    <div id="nt-feeds" class="chips"></div><div id="nt-itens" class="nt-lista"></div>
    <p class="aviso">Os destaques não são atualizados automaticamente: servem de ponto de partida. Confirme sempre nas fontes oficiais.</p>`;
  const $ = (s) => root.querySelector(s);
  function chips() { $("#nt-feeds").innerHTML = feeds.map((f, i) => `<span class="chip"><button type="button" class="nt-go" data-i="${i}">${esc(new URL(f).hostname)}</button> <button type="button" class="nt-x" data-x="${i}" aria-label="Remover">✕</button></span>`).join(""); $("#nt-feeds").querySelectorAll("[data-i]").forEach((b) => b.onclick = () => carrega(feeds[+b.dataset.i])); $("#nt-feeds").querySelectorAll("[data-x]").forEach((b) => b.onclick = () => { feeds.splice(+b.dataset.x, 1); guardar("asas.nt.feeds", feeds); chips(); }); }
  async function carrega(url) {
    const p = prox(); if (!p) { $("#nt-itens").innerHTML = `<p class="aviso">Configure o proxy na aba Meteorologia (seção “Proxy próprio”) para ler feeds ao vivo.</p>`; return; }
    $("#nt-itens").innerHTML = `<p class="legenda">Carregando…</p>`;
    try {
      const r = await fetch(`${p}/?url=${encodeURIComponent(url)}`); if (!r.ok) throw new Error("HTTP " + r.status);
      const x = new DOMParser().parseFromString(await r.text(), "text/xml"); const it = [...x.querySelectorAll("item, entry")].slice(0, 10);
      if (!it.length) throw new Error("sem itens");
      $("#nt-itens").innerHTML = it.map((e) => { const t = (e.querySelector("title") || {}).textContent || "(sem título)"; const l = e.querySelector("link"); const href = l ? (l.getAttribute("href") || l.textContent) : "#"; const d = (e.querySelector("pubDate, updated, published") || {}).textContent || ""; return `<article class="nt-item"><h5><a href="${esc(href)}" target="_blank" rel="noopener">${esc(t)}</a></h5><small>${esc(d.slice(0, 25))}</small></article>`; }).join("");
    } catch (e) { $("#nt-itens").innerHTML = `<p class="aviso">Não consegui ler esse feed (${esc(e.message)}). Confira o endereço e se o domínio está na lista permitida do seu proxy.</p>`; }
  }
  $("#nt-add").onclick = () => { const u = $("#nt-url").value.trim(); try { new URL(u); } catch (e) { return toast("Endereço inválido."); } if (!feeds.includes(u)) feeds.push(u); guardar("asas.nt.feeds", feeds); $("#nt-url").value = ""; chips(); carrega(u); };
  chips();
})();
