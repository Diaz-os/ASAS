// ==========================================================
// Ferramentas de decisão: Comparador de caminhos + Simulador de financiamento
// Valores de custo e salário vêm das tabelas do próprio site (window.CUSTOS / window.SALARIOS).
// Prazos e itens sem fonte são ESTIMATIVAS editáveis. Uso educativo, não é recomendação financeira.
// ==========================================================
(function () {
  const brl = (v) => "R$ " + Math.round(v).toLocaleString("pt-BR");
  const faixa = (a, b) => (a === b ? brl(a) : `${brl(a)} a ${brl(b)}`);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const C = window.CUSTOS || {};
  const custo = (ks) => ks.reduce((s, k) => [s[0] + (C[k] ? C[k].min : 0), s[1] + (C[k] ? C[k].max : 0)], [0, 0]);
  const num = (el, pad = 0) => { const v = parseFloat(String(el.value).replace(",", ".")); return Number.isFinite(v) ? v : pad; };

  // ============ COMPARADOR DE CAMINHOS ============
  const CAM = [
    { id: "linha", nome: "Linha aérea (copiloto → comandante)", ic: "✈️", lic: ["PP", "PC", "IFR", "MLTE"], extra: [0, 0], meses: [24, 48], sal: [6069, 15000], salMax: [30000, 45000], estab: 4, voo: 5, ir: "carreira",
      nota: "Salário inicial: piso de copiloto na convenção (R$ 6.069) até Gol (R$ 10–15 mil). Algumas vagas pedem ~500 h, outras 1.500 h: a espera por horas pode alongar bastante o prazo.", risco: "Concorrência e exigência de horas; custo alto; mercado cíclico." },
    { id: "agricola", nome: "Piloto agrícola (CAVAG)", ic: "🌾", lic: ["PP", "PC"], extra: [15000, 40000], extraRot: "CAVAG, INVA/horas extras (você ajusta: o preço do CAVAG não é divulgado)", meses: [24, 42], sal: [8000, 15000], salMax: [18000, 40000], estab: 3, voo: 5, ir: "cavag",
      nota: "Copiloto agrícola R$ 8–15 mil; comandante R$ 18–40 mil (na safra). O preço do CAVAG não é publicado: use um orçamento real.", risco: "Trabalho sazonal, baixa altura (risco operacional), muita viagem." },
    { id: "instrutor", nome: "Instrutor de voo (INVA)", ic: "🧑‍✈️", lic: ["PP", "PC"], extra: [5000, 20000], extraRot: "INVA e horas até os mínimos (você ajusta)", meses: [18, 30], sal: [3500, 10000], salMax: [6000, 10000], estab: 3, voo: 4, ir: "inva",
      nota: "Instrutor ganha R$ 3,5–6 mil em escola pequena e R$ 6–10 mil em escola grande, e acumula horas para outras carreiras.", risco: "Renda inicial baixa; depende da escola." },
    { id: "taxi", nome: "Táxi aéreo e aviação executiva", ic: "🛩️", lic: ["PP", "PC", "IFR", "MLTE"], extra: [0, 0], meses: [24, 42], sal: [6000, 18000], salMax: [12000, 45000], estab: 3, voo: 5, ir: "carreira",
      nota: "Táxi aéreo copiloto R$ 6–12 mil; executiva copiloto R$ 10–18 mil (comandantes bem acima).", risco: "Escalas irregulares e menor estabilidade que a linha aérea." },
    { id: "concurso", nome: "Concurso público (ANAC ou NAV Brasil)", ic: "🏛️", lic: [], extra: [1500, 6000], extraRot: "Material e cursos preparatórios (estimativa sua)", meses: [6, 24], sal: [4632, 16413], salMax: [10869, 16413], estab: 5, voo: 1, ir: "concurso",
      nota: "Operador de Torre (NAV) R$ 4,6–5,9 mil; Técnico em Regulação ANAC R$ 8–14,5 mil; Especialista ANAC ≈ R$ 16,4 mil. Quase sempre sem custo em horas de voo.", risco: "Concorrência alta e prazo depende do edital." },
  ];
  const cmRoot = document.getElementById("cm-app");
  if (cmRoot) {
    cmRoot.innerHTML = `
      <div class="cm-form hg-form">
        <label>Orçamento total que posso investir (R$)<input id="cm-orc" inputmode="decimal" value="120000"></label>
        <label>Tempo máximo até o 1º salário (meses)<input id="cm-tempo" inputmode="decimal" value="36"></label>
        <label>Salário mensal que eu quero no início (R$)<input id="cm-sal" inputmode="decimal" value="8000"></label>
        <label>Quero voar? (1 = tanto faz, 5 = essencial)<input id="cm-voo" type="range" min="1" max="5" value="5"></label>
        <label>Estabilidade importa? (1 a 5)<input id="cm-estab" type="range" min="1" max="5" value="3"></label>
      </div>
      <div id="cm-res"></div>`;
    const calc = () => {
      const orc = num(cmRoot.querySelector("#cm-orc")), tmax = num(cmRoot.querySelector("#cm-tempo")), sal = num(cmRoot.querySelector("#cm-sal"));
      const pv = +cmRoot.querySelector("#cm-voo").value, pe = +cmRoot.querySelector("#cm-estab").value;
      const L = CAM.map((p) => {
        const c = custo(p.lic); const cmin = c[0] + p.extra[0], cmax = c[1] + p.extra[1];
        const fCusto = orc >= cmax ? 1 : orc >= cmin ? 0.55 + 0.45 * (orc - cmin) / Math.max(1, cmax - cmin) : Math.max(0, 0.5 * orc / Math.max(1, cmin));
        const fTempo = tmax >= p.meses[1] ? 1 : tmax >= p.meses[0] ? 0.5 + 0.5 * (tmax - p.meses[0]) / Math.max(1, p.meses[1] - p.meses[0]) : Math.max(0, 0.4 * tmax / p.meses[0]);
        const fSal = sal <= p.sal[0] ? 1 : sal <= p.sal[1] ? 0.5 + 0.5 * (p.sal[1] - sal) / Math.max(1, p.sal[1] - p.sal[0]) : Math.max(0, 0.5 * p.sal[1] / sal);
        const fVoo = 1 - Math.abs(pv - p.voo) / 4, fEst = 1 - Math.abs(pe - p.estab) / 4;
        const pt = Math.round(100 * (0.30 * fCusto + 0.20 * fTempo + 0.20 * fSal + 0.15 * fVoo + 0.15 * fEst));
        return { p, cmin, cmax, pt, f: { Custo: fCusto, Prazo: fTempo, Salário: fSal, "Voar": fVoo, Estabilidade: fEst } };
      }).sort((a, b) => b.pt - a.pt);
      cmRoot.querySelector("#cm-res").innerHTML = `<p class="legenda">Aderência = 30% custo, 20% prazo, 20% salário inicial, 15% quanto você quer voar, 15% estabilidade. É um guia para pensar, não uma sentença.</p>
        <div class="cm-grade">${L.map((x, i) => `<article class="cm-card${i === 0 ? " top" : ""}">
          <header><span class="cm-ic">${x.p.ic}</span><h4>${esc(x.p.nome)}</h4><b class="cm-pt">${x.pt}</b></header>
          <div class="cm-barra"><i style="width:${x.pt}%"></i></div>
          <dl class="mp-dl"><dt>Custo estimado</dt><dd>${x.cmax === 0 ? "baixo" : faixa(x.cmin, x.cmax)}${x.p.extraRot ? `<small> (inclui ${esc(x.p.extraRot)})</small>` : ""}</dd>
          <dt>Até o 1º salário</dt><dd>${x.p.meses[0]} a ${x.p.meses[1]} meses <small>(estimativa)</small></dd>
          <dt>Salário inicial</dt><dd>${faixa(x.p.sal[0], x.p.sal[1])}</dd><dt>Mais adiante</dt><dd>${faixa(x.p.salMax[0], x.p.salMax[1])}</dd></dl>
          <p class="cm-fat">${Object.entries(x.f).map(([k, v]) => `<span class="${v >= 0.75 ? "ok" : v >= 0.45 ? "med" : "baixo"}">${k}</span>`).join("")}</p>
          <p class="cm-nota">${esc(x.p.nota)}</p><p class="cm-risco"><b>Atenção:</b> ${esc(x.p.risco)}</p>
          <button class="btn-peq" data-ir2="${x.p.ir}">Ver detalhes →</button></article>`).join("")}</div>`;
      cmRoot.querySelectorAll("[data-ir2]").forEach((b) => b.onclick = () => { abrirAba(b.dataset.ir2); window.scrollTo({ top: 0, behavior: "smooth" }); });
    };
    cmRoot.addEventListener("input", calc); calc();
  }

  // ============ SIMULADOR DE FINANCIAMENTO ============
  const fnRoot = document.getElementById("fn-app");
  if (fnRoot) {
    const mid = (ks) => { const c = custo(ks); return Math.round((c[0] + c[1]) / 2 + ks.length * 3 * 115 + 800); };
    const PRE = [["PP", ["PP"]], ["PP + PC", ["PP", "PC"]], ["PP + PC + IFR", ["PP", "PC", "IFR"]], ["PP + PC + IFR + MLTE", ["PP", "PC", "IFR", "MLTE"]]];
    fnRoot.innerHTML = `
      <div class="hg-form">
        <label>Pacote (valor médio das tabelas do site)<select id="fn-pre">${PRE.map(([n, k], i) => `<option value="${mid(k)}"${i === 1 ? " selected" : ""}>${n} · ${brl(mid(k))}</option>`).join("")}<option value="">Outro valor</option></select></label>
        <label>Valor total (R$)<input id="fn-val" inputmode="decimal"></label>
        <label>Entrada (R$)<input id="fn-ent" inputmode="decimal" value="20000"></label>
        <label>Juros (% ao mês)<input id="fn-jur" inputmode="decimal" value="1.8"></label>
        <label>Prazo (meses)<input id="fn-prazo" inputmode="decimal" value="60"></label>
        <label>Carência (meses pagando só juros)<input id="fn-car" inputmode="decimal" value="12"></label>
        <label>Amortização extra por mês (R$)<input id="fn-ext" inputmode="decimal" value="0"></label>
        <label>Meses de formação até o 1º salário<input id="fn-form" inputmode="decimal" value="30"></label>
        <label>Salário mensal bruto no início (R$)<input id="fn-sal" inputmode="decimal" value="8000"></label>
        <label>% do salário que vai para a dívida<input id="fn-perc" inputmode="decimal" value="30"></label>
      </div><div id="fn-res"></div>`;
    const $ = (s) => fnRoot.querySelector(s);
    $("#fn-val").value = $("#fn-pre").value;
    $("#fn-pre").onchange = () => { if ($("#fn-pre").value) $("#fn-val").value = $("#fn-pre").value; calc(); };
    function simula(sist, V, i, n, car, ext) {
      let saldo = V, tot = 0, ser = [V], mes = 0, par = [], amortC = 0;
      const nAm = Math.max(1, n - car);
      for (let m = 1; m <= n + 240 && saldo > 0.5; m++) {
        const juros = saldo * i; let p;
        if (m <= car) p = juros;
        else if (sist === "SAC") { amortC = amortC || V / nAm; p = Math.min(saldo, amortC) + juros; }
        else p = i > 0 ? (V * i) / (1 - Math.pow(1 + i, -nAm)) : V / nAm;
        let am = p - juros; if (m > car) { am += ext; p += ext; }
        if (am > saldo) { p -= am - saldo; am = saldo; }
        saldo -= am; tot += p; par.push(p); ser.push(Math.max(0, saldo)); mes = m;
      }
      return { tot, ser, mes, p1: par[Math.min(par.length - 1, car)] || 0, pf: par[par.length - 1] || 0, juros: tot - V };
    }
    function calc() {
      const V = num($("#fn-val")), E = Math.min(num($("#fn-ent")), V), i = num($("#fn-jur")) / 100, n = Math.max(1, Math.round(num($("#fn-prazo"), 1))), car = Math.min(n - 1, Math.max(0, Math.round(num($("#fn-car")))));
      const ext = Math.max(0, num($("#fn-ext"))), form = num($("#fn-form")), sal = num($("#fn-sal")), perc = num($("#fn-perc")) / 100, F = V - E;
      if (F <= 0) { $("#fn-res").innerHTML = `<p class="ok">Sem financiamento: você paga tudo à vista (${brl(V)}).</p>`; return; }
      const A = simula("PRICE", F, i, n, car, ext), B = simula("SAC", F, i, n, car, ext);
      const dest = sal * perc;
      const mesesPag = (T) => dest > 0 ? Math.ceil((E + T.tot) / dest) : Infinity;
      const W = 640, H = 220, mx = Math.max(A.ser.length, B.ser.length), sx = (m) => 40 + (m / mx) * (W - 60), sy = (v) => H - 25 - (v / F) * (H - 45);
      const linha = (s) => s.map((v, m) => `${m ? "L" : "M"}${sx(m).toFixed(1)} ${sy(v).toFixed(1)}`).join("");
      const xf = Math.min(form, mx);
      $("#fn-res").innerHTML = `
        <div class="tabela-rolagem"><table class="pl-tab"><thead><tr><th></th><th>Price (parcela fixa)</th><th>SAC (amortização fixa)</th></tr></thead><tbody>
          <tr><td>Parcela após a carência</td><td>${brl(A.p1)}</td><td>${brl(B.p1)} <small>caindo até ${brl(B.pf)}</small></td></tr>
          <tr><td>Última parcela</td><td>${brl(A.pf)}</td><td>${brl(B.pf)}</td></tr>
          <tr><td>Juros pagos</td><td>${brl(A.juros)}</td><td>${brl(B.juros)}</td></tr>
          <tr><td>Total pago (com entrada)</td><td><b>${brl(A.tot + E)}</b></td><td><b>${brl(B.tot + E)}</b></td></tr>
          <tr><td>Quitado em</td><td>${A.mes} meses</td><td>${B.mes} meses</td></tr></tbody></table></div>
        <svg viewBox="0 0 ${W} ${H}" class="fn-graf" role="img" aria-label="Saldo devedor ao longo do tempo"><rect x="40" y="20" width="${W - 60}" height="${H - 45}" fill="#fbf1d6" stroke="#8a5a2b"/>
          <path d="${linha(A.ser)}" fill="none" stroke="#8f1d1d" stroke-width="2.5"/><path d="${linha(B.ser)}" fill="none" stroke="#2f5f8a" stroke-width="2.5" stroke-dasharray="6 4"/>
          ${xf > 0 ? `<line x1="${sx(xf)}" x2="${sx(xf)}" y1="20" y2="${H - 25}" stroke="#27ae60" stroke-width="2"/><text x="${sx(xf) + 4}" y="34" font-size="12" fill="#1b6b3a">1º salário (mês ${Math.round(form)})</text>` : ""}
          <text x="46" y="16" font-size="12" fill="#3b2a1a">Saldo devedor (vermelho = Price, azul tracejado = SAC)</text><text x="${W - 60}" y="${H - 6}" font-size="12" fill="#3b2a1a">${mx} meses</text></svg>
        <div class="res-grade"><div class="res-card dest"><span>Juros × valor financiado</span><strong>${Math.round((A.juros / F) * 100)}% (Price) · ${Math.round((B.juros / F) * 100)}% (SAC)</strong></div>
          <div class="res-card"><span>Carência: juros pagos sem reduzir a dívida</span><strong>${brl(F * i * car)}</strong></div>
          <div class="res-card"><span>Tempo para o curso “se pagar” com ${Math.round(perc * 100)}% do salário</span><strong>${Number.isFinite(mesesPag(A)) ? `${mesesPag(A)} meses após o 1º salário` : "—"}</strong></div></div>
        ${form < A.mes + car && sal > 0 ? `<p class="alerta">Atenção: a formação dura ${Math.round(form)} meses, mas você ainda paga parcelas depois, e nos primeiros meses de salário a parcela (${brl(A.p1)}) ${A.p1 > dest ? "é MAIOR que" : "cabe em"} ${Math.round(perc * 100)}% do salário (${brl(dest)}).</p>` : ""}
        ${A.p1 > dest && sal > 0 ? `<p class="alerta">Para caber, aumente a entrada/prazo, reduza o pacote ou faça amortizações extras.</p>` : ""}
        <p class="legenda">Price: parcela constante; SAC: parcela maior no começo e menor depois, com menos juros no total. Na carência, só os juros são pagos. Não inclui seguros, tarifas, IOF nem inflação; peça a simulação oficial do banco ou da escola.</p>`;
    }
    fnRoot.addEventListener("input", (e) => { if (e.target.id === "fn-val") $("#fn-pre").value = ""; calc(); }); calc();
  }
})();
