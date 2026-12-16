// ==========================================================
// Treino de questões: treino livre, simulado cronometrado, caderno de erros
// ==========================================================
(function () {
  const root = document.getElementById("tr-app");
  if (!root) return;
  const Q = window.QUESTOES, AR = window.AREAS_Q;
  const K = { stats: "asas.treino.stats", erros: "asas.treino.erros", hist: "asas.treino.hist", dia: "asas.treino.dia", cfg: "asas.treino.cfg" };
  const LET = ["A", "B", "C", "D"];
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const pad = (n) => String(n).padStart(2, "0");
  const hojeISO = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const mmss = (s) => `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
  const emb = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  let cfg = ler(K.cfg, { modo: "treino", areas: Object.keys(AR), n: 10 });
  cfg.areas = (cfg.areas || []).filter((a) => AR[a]);
  if (!cfg.areas.length) cfg.areas = Object.keys(AR);
  let run = null;       // sessão em andamento
  let timer = null;

  // ---------- persistência ----------
  const stats = () => ler(K.stats, {});
  const erros = () => new Set(ler(K.erros, []));
  function registrar(id, ok) {
    const s = stats(); const a = Q[id][0];
    s[a] = s[a] || { ok: 0, tot: 0 };
    s[a].tot++; if (ok) s[a].ok++;
    guardar(K.stats, s);
    const e = erros(); ok ? e.delete(id) : e.add(id); guardar(K.erros, [...e]);
    const d = ler(K.dia, { ultimo: "", seq: 0 }); const h = hojeISO();
    if (d.ultimo !== h) {
      const ont = new Date(); ont.setDate(ont.getDate() - 1);
      const oi = `${ont.getFullYear()}-${pad(ont.getMonth() + 1)}-${pad(ont.getDate())}`;
      d.seq = d.ultimo === oi ? d.seq + 1 : 1; d.ultimo = h; guardar(K.dia, d);
    }
  }

  // ---------- montar questão ----------
  function montar(id) {
    const q = Q[id];
    const todas = emb([q[2], ...q[3]]);
    return { id, area: q[0], txt: q[1], opts: todas, certa: todas.indexOf(q[2]), exp: q[4] };
  }

  // ---------- questão do dia ----------
  function qDoDia() {
    const h = hojeISO(); let n = 0;
    for (const c of h) n = (n * 31 + c.charCodeAt(0)) % 100003;
    return n % Q.length;
  }
  let qd = null;

  // ---------- tela inicial ----------
  function home() {
    const st = stats(); const er = erros(); const d = ler(K.dia, { ultimo: "", seq: 0 });
    let tot = 0, ok = 0; Object.values(st).forEach((x) => { tot += x.tot; ok += x.ok; });
    const pct = tot ? Math.round((ok / tot) * 100) : 0;
    const seqAtual = d.ultimo === hojeISO() || d.ultimo === ontemISO() ? d.seq : 0;
    const grupos = {};
    Object.entries(AR).forEach(([k, v]) => (grupos[v.g] = grupos[v.g] || []).push(k));
    const disponiveis = Q.filter((q) => cfg.areas.includes(q[0])).length;
    if (!qd) qd = { id: qDoDia(), r: null };
    if (!qd.m) qd.m = montar(qd.id);
    const feitaHoje = ler("asas.treino.qdia", "") === hojeISO() + ":" + qd.id;

    root.innerHTML = `
      <div class="tr-stats">
        <div class="tr-stat"><b>${tot}</b><span>questões respondidas</span></div>
        <div class="tr-stat"><b>${tot ? pct + "%" : "—"}</b><span>de acertos</span></div>
        <div class="tr-stat"><b>${seqAtual}</b><span>${seqAtual === 1 ? "dia" : "dias"} seguidos</span></div>
        <div class="tr-stat ${er.size ? "alerta" : ""}"><b>${er.size}</b><span>no caderno de erros</span></div>
      </div>

      <div class="tr-dia">
        <div class="tr-dia-topo"><span class="selo-dest">Questão do dia</span><small>${AR[qd.m.area].n}</small></div>
        <p class="tr-enun">${esc(qd.m.txt)}</p>
        <div class="tr-opts" id="tr-dia-opts">
          ${qd.m.opts.map((o, i) => `<button type="button" class="tr-op${qd.r !== null ? (i === qd.m.certa ? " certa" : i === qd.r ? " errada" : "") : ""}" data-dia="${i}" ${qd.r !== null ? "disabled" : ""}><b>${LET[i]}</b><span>${esc(o)}</span></button>`).join("")}
        </div>
        ${qd.r !== null ? `<div class="tr-exp ${qd.r === qd.m.certa ? "ok" : "no"}"><b>${qd.r === qd.m.certa ? "Acertou!" : "Resposta: " + LET[qd.m.certa]}</b> ${esc(qd.m.exp)}</div>` : feitaHoje ? '<p class="legenda">Você já respondeu a questão de hoje. Volte amanhã!</p>' : ""}
      </div>

      <h4 class="subtitulo-painel">Monte seu treino</h4>
      <div class="tr-config">
        <div class="tr-modo" role="group" aria-label="Modo">
          <button type="button" class="alvo${cfg.modo === "treino" ? " ativo" : ""}" data-modo="treino"><b>Treino livre</b><span>Resposta e explicação na hora</span></button>
          <button type="button" class="alvo${cfg.modo === "simulado" ? " ativo" : ""}" data-modo="simulado"><b>Simulado cronometrado</b><span>Sem ajuda, resultado no final (90 s por questão)</span></button>
        </div>
        ${Object.entries(grupos).map(([g, ks]) => `
          <div class="tr-grupo"><span class="tr-gnome">${g}</span>
            <button type="button" class="chip mini" data-gtodas="${ks.join(",")}">marcar todas</button>
            ${ks.map((k) => `<button type="button" class="chip${cfg.areas.includes(k) ? " ativo" : ""}" data-area="${k}">${AR[k].n} <small>${Q.filter((q) => q[0] === k).length}</small></button>`).join("")}
          </div>`).join("")}
        <div class="tr-linha">
          <label>Quantidade
            <select id="tr-n">${[5, 10, 20, 30, 50].map((n) => `<option value="${n}"${cfg.n === n ? " selected" : ""}>${n}</option>`).join("")}</select>
          </label>
          <span class="legenda">${disponiveis} questões disponíveis nas áreas marcadas${cfg.n > disponiveis ? ` (o treino terá ${disponiveis})` : ""}.</span>
        </div>
        <div class="est-acoes">
          <button type="button" class="btn-grande" data-comecar="1" ${disponiveis ? "" : "disabled"}>Começar ${cfg.modo === "simulado" ? "simulado" : "treino"} →</button>
          <button type="button" class="btn-peq" data-erros="1" ${er.size ? "" : "disabled"}>Refazer meus erros (${er.size})</button>
        </div>
      </div>

      <h4 class="subtitulo-painel">Seu desempenho por área</h4>
      <div class="tr-desemp">
        ${Object.entries(AR).map(([k, v]) => { const s = st[k]; const p = s && s.tot ? Math.round((s.ok / s.tot) * 100) : 0; return `<div class="tr-barra"><span>${v.n}</span><div><i class="${s ? (p >= 70 ? "bom" : p >= 50 ? "medio" : "ruim") : ""}" style="width:${p}%"></i></div><b>${s && s.tot ? p + "% · " + s.tot : "—"}</b></div>`; }).join("")}
      </div>
      <p class="legenda">Verde: 70% ou mais (referência de aprovação nas bancas de piloto). Seus dados ficam só neste navegador.
        <button type="button" class="chip mini" data-zerar="1">Zerar histórico</button></p>
      ${historico()}
      <p class="aviso">As questões são de treino, escritas para este site: <strong>não são questões oficiais</strong> de provas da ANAC, FGV ou de outra banca. Use para fixar conceitos e confirme tudo nos regulamentos e no edital.</p>`;
  }
  function ontemISO() { const o = new Date(); o.setDate(o.getDate() - 1); return `${o.getFullYear()}-${pad(o.getMonth() + 1)}-${pad(o.getDate())}`; }
  function historico() {
    const h = ler(K.hist, []);
    if (!h.length) return "";
    return `<h4 class="subtitulo-painel">Últimas sessões</h4><div class="tr-hist">${h.slice(0, 6).map((x) => `<div class="tr-h"><b>${x.pct}%</b><span>${x.ok}/${x.tot} · ${x.modo === "simulado" ? "Simulado" : "Treino"}</span><small>${x.data}${x.tempo ? " · " + x.tempo : ""}</small></div>`).join("")}</div>`;
  }

  // ---------- iniciar ----------
  function iniciar(ids, modo) {
    if (!ids.length) return;
    run = { modo, qs: ids.map(montar), i: 0, resp: {}, ini: Date.now(), fim: false, limite: modo === "simulado" ? ids.length * 90 : 0, conf: false };
    run.restante = run.limite;
    clearInterval(timer);
    if (run.limite) timer = setInterval(tick, 1000);
    tela();
    root.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function tick() {
    if (!run || run.fim) { clearInterval(timer); return; }
    run.restante = Math.max(0, run.limite - Math.floor((Date.now() - run.ini) / 1000));
    const el = $("#tr-tempo"); if (el) { el.textContent = mmss(run.restante); el.classList.toggle("urge", run.restante < 60); }
    if (run.restante <= 0) { toast("Tempo esgotado. Simulado encerrado."); finalizar(); }
  }

  // ---------- tela da questão ----------
  function tela() {
    if (!run) return home();
    if (run.fim) return resultado();
    const q = run.qs[run.i]; const r = run.resp[run.i];
    const resp = r !== undefined; const treino = run.modo === "treino";
    const respondidas = Object.keys(run.resp).length;
    root.innerHTML = `
      <div class="tr-topo">
        <button type="button" class="btn-peq" data-sair="1">← Sair</button>
        <span class="tr-prog">Questão <b>${run.i + 1}</b> de ${run.qs.length}</span>
        <span class="tag-tipo t-acao">${AR[q.area].n}</span>
        ${run.limite ? `<span class="tr-cron" title="Tempo restante">⏱ <b id="tr-tempo">${mmss(run.restante)}</b></span>` : ""}
      </div>
      <div class="plano-barra"><span style="width:${(respondidas / run.qs.length) * 100}%"></span></div>
      <p class="tr-enun">${esc(q.txt)}</p>
      <div class="tr-opts">
        ${q.opts.map((o, i) => {
          let c = "";
          if (treino && resp) c = i === q.certa ? " certa" : i === r ? " errada" : "";
          else if (resp && i === r) c = " marcada";
          return `<button type="button" class="tr-op${c}" data-op="${i}" ${treino && resp ? "disabled" : ""}><b>${LET[i]}</b><span>${esc(o)}</span></button>`;
        }).join("")}
      </div>
      ${treino && resp ? `<div class="tr-exp ${r === q.certa ? "ok" : "no"}"><b>${r === q.certa ? "Correto!" : "Não foi dessa vez. Resposta: " + LET[q.certa]}</b> ${esc(q.exp)}</div>` : ""}
      <div class="tr-nav">
        <button type="button" class="btn-peq" data-ant="1" ${run.i === 0 ? "disabled" : ""}>← Anterior</button>
        ${run.modo === "simulado" ? `<div class="tr-mapa">${run.qs.map((_, i) => `<button type="button" class="${run.resp[i] !== undefined ? "feita" : ""}${i === run.i ? " atual" : ""}" data-irq="${i}" aria-label="Ir para a questão ${i + 1}">${i + 1}</button>`).join("")}</div>` : ""}
        ${run.i < run.qs.length - 1
          ? `<button type="button" class="btn-peq" data-prox="1">Próxima →</button>`
          : `<button type="button" class="btn-grande" data-fim="1">${run.conf ? `Há ${run.qs.length - respondidas} sem resposta. Finalizar mesmo assim` : "Finalizar"}</button>`}
      </div>
      ${run.modo === "simulado" && run.i < run.qs.length - 1 ? `<div class="est-acoes"><button type="button" class="btn-peq" data-fim="1">${run.conf ? `Há ${run.qs.length - respondidas} sem resposta. Finalizar mesmo assim` : "Finalizar simulado"}</button></div>` : ""}
      <p class="legenda">Atalhos: teclas 1–4 ou A–D respondem; setas ← → navegam.</p>`;
  }

  function responder(i) {
    const q = run.qs[run.i];
    if (run.modo === "treino") {
      if (run.resp[run.i] !== undefined) return;
      run.resp[run.i] = i; registrar(q.id, i === q.certa);
    } else run.resp[run.i] = i;
    run.conf = false; tela();
  }

  function finalizar() {
    if (!run || run.fim) return;
    clearInterval(timer);
    run.fim = true;
    run.dur = Math.min(Math.floor((Date.now() - run.ini) / 1000), run.limite || 1e9);
    if (run.modo === "simulado") run.qs.forEach((q, i) => { if (run.resp[i] !== undefined) registrar(q.id, run.resp[i] === q.certa); });
    let ok = 0; run.qs.forEach((q, i) => { if (run.resp[i] === q.certa) ok++; });
    run.ok = ok;
    const h = ler(K.hist, []);
    const d = new Date();
    h.unshift({ data: `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`, modo: run.modo, ok, tot: run.qs.length, pct: Math.round((ok / run.qs.length) * 100), tempo: mmss(run.dur) });
    guardar(K.hist, h.slice(0, 20));
    tela();
  }

  let filtroRev = "erros";
  function resultado() {
    const tot = run.qs.length, ok = run.ok, pct = Math.round((ok / tot) * 100);
    const porArea = {};
    run.qs.forEach((q, i) => { const a = (porArea[q.area] = porArea[q.area] || { ok: 0, tot: 0 }); a.tot++; if (run.resp[i] === q.certa) a.ok++; });
    const branco = run.qs.filter((_, i) => run.resp[i] === undefined).length;
    const msg = pct >= 70 ? "Acima de 70%: no ritmo da aprovação. Mantenha a revisão." : pct >= 50 ? "Quase lá. Foque nas áreas em vermelho e refaça os erros." : "Ainda cedo para a prova. Volte ao conteúdo das áreas fracas e treine em blocos pequenos.";
    const lista = run.qs.map((q, i) => ({ q, i })).filter(({ q, i }) => filtroRev === "todas" || run.resp[i] !== q.certa);
    const er = erros();
    root.innerHTML = `
      <div class="tr-resultado ${pct >= 70 ? "bom" : pct >= 50 ? "medio" : "ruim"}">
        <div class="tr-nota"><b>${pct}%</b><span>${ok} de ${tot}</span></div>
        <div><h4>${msg}</h4>
        <p class="legenda">Tempo: ${mmss(run.dur)}${branco ? ` · ${branco} sem resposta` : ""} · ${run.modo === "simulado" ? "simulado" : "treino livre"}</p></div>
      </div>
      <div class="tr-desemp">
        ${Object.entries(porArea).map(([k, v]) => { const p = Math.round((v.ok / v.tot) * 100); return `<div class="tr-barra"><span>${AR[k].n}</span><div><i class="${p >= 70 ? "bom" : p >= 50 ? "medio" : "ruim"}" style="width:${p}%"></i></div><b>${v.ok}/${v.tot}</b></div>`; }).join("")}
      </div>
      <div class="est-acoes">
        <button type="button" class="btn-grande" data-novo="1">Novo treino</button>
        <button type="button" class="btn-peq" data-erros="1" ${er.size ? "" : "disabled"}>Refazer meus erros (${er.size})</button>
        <button type="button" class="btn-peq" data-sair="1">Voltar ao início</button>
      </div>
      <div class="sem-filtros">
        <button type="button" class="chip${filtroRev === "erros" ? " ativo" : ""}" data-rev="erros">Só o que errei ou deixei em branco</button>
        <button type="button" class="chip${filtroRev === "todas" ? " ativo" : ""}" data-rev="todas">Todas</button>
      </div>
      <div class="tr-rev">
        ${lista.length ? lista.map(({ q, i }) => { const r = run.resp[i]; const ok1 = r === q.certa; return `<article class="tr-rq ${ok1 ? "ok" : "no"}">
          <header><b>${i + 1}.</b> <span class="tag-tipo t-acao">${AR[q.area].n}</span> <em>${ok1 ? "Acertou" : r === undefined ? "Em branco" : "Errou"}</em></header>
          <p>${esc(q.txt)}</p>
          <ul>${q.opts.map((o, j) => `<li class="${j === q.certa ? "certa" : j === r ? "errada" : ""}"><b>${LET[j]}</b> ${esc(o)}${j === q.certa ? " ✓" : j === r ? " ✗ (sua resposta)" : ""}</li>`).join("")}</ul>
          <div class="tr-exp ${ok1 ? "ok" : "no"}">${esc(q.exp)}</div></article>`; }).join("") : '<p class="legenda">Nada a revisar: você acertou tudo! 🎉</p>'}
      </div>`;
  }

  // ---------- eventos ----------
  function sorteio(areas, n) {
    const ids = Q.map((_, i) => i).filter((i) => areas.includes(Q[i][0]));
    return emb(ids).slice(0, n);
  }
  root.addEventListener("click", (e) => {
    const t = e.target;
    let b;
    if ((b = t.closest("[data-dia]"))) {
      const i = +b.dataset.dia; qd.r = i;
      guardar("asas.treino.qdia", hojeISO() + ":" + qd.id);
      registrar(qd.id, i === qd.m.certa); return home();
    }
    if ((b = t.closest("[data-modo]"))) { cfg.modo = b.dataset.modo; guardar(K.cfg, cfg); return home(); }
    if ((b = t.closest("[data-area]"))) {
      const a = b.dataset.area; const i = cfg.areas.indexOf(a);
      if (i >= 0) { if (cfg.areas.length > 1) cfg.areas.splice(i, 1); } else cfg.areas.push(a);
      guardar(K.cfg, cfg); return home();
    }
    if ((b = t.closest("[data-gtodas]"))) {
      const ks = b.dataset.gtodas.split(","); const todas = ks.every((k) => cfg.areas.includes(k));
      cfg.areas = todas ? cfg.areas.filter((a) => !ks.includes(a)) : [...new Set([...cfg.areas, ...ks])];
      if (!cfg.areas.length) cfg.areas = ks; guardar(K.cfg, cfg); return home();
    }
    if (t.closest("[data-comecar]")) return iniciar(sorteio(cfg.areas, cfg.n), cfg.modo);
    if (t.closest("[data-erros]")) { const ids = emb([...erros()]); return iniciar(ids.slice(0, 20), "treino"); }
    if (t.closest("[data-zerar]")) {
      [K.stats, K.erros, K.hist, K.dia, "asas.treino.qdia"].forEach((k) => guardar(k, k === K.stats || k === K.dia ? (k === K.dia ? { ultimo: "", seq: 0 } : {}) : []));
      toast("Histórico zerado"); return home();
    }
    if (t.closest("[data-sair]")) { clearInterval(timer); run = null; return home(); }
    if (t.closest("[data-novo]")) { run = null; return home(); }
    if ((b = t.closest("[data-op]"))) return responder(+b.dataset.op);
    if (t.closest("[data-prox]")) { run.i++; run.conf = false; return tela(); }
    if (t.closest("[data-ant]")) { run.i--; return tela(); }
    if ((b = t.closest("[data-irq]"))) { run.i = +b.dataset.irq; return tela(); }
    if (t.closest("[data-fim]")) {
      const sem = run.qs.length - Object.keys(run.resp).length;
      if (sem > 0 && !run.conf) { run.conf = true; return tela(); }
      return finalizar();
    }
    if ((b = t.closest("[data-rev]"))) { filtroRev = b.dataset.rev; return resultado(); }
  });
  root.addEventListener("change", (e) => { if (e.target.id === "tr-n") { cfg.n = +e.target.value; guardar(K.cfg, cfg); home(); } });
  document.addEventListener("keydown", (e) => {
    const painel = document.getElementById("treino");
    if (!run || run.fim || !painel || painel.hidden || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
    const k = e.key.toLowerCase(); const idx = "1234".indexOf(k) >= 0 ? "1234".indexOf(k) : "abcd".indexOf(k);
    if (idx >= 0 && idx < run.qs[run.i].opts.length) { e.preventDefault(); responder(idx); }
    else if (k === "arrowright" && run.i < run.qs.length - 1) { run.i++; tela(); }
    else if (k === "arrowleft" && run.i > 0) { run.i--; tela(); }
  });

  home();
})();
