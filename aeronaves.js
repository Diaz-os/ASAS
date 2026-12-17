// ==========================================================
// Identificador de aeronaves: fichas, silhuetas esquemáticas desenhadas por código, filtro por características e quiz.
// Números de velocidade são APROXIMADOS (variam por versão e condição).
// ==========================================================
(function () {
  const root = document.getElementById("av-app");
  if (!root) return;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const emb = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // asa: alta|baixa · mot: n, tipo (helice|turbo|jato), pos (nariz|asa|fuselagem) · cauda: conv|T · trem: fixo|retratil|conv · tam: 1..4
  const AV = [
    { id: "c152", n: "Cessna 152", cat: "Treinamento", asa: "alta", n_mot: 1, tipo: "helice", pos: "nariz", cauda: "conv", trem: "fixo", tam: 1, lug: "2", cr: "≈ 105 kt", d: "Treinador clássico de aeroclubes: 2 lugares, simples e robusto.", dica: "Pequeno, asa alta com montante (suporte) diagonal e trem triciclo fixo." },
    { id: "c172", n: "Cessna 172 Skyhawk", cat: "Treinamento", asa: "alta", n_mot: 1, tipo: "helice", pos: "nariz", cauda: "conv", trem: "fixo", tam: 1, lug: "4", cr: "≈ 120 kt", d: "O avião leve mais produzido do mundo. Muito comum em escolas e aeroclubes.", dica: "Parecido com o 152, porém maior, com 4 lugares." },
    { id: "pa28", n: "Piper PA-28 (Cherokee, Warrior, Archer)", cat: "Treinamento", asa: "baixa", n_mot: 1, tipo: "helice", pos: "nariz", cauda: "conv", trem: "fixo", tam: 1, lug: "4", cr: "≈ 115 kt", d: "Treinador de asa baixa, frequente em escolas. Estabilizador de cauda inteiriço (stabilator).", dica: "Asa baixa, monomotor, trem triciclo fixo." },
    { id: "sr22", n: "Cirrus SR22", cat: "Executiva leve", asa: "baixa", n_mot: 1, tipo: "helice", pos: "nariz", cauda: "conv", trem: "fixo", tam: 1, lug: "4", cr: "≈ 180 kt", d: "Monomotor moderno e rápido, com cabine envidraçada (glass cockpit) e paraquedas de célula (CAPS).", dica: "Linhas arredondadas, asa baixa, trem fixo carenado." },
    { id: "paul", n: "Paulistinha (Neiva 56)", cat: "Clássico brasileiro", asa: "alta", n_mot: 1, tipo: "helice", pos: "nariz", cauda: "conv", trem: "conv", tam: 1, lug: "2 (em tandem)", cr: "≈ 80 a 90 kt", d: "Clássico da aviação nacional, muito usado em aeroclubes antigos. Cabine com dois lugares, um atrás do outro.", dica: "Asa alta, trem convencional (roda de cauda) e cabine estreita." },
    { id: "ipan", n: "Embraer EMB-202 Ipanema", cat: "Agrícola", asa: "baixa", n_mot: 1, tipo: "helice", pos: "nariz", cauda: "conv", trem: "conv", tam: 1, lug: "1", cr: "≈ 100 kt (trabalho mais baixo)", d: "Avião agrícola brasileiro, de um lugar. Pode ser movido a etanol. É o tipo de aeronave do mundo do CAVAG.", dica: "Cabine alta e monolugar, asa baixa, roda de cauda." },
    { id: "baron", n: "Beechcraft Baron 58", cat: "Bimotor", asa: "baixa", n_mot: 2, tipo: "helice", pos: "asa", cauda: "conv", trem: "retratil", tam: 2, lug: "4 a 6", cr: "≈ 190 kt", d: "Bimotor a pistão clássico, usado em treinamento multimotor (MNTE/MLTE) e táxi aéreo.", dica: "Duas hélices nas asas, asa baixa, trem retrátil." },
    { id: "atr", n: "ATR 72", cat: "Turboélice regional", asa: "alta", n_mot: 2, tipo: "turbo", pos: "asa", cauda: "T", trem: "retratil", tam: 3, lug: "70 a 78", cr: "≈ 270 kt", d: "Turboélice regional bimotor, comum em rotas curtas e aeroportos menores.", dica: "Asa alta, dois turboélices e cauda em T." },
    { id: "ph300", n: "Embraer Phenom 300", cat: "Jato executivo", asa: "baixa", n_mot: 2, tipo: "jato", pos: "fuselagem", cauda: "T", trem: "retratil", tam: 2, lug: "6 a 9", cr: "≈ 450 kt", d: "Jato executivo brasileiro, um dos mais vendidos da categoria.", dica: "Motores na traseira da fuselagem e cauda em T." },
    { id: "e195", n: "Embraer E195", cat: "Jato regional", asa: "baixa", n_mot: 2, tipo: "jato", pos: "asa", cauda: "conv", trem: "retratil", tam: 3, lug: "100 a 120", cr: "≈ 440 kt (M 0,78)", d: "Jato regional brasileiro da família E-Jets, muito usado no Brasil.", dica: "Dois jatos sob as asas, cauda convencional e fuselagem mais curta que a dos grandes." },
    { id: "b738", n: "Boeing 737-800", cat: "Jato de linha", asa: "baixa", n_mot: 2, tipo: "jato", pos: "asa", cauda: "conv", trem: "retratil", tam: 3, lug: "160 a 190", cr: "≈ 450 kt (M 0,78)", d: "Principal avião de corredor único da Gol e de muitas companhias.", dica: "Motores com a parte de baixo achatada e muito próximos do solo." },
    { id: "a320", n: "Airbus A320", cat: "Jato de linha", asa: "baixa", n_mot: 2, tipo: "jato", pos: "asa", cauda: "conv", trem: "retratil", tam: 3, lug: "150 a 180", cr: "≈ 450 kt (M 0,78)", d: "Concorrente direto do 737, muito usado por Azul e LATAM.", dica: "Motores redondos, mais afastados do solo que os do 737." },
    { id: "b747", n: "Boeing 747", cat: "Jato de grande porte", asa: "baixa", n_mot: 4, tipo: "jato", pos: "asa", cauda: "conv", trem: "retratil", tam: 4, lug: "400+", cr: "≈ 490 kt (M 0,85)", d: "“Jumbo”: quatro motores e a famosa corcunda na frente da fuselagem.", dica: "Quatro motores e o deck superior elevado na proa." },
  ];
  const ROT = { alta: "Asa alta", baixa: "Asa baixa", helice: "Hélice a pistão", turbo: "Turboélice", jato: "Jato", T: "Cauda em T", conv: "Cauda convencional", fixo: "Trem fixo", retratil: "Trem retrátil" };

  // ---------- silhueta (vista lateral esquemática) ----------
  function silhueta(a) {
    const W = 300, H = 120, cy = 62, tam = a.tam, jet = a.tipo === "jato" || a.tipo === "turbo" && a.tam >= 3, grande = a.tam >= 3;
    const x0 = 40, L = [0, 125, 150, 200, 235][tam] + (grande ? 0 : 0), x1 = x0 + L, h = [0, 22, 26, 30, 36][tam];
    const topo = cy - h / 2, base = cy + h / 2, rx = Math.min(16, h / 1.5);
    let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Silhueta esquemática">`;
    const cor = "#3b2a1a", asaC = "#5a4128", moto = "#2a1d12";
    // empenagem
    const fy = topo - (grande ? 34 : 26);
    s += `<polygon points="${x1 - 34},${topo + 2} ${x1 - 12},${fy} ${x1 + 2},${fy} ${x1 + 2},${topo + 2}" fill="${asaC}"/>`;
    if (a.cauda === "T") s += `<rect x="${x1 - 16}" y="${fy - 3}" width="26" height="4" rx="2" fill="${asaC}"/>`;
    else s += `<rect x="${x1 - 28}" y="${cy - h / 2 + h * 0.35}" width="30" height="4" rx="2" fill="${asaC}"/>`;
    // fuselagem
    if (a.tipo === "jato" || a.tam >= 3) s += `<path d="M${x0 + 4},${cy} Q${x0 + 6},${topo + 2} ${x0 + 26},${topo} L${x1 - 30},${topo} L${x1 + 2},${cy - 3} L${x1 + 2},${cy + 3} L${x1 - 28},${base} L${x0 + 26},${base} Q${x0 + 6},${base - 2} ${x0 + 4},${cy}Z" fill="${cor}"/>`;
    else s += `<path d="M${x0},${cy} Q${x0},${topo} ${x0 + rx * 2},${topo} L${x1 - 36},${topo + 2} L${x1 + 2},${cy - 2} L${x1 + 2},${cy + 2} L${x1 - 36},${base - 2} L${x0 + rx * 2},${base} Q${x0},${base} ${x0},${cy}Z" fill="${cor}"/>`;
    // janelas / cabine
    if (grande || a.tipo === "jato") { for (let x = x0 + 34; x < x1 - 40; x += 11) s += `<rect x="${x}" y="${topo + 6}" width="5" height="4" rx="1.5" fill="#f3e6c4"/>`; s += `<path d="M${x0 + 20},${topo + 6} L${x0 + 32},${topo + 6} L${x0 + 30},${topo + 12} L${x0 + 17},${topo + 12}Z" fill="#9fc3d9"/>`; }
    else s += `<path d="M${x0 + 18},${topo + 2} L${x0 + 56},${topo + 2} L${x0 + 66},${cy} L${x0 + 18},${cy}Z" fill="#9fc3d9" opacity=".85"/>`;
    // asa
    const ax = x0 + (grande ? L * 0.40 : L * 0.36), ay = a.asa === "alta" ? topo - 2 : base - 4, ch = grande ? 52 : 38;
    s += `<polygon points="${ax},${ay} ${ax + ch},${ay} ${ax + ch - 14},${ay + 5} ${ax - 4},${ay + 5}" fill="${asaC}"/>`;
    if (a.asa === "alta" && a.tam === 1) s += `<line x1="${ax + 10}" y1="${ay + 5}" x2="${ax + 2}" y2="${base}" stroke="${asaC}" stroke-width="2"/>`;
    // motores
    if (a.tipo === "helice" && a.pos === "nariz") { s += `<ellipse cx="${x0 - 2}" cy="${cy}" rx="5" ry="8" fill="${moto}"/><line x1="${x0 - 8}" y1="${cy - 20}" x2="${x0 - 8}" y2="${cy + 20}" stroke="#bbb" stroke-width="3" stroke-linecap="round"/>`; }
    if ((a.tipo === "helice" || a.tipo === "turbo") && a.pos === "asa") { const ex = ax + 4, ey = ay + 1; s += `<rect x="${ex - 30}" y="${ey - 5}" width="40" height="11" rx="5" fill="${moto}"/><line x1="${ex - 34}" y1="${ey - 22}" x2="${ex - 34}" y2="${ey + 28}" stroke="#bbb" stroke-width="3" stroke-linecap="round"/>`; }
    if (a.tipo === "jato" && a.pos === "asa") { const n = a.n_mot; const ex = ax + 8, ey = ay + 10; for (let i = 0; i < Math.min(n, 4) / 2 + (n === 2 ? 0 : 0); i++) s += `<ellipse cx="${ex - i * 22}" cy="${ey}" rx="${grande ? 17 : 14}" ry="${grande ? 8 : 6.5}" fill="${moto}" stroke="#777" stroke-width="1"/>`; if (n === 4) s += `<ellipse cx="${ex - 22}" cy="${ey + 3}" rx="15" ry="7" fill="${moto}" stroke="#777"/>`; }
    if (a.tipo === "jato" && a.pos === "fuselagem") { s += `<ellipse cx="${x1 - 46}" cy="${topo + 2}" rx="17" ry="7" fill="${moto}" stroke="#777"/>`; }
    // trem de pouso
    const gy = base + (grande ? 12 : 11), rr = grande ? 6 : 5;
    const rod = (x) => `<line x1="${x}" y1="${base - 2}" x2="${x}" y2="${gy - rr}" stroke="#222" stroke-width="2"/><circle cx="${x}" cy="${gy}" r="${rr}" fill="#222"/>`;
    if (a.trem === "conv") s += rod(x0 + L * 0.3) + `<circle cx="${x1 - 6}" cy="${base + 2}" r="2.5" fill="#222"/>`;
    else s += rod(x0 + L * 0.2) + rod(x0 + L * 0.5);
    s += `<line x1="8" y1="${gy + rr}" x2="${W - 8}" y2="${gy + rr}" stroke="#8a5a2b" stroke-width="1.2" opacity=".5"/></svg>`;
    return s;
  }

  // ---------- telas ----------
  const MODOS = [["fichas", "Fichas"], ["filtro", "Identificar por características"], ["quiz", "Quiz de silhuetas"]];
  let modo = "fichas";
  const st = () => ler("asas.av.stats", { ok: 0, tot: 0 });
  function tela() {
    const s = st();
    root.innerHTML = `<div class="fr-topo"><div class="fr-menu">${MODOS.map(([k, n]) => `<button class="chip${k === modo ? " ativo" : ""}" data-m="${k}">${n}</button>`).join("")}</div><div class="fr-stats"><span><b>${s.ok}</b>/${s.tot} no quiz</span></div></div><div id="av-corpo"></div>
      <p class="aviso">Silhuetas esquemáticas, desenhadas para este site (não são fotos nem projetos exatos). Velocidades aproximadas: variam por versão e condição. Consulte o manual de cada aeronave.</p>`;
    root.querySelectorAll("[data-m]").forEach((b) => b.onclick = () => { modo = b.dataset.m; tela(); });
    ({ fichas, filtro, quiz })[modo](root.querySelector("#av-corpo"));
  }
  const ficha = (a) => `<article class="av-card"><div class="av-fig">${silhueta(a)}</div><div><h5>${esc(a.n)}</h5><p class="legenda">${esc(a.cat)} · ${a.n_mot} motor${a.n_mot > 1 ? "es" : ""} · ${esc(a.lug)} lugares</p><p>${esc(a.d)}</p><p class="av-dica"><b>Como reconhecer:</b> ${esc(a.dica)}</p><p class="av-tags">${[ROT[a.asa], ROT[a.tipo], ROT[a.cauda], ROT[a.trem] || "Trem convencional (roda de cauda)"].map((t) => `<span>${esc(t)}</span>`).join("")}<span>Cruzeiro ${esc(a.cr)}</span></p></div></article>`;
  function fichas(el) { el.innerHTML = `<div class="av-lista">${AV.map(ficha).join("")}</div>`; }
  function filtro(el) {
    const f = { asa: "", tipo: "", mot: "", cauda: "", trem: "" };
    const op = (k, t, v) => `<label>${t}<select data-f="${k}">${v.map(([x, n]) => `<option value="${x}">${n}</option>`).join("")}</select></label>`;
    el.innerHTML = `<p class="legenda">Marque o que você viu. A lista mostra só os aviões da ficha que combinam.</p><div class="sm-cfg">
      ${op("asa", "Asa", [["", "Qualquer"], ["alta", "Alta (sobre a fuselagem)"], ["baixa", "Baixa"]])}
      ${op("mot", "Número de motores", [["", "Qualquer"], ["1", "1"], ["2", "2"], ["4", "4"]])}
      ${op("tipo", "Tipo de motor", [["", "Qualquer"], ["helice", "Hélice a pistão"], ["turbo", "Turboélice"], ["jato", "Jato"]])}
      ${op("cauda", "Cauda", [["", "Qualquer"], ["conv", "Convencional"], ["T", "Em T (estabilizador no alto)"]])}
      ${op("trem", "Trem de pouso", [["", "Qualquer"], ["fixo", "Fixo"], ["retratil", "Retrátil"], ["conv", "Roda de cauda"]])}</div><div id="av-res" class="av-lista"></div>`;
    const res = () => { const r = AV.filter((a) => (!f.asa || a.asa === f.asa) && (!f.tipo || a.tipo === f.tipo) && (!f.mot || String(a.n_mot) === f.mot) && (!f.cauda || a.cauda === f.cauda) && (!f.trem || a.trem === f.trem)); el.querySelector("#av-res").innerHTML = r.length ? `<p class="legenda">${r.length} possibilidade(s):</p>` + r.map(ficha).join("") : `<p class="legenda">Nenhum avião da lista combina. Tente tirar algum filtro.</p>`; };
    el.querySelectorAll("[data-f]").forEach((s) => s.onchange = () => { f[s.dataset.f] = s.value; res(); }); res();
  }
  function quiz(el) {
    const fila = emb(AV); let k = 0, ac = 0;
    const mostra = () => {
      if (k >= fila.length) { el.innerHTML = `<div class="fr-fim"><b>Rodada concluída: ${ac} de ${fila.length}</b><br><button class="btn-peq" id="av-de-novo">Nova rodada</button></div>`; el.querySelector("#av-de-novo").onclick = () => quiz(el); return; }
      const a = fila[k], outras = emb(AV.filter((x) => x.id !== a.id)); const pa = outras.filter((x) => x.asa === a.asa && x.tipo === a.tipo); const op = emb([a, ...(pa.length >= 3 ? pa : outras).slice(0, 3)]);
      el.innerHTML = `<div class="fr-prog">Questão ${k + 1}/${fila.length}</div><div class="av-fig grande">${silhueta(a)}</div><p class="fr-enun"><b>Que avião é este?</b></p><div class="fr-ops col">${op.map((x) => `<button class="fr-op" data-id="${x.id}">${esc(x.n)}</button>`).join("")}</div><div class="fr-fb"></div>`;
      el.querySelectorAll("[data-id]").forEach((b) => b.onclick = () => {
        const ok = b.dataset.id === a.id; if (ok) ac++; const s = st(); s.tot++; if (ok) s.ok++; guardar("asas.av.stats", s);
        el.querySelectorAll("[data-id]").forEach((x) => { x.disabled = true; if (x.dataset.id === a.id) x.classList.add("ok"); else if (x === b) x.classList.add("no"); });
        el.querySelector(".fr-fb").innerHTML = `<div class="tr-exp ${ok ? "ok" : "no"}"><b>${ok ? "✅ Correto." : "❌ Era o " + esc(a.n) + "."}</b> ${esc(a.dica)}</div><button class="btn-peq" id="av-n">${k + 1 < fila.length ? "Próxima" : "Ver resultado"}</button>`;
        el.querySelector("#av-n").onclick = () => { k++; mostra(); };
        const sp = root.querySelector(".fr-stats span"); if (sp) sp.innerHTML = `<b>${s.ok}</b>/${s.tot} no quiz`;
      });
    };
    mostra();
  }
  window.AvSilhueta = silhueta; window.AERONAVES = AV;
  tela();
})();
