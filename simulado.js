// ==========================================================
// Simulado de prova: cronômetro, navegação livre, nota por matéria e histórico.
// Usa o banco window.QUESTOES (autoral, NÃO são questões oficiais).
// ==========================================================
(function () {
  const root = document.getElementById("sm-app");
  if (!root || !window.QUESTOES) return;
  const AR = window.AREAS_Q, QS = window.QUESTOES;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const emb = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const PERFIS = {
    pp: { nome: "Piloto Privado (PP)", areas: ["reg", "voo", "sis", "met", "nav", "fh"] },
    pc: { nome: "Piloto Comercial (PC)", areas: ["reg", "voo", "sis", "met", "nav", "fh"] },
    con: { nome: "Concurso (ANAC / NAV)", areas: ["por", "rl", "ing", "inf", "leg"] },
    tudo: { nome: "Misto (tudo)", areas: Object.keys(AR) },
  };
  const NOTA_CORTE = 70; // referência usual das provas de licença; confirme a regra da banca
  let cfg = ler("asas.sim.cfg", { perfil: "pp", n: 20, tempo: 1 });
  let hist = ler("asas.sim.hist", []);
  let S = null, timer = null;

  const pool = (perfil) => QS.map((q, id) => ({ id, a: q[0], p: q[1], c: q[2], x: q[3], e: q[4] })).filter((q) => PERFIS[perfil].areas.includes(q.a));

  function setup() {
    clearInterval(timer);
    const disp = pool(cfg.perfil).length;
    const ops = [10, 20, 40, 60].filter((n) => n <= disp);
    if (disp && !ops.includes(disp) && disp < 60) ops.push(disp);
    if (!ops.includes(cfg.n)) cfg.n = ops[Math.min(1, ops.length - 1)] || disp;
    const min = Math.ceil(cfg.n * 1.5);
    root.innerHTML = `<div class="sm-cfg">
      <label>Tipo de prova<select id="sm-perfil">${Object.entries(PERFIS).map(([k, p]) => `<option value="${k}"${k === cfg.perfil ? " selected" : ""}>${p.nome}</option>`).join("")}</select></label>
      <label>Número de questões<select id="sm-n">${ops.map((n) => `<option value="${n}"${n === cfg.n ? " selected" : ""}>${n}${n === disp ? " (todas)" : ""}</option>`).join("")}</select></label>
      <label>Cronômetro<select id="sm-tempo"><option value="1"${cfg.tempo ? " selected" : ""}>Com tempo (${min} min)</option><option value="0"${!cfg.tempo ? " selected" : ""}>Sem limite</option></select></label>
    </div>
    <p class="legenda">${disp} questões disponíveis neste tipo. As áreas: ${PERFIS[cfg.perfil].areas.map((a) => AR[a].n).join(", ")}. Nota de referência para aprovação: ${NOTA_CORTE}%.</p>
    <button class="btn-grande" id="sm-ini">▶ Iniciar simulado</button>
    <div id="sm-hist"></div>`;
    root.querySelector("#sm-perfil").onchange = (e) => { cfg.perfil = e.target.value; guardar("asas.sim.cfg", cfg); setup(); };
    root.querySelector("#sm-n").onchange = (e) => { cfg.n = +e.target.value; guardar("asas.sim.cfg", cfg); setup(); };
    root.querySelector("#sm-tempo").onchange = (e) => { cfg.tempo = +e.target.value; guardar("asas.sim.cfg", cfg); setup(); };
    root.querySelector("#sm-ini").onclick = inicia;
    historico();
  }

  function historico() {
    const el = root.querySelector("#sm-hist"); if (!el || !hist.length) return;
    el.innerHTML = `<h4 class="subtitulo-painel">Seus últimos simulados</h4><div class="tabela-rolagem"><table class="pl-tab"><thead><tr><th>Data</th><th>Tipo</th><th>Questões</th><th>Nota</th><th>Tempo</th></tr></thead><tbody>${hist.slice(0, 8).map((h) => `<tr><td>${esc(h.d)}</td><td>${esc(h.p)}</td><td>${h.n}</td><td><b>${h.nota}%</b> ${h.nota >= NOTA_CORTE ? "✅" : ""}</td><td>${esc(h.t)}</td></tr>`).join("")}</tbody></table></div>`;
  }

  function inicia() {
    const lista = emb(pool(cfg.perfil)).slice(0, cfg.n).map((q) => ({ ...q, o: emb([q.c, ...q.x]), r: null, f: false }));
    S = { lista, i: 0, t0: Date.now(), limite: cfg.tempo ? Math.ceil(lista.length * 1.5) * 60 : 0, fim: false };
    clearInterval(timer);
    timer = setInterval(tick, 1000);
    tela();
  }
  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const decorrido = () => Math.round((Date.now() - S.t0) / 1000);
  function tick() {
    if (!S || S.fim) return clearInterval(timer);
    const el = root.querySelector("#sm-rel"); if (!el) return;
    if (S.limite) { const resta = S.limite - decorrido(); el.textContent = "⏱ " + fmt(Math.max(0, resta)); el.classList.toggle("urgente", resta <= 60); if (resta <= 0) finaliza(true); }
    else el.textContent = "⏱ " + fmt(decorrido());
  }

  function tela() {
    const q = S.lista[S.i], resp = S.lista.filter((x) => x.r !== null).length;
    root.innerHTML = `<div class="sm-topo"><span id="sm-rel" class="sm-rel">⏱</span><span>Respondidas: <b>${resp}</b>/${S.lista.length}</span><button class="btn-peq" id="sm-fim">Finalizar prova</button></div>
    <div class="sm-grade">${S.lista.map((x, k) => `<button class="sm-n${k === S.i ? " at" : ""}${x.r !== null ? " ok" : ""}${x.f ? " fl" : ""}" data-k="${k}" aria-label="Questão ${k + 1}">${k + 1}</button>`).join("")}</div>
    <div class="fr-bloco"><div class="fr-prog">Questão ${S.i + 1}/${S.lista.length} · <i>${esc(AR[q.a].n)}</i></div>
      <p class="fr-enun"><b>${esc(q.p)}</b></p>
      <div class="fr-ops col">${q.o.map((t, k) => `<button class="fr-op${q.r === k ? " marcada" : ""}" data-o="${k}">${esc(t)}</button>`).join("")}</div>
      <div class="sm-nav"><button class="btn-peq" id="sm-ant"${S.i === 0 ? " disabled" : ""}>← Anterior</button><button class="btn-peq${q.f ? " ativo" : ""}" id="sm-flag">${q.f ? "🚩 Marcada" : "🏳 Marcar para revisar"}</button><button class="btn-peq" id="sm-prox">${S.i === S.lista.length - 1 ? "Ir para o fim" : "Próxima →"}</button></div></div>`;
    tick();
    root.querySelectorAll("[data-k]").forEach((b) => b.onclick = () => { S.i = +b.dataset.k; tela(); });
    root.querySelectorAll("[data-o]").forEach((b) => b.onclick = () => { q.r = +b.dataset.o; tela(); });
    root.querySelector("#sm-ant").onclick = () => { S.i--; tela(); };
    root.querySelector("#sm-prox").onclick = () => { if (S.i < S.lista.length - 1) { S.i++; tela(); } else confirmaFim(); };
    root.querySelector("#sm-flag").onclick = () => { q.f = !q.f; tela(); };
    root.querySelector("#sm-fim").onclick = confirmaFim;
  }

  function confirmaFim() {
    const falta = S.lista.filter((x) => x.r === null).length, marc = S.lista.filter((x) => x.f).length;
    const box = document.createElement("div"); box.className = "sm-conf";
    box.innerHTML = `<p><b>Finalizar a prova?</b> ${falta ? `Faltam <b>${falta}</b> sem resposta.` : "Todas respondidas."} ${marc ? `<b>${marc}</b> marcada(s) para revisar.` : ""}</p><button class="btn-peq" id="sm-sim">Finalizar e ver a nota</button> <button class="btn-peq" id="sm-nao">Continuar</button>`;
    root.querySelector(".sm-topo").after(box);
    box.querySelector("#sm-sim").onclick = () => finaliza(false);
    box.querySelector("#sm-nao").onclick = () => box.remove();
  }

  function finaliza(porTempo) {
    if (!S || S.fim) return;
    S.fim = true; clearInterval(timer);
    const t = decorrido(), n = S.lista.length, ac = S.lista.filter((q) => q.r !== null && q.o[q.r] === q.c).length, nota = Math.round((ac / n) * 100);
    const por = {}; S.lista.forEach((q) => { const x = por[q.a] || (por[q.a] = { ok: 0, n: 0 }); x.n++; if (q.r !== null && q.o[q.r] === q.c) x.ok++; });
    hist.unshift({ d: new Date().toLocaleDateString("pt-BR"), p: PERFIS[cfg.perfil].nome, n, nota, t: fmt(t) }); hist = hist.slice(0, 20); guardar("asas.sim.hist", hist);
    const erradas = S.lista.filter((q) => q.r === null || q.o[q.r] !== q.c);
    const fraco = Object.entries(por).filter(([, v]) => v.n >= 2).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n)[0];
    root.innerHTML = `<div class="res-grade"><div class="res-card dest"><span>Nota${porTempo ? " (tempo esgotado)" : ""}</span><strong>${nota}%</strong><small>${ac} de ${n} · ${nota >= NOTA_CORTE ? "dentro da nota de referência ✅" : "abaixo da referência de " + NOTA_CORTE + "%"}</small></div>
      <div class="res-card"><span>Tempo usado</span><strong>${fmt(t)}</strong><small>${S.limite ? "limite " + fmt(S.limite) : "sem limite"}</small></div>
      <div class="res-card"><span>Em branco</span><strong>${S.lista.filter((q) => q.r === null).length}</strong><small>sem resposta</small></div></div>
      <h4 class="subtitulo-painel">Nota por matéria</h4>
      <div class="sm-mat">${Object.entries(por).map(([a, v]) => { const pc = Math.round((v.ok / v.n) * 100); return `<div class="sm-linha"><span>${esc(AR[a].n)}</span><div class="ck-barra"><i style="width:${pc}%"></i><span>${v.ok}/${v.n} · ${pc}%</span></div></div>`; }).join("")}</div>
      ${fraco && fraco[1].ok < fraco[1].n ? `<p class="legenda">📌 Ponto mais fraco: <b>${esc(AR[fraco[0]].n)}</b>. Vale uma rodada no Treino de questões nessa matéria.</p>` : ""}
      <div class="sm-acoes"><button class="btn-grande" id="sm-de-novo">Novo simulado</button> ${erradas.length ? `<button class="btn-peq" id="sm-rev">Refazer só as erradas (${erradas.length})</button>` : ""}</div>
      <h4 class="subtitulo-painel">Gabarito comentado</h4>
      ${S.lista.map((q, k) => { const ok = q.r !== null && q.o[q.r] === q.c; return `<details class="sm-gab ${ok ? "ok" : "no"}"><summary>${ok ? "✅" : "❌"} ${k + 1}. ${esc(q.p)}</summary><p>Sua resposta: <b>${q.r === null ? "em branco" : esc(q.o[q.r])}</b></p><p>Correta: <b>${esc(q.c)}</b></p><div class="tr-exp ${ok ? "ok" : "no"}">${esc(q.e)}</div></details>`; }).join("")}
      <p class="aviso">Banco autoral de questões. Não são questões oficiais e a banca real pode cobrar de outro jeito.</p>`;
    root.querySelector("#sm-de-novo").onclick = setup;
    const rv = root.querySelector("#sm-rev");
    if (rv) rv.onclick = () => { const lista = emb(erradas).map((q) => ({ ...q, o: emb([q.c, ...q.x]), r: null, f: false })); S = { lista, i: 0, t0: Date.now(), limite: 0, fim: false }; timer = setInterval(tick, 1000); tela(); };
    window.scrollTo({ top: 0 });
  }
  setup();
})();
