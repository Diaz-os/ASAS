// ==========================================================
// Hangar do piloto: calculadoras de navegação + decodificador de METAR
// ==========================================================
(function () {
  const root = document.getElementById("hg-app");
  if (!root) return;

  const rad = (a) => (a * Math.PI) / 180;
  const deg = (r) => (r * 180) / Math.PI;
  const n360 = (a) => ((a % 360) + 360) % 360;
  const num = (v) => { const x = parseFloat(String(v).replace(",", ".")); return isFinite(x) ? x : NaN; };
  const f1 = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: d });
  const p3 = (a) => String(Math.round(n360(a)) || 360).padStart(3, "0");
  const hm = (h) => { const m = Math.round(h * 60); return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")} min`; };
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const campo = (id, rot, val, extra = "") => `<label>${rot}<input id="${id}" type="text" inputmode="decimal" value="${val}" ${extra}></label>`;
  const vec = (a) => [Math.sin(rad(a)), -Math.cos(rad(a))];

  const FERR = [
    { id: "vento", nome: "Triângulo de vento", ic: "🧭" },
    { id: "pista", nome: "Vento de pista", ic: "🛬" },
    { id: "da", nome: "Altitude-densidade", ic: "🌡️" },
    { id: "comb", nome: "Combustível e tempo", ic: "⛽" },
    { id: "conv", nome: "Conversores", ic: "🔁" },
    { id: "desc", nome: "Descida e hora Z", ic: "📉" },
    { id: "metar", nome: "Decodificador de METAR", ic: "☁️" },
  ];
  let atual = "vento";

  // =========================================================
  // 1. TRIÂNGULO DE VENTO
  // =========================================================
  function calcVento() {
    const tc = num($("#hv-tc").value), tas = num($("#hv-tas").value), wd = num($("#hv-wd").value), ws = num($("#hv-ws").value);
    const mv = num($("#hv-mv").value) || 0, dist = num($("#hv-dist").value);
    const out = $("#hv-out"), svg = $("#hv-svg");
    if ([tc, tas, wd, ws].some(isNaN) || tas <= 0 || ws < 0) { out.innerHTML = '<p class="legenda">Preencha rota, velocidade verdadeira (TAS), direção e velocidade do vento.</p>'; svg.innerHTML = ""; return; }
    const ang = rad(wd - tc);
    const s = (ws * Math.sin(ang)) / tas;
    if (Math.abs(s) > 1) { out.innerHTML = '<p class="tr-exp no">O vento é forte demais para essa TAS: não é possível manter a rota. Aumente a TAS ou mude a rota.</p>'; svg.innerHTML = ""; return; }
    const wca = deg(Math.asin(s));
    const gs = tas * Math.cos(rad(wca)) - ws * Math.cos(ang);
    const th = n360(tc + wca), mh = n360(th + mv);
    const proa = ws * Math.cos(ang);
    out.innerHTML = `
      <div class="hg-res">
        <div class="hg-r dest"><span>Proa magnética</span><b>${p3(mh)}°</b></div>
        <div class="hg-r"><span>Proa verdadeira</span><b>${p3(th)}°</b></div>
        <div class="hg-r"><span>Correção de deriva</span><b>${f1(Math.abs(wca))}° ${Math.abs(wca) < 0.05 ? "" : wca > 0 ? "à direita" : "à esquerda"}</b></div>
        <div class="hg-r dest"><span>Velocidade no solo (GS)</span><b>${f1(gs, 0)} kt</b></div>
        <div class="hg-r"><span>Componente</span><b>${proa >= 0 ? "vento de proa " : "vento de cauda "}${f1(Math.abs(proa), 0)} kt</b></div>
        ${isNaN(dist) || dist <= 0 || gs <= 0 ? "" : `<div class="hg-r"><span>Tempo estimado (ETE)</span><b>${hm(dist / gs)}</b></div>`}
      </div>
      <p class="legenda">Vento informado é de onde sopra (como no METAR). Declinação: positiva para Oeste, negativa para Leste (verdadeira → magnética: W soma, E subtrai). Use para estudo e para conferir seus cálculos; o planejamento real segue a carta e o manual da aeronave.</p>`;
    // desenho
    const cx = 170, cy = 170, R = 150;
    const k = 135 / Math.max(tas, gs, ws, 1);
    const vA = vec(th).map((c) => c * tas * k), vG = vec(tc).map((c) => c * gs * k);
    const ctr = [(vA[0] + vG[0]) / 3, (vA[1] + vG[1]) / 3];
    const O = [cx - ctr[0], cy - ctr[1]], A = [O[0] + vA[0], O[1] + vA[1]], B = [O[0] + vG[0], O[1] + vG[1]];
    const ticks = Array.from({ length: 12 }, (_, i) => { const a = i * 30, [x, y] = vec(a); return `<line x1="${cx + x * (R - 8)}" y1="${cy + y * (R - 8)}" x2="${cx + x * R}" y2="${cy + y * R}" stroke="#8a5a2b" stroke-width="${i % 3 ? 1 : 2}"/>`; }).join("");
    const lab = [["N", 0], ["E", 90], ["S", 180], ["W", 270]].map(([t, a]) => { const [x, y] = vec(a); return `<text x="${cx + x * (R + 14)}" y="${cy + y * (R + 14) + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#5e0f0f">${t}</text>`; }).join("");
    const seta = (p, q, c, w) => `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${c}" stroke-width="${w}" marker-end="url(#h-${c.slice(1)})"/>`;
    const mk = (c) => `<marker id="h-${c.slice(1)}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
        svg.innerHTML = `<defs>${mk("#2f5d8a")}${mk("#8f1d1d")}${mk("#2f6b2a")}</defs>
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="rgba(255,250,235,.55)" stroke="#8a5a2b" stroke-width="2"/>${ticks}${lab}
      ${seta(O, A, "#2f5d8a", 3)}${seta(A, B, "#8f1d1d", 3)}${seta(O, B, "#2f6b2a", 3)}
      <g font-size="13" font-weight="700">
        <rect x="14" y="342" width="12" height="12" fill="#2f5d8a"/><text x="32" y="353" fill="#2f5d8a">Proa ${p3(th)}° · TAS ${f1(tas, 0)} kt</text>
        <rect x="14" y="360" width="12" height="12" fill="#8f1d1d"/><text x="32" y="371" fill="#8f1d1d">Vento de ${p3(wd)}° · ${f1(ws, 0)} kt</text>
        <rect x="14" y="378" width="12" height="12" fill="#2f6b2a"/><text x="32" y="389" fill="#2f6b2a">Rota ${p3(tc)}° · GS ${f1(gs, 0)} kt</text>
      </g>`;
  }

  // =========================================================
  // 2. VENTO DE PISTA
  // =========================================================
  function calcPista() {
    let r = num($("#hp-rwy").value); const wd = num($("#hp-wd").value), ws = num($("#hp-ws").value), g = num($("#hp-g").value), lim = num($("#hp-lim").value);
    const out = $("#hp-out"), svg = $("#hp-svg");
    if ([r, wd, ws].some(isNaN)) { out.innerHTML = '<p class="legenda">Informe a pista (ex.: 27 ou 270), a direção e a velocidade do vento.</p>'; svg.innerHTML = ""; return; }
    const rh = r <= 36 ? r * 10 : r;
    const a = rad(wd - rh);
    const head = ws * Math.cos(a), cross = ws * Math.sin(a);
    const lado = cross > 0.05 ? "da direita" : cross < -0.05 ? "da esquerda" : "";
    let gc = "";
    if (!isNaN(g) && g > ws) { const hc = g * Math.cos(a), cc = g * Math.sin(a); gc = `<div class="hg-r"><span>Com rajada (${f1(g, 0)} kt)</span><b>${f1(Math.abs(cc), 0)} kt de través · ${hc >= 0 ? "proa" : "cauda"} ${f1(Math.abs(hc), 0)} kt</b></div>`; }
    const pior = Math.max(Math.abs(cross), !isNaN(g) && g > ws ? Math.abs(g * Math.sin(a)) : 0);
    let ver = "";
    if (!isNaN(lim) && lim > 0) ver = pior <= lim ? `<p class="tr-exp ok">Vento de través de ${f1(pior, 0)} kt está dentro do seu limite de ${f1(lim, 0)} kt.</p>` : `<p class="tr-exp no">Vento de través de ${f1(pior, 0)} kt <b>passa</b> do seu limite de ${f1(lim, 0)} kt. Considere outra pista, outro aeródromo ou esperar.</p>`;
    if (head < -0.05) ver += `<p class="tr-exp no">Vento de cauda de ${f1(Math.abs(head), 0)} kt: a corrida de pouso aumenta bastante. Prefira a pista oposta, se existir.</p>`;
    out.innerHTML = `<div class="hg-res">
      <div class="hg-r dest"><span>Vento de través</span><b>${f1(Math.abs(cross), 0)} kt ${lado}</b></div>
      <div class="hg-r"><span>${head >= 0 ? "Vento de proa" : "Vento de cauda"}</span><b>${f1(Math.abs(head), 0)} kt</b></div>
      <div class="hg-r"><span>Pista em uso</span><b>${String(Math.round(rh / 10) || 36).padStart(2, "0")} (${p3(rh)}°)</b></div>${gc}</div>${ver}
      <p class="legenda">Regra prática: vento a 30° da pista ≈ 50% de través; a 45° ≈ 70%; a 60° ≈ 90%. O limite demonstrado da sua aeronave está no manual de voo.</p>`;
    const cx = 120, cy = 120, ag = n360(wd - rh);
    const [x, y] = vec(ag);
    svg.innerHTML = `<defs><marker id="hp-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#8f1d1d"/></marker></defs>
      <rect x="${cx - 16}" y="${cy - 95}" width="32" height="190" rx="3" fill="#4a3a2a"/>
      <line x1="${cx}" y1="${cy - 85}" x2="${cx}" y2="${cy + 85}" stroke="#f3e6c4" stroke-width="2" stroke-dasharray="12 9"/>
      <path d="M${cx} ${cy - 120} l-7 12 h14z" fill="#2f5d8a"/><text x="${cx + 12}" y="${cy - 108}" font-size="11" fill="#2f5d8a" font-weight="700">pouso</text>
      <line x1="${cx + x * 112}" y1="${cy + y * 112}" x2="${cx + x * 36}" y2="${cy + y * 36}" stroke="#8f1d1d" stroke-width="4" marker-end="url(#hp-m)"/>
      <text x="${cx + x * 112 + (x >= 0 ? 4 : -4)}" y="${cy + y * 112 + (y >= 0 ? 14 : -4)}" text-anchor="${x >= 0 ? "start" : "end"}" font-size="12" fill="#8f1d1d" font-weight="700">${p3(wd)}°/${f1(ws, 0)}</text>`;
  }

  // =========================================================
  // 3. ALTITUDE-DENSIDADE
  // =========================================================
  function calcDA() {
    const el = num($("#hd-el").value), q = num($("#hd-q").value), t = num($("#hd-t").value);
    const out = $("#hd-out");
    if ([el, q, t].some(isNaN)) { out.innerHTML = '<p class="legenda">Informe elevação, QNH (hPa) e temperatura.</p>'; return; }
    const pa = el + (1013.25 - q) * 29.53;
    const isa = 15 - 1.98 * (pa / 1000);
    const da = pa + 120 * (t - isa);
    const dif = da - el;
    out.innerHTML = `<div class="hg-res">
      <div class="hg-r"><span>Altitude-pressão</span><b>${f1(pa, 0)} ft</b></div>
      <div class="hg-r"><span>Temperatura ISA nessa altitude</span><b>${f1(isa)} °C (desvio ${t - isa >= 0 ? "+" : ""}${f1(t - isa)} °C)</b></div>
      <div class="hg-r dest"><span>Altitude-densidade (aprox.)</span><b>${f1(da, 0)} ft</b></div></div>
      <p class="tr-exp ${dif > 2000 ? "no" : "ok"}">${dif > 2000 ? "Altitude-densidade bem acima da elevação: a aeronave vai decolar e subir pior. " : dif > 0 ? "Altitude-densidade acima da elevação: espere desempenho menor. " : "Altitude-densidade igual ou abaixo da elevação: condição favorável. "}Regra prática: cerca de 10% a mais de distância de decolagem para cada 1.000 ft de altitude-densidade. Use sempre as tabelas do manual da aeronave.</p>
      <p class="legenda">Fórmula usada: AP = elevação + (1013,25 − QNH) × 29,5 ft/hPa; DA ≈ AP + 120 × (OAT − ISA).</p>`;
  }

  // =========================================================
  // 4. COMBUSTÍVEL E TEMPO
  // =========================================================
  function calcComb() {
    const d = num($("#hc-d").value), gs = num($("#hc-gs").value), c = num($("#hc-c").value), r = num($("#hc-r").value) || 0, tx = num($("#hc-tx").value) || 0, ab = num($("#hc-ab").value), u = $("#hc-u").value;
    const out = $("#hc-out");
    if ([d, gs, c].some(isNaN) || gs <= 0 || c <= 0) { out.innerHTML = '<p class="legenda">Informe distância, velocidade no solo e consumo por hora.</p>'; return; }
    const h = d / gs, trip = h * c, res = (r / 60) * c, tot = trip + res + tx;
    let aut = "";
    if (!isNaN(ab) && ab > 0) {
      const horas = (ab - tx) / c, rest = horas - r / 60;
      aut = `<div class="hg-r"><span>Autonomia com ${f1(ab)} ${u} a bordo</span><b>${hm(Math.max(horas, 0))}</b></div>
             <div class="hg-r"><span>Alcance até a reserva</span><b>${f1(Math.max(rest, 0) * gs, 0)} NM</b></div>
             <p class="tr-exp ${ab >= tot ? "ok" : "no"}">${ab >= tot ? `Combustível suficiente: sobram ${f1(ab - tot)} ${u} acima da reserva.` : `Faltam ${f1(tot - ab)} ${u}. Reabasteça ou escolha outro plano.`}</p>`;
    }
    out.innerHTML = `<div class="hg-res">
      <div class="hg-r dest"><span>Tempo de voo (ETE)</span><b>${hm(h)}</b></div>
      <div class="hg-r"><span>Combustível da etapa</span><b>${f1(trip)} ${u}</b></div>
      <div class="hg-r"><span>Reserva (${f1(r, 0)} min)</span><b>${f1(res)} ${u}</b></div>
      <div class="hg-r dest"><span>Total necessário</span><b>${f1(tot)} ${u}</b></div>${aut}</div>
      <p class="legenda">A reserva mínima legal depende do tipo de operação e das regras em vigor (RBAC 91). Confirme antes de voar; na dúvida, leve mais.</p>`;
  }

  // =========================================================
  // 5. CONVERSORES
  // =========================================================
  const CONV = [
    ["Nós (kt)", "km/h", (x) => x * 1.852, (x) => x / 1.852],
    ["Nós (kt)", "mph", (x) => x * 1.15078, (x) => x / 1.15078],
    ["Milhas náuticas (NM)", "Quilômetros (km)", (x) => x * 1.852, (x) => x / 1.852],
    ["Milhas náuticas (NM)", "Milhas terrestres (SM)", (x) => x * 1.15078, (x) => x / 1.15078],
    ["Pés (ft)", "Metros (m)", (x) => x * 0.3048, (x) => x / 0.3048],
    ["Pés por minuto", "Metros por segundo", (x) => x * 0.00508, (x) => x / 0.00508],
    ["Celsius (°C)", "Fahrenheit (°F)", (x) => (x * 9) / 5 + 32, (x) => ((x - 32) * 5) / 9],
    ["Hectopascal (hPa)", "Polegadas de Hg (inHg)", (x) => x / 33.8639, (x) => x * 33.8639],
    ["Litros (L)", "Galões americanos (gal)", (x) => x / 3.78541, (x) => x * 3.78541],
    ["Quilogramas (kg)", "Libras (lb)", (x) => x * 2.20462, (x) => x / 2.20462],
  ];
  const fmtC = (x) => (isFinite(x) ? String(Math.round(x * 1000) / 1000).replace(".", ",") : "");

  // =========================================================
  // 6. DESCIDA E HORA Z
  // =========================================================
  function calcDesc() {
    const a0 = num($("#hs-a0").value), a1 = num($("#hs-a1").value), gs = num($("#hs-gs").value), ang = num($("#hs-ang").value) || 3;
    const out = $("#hs-out");
    if ([a0, a1, gs].some(isNaN) || a0 <= a1) { out.innerHTML = '<p class="legenda">Informe altitude atual (maior), altitude de destino e GS.</p>'; return; }
    const perda = a0 - a1, dist = perda / (Math.tan(rad(ang)) * 6076.12), razao = gs * 101.269 * Math.tan(rad(ang)), min = dist / gs * 60;
    out.innerHTML = `<div class="hg-res">
      <div class="hg-r dest"><span>Iniciar a descida a</span><b>${f1(dist)} NM do ponto</b></div>
      <div class="hg-r"><span>Razão de descida</span><b>${f1(razao, 0)} ft/min</b></div>
      <div class="hg-r"><span>Tempo de descida</span><b>${f1(min, 0)} min</b></div>
      <div class="hg-r"><span>Regra 3:1 (3 NM por 1.000 ft)</span><b>${f1((perda / 1000) * 3)} NM</b></div></div>
      <p class="legenda">Cálculo para ângulo de ${f1(ang)}° constante. Razão de descida ≈ GS × 5 para 3°.</p>`;
  }
  function relogio() {
    const d = new Date();
    const z = `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}:${String(d.getUTCSeconds()).padStart(2, "0")}`;
    const b = new Date(d.getTime() - 3 * 3600000);
    const l = `${String(b.getUTCHours()).padStart(2, "0")}:${String(b.getUTCMinutes()).padStart(2, "0")}:${String(b.getUTCSeconds()).padStart(2, "0")}`;
    const ez = $("#hs-z"), el = $("#hs-l"); if (ez) { ez.textContent = z; el.textContent = l; }
  }
  setInterval(relogio, 1000);
  function calcZ() {
    const v = $("#hs-zin").value.replace(/\D/g, ""); const out = $("#hs-zout");
    if (v.length !== 4) { out.textContent = ""; return; }
    const h = +v.slice(0, 2), m = +v.slice(2);
    if (h > 23 || m > 59) { out.textContent = "Hora inválida"; return; }
    let hh = h - 3, dia = "";
    if (hh < 0) { hh += 24; dia = " (dia anterior)"; }
    out.textContent = `${v.slice(0, 2)}:${v.slice(2)} Z = ${String(hh).padStart(2, "0")}:${v.slice(2)} em Brasília${dia}`;
  }

  // =========================================================
  // 7. DECODIFICADOR DE METAR
  // =========================================================
  const FEN = { MI: "baixo", BC: "bancos de", PR: "parcial", DR: "levantamento baixo de", BL: "levantamento alto de", SH: "pancada(s) de", TS: "trovoada com", FZ: "engelante" };
  const FENO = { DZ: "chuvisco", RA: "chuva", SN: "neve", SG: "grãos de neve", PL: "pelotas de gelo", GR: "granizo", GS: "granizo pequeno", UP: "precipitação desconhecida", BR: "névoa úmida", FG: "nevoeiro", FU: "fumaça", VA: "cinza vulcânica", DU: "poeira", SA: "areia", HZ: "névoa seca", PO: "redemoinhos de poeira", SQ: "tempestade de vento (squall)", FC: "funil (tornado/tromba)", SS: "tempestade de areia", DS: "tempestade de poeira" };
  const NUV = { FEW: "poucas nuvens (1–2/8)", SCT: "esparsas (3–4/8)", BKN: "nublado (5–7/8)", OVC: "encoberto (8/8)" };
  const RE_FEN = /^(\+|-|VC)?(MI|BC|PR|DR|BL|SH|TS|FZ)?((?:DZ|RA|SN|SG|PL|GR|GS|UP|BR|FG|FU|VA|DU|SA|HZ|PO|SQ|FC|SS|DS)*)$/;

  function decodificar(txt) {
    const tk = txt.replace(/=/g, " ").trim().toUpperCase().split(/\s+/).filter(Boolean);
    const L = []; let i = 0, vis = null, teto = null, cavok = false, tempo = null, orv = null;
    const add = (g, t, c) => L.push({ g, t, c });
    if (["METAR", "SPECI"].includes(tk[i])) { add(tk[i], tk[i] === "SPECI" ? "Observação especial (fora do horário)" : "Observação meteorológica de rotina"); i++; }
    if (/^[A-Z]{4}$/.test(tk[i] || "") && !["AUTO", "CAVOK", "NOSIG", "TEMPO", "BECMG"].includes(tk[i])) { add(tk[i], `Aeródromo ${tk[i]}`); i++; }
    for (; i < tk.length; i++) {
      const t = tk[i]; let m;
      if ((m = /^(\d{2})(\d{2})(\d{2})Z$/.exec(t))) {
        const hh = +m[2]; const bl = (hh - 3 + 24) % 24;
        add(t, `Dia ${+m[1]}, ${m[2]}:${m[3]} UTC (${String(bl).padStart(2, "0")}:${m[3]} em Brasília${hh < 3 ? ", dia anterior" : ""})`);
      } else if (t === "AUTO") add(t, "Observação automática (sem observador)");
      else if (t === "COR") add(t, "Mensagem corrigida");
      else if (t === "NIL") add(t, "Sem dados");
      else if ((m = /^(VRB|\d{3})(\d{2,3})(?:G(\d{2,3}))?(KT|MPS)$/.exec(t))) {
        const un = m[4] === "KT" ? "kt" : "m/s";
        if (m[1] !== "VRB" && +m[2] === 0) add(t, "Vento calmo");
        else add(t, `Vento ${m[1] === "VRB" ? "variável" : "de " + m[1] + "°"} a ${+m[2]} ${un}${m[3] ? `, com rajadas de ${+m[3]} ${un}` : ""}`);
      } else if (/^\d{3}V\d{3}$/.test(t)) add(t, `Direção do vento variando entre ${t.slice(0, 3)}° e ${t.slice(4)}°`);
      else if (t === "CAVOK") { cavok = true; vis = 10000; add(t, "CAVOK: visibilidade 10 km ou mais, sem nuvens abaixo de 5.000 ft e sem fenômeno significativo"); }
      else if ((m = /^(\d{4})([NSEW]{1,2})?$/.test(t) && /^(\d{4})/.exec(t))) {
        vis = +m[1]; add(t, vis >= 9999 ? "Visibilidade de 10 km ou mais" : vis < 1000 ? `Visibilidade de ${vis} m` : `Visibilidade de ${(vis / 1000).toLocaleString("pt-BR")} km`);
      } else if ((m = /^(?:(\d+) )?(\d+)(?:\/(\d+))?SM$/.exec(t))) {
        const v = m[3] ? +m[2] / +m[3] : +m[2]; vis = v * 1609; add(t, `Visibilidade de ${t.replace("SM", "")} milha(s) terrestre(s)`);
      } else if (/^R\d{2}[LCR]?\//.test(t)) add(t, "Alcance visual na pista (RVR): " + t);
      else if ((m = /^(FEW|SCT|BKN|OVC)(\d{3})(CB|TCU)?$/.exec(t))) {
        const ft = +m[2] * 100;
        if ((m[1] === "BKN" || m[1] === "OVC") && (teto === null || ft < teto)) teto = ft;
        add(t, `Nuvens ${NUV[m[1]]} a ${ft.toLocaleString("pt-BR")} ft (${Math.round(ft * 0.3048).toLocaleString("pt-BR")} m)${m[3] === "CB" ? ", cumulonimbus" : m[3] === "TCU" ? ", cumulus em torre (TCU)" : ""}`, m[3] ? "alerta" : "");
      } else if (/^(NSC|NCD|SKC|CLR)$/.test(t)) add(t, "Sem nuvens significativas");
      else if ((m = /^VV(\d{3}|\/\/\/)$/.exec(t))) { if (m[1] !== "///") { teto = +m[1] * 100; } add(t, `Céu obscurecido, visibilidade vertical ${m[1] === "///" ? "indeterminada" : (+m[1] * 100).toLocaleString("pt-BR") + " ft"}`, "alerta"); }
      else if ((m = /^(M?\d{2})\/(M?\d{2})?$/.exec(t))) {
        const c = (s) => (s[0] === "M" ? -1 : 1) * +s.replace("M", "");
        tempo = c(m[1]); orv = m[2] ? c(m[2]) : null;
        add(t, `Temperatura ${tempo} °C${orv !== null ? `, ponto de orvalho ${orv} °C` : ""}`);
        if (orv !== null && tempo - orv <= 3) add("", "Atenção: temperatura e ponto de orvalho muito próximos, com risco de nevoeiro ou nuvens baixas", "alerta");
      } else if ((m = /^Q(\d{4})$/.exec(t))) add(t, `QNH ${+m[1]} hPa (ajuste do altímetro)`);
      else if ((m = /^A(\d{4})$/.exec(t))) add(t, `Altímetro ${(+m[1] / 100).toFixed(2).replace(".", ",")} inHg`);
      else if (t === "NOSIG") add(t, "Sem mudança significativa prevista nas próximas 2 horas");
      else if (t === "BECMG" || t === "TEMPO") { add(t, t === "BECMG" ? "Tendência: mudança gradual para:" : "Tendência: variações temporárias de:"); L.push({ g: tk.slice(i + 1).join(" "), t: "(grupos da tendência — leia do mesmo jeito)", c: "" }); break; }
      else if (t === "RMK") { add(t, "Observações: " + tk.slice(i + 1).join(" ")); break; }
      else if (/^RE[A-Z]{2,}/.test(t)) add(t, "Fenômeno recente: " + t.slice(2));
      else if (t.length >= 2 && (m = RE_FEN.exec(t)) && (m[2] || m[3])) {
        const pe = m[3].match(/../g) || [];
        const nome = [m[1] === "+" ? "forte" : m[1] === "-" ? "fraca(o)" : m[1] === "VC" ? "nas vizinhanças:" : "", m[2] ? FEN[m[2]] : "", ...pe.map((x) => FENO[x])].filter(Boolean).join(" ");
        add(t, "Tempo presente: " + nome, /TS|GR|FC|FZ|SQ|\+/.test(t) ? "alerta" : "");
      } else add(t, "Grupo não reconhecido (veja o glossário ou a legenda do METAR)", "duvida");
    }
    // categoria de voo (estilo FAA, didática)
    let cat = null, cc = "";
    if (vis !== null || teto !== null) {
      const v = vis === null ? 99999 : vis, t = teto === null ? 99999 : teto;
      if (t < 500 || v < 1600) { cat = "LIFR"; cc = "lifr"; } else if (t < 1000 || v < 5000) { cat = "IFR"; cc = "ifr"; } else if (t <= 3000 || v <= 8000) { cat = "MVFR"; cc = "mvfr"; } else { cat = "VFR"; cc = "vfr"; }
    }
    return { L, cat, cc, vis, teto, cavok };
  }

  const EXEMPLOS = [
    ["Dia bom", "METAR SBGR 131800Z 09008KT 9999 FEW030 BKN100 27/18 Q1015="],
    ["Névoa e teto baixo", "METAR SBSP 130900Z 18005KT 3000 BR BKN006 19/18 Q1017="],
    ["Trovoada", "METAR SBGL 131500Z 21015G27KT 4000 +TSRA FEW008 BKN020CB 24/22 Q1009="],
    ["CAVOK", "METAR SBBR 131200Z 00000KT CAVOK 16/10 Q1021="],
  ];
  function calcMetar() {
    const out = $("#hm-out"); const v = $("#hm-in").value.trim();
    if (!v) { out.innerHTML = '<p class="legenda">Cole um METAR ou use um exemplo acima.</p>'; return; }
    const r = decodificar(v);
    out.innerHTML = `
      ${r.cat ? `<div class="hm-cat ${r.cc}"><b>${r.cat}</b><span>${{ VFR: "Boas condições visuais", MVFR: "Condições visuais marginais", IFR: "Condições por instrumentos", LIFR: "Condições por instrumentos muito baixas" }[r.cat]}${r.teto !== null ? ` · teto ${r.teto.toLocaleString("pt-BR")} ft` : ""}${r.vis !== null ? ` · visibilidade ${r.vis >= 9999 ? "10 km ou mais" : r.vis >= 1000 ? (r.vis / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " km" : Math.round(r.vis) + " m"}` : ""}</span></div>` : ""}
      <ul class="hm-lista">${r.L.map((x) => `<li class="${x.c || ""}"><code>${esc(x.g)}</code><span>${esc(x.t)}</span></li>`).join("")}</ul>
      <p class="legenda">Classificação didática (critério estilo FAA: VFR teto > 3.000 ft e visibilidade > 8 km; MVFR; IFR abaixo de 1.000 ft ou 5 km; LIFR abaixo de 500 ft ou 1,6 km). Os mínimos legais para voo visual no Brasil dependem do espaço aéreo e da regra (ICA 100-12). Decida sempre com o briefing oficial (REDEMET) e o manual.</p>`;
  }

  // =========================================================
  // INTERFACE
  // =========================================================
  const PAINEIS = {
    vento: () => `
      <p class="hg-intro">Descubra para onde apontar o nariz (proa) e qual será a velocidade no solo, dado o vento. Mude os números e o desenho se atualiza.</p>
      <div class="hg-grade"><div>
        <div class="hg-form">
          ${campo("hv-tc", "Rota desejada (°)", "090")}${campo("hv-tas", "Velocidade verdadeira TAS (kt)", "110")}
          ${campo("hv-wd", "Vento de (°)", "150")}${campo("hv-ws", "Velocidade do vento (kt)", "20")}
          ${campo("hv-mv", "Declinação magnética (+W / −E)", "0")}${campo("hv-dist", "Distância (NM, opcional)", "")}
        </div><div id="hv-out" class="hg-saida"></div></div>
        <svg id="hv-svg" class="hg-svg" viewBox="0 0 340 396" role="img" aria-label="Triângulo de vento"></svg></div>`,
    pista: () => `
      <p class="hg-intro">Veja quanto do vento é de través (empurra de lado) e quanto é de proa ou cauda na pista em uso.</p>
      <div class="hg-grade"><div>
        <div class="hg-form">
          ${campo("hp-rwy", "Pista (nº ou graus)", "27")}${campo("hp-wd", "Vento de (°)", "320")}
          ${campo("hp-ws", "Vento (kt)", "15")}${campo("hp-g", "Rajada (kt, opcional)", "")}
          ${campo("hp-lim", "Seu limite de través (kt, opcional)", "")}
        </div><div id="hp-out" class="hg-saida"></div></div>
        <svg id="hp-svg" class="hg-svg pequeno" viewBox="0 0 240 240" role="img" aria-label="Vento em relação à pista"></svg></div>`,
    da: () => `
      <p class="hg-intro">Calor e altitude deixam o ar menos denso e pioram o desempenho. Calcule a altitude-densidade do dia.</p>
      <div class="hg-form">${campo("hd-el", "Elevação do aeródromo (ft)", "2500")}${campo("hd-q", "QNH (hPa)", "1013")}${campo("hd-t", "Temperatura (°C)", "32")}</div><div id="hd-out" class="hg-saida"></div>`,
    comb: () => `
      <p class="hg-intro">Tempo de voo, combustível necessário (com reserva) e autonomia. Use a unidade que preferir, desde que seja a mesma em todos os campos.</p>
      <div class="hg-form">${campo("hc-d", "Distância (NM)", "180")}${campo("hc-gs", "Velocidade no solo (kt)", "105")}
        ${campo("hc-c", "Consumo por hora", "36")}${campo("hc-r", "Reserva (minutos)", "45")}${campo("hc-tx", "Taxi/partida (mesma unidade)", "3")}${campo("hc-ab", "Combustível a bordo (opcional)", "")}
        <label>Unidade<select id="hc-u"><option>L</option><option>gal</option><option>kg</option><option>lb</option></select></label></div><div id="hc-out" class="hg-saida"></div>`,
    conv: () => `
      <p class="hg-intro">Digite em qualquer lado e o outro muda na hora.</p>
      <div class="hg-conv">${CONV.map((c, i) => `<div class="hg-cv"><label>${c[0]}<input type="text" inputmode="decimal" data-cv="${i}" data-lado="a"></label><span>⇄</span><label>${c[1]}<input type="text" inputmode="decimal" data-cv="${i}" data-lado="b"></label></div>`).join("")}</div>`,
    desc: () => `
      <p class="hg-intro">Onde começar a descer para chegar na altitude certa, e que razão de descida usar.</p>
      <div class="hg-form">${campo("hs-a0", "Altitude atual (ft)", "7500")}${campo("hs-a1", "Altitude de destino (ft)", "3000")}${campo("hs-gs", "Velocidade no solo (kt)", "110")}${campo("hs-ang", "Ângulo de descida (°)", "3")}</div><div id="hs-out" class="hg-saida"></div>
      <h4 class="subtitulo-painel">Hora Z (UTC) e Brasília</h4>
      <div class="hg-relogio"><div><span>UTC (Z)</span><b id="hs-z">--:--:--</b></div><div><span>Brasília (UTC−3)</span><b id="hs-l">--:--:--</b></div></div>
      <div class="hg-form">${campo("hs-zin", "Converter hora Z (HHMM)", "1800", 'maxlength="4"')}<div class="hg-saida"><b id="hs-zout"></b></div></div>
      <p class="legenda">Brasília está em UTC−3 o ano todo (sem horário de verão desde 2019). Outros estados podem ter fuso diferente.</p>`,
    metar: () => `
      <p class="hg-intro">Cole um METAR e receba a tradução em português, com a categoria de voo (VFR, MVFR, IFR, LIFR). É ótimo para treinar a leitura.</p>
      <div class="hg-ex">${EXEMPLOS.map((e, i) => `<button type="button" class="chip" data-ex="${i}">${e[0]}</button>`).join("")}</div>
      <textarea id="hm-in" rows="3" spellcheck="false" placeholder="METAR SBGR 131800Z 09008KT 9999 FEW030 BKN100 27/18 Q1015="></textarea>
      <div id="hm-out" class="hg-saida"></div>`,
  };
  const BIND = {
    vento: () => { ["tc", "tas", "wd", "ws", "mv", "dist"].forEach((k) => $("#hv-" + k).addEventListener("input", calcVento)); calcVento(); },
    pista: () => { ["rwy", "wd", "ws", "g", "lim"].forEach((k) => $("#hp-" + k).addEventListener("input", calcPista)); calcPista(); },
    da: () => { ["el", "q", "t"].forEach((k) => $("#hd-" + k).addEventListener("input", calcDA)); calcDA(); },
    comb: () => { ["d", "gs", "c", "r", "tx", "ab", "u"].forEach((k) => $("#hc-" + k).addEventListener("input", calcComb)); calcComb(); },
    conv: () => {
      $$("[data-cv]", root).forEach((inp) => inp.addEventListener("input", () => {
        const c = CONV[+inp.dataset.cv], x = num(inp.value);
        const par = $(`[data-cv="${inp.dataset.cv}"][data-lado="${inp.dataset.lado === "a" ? "b" : "a"}"]`, root);
        par.value = isNaN(x) ? "" : fmtC(inp.dataset.lado === "a" ? c[2](x) : c[3](x));
      }));
      const ini = [["a", 100], ["a", 1], ["a", 10], ["a", 10], ["a", 1000], ["a", 500], ["a", 25], ["a", 1013], ["a", 100], ["a", 70]];
      ini.forEach(([l, v], i) => { const e = $(`[data-cv="${i}"][data-lado="${l}"]`, root); e.value = v; e.dispatchEvent(new Event("input")); });
    },
    desc: () => { ["a0", "a1", "gs", "ang"].forEach((k) => $("#hs-" + k).addEventListener("input", calcDesc)); $("#hs-zin").addEventListener("input", calcZ); calcDesc(); calcZ(); relogio(); },
    metar: () => {
      $("#hm-in").addEventListener("input", calcMetar);
      $$("[data-ex]", root).forEach((b) => b.addEventListener("click", () => { $("#hm-in").value = EXEMPLOS[+b.dataset.ex][1]; calcMetar(); }));
      $("#hm-in").value = EXEMPLOS[1][1]; calcMetar();
    },
  };

  function montar() {
    root.innerHTML = `
      <div class="hg-tabs" role="tablist">${FERR.map((f) => `<button type="button" class="hg-tab${f.id === atual ? " ativo" : ""}" role="tab" data-ferr="${f.id}"><span aria-hidden="true">${f.ic}</span>${f.nome}</button>`).join("")}</div>
      <div class="hg-painel" id="hg-painel">${PAINEIS[atual]()}</div>`;
    BIND[atual]();
  }
  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ferr]");
    if (!b || b.dataset.ferr === atual) return;
    atual = b.dataset.ferr; montar();
  });
  montar();
  // permite que outras abas (ex.: Meteorologia) abram o decodificador já preenchido
  window.HangarMetar = (txt) => { atual = "metar"; montar(); $("#hm-in").value = txt; calcMetar(); };
})();
