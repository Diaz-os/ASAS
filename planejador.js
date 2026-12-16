// ==========================================================
// Planejador de voo (navlog) entre aeródromos reais do mapa
// Uso educacional: não substitui o planejamento oficial (cartas, NOTAM, AIP, meteorologia).
// ==========================================================
(function () {
  const root = document.getElementById("pl-app");
  if (!root || !window.MapaBR) return;
  const MB = window.MapaBR, AP = MB.porIcao;
  const rad = (a) => (a * Math.PI) / 180, deg = (r) => (r * 180) / Math.PI;
  const n360 = (a) => ((a % 360) + 360) % 360;
  const num = (v, d) => { const x = parseFloat(String(v).replace(",", ".")); return isFinite(x) ? x : d; };
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const f0 = (x) => Math.round(x).toLocaleString("pt-BR");
  const f1 = (x) => (Math.round(x * 10) / 10).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const p3 = (a) => String(Math.round(n360(a)) || 360).padStart(3, "0");
  const hhmm = (min) => { min = ((Math.round(min) % 1440) + 1440) % 1440; return String(Math.floor(min / 60)).padStart(2, "0") + ":" + String(min % 60).padStart(2, "0"); };
  const dur = (min) => { const m = Math.round(min); return `${Math.floor(m / 60)}h${String(m % 60).padStart(2, "0")}`; };

  // ---------- geodésia ----------
  const R_NM = 3440.065;
  function dist(a, b) { const dl = rad(b.lat - a.lat), dn = rad(b.lon - a.lon); const q = Math.sin(dl / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dn / 2) ** 2; return 2 * R_NM * Math.asin(Math.sqrt(q)); }
  function rumo(a, b) { const l1 = rad(a.lat), l2 = rad(b.lat), dn = rad(b.lon - a.lon); return n360(deg(Math.atan2(Math.sin(dn) * Math.cos(l2), Math.cos(l1) * Math.sin(l2) - Math.sin(l1) * Math.cos(l2) * Math.cos(dn)))); }
  function meio(a, b) { const l1 = rad(a.lat), l2 = rad(b.lat), n1 = rad(a.lon), dn = rad(b.lon - a.lon); const bx = Math.cos(l2) * Math.cos(dn), by = Math.cos(l2) * Math.sin(dn); const lm = Math.atan2(Math.sin(l1) + Math.sin(l2), Math.hypot(Math.cos(l1) + bx, by)); return { lat: deg(lm), lon: deg(n1 + Math.atan2(by, Math.cos(l1) + bx)) }; }
  const rumoMedio = (a, b) => rumo(meio(a, b), b); // rumo no ponto médio do trecho

  // ---------- cálculo de um trecho ----------
  function trecho(a, b, tas, wd, ws, vm) {
    const d = dist(a, b), tc = rumoMedio(a, b);
    const s = (ws * Math.sin(rad(wd - tc))) / tas;
    if (Math.abs(s) > 1) return { erro: "Vento mais forte que a velocidade verdadeira: impossível manter a rota." };
    const wca = deg(Math.asin(s)), th = n360(tc + wca), mh = n360(th - vm);
    const gs = tas * Math.cos(rad(wca)) - ws * Math.cos(rad(wd - tc));
    if (gs <= 5) return { erro: "Velocidade no solo quase nula: o vento de proa impede o avanço." };
    return { d, tc, wca, th, mh, gs, ete: (d / gs) * 60, comp: ws * Math.cos(rad(wd - tc)) };
  }

  // ---------- estado ----------
  const PADRAO = { pts: ["SBBI", "SSZW"], tas: "100", cons: "35", res: "45", tax: "3", tanque: "150", wd: "090", ws: "10", vm: "-21", etd: "09:00", qnh: "1013", oat: "25", alt: "4500" };
  let S = { ...PADRAO, ...ler("asas.plano.v1", {}) }; S.pts = Array.isArray(S.pts) && S.pts.length >= 2 ? [...S.pts] : [...PADRAO.pts];
  const salva = () => guardar("asas.plano.v1", S);

  root.innerHTML = `
    <div class="pl-grid">
      <div class="pl-form">
        <h4>1 · Rota</h4>
        <div id="pl-pts"></div>
        <div class="pl-acoes"><button class="btn-peq" id="pl-add">+ Escala</button> <button class="btn-peq" id="pl-inv">⇄ Inverter</button> <button class="btn-peq" id="pl-ex">Exemplo</button></div>
        <datalist id="pl-dl">${MB.lista().map((a) => `<option value="${a.icao}">${esc(a.nome)} · ${esc(a.cidade)}/${a.uf}</option>`).join("")}</datalist>
        <h4>2 · Aeronave (valores do manual da sua aeronave)</h4>
        <div class="hg-form"><label>Velocidade verdadeira (kt)<input id="pl-tas" inputmode="decimal"></label><label>Consumo (L/h)<input id="pl-cons" inputmode="decimal"></label>
        <label>Reserva (min)<input id="pl-res" inputmode="decimal"></label><label>Táxi e partida (L)<input id="pl-tax" inputmode="decimal"></label><label>Tanque utilizável (L)<input id="pl-tanque" inputmode="decimal"></label></div>
        <h4>3 · Condições</h4>
        <div class="hg-form"><label>Vento de (°)<input id="pl-wd" inputmode="decimal"></label><label>Vento (kt)<input id="pl-ws" inputmode="decimal"></label>
        <label>Variação magnética (°; oeste = negativo)<input id="pl-vm" inputmode="decimal"></label><label>Hora da decolagem (Brasília)<input id="pl-etd" type="time"></label>
        <label>QNH origem (hPa)<input id="pl-qnh" inputmode="decimal"></label><label>Temperatura origem (°C)<input id="pl-oat" inputmode="decimal"></label><label>Altitude de cruzeiro (ft)<input id="pl-alt" inputmode="decimal"></label></div>
      </div>
      <div class="pl-saida"><div id="pl-res-box"></div></div>
    </div>`;
  const $q = (s) => root.querySelector(s);
  ["tas", "cons", "res", "tax", "tanque", "wd", "ws", "vm", "etd", "qnh", "oat", "alt"].forEach((k) => {
    const el = $q("#pl-" + k); el.value = S[k]; el.addEventListener("input", () => { S[k] = el.value; salva(); calc(); });
  });

  function desenhaPts() {
    $q("#pl-pts").innerHTML = S.pts.map((p, i) => `<div class="pl-pt"><span class="pl-rot">${i === 0 ? "Origem" : i === S.pts.length - 1 ? "Destino" : "Escala " + i}</span>
      <input list="pl-dl" data-i="${i}" value="${esc(p)}" maxlength="4" placeholder="ICAO (ex.: SBBR)" autocomplete="off" aria-label="Aeródromo ${i + 1}">${i > 0 && i < S.pts.length - 1 ? `<button class="btn-peq" data-rm="${i}" aria-label="Remover escala">✕</button>` : ""}<small id="pl-n${i}"></small></div>`).join("");
    $q("#pl-pts").querySelectorAll("input").forEach((el) => el.addEventListener("input", () => { el.value = el.value.toUpperCase(); S.pts[+el.dataset.i] = el.value; salva(); calc(); }));
    $q("#pl-pts").querySelectorAll("[data-rm]").forEach((b) => b.onclick = () => { S.pts.splice(+b.dataset.rm, 1); salva(); desenhaPts(); calc(); });
  }
  $q("#pl-add").onclick = () => { if (S.pts.length >= 6) return toast("No máximo 4 escalas."); S.pts.splice(S.pts.length - 1, 0, ""); desenhaPts(); calc(); };
  $q("#pl-inv").onclick = () => { S.pts.reverse(); salva(); desenhaPts(); calc(); };
  $q("#pl-ex").onclick = () => { S = { ...PADRAO, pts: [...PADRAO.pts] }; salva(); ["tas", "cons", "res", "tax", "tanque", "wd", "ws", "vm", "etd", "qnh", "oat", "alt"].forEach((k) => ($q("#pl-" + k).value = S[k])); desenhaPts(); calc(); toast("Rota de exemplo: Curitiba (Bacacheri) → Ponta Grossa."); };

  // ---------- cálculo e saída ----------
  let ultimo = null;
  function calc() {
    const box = $q("#pl-res-box");
    const pts = S.pts.map((p) => AP[String(p).trim().toUpperCase()]);
    S.pts.forEach((p, i) => { const n = $q("#pl-n" + i); if (n) n.textContent = pts[i] ? `${pts[i].nome} · ${pts[i].cidade}/${pts[i].uf} · ${pts[i].elev} ft` : (String(p).trim() ? "ICAO não encontrado na base" : ""); if (n) n.className = pts[i] ? "" : "pl-err"; });
    if (pts.some((p) => !p)) { box.innerHTML = `<p class="aviso">Informe um código ICAO válido em cada ponto da rota (a lista aparece ao digitar). A base inclui os aeródromos públicos “SB…” e os usados pelas escolas do mapa.</p>`; ultimo = null; return; }
    const tas = num(S.tas, 0), cons = num(S.cons, 0), res = num(S.res, 45), tax = num(S.tax, 0), tanque = num(S.tanque, 0), wd = n360(num(S.wd, 0)), ws = Math.max(0, num(S.ws, 0)), vm = num(S.vm, 0);
    if (tas < 30) { box.innerHTML = `<p class="aviso">Informe a velocidade verdadeira da aeronave (kt).</p>`; return; }
    const legs = []; let erro = "";
    for (let i = 0; i < pts.length - 1; i++) { if (pts[i].icao === pts[i + 1].icao) { erro = "Dois pontos seguidos são o mesmo aeródromo."; break; } const t = trecho(pts[i], pts[i + 1], tas, wd, ws, vm); if (t.erro) { erro = t.erro; break; } legs.push({ de: pts[i], para: pts[i + 1], ...t }); }
    if (erro) { box.innerHTML = `<p class="aviso">⚠ ${esc(erro)}</p>`; ultimo = null; return; }
    const D = legs.reduce((s, l) => s + l.d, 0), T = legs.reduce((s, l) => s + l.ete, 0);
    const fluxo = cons / 60; const combVoo = T * fluxo, combRes = res * fluxo, combTot = combVoo + combRes + tax;
    const [h, m] = String(S.etd || "09:00").split(":").map((x) => parseInt(x, 10) || 0); const etdB = h * 60 + m, etdZ = etdB + 180, etaB = etdB + T, etaZ = etdZ + T;
    const o = pts[0]; const pa = o.elev + (1013.25 - num(S.qnh, 1013.25)) * 29.53; const isa = 15 - 1.98 * (o.elev / 1000); const da = pa + 120 * (num(S.oat, 15) - isa);
    const avisos = [];
    if (tanque > 0 && combTot > tanque) avisos.push(`Combustível necessário (${f0(combTot)} L) maior que o tanque informado (${f0(tanque)} L): inclua uma escala de reabastecimento.`);
    if (legs.some((l) => l.comp < -0.5 * tas)) avisos.push("Vento de proa muito forte em algum trecho: confira se compensa decolar.");
    if (da > o.elev + 2500) avisos.push(`Altitude-densidade de ${f0(da)} ft na origem: o desempenho de decolagem e de subida cai bastante.`);
    avisos.push("Educacional: confira cartas, NOTAM, AIP, meteorologia e o manual da aeronave. Ventos reais variam por trecho e altitude.");
    ultimo = { legs, D, T, combVoo, combRes, combTot, etdB, etaB, etdZ, etaZ, pts, avisos, S: { ...S } };
    box.innerHTML = `
      <h4>Navlog</h4>
      <div class="tabela-rolagem"><table class="pl-tab"><thead><tr><th>Trecho</th><th>Dist (NM)</th><th>Rumo verd. (TC)</th><th>Corr. deriva</th><th>Proa verd. (TH)</th><th>Proa mag. (MH)</th><th>GS (kt)</th><th>Tempo</th><th>Comb. (L)</th></tr></thead><tbody>
      ${legs.map((l) => `<tr><td>${l.de.icao} → ${l.para.icao}</td><td>${f1(l.d)}</td><td>${p3(l.tc)}°</td><td>${l.wca >= 0 ? "+" : "−"}${f1(Math.abs(l.wca))}°</td><td>${p3(l.th)}°</td><td><b>${p3(l.mh)}°</b></td><td>${f0(l.gs)}</td><td>${dur(l.ete)}</td><td>${f1((l.ete * fluxo))}</td></tr>`).join("")}
      </tbody><tfoot><tr><td><b>Total</b></td><td><b>${f1(D)}</b></td><td colspan="5"></td><td><b>${dur(T)}</b></td><td><b>${f1(combVoo)}</b></td></tr></tfoot></table></div>
      <div class="hg-res pl-res">
        <div class="hg-r"><span>Decolagem</span><b>${hhmm(etdB)} Brasília · ${hhmm(etdZ)}Z</b></div>
        <div class="hg-r"><span>Pouso estimado</span><b>${hhmm(etaB)} Brasília · ${hhmm(etaZ)}Z</b></div>
        <div class="hg-r"><span>Combustível de voo</span><b>${f0(combVoo)} L</b></div>
        <div class="hg-r"><span>Reserva (${f0(res)} min)</span><b>${f0(combRes)} L</b></div>
        <div class="hg-r"><span>Táxi/partida</span><b>${f0(tax)} L</b></div>
        <div class="hg-r dest"><span>Combustível mínimo a bordo</span><b>${f0(combTot)} L</b></div>
        <div class="hg-r"><span>Alt. pressão / densidade na origem</span><b>${f0(pa)} ft / ${f0(da)} ft</b></div>
        <div class="hg-r"><span>Altitude de cruzeiro</span><b>${f0(num(S.alt, 0))} ft</b></div>
      </div>
      <h4>Rota no mapa</h4><div id="pl-mapa" class="pl-mapa"></div>
      ${avisos.map((a, i) => `<p class="${i === avisos.length - 1 ? "aviso" : "pl-alerta"}">${i === avisos.length - 1 ? "" : "⚠ "}${esc(a)}</p>`).join("")}
      <p class="pl-acoes"><button class="btn-grande" id="pl-print">🖨 Imprimir navlog</button> <button class="btn-peq" id="pl-diario">📋 Copiar resumo para o Diário</button></p>`;
    mapa(pts);
    $q("#pl-print").onclick = imprimir;
    $q("#pl-diario").onclick = () => { const txt = `Voo ${pts.map((p) => p.icao).join(" > ")} · ${f1(D)} NM · ${dur(T)} · decolagem ${hhmm(etdB)} (Brasília) · combustível mínimo ${f0(combTot)} L`; try { navigator.clipboard.writeText(txt); toast("Resumo copiado. Cole nas observações do Diário de bordo."); } catch (e) { toast(txt); } };
  }

  function mapa(pts) {
    const xy = pts.map((p) => MB.proj(p.lat, p.lon));
    let x0 = Math.min(...xy.map((p) => p[0])), x1 = Math.max(...xy.map((p) => p[0])), y0 = Math.min(...xy.map((p) => p[1])), y1 = Math.max(...xy.map((p) => p[1]));
    let w = Math.max(x1 - x0, 30) * 1.5, h = Math.max(y1 - y0, 30) * 1.5; const ar = 1.6; if (w / h < ar) w = h * ar; else h = w / ar;
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; const vb = [cx - w / 2, cy - h / 2, w, h]; const u = w / 700;
    $q("#pl-mapa").innerHTML = `<svg viewBox="${vb.map((n) => n.toFixed(1)).join(" ")}" role="img" aria-label="Rota planejada"><rect class="mp-mar" x="${vb[0] - 500}" y="${vb[1] - 500}" width="${w + 1000}" height="${h + 1000}"/>${MB.base()}${MB.ufs().replace(/class="mp-uf"/g, `class="mp-uf" style="font-size:${14 * u}px"`)}
      <polyline points="${xy.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ")}" class="pl-rota" style="stroke-width:${2.2 * u};stroke-dasharray:${7 * u} ${5 * u}"/>
      ${xy.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${5 * u}" class="pl-wp"/><text x="${(p[0] + 8 * u).toFixed(1)}" y="${(p[1] - 8 * u).toFixed(1)}" class="pl-wp-t" style="font-size:${14 * u}px">${pts[i].icao}</text>`).join("")}</svg>`;
  }

  function imprimir() {
    if (!ultimo) return;
    const u = ultimo; const w = window.open("", "_blank");
    if (!w) return toast("O navegador bloqueou a janela de impressão. Permita pop-ups para este site.");
    const lin = u.legs.map((l) => `<tr><td>${l.de.icao} → ${l.para.icao}</td><td>${f1(l.d)}</td><td>${p3(l.tc)}°</td><td>${l.wca >= 0 ? "+" : "−"}${f1(Math.abs(l.wca))}°</td><td>${p3(l.th)}°</td><td><b>${p3(l.mh)}°</b></td><td>${f0(l.gs)}</td><td>${dur(l.ete)}</td><td>${f1(l.ete * (num(u.S.cons, 0) / 60))}</td><td class="v"></td><td class="v"></td></tr>`).join("");
    w.document.write(`<!doctype html><meta charset="utf-8"><title>Navlog ${u.pts[0].icao}-${u.pts[u.pts.length - 1].icao}</title><style>body{font:13px Arial,sans-serif;margin:24px;color:#111}h1{font-size:18px;margin:0 0 4px}table{border-collapse:collapse;width:100%;margin:12px 0}th,td{border:1px solid #444;padding:5px 6px;text-align:center}th{background:#eee;font-size:11px}td.v{width:60px}.g{display:grid;grid-template-columns:1fr 1fr;gap:4px 24px}small{color:#555}</style>
      <h1>Navlog · ${u.pts.map((p) => p.icao).join(" → ")}</h1><small>Gerado no site Asas do Brasil · uso educacional · confira cartas, NOTAM e meteorologia</small>
      <table><tr><th>Trecho</th><th>Dist NM</th><th>TC</th><th>WCA</th><th>TH</th><th>MH</th><th>GS</th><th>ETE</th><th>Comb L</th><th>ATO</th><th>Obs.</th></tr>${lin}<tr><td><b>Total</b></td><td><b>${f1(u.D)}</b></td><td colspan="5"></td><td><b>${dur(u.T)}</b></td><td><b>${f1(u.combVoo)}</b></td><td></td><td></td></tr></table>
      <div class="g"><div>Decolagem: <b>${hhmm(u.etdB)} Bras. / ${hhmm(u.etdZ)}Z</b></div><div>Pouso estimado: <b>${hhmm(u.etaB)} Bras. / ${hhmm(u.etaZ)}Z</b></div>
      <div>TAS: <b>${u.S.tas} kt</b> · Vento: <b>${p3(num(u.S.wd, 0))}°/${u.S.ws} kt</b> · Var. mag.: <b>${u.S.vm}°</b></div><div>Comb. voo: <b>${f0(u.combVoo)} L</b> · Reserva: <b>${f0(u.combRes)} L</b> · Mínimo a bordo: <b>${f0(u.combTot)} L</b></div></div>
      <script>setTimeout(function(){window.print()},300)<\/script>`);
    w.document.close();
  }

  // pedido vindo do mapa (usar como origem/destino)
  window.Planejador = {
    pedido() {
      const p = ler("asas.plano.pedido", null); if (!p || !p.icao) return;
      if (p.op === "o") S.pts[0] = p.icao; else S.pts[S.pts.length - 1] = p.icao;
      salva(); guardar("asas.plano.pedido", null); desenhaPts(); calc(); toast(`${p.icao} definido como ${p.op === "o" ? "origem" : "destino"}.`);
    },
    calcular: () => ultimo,
  };
  desenhaPts(); calc();
})();
