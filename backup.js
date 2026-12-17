// ==========================================================
// Meus dados: exportar e importar tudo o que o site guarda neste navegador (chaves "asas.*").
// ==========================================================
(function () {
  const root = document.getElementById("bk-app");
  if (!root) return;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const NOMES = [
    ["asas.diario", "Diário de bordo"], ["asas.fraseo", "Fraseologia (placar e revisão)"], ["asas.rv", "Treino por voz"],
    ["asas.sim", "Simulados"], ["asas.val", "Controle de validades"], ["asas.aulas", "Mini-aulas"], ["asas.av", "Aeronaves (quiz)"], ["asas.tema", "Aparência (tema)"], ["asas.fonte", "Aparência (letra)"], ["asas.layout", "Aparência (menu)"], ["asas.tf", "Tráfego ao vivo"], ["asas.ils", "Simulador ILS"], ["asas.pouso", "Simulador de pouso"], ["asas.ck", "Checklists"],
    ["asas.ea", "Quiz de espaço aéreo"], ["asas.treino", "Treino de questões"], ["asas.estudo", "Plano de estudo"], ["asas.plano", "Plano de estudo"], ["asas.fluxo", "Fluxograma"],
    ["asas.mt", "METAR e TAF (favoritos)"], ["asas.nt", "Notícias (feeds)"], ["asas.pl", "Planejador de voo"], ["asas.mapa", "Mapa"],
    ["asas.hangar", "Hangar do piloto"], ["asas.fluxo", "Fluxograma"],
  ];
  const nomeDe = (k) => { const m = NOMES.filter(([p]) => k.startsWith(p)).sort((a, b) => b[0].length - a[0].length)[0]; return m ? m[1] : "Outros"; };
  const lerChaves = () => { const o = {}; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith("asas.") && k !== "asas.backup.ultimo") o[k] = localStorage.getItem(k); } } catch (e) { /* ignora */ } return o; };
  const kb = (n) => (n / 1024).toFixed(n > 10240 ? 0 : 1) + " KB";

  function tela(aviso) {
    const d = lerChaves(), ks = Object.keys(d), grupos = {};
    ks.forEach((k) => { const g = nomeDe(k); (grupos[g] = grupos[g] || { n: 0, b: 0 }); grupos[g].n++; grupos[g].b += (d[k] || "").length; });
    let ult = null; try { ult = localStorage.getItem("asas.backup.ultimo"); } catch (e) { /* ignora */ }
    root.innerHTML = `
      <div class="res-grade"><div class="res-card dest"><span>Itens guardados</span><strong>${ks.length}</strong><small>${kb(ks.reduce((a, k) => a + (d[k] || "").length, 0))} neste navegador</small></div>
        <div class="res-card"><span>Último backup</span><strong>${ult ? esc(ult) : "nunca"}</strong><small>${ult ? "" : "faça agora, é rápido"}</small></div></div>
      ${aviso ? `<div class="tr-exp ok" role="status">${aviso}</div>` : ""}
      <div class="bk-acoes">
        <button class="btn-grande" id="bk-exp">⬇ Baixar meu backup</button>
        <label class="btn-peq bk-imp">⬆ Importar backup<input type="file" id="bk-file" accept="application/json,.json" hidden></label>
      </div>
      <label class="bk-modo"><input type="radio" name="bk-modo" value="mesclar" checked> Mesclar: mantém o que já existe e acrescenta o do arquivo</label>
      <label class="bk-modo"><input type="radio" name="bk-modo" value="substituir"> Substituir: apaga os dados atuais do site antes de importar</label>
      <h4 class="subtitulo-painel">O que está guardado</h4>
      ${ks.length ? `<ul class="bk-lista">${Object.entries(grupos).map(([n, v]) => `<li><b>${esc(n)}</b> <span>${v.n} ite${v.n === 1 ? "m" : "ns"} · ${kb(v.b)}</span></li>`).join("")}</ul>` : "<p class=\"legenda\">Ainda não há dados guardados.</p>"}
      <h4 class="subtitulo-painel">Zona de risco</h4>
      <button class="btn-peq" id="bk-limpa">Apagar todos os dados do site neste aparelho</button>`;
    root.querySelector("#bk-exp").onclick = exporta;
    root.querySelector("#bk-file").onchange = (e) => importa(e.target.files[0]);
    const lb = root.querySelector("#bk-limpa");
    lb.onclick = () => {
      if (!lb.dataset.sim) { lb.dataset.sim = 1; lb.textContent = "Tem certeza? Clique de novo para apagar tudo"; lb.classList.add("perigo"); setTimeout(() => { if (lb.isConnected) { delete lb.dataset.sim; lb.textContent = "Apagar todos os dados do site neste aparelho"; lb.classList.remove("perigo"); } }, 5000); return; }
      try { Object.keys(lerChaves()).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* ignora */ }
      tela("Dados apagados. A página será recarregada para voltar ao estado inicial."); setTimeout(() => location.reload(), 1200);
    };
  }

  function exporta() {
    const d = lerChaves(), pac = { app: "asas-do-brasil", versao: 1, data: new Date().toISOString(), dados: d };
    const blob = new Blob([JSON.stringify(pac, null, 1)], { type: "application/json" });
    const url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = `asas-do-brasil-backup-${new Date().toISOString().slice(0, 10)}.json`; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    try { localStorage.setItem("asas.backup.ultimo", new Date().toLocaleDateString("pt-BR")); } catch (e) { /* ignora */ }
    tela(`Backup baixado (${Object.keys(d).length} itens). Guarde o arquivo em um lugar seguro, como o Google Drive ou o e-mail.`);
  }

  function importa(f) {
    if (!f) return;
    if (f.size > 5 * 1024 * 1024) return tela("Arquivo grande demais para ser um backup deste site.");
    const modo = (root.querySelector('input[name="bk-modo"]:checked') || {}).value || "mesclar";
    const r = new FileReader();
    r.onerror = () => tela("Não consegui ler o arquivo.");
    r.onload = () => {
      let pac; try { pac = JSON.parse(r.result); } catch (e) { return tela("Este arquivo não é um JSON válido."); }
      if (!pac || pac.app !== "asas-do-brasil" || !pac.dados || typeof pac.dados !== "object") return tela("Este arquivo não parece ser um backup do Asas do Brasil.");
      const ent = Object.entries(pac.dados).filter(([k, v]) => /^asas\.[\w.\-]{1,80}$/.test(k) && typeof v === "string" && v.length < 2e6);
      if (!ent.length) return tela("O backup não tem nenhum dado aproveitável.");
      try {
        if (modo === "substituir") Object.keys(lerChaves()).forEach((k) => localStorage.removeItem(k));
        ent.forEach(([k, v]) => localStorage.setItem(k, v));
      } catch (e) { return tela("Não foi possível gravar os dados neste navegador (armazenamento cheio ou bloqueado)."); }
      tela(`Importados ${ent.length} itens (${modo === "substituir" ? "substituindo" : "mesclando"}). Recarregando para aplicar…`);
      setTimeout(() => location.reload(), 1200);
    };
    r.readAsText(f);
  }
  tela();
})();
