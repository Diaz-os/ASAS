// ==========================================================
// Diário de bordo: logbook digital, metas e previsão de chegada
// ==========================================================
(function () {
  const root = document.getElementById("dg-app");
  if (!root) return;
  const LS = "asas.diario.v1";
  const METRICAS = { total: "Horas totais", pic: "Horas como comandante", dual: "Horas de instrução (duplo)", solo: "Horas solo", noite: "Horas noturnas", ifr: "Horas de instrumentos", nav: "Horas de navegação", pousos: "Pousos" };
  const METAS_PADRAO = () => [
    { id: "pp", nome: "Piloto Privado (PP)", m: "total", v: 40 },
    { id: "pc", nome: "Piloto Comercial (PC)", m: "total", v: 150 },
    { id: "cavag", nome: "CAVAG: horas totais", m: "total", v: 400 },
    { id: "cavag-pic", nome: "CAVAG: horas como comandante", m: "pic", v: 100 },
    { id: "pla", nome: "Piloto de Linha Aérea (PLA)", m: "total", v: 1500 },
  ];
  let D = ler(LS, null) || { voos: [], metas: METAS_PADRAO() };
  if (!Array.isArray(D.voos)) D.voos = [];
  if (!Array.isArray(D.metas) || !D.metas.length) D.metas = METAS_PADRAO();
  let editando = null;
  let confirmando = null;

  // ---------- utilidades ----------
  const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const dataDe = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d, 12); };
  const parseH = (v) => {
    v = String(v == null ? "" : v).trim().replace(",", ".");
    if (!v) return 0;
    if (v.includes(":")) { const [h, m] = v.split(":"); const x = (+h || 0) + (+m || 0) / 60; return isFinite(x) ? x : NaN; }
    const x = parseFloat(v); return isFinite(x) ? x : NaN;
  };
  const fh = (h) => { const m = Math.round(h * 60); return `${Math.floor(m / 60)}:${pad(m % 60)}`; };
  const brl = (x) => "R$ " + Math.round(x).toLocaleString("pt-BR");
  const salvar = () => guardar(LS, D);
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  // ---------- cálculos ----------
  function somar(voos) {
    const t = { total: 0, dual: 0, solo: 0, pic: 0, noite: 0, ifr: 0, nav: 0, pousos: 0, custo: 0, hComCusto: 0 };
    voos.forEach((v) => {
      t.total += v.h;
      if (v.funcao === "dual") t.dual += v.h; else if (v.funcao === "solo") t.solo += v.h;
      if (v.funcao === "solo" || v.funcao === "pic") t.pic += v.h;
      t.noite += v.noite || 0; t.ifr += v.ifr || 0; t.nav += v.nav || 0; t.pousos += v.pousos || 0;
      if (v.custo > 0) { t.custo += v.custo; t.hComCusto += v.h; }
    });
    return t;
  }
  function ritmo(voos, metrica) {
    // horas (ou pousos) por dia nos últimos 90 dias, a partir do primeiro voo (mínimo de 30 dias)
    if (!voos.length) return null;
    const hoje = new Date(); hoje.setHours(12, 0, 0, 0);
    const ini = new Date(hoje); ini.setDate(ini.getDate() - 90);
    const rec = voos.filter((v) => { const d = dataDe(v.data); return d >= ini && d <= hoje; });
    if (!rec.length) return 0;
    const primeiro = rec.reduce((a, v) => (dataDe(v.data) < a ? dataDe(v.data) : a), hoje);
    const dias = Math.max(30, Math.round((hoje - primeiro) / 86400000) + 1);
    return somar(rec)[metrica] / dias;
  }
  const mesAno = (d) => d.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });

  // ---------- renderização ----------
  function renderResumo(t) {
    const tile = (n, v, u) => `<div class="dg-tile"><b>${v}</b><span>${n}${u ? " <small>" + u + "</small>" : ""}</span></div>`;
    $("#dg-resumo").innerHTML =
      tile("Horas totais", fh(t.total), "h") + tile("Como comandante", fh(t.pic), "h") + tile("Instrução (duplo)", fh(t.dual), "h") +
      tile("Solo", fh(t.solo), "h") + tile("Noturno", fh(t.noite), "h") + tile("Instrumentos", fh(t.ifr), "h") +
      tile("Navegação", fh(t.nav), "h") + tile("Pousos", t.pousos, "") + tile("Gasto registrado", t.custo ? brl(t.custo) : "—", "");
  }

  function renderMetas(t) {
    const cph = t.hComCusto > 0 ? t.custo / t.hComCusto : 0;
    const linhas = D.metas.map((m) => {
      const atual = t[m.m] || 0; const v = +m.v || 0; const pct = v ? Math.min(100, (atual / v) * 100) : 0;
      const falta = Math.max(0, v - atual); const feita = v > 0 && atual >= v;
      const isH = m.m !== "pousos"; const un = isH ? "h" : "pousos";
      const fmt = (x) => (isH ? fh(x) : Math.round(x));
      let prev = "";
      if (feita) prev = "Meta atingida! 🎉";
      else {
        const r = ritmo(D.voos, m.m);
        if (r === null) prev = "Registre voos para ver a previsão.";
        else if (r === 0) prev = "Sem voos nos últimos 90 dias: a previsão volta quando você voltar a voar.";
        else {
          const dias = falta / r; const data = new Date(); data.setDate(data.getDate() + Math.ceil(dias));
          prev = `No seu ritmo (${isH ? fh(r * 30) + " h" : Math.round(r * 30) + " pousos"} por mês) você chega em <b>${mesAno(data)}</b>.`;
          if (m.m === "total" || m.m === "pic") { if (cph) prev += ` Custo estimado do que falta: <b>${brl(falta * cph)}</b> (média de ${brl(cph)} por hora).`; }
        }
      }
      return `<div class="dg-meta${feita ? " feita" : ""}">
        <div class="dg-meta-topo"><b>${esc(m.nome)}</b>
          <span>${fmt(atual)} de <input type="number" min="1" step="1" value="${v}" data-meta="${esc(m.id)}" aria-label="Meta de ${esc(m.nome)}"> ${un}</span>
          ${m.custom ? `<button type="button" class="chip mini" data-rmmeta="${esc(m.id)}">remover</button>` : ""}</div>
        <div class="dg-barra"><i style="width:${pct}%"></i></div>
        <small>${feita ? "" : `Faltam <b>${fmt(falta)} ${un}</b>. `}${prev}</small></div>`;
    }).join("");
    $("#dg-metas").innerHTML = linhas +
      `<details class="dg-nova"><summary>＋ Criar meta pessoal</summary>
        <div class="hg-form"><label>Nome<input id="dg-mn" type="text" placeholder="Ex.: 20 h de instrumentos"></label>
        <label>Medida<select id="dg-mm">${Object.entries(METRICAS).map(([k, n]) => `<option value="${k}">${n}</option>`).join("")}</select></label>
        <label>Valor<input id="dg-mv" type="number" min="1" value="20"></label></div>
        <button type="button" class="btn-peq" id="dg-mok">Adicionar meta</button></details>
      <p class="legenda">As metas iniciais são valores de referência do site (PC 150 h, PLA 1.500 h, CAVAG 400 h e 100 h de comandante). As fontes divergem em alguns casos: confirme no RBAC 61 e com a escola, e ajuste os números acima.</p>`;
  }

  function renderGrafico() {
    const hoje = new Date(); const meses = [];
    for (let i = 11; i >= 0; i--) { const d = new Date(hoje.getFullYear(), hoje.getMonth() - i, 1); meses.push({ k: `${d.getFullYear()}-${pad(d.getMonth() + 1)}`, n: d.toLocaleDateString("pt-BR", { month: "short" }).replace(".", ""), h: 0 }); }
    D.voos.forEach((v) => { const m = meses.find((x) => x.k === v.data.slice(0, 7)); if (m) m.h += v.h; });
    const max = Math.max(1, ...meses.map((m) => m.h));
    const W = 620, H = 190, bw = 34, gap = (W - 12 * bw) / 13;
    const barras = meses.map((m, i) => {
      const x = gap + i * (bw + gap), h = (m.h / max) * 130, y = 150 - h;
      return `<rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="4" fill="${m.h ? "#8f1d1d" : "#d8c79a"}"><title>${m.n}: ${fh(m.h)} h</title></rect>
        ${m.h ? `<text x="${x + bw / 2}" y="${y - 5}" text-anchor="middle" font-size="11" fill="#5e0f0f" font-weight="700">${fh(m.h)}</text>` : ""}
        <text x="${x + bw / 2}" y="170" text-anchor="middle" font-size="11" fill="#5a4630">${m.n}</text>`;
    }).join("");
    $("#dg-graf").innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="dg-svg" role="img" aria-label="Horas voadas por mês nos últimos 12 meses"><line x1="0" y1="150" x2="${W}" y2="150" stroke="#8a5a2b"/>${barras}</svg>`;
    const porAc = {}; D.voos.forEach((v) => { const k = (v.acft || "Sem aeronave").toUpperCase(); porAc[k] = (porAc[k] || 0) + v.h; });
    const top = Object.entries(porAc).sort((a, b) => b[1] - a[1]).slice(0, 5); const mx = top.length ? top[0][1] : 1;
    $("#dg-acft").innerHTML = top.length ? top.map(([k, h]) => `<div class="tr-barra"><span>${esc(k)}</span><div><i class="bom" style="width:${(h / mx) * 100}%"></i></div><b>${fh(h)}</b></div>`).join("") : '<p class="legenda">As aeronaves aparecem aqui quando você registrar voos.</p>';
  }

  const MARCOS = [
    ["Primeiro voo", (t, n) => n >= 1], ["Primeiro solo", (t) => t.solo > 0], ["Primeira navegação", (t) => t.nav > 0],
    ["Voo noturno", (t) => t.noite > 0], ["Voo por instrumentos", (t) => t.ifr > 0], ["50 pousos", (t) => t.pousos >= 50],
    ...[10, 25, 50, 100, 150, 500, 1000, 1500].map((h) => [`${h} h`, (t) => t.total >= h]),
  ];
  function renderMarcos(t) {
    const n = D.voos.length;
    $("#dg-marcos").innerHTML = MARCOS.map(([nome, f]) => { const ok = f(t, n); return `<span class="dg-marco${ok ? " ok" : ""}">${ok ? "🏅" : "🔒"} ${nome}</span>`; }).join("");
  }

  function renderLista() {
    const v = D.voos.slice().sort((a, b) => (a.data < b.data ? 1 : a.data > b.data ? -1 : 0));
    if (!v.length) { $("#dg-lista").innerHTML = '<p class="legenda">Nenhum voo registrado ainda. Preencha o formulário acima ou carregue voos de exemplo para ver como funciona.</p>'; return; }
    $("#dg-lista").innerHTML = `<div class="tabela-rolagem"><table class="dg-tab"><thead><tr><th>Data</th><th>Aeronave</th><th>Rota</th><th>Função</th><th>Tempo</th><th>Noite</th><th>IFR</th><th>Nav</th><th>Pousos</th><th>Custo</th><th></th></tr></thead><tbody>
      ${v.map((x) => `<tr class="${x.ex ? "ex" : ""}"><td>${dataDe(x.data).toLocaleDateString("pt-BR")}</td><td>${esc(x.acft) || "—"}</td><td>${esc(x.de)}${x.de || x.para ? " → " : ""}${esc(x.para)}</td>
        <td>${{ dual: "Instrução", solo: "Solo", pic: "Comandante" }[x.funcao]}</td><td><b>${fh(x.h)}</b></td><td>${x.noite ? fh(x.noite) : "—"}</td><td>${x.ifr ? fh(x.ifr) : "—"}</td><td>${x.nav ? fh(x.nav) : "—"}</td><td>${x.pousos || "—"}</td><td>${x.custo ? brl(x.custo) : "—"}</td>
        <td class="dg-acoes"><button type="button" class="chip mini" data-edit="${x.id}">editar</button><button type="button" class="chip mini" data-del="${x.id}">${confirmando === x.id ? "confirmar?" : "excluir"}</button></td></tr>${x.obs ? `<tr class="obs"><td></td><td colspan="10"><small>${esc(x.obs)}</small></td></tr>` : ""}`).join("")}</tbody></table></div>`;
  }

  function render() {
    const t = somar(D.voos);
    renderResumo(t); renderMetas(t); renderGrafico(); renderMarcos(t); renderLista();
    const temEx = D.voos.some((v) => v.ex);
    $("#dg-ex").textContent = temEx ? "Remover voos de exemplo" : "Carregar voos de exemplo";
    $("#dg-ex").hidden = !temEx && D.voos.length > 0;
  }

  // ---------- formulário ----------
  function montar() {
    root.innerHTML = `
      <div class="dg-tiles" id="dg-resumo"></div>
      <h4 class="subtitulo-painel">Metas e previsão</h4>
      <div id="dg-metas"></div>
      <div class="dg-dupla">
        <div><h4 class="subtitulo-painel">Horas por mês (últimos 12 meses)</h4><div id="dg-graf"></div></div>
        <div><h4 class="subtitulo-painel">Aeronaves mais usadas</h4><div class="tr-desemp" id="dg-acft"></div></div>
      </div>
      <h4 class="subtitulo-painel">Conquistas</h4>
      <div class="dg-marcos" id="dg-marcos"></div>
      <h4 class="subtitulo-painel">Registrar voo</h4>
      <form id="dg-form" class="dg-form" autocomplete="off">
        <div class="hg-form">
          <label>Data<input id="dg-data" type="date" required></label>
          <label>Aeronave (matrícula/modelo)<input id="dg-acft-in" type="text" placeholder="PT-ABC C152"></label>
          <label>De (ICAO)<input id="dg-de" type="text" maxlength="4" placeholder="SBBR"></label>
          <label>Para (ICAO)<input id="dg-para" type="text" maxlength="4" placeholder="SBGO"></label>
          <label>Tempo de voo (h:mm ou decimal)<input id="dg-dur" type="text" inputmode="decimal" placeholder="1:30" required></label>
          <label>Função<select id="dg-funcao"><option value="dual">Instrução (com instrutor)</option><option value="solo">Solo</option><option value="pic">Comandante (PIC)</option></select></label>
          <label>Noturno (opcional)<input id="dg-noite" type="text" inputmode="decimal" placeholder="0:00"></label>
          <label>Instrumentos (opcional)<input id="dg-ifr" type="text" inputmode="decimal" placeholder="0:00"></label>
          <label>Navegação (opcional)<input id="dg-nav" type="text" inputmode="decimal" placeholder="0:00"></label>
          <label>Pousos<input id="dg-pousos" type="number" min="0" value="1"></label>
          <label>Custo do voo (R$, opcional)<input id="dg-custo" type="text" inputmode="decimal" placeholder="650"></label>
          <label>Observações<input id="dg-obs" type="text" placeholder="Ex.: pouso de través, treino de pane"></label>
        </div>
        <p class="tr-exp no" id="dg-erro" hidden></p>
        <div class="est-acoes"><button type="submit" class="btn-grande" id="dg-salvar">Salvar voo</button><button type="button" class="btn-peq" id="dg-cancelar" hidden>Cancelar edição</button></div>
      </form>
      <h4 class="subtitulo-painel">Seus voos</h4>
      <div id="dg-lista"></div>
      <div class="est-acoes dg-ferr">
        <button type="button" class="btn-peq" id="dg-ex"></button>
        <button type="button" class="btn-peq" id="dg-csv">Baixar planilha (CSV)</button>
        <button type="button" class="btn-peq" id="dg-json">Baixar backup (JSON)</button>
        <label class="btn-peq dg-imp">Importar backup<input type="file" id="dg-imp" accept="application/json,.json" hidden></label>
        <button type="button" class="btn-peq" id="dg-limpar">Apagar tudo</button>
      </div>`;
    $("#dg-data").value = iso(new Date());
    ligar(); render();
  }

  function erro(msg) { const e = $("#dg-erro"); e.hidden = !msg; e.textContent = msg || ""; }
  function limparForm() {
    editando = null; $("#dg-form").reset(); $("#dg-data").value = iso(new Date()); $("#dg-pousos").value = 1;
    $("#dg-salvar").textContent = "Salvar voo"; $("#dg-cancelar").hidden = true; erro("");
  }

  function lerForm() {
    const h = parseH($("#dg-dur").value), noite = parseH($("#dg-noite").value), ifr = parseH($("#dg-ifr").value), nav = parseH($("#dg-nav").value);
    const custo = parseFloat(String($("#dg-custo").value).replace(",", ".")) || 0;
    if (!$("#dg-data").value) return erro("Informe a data."), null;
    if (!(h > 0) || h > 24) return erro("Informe o tempo de voo (ex.: 1:30 ou 1,5), de no máximo 24 horas."), null;
    if ([noite, ifr, nav].some((x) => isNaN(x) || x < 0)) return erro("Confira os campos de noturno, instrumentos e navegação."), null;
    if (noite > h + 0.001 || ifr > h + 0.001 || nav > h + 0.001) return erro("Noturno, instrumentos e navegação não podem passar do tempo total do voo."), null;
    erro("");
    return { id: editando || uid(), data: $("#dg-data").value, acft: $("#dg-acft-in").value.trim(), de: $("#dg-de").value.trim().toUpperCase(), para: $("#dg-para").value.trim().toUpperCase(), h, funcao: $("#dg-funcao").value, noite, ifr, nav, pousos: Math.max(0, parseInt($("#dg-pousos").value, 10) || 0), custo, obs: $("#dg-obs").value.trim() };
  }

  // ---------- exemplo, exportação e eventos ----------
  function exemplo() {
    const base = [["dual", 1.0, 1, 0, 0, 0], ["dual", 1.2, 3, 0, 0, 0], ["dual", 1.0, 4, 0, 0, 0], ["dual", 1.3, 3, 0, 0, 0.8], ["dual", 1.0, 5, 0, 0, 0], ["solo", 0.5, 3, 0, 0, 0], ["solo", 1.0, 2, 0, 0, 0], ["pic", 1.5, 2, 0, 0, 1.5], ["dual", 1.2, 2, 1.2, 0, 0], ["pic", 2.0, 2, 0, 0, 2.0], ["dual", 1.0, 3, 0, 0.7, 0], ["pic", 1.4, 4, 0, 0, 1.4]];
    const hoje = new Date(); hoje.setHours(12, 0, 0, 0);
    return base.map((b, i) => { const d = new Date(hoje); d.setDate(d.getDate() - (84 - i * 7)); return { id: "ex" + i, ex: true, data: iso(d), acft: "PT-EXE C152", de: "SBXX", para: "SBXX", h: b[1], funcao: b[0], noite: b[3], ifr: b[4], nav: b[5], pousos: b[2], custo: Math.round(b[1] * 650), obs: i === 0 ? "Exemplo fictício" : "" }; });
  }
  function baixar(nome, texto, tipo) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([texto], { type: tipo }));
    a.download = nome; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  const csvCel = (v) => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';

  function ligar() {
    $("#dg-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const v = lerForm(); if (!v) return;
      const i = D.voos.findIndex((x) => x.id === v.id);
      if (i >= 0) D.voos[i] = v; else D.voos.push(v);
      salvar(); toast(i >= 0 ? "Voo atualizado" : `Voo salvo: ${fh(v.h)} h`); limparForm(); render();
    });
    $("#dg-cancelar").addEventListener("click", limparForm);
    root.addEventListener("click", (e) => {
      const t = e.target; let b;
      if ((b = t.closest("[data-edit]"))) {
        const v = D.voos.find((x) => x.id === b.dataset.edit); if (!v) return;
        editando = v.id; $("#dg-data").value = v.data; $("#dg-acft-in").value = v.acft; $("#dg-de").value = v.de; $("#dg-para").value = v.para;
        $("#dg-dur").value = fh(v.h); $("#dg-funcao").value = v.funcao; $("#dg-noite").value = v.noite ? fh(v.noite) : ""; $("#dg-ifr").value = v.ifr ? fh(v.ifr) : ""; $("#dg-nav").value = v.nav ? fh(v.nav) : "";
        $("#dg-pousos").value = v.pousos; $("#dg-custo").value = v.custo || ""; $("#dg-obs").value = v.obs;
        $("#dg-salvar").textContent = "Atualizar voo"; $("#dg-cancelar").hidden = false; $("#dg-form").scrollIntoView({ behavior: "smooth", block: "center" });
      } else if ((b = t.closest("[data-del]"))) {
        if (confirmando === b.dataset.del) { D.voos = D.voos.filter((x) => x.id !== b.dataset.del); confirmando = null; salvar(); toast("Voo excluído"); render(); }
        else { confirmando = b.dataset.del; renderLista(); setTimeout(() => { if (confirmando) { confirmando = null; renderLista(); } }, 3500); }
      } else if (t.closest("#dg-mok")) {
        const nome = $("#dg-mn").value.trim(), v = parseFloat($("#dg-mv").value);
        if (!nome || !(v > 0)) return toast("Dê um nome e um valor para a meta");
        D.metas.push({ id: "c" + uid(), nome, m: $("#dg-mm").value, v, custom: true }); salvar(); render();
      } else if ((b = t.closest("[data-rmmeta]"))) {
        D.metas = D.metas.filter((m) => m.id !== b.dataset.rmmeta); salvar(); render();
      } else if (t.closest("#dg-ex")) {
        if (D.voos.some((v) => v.ex)) D.voos = D.voos.filter((v) => !v.ex); else D.voos.push(...exemplo());
        salvar(); render();
      } else if (t.closest("#dg-csv")) {
        if (!D.voos.length) return toast("Nenhum voo para exportar");
        const cab = ["Data", "Aeronave", "De", "Para", "Função", "Tempo (h)", "Noturno (h)", "Instrumentos (h)", "Navegação (h)", "Pousos", "Custo (R$)", "Observações"];
        const linhas = D.voos.slice().sort((a, b) => (a.data < b.data ? -1 : 1)).map((v) => [v.data, v.acft, v.de, v.para, { dual: "Instrução", solo: "Solo", pic: "Comandante" }[v.funcao], v.h.toFixed(2), v.noite.toFixed(2), v.ifr.toFixed(2), v.nav.toFixed(2), v.pousos, v.custo, v.obs].map(csvCel).join(";"));
        baixar("diario-de-bordo.csv", "\ufeff" + [cab.map(csvCel).join(";"), ...linhas].join("\r\n"), "text/csv;charset=utf-8");
      } else if (t.closest("#dg-json")) {
        baixar("diario-de-bordo-backup.json", JSON.stringify(D, null, 2), "application/json");
      } else if (t.closest("#dg-limpar")) {
        const bt = $("#dg-limpar");
        if (bt.dataset.ok) { D = { voos: [], metas: METAS_PADRAO() }; salvar(); bt.textContent = "Apagar tudo"; delete bt.dataset.ok; limparForm(); render(); toast("Diário apagado"); }
        else { bt.dataset.ok = "1"; bt.textContent = "Clique de novo para confirmar"; setTimeout(() => { delete bt.dataset.ok; bt.textContent = "Apagar tudo"; }, 3500); }
      }
    });
    root.addEventListener("change", (e) => {
      const i = e.target.closest("[data-meta]");
      if (i) { const m = D.metas.find((x) => x.id === i.dataset.meta); const v = parseFloat(i.value); if (m && v > 0) { m.v = v; salvar(); render(); } }
      if (e.target.id === "dg-imp") {
        const f = e.target.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          try {
            const j = JSON.parse(r.result);
            if (!j || !Array.isArray(j.voos)) throw new Error("formato");
            const ids = new Set(D.voos.map((v) => v.id)); let novos = 0;
            j.voos.forEach((v) => {
              if (!v || typeof v.data !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v.data) || !(v.h > 0)) return;
              if (ids.has(v.id)) return;
              D.voos.push({ id: String(v.id || uid()), data: v.data, acft: String(v.acft || ""), de: String(v.de || ""), para: String(v.para || ""), h: +v.h, funcao: ["dual", "solo", "pic"].includes(v.funcao) ? v.funcao : "dual", noite: +v.noite || 0, ifr: +v.ifr || 0, nav: +v.nav || 0, pousos: +v.pousos || 0, custo: +v.custo || 0, obs: String(v.obs || ""), ex: !!v.ex }); novos++;
            });
            if (Array.isArray(j.metas) && j.metas.length) D.metas = j.metas.filter((m) => m && METRICAS[m.m] && m.v > 0 && m.nome).map((m) => ({ id: String(m.id || uid()), nome: String(m.nome), m: m.m, v: +m.v, custom: !!m.custom }));
            salvar(); render(); toast(`${novos} voo(s) importado(s)`);
          } catch (err) { toast("Arquivo inválido: use um backup baixado por este diário"); }
          e.target.value = "";
        };
        r.readAsText(f);
      }
    });
  }

  montar();
})();
