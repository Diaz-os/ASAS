// ==========================================================
// Mapa de aeródromos e escolas (offline, SVG com zoom e arraste)
// Dados: dados-mapa.js  (window.MAPA_BR, window.AERODROMOS, window.ESCOLAS)
// ==========================================================
(function () {
  const M = window.MAPA_BR, AER = window.AERODROMOS || [], ESC = window.ESCOLAS || [];
  if (!M) return;

  const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const norm = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const proj = (lat, lon) => [(lon - M.lon0) * M.k, (M.lat1 - lat) * M.ky];
  const porIcao = {};
  AER.forEach((a) => { porIcao[a[0]] = { icao: a[0], nome: a[1], cidade: a[2], uf: a[3], elev: a[4], lat: a[5], lon: a[6] }; });
  const FONTES = {
    poi: "Diretório de aeroclubes (PoiData)",
    sind: "Lista de aeroclubes do Sindicato Nacional dos Aeronautas (2017)",
    plan: "Lista de filiados da Federação Brasileira de Voo em Planadores",
    pucrs: "Artigo sobre aeroclubes do RS (Aviation in Focus, PUCRS)",
    ulbra: "Trabalho acadêmico sobre aeroclube em Palmas (ULBRA)",
    unb: "TCC sobre aeroclubes brasileiros (UnB, 2022)",
    cavag: "Pesquisa feita para a página do CAVAG deste site",
  };
  const escolas = ESC.map((e) => ({ ...e, ap: porIcao[e.i] })).filter((e) => e.ap);

  // API pública para outras abas (planejador)
  window.MapaBR = {
    proj, porIcao,
    lista: () => Object.values(porIcao),
    base: () => `<path d="${M.viz}" class="mp-viz"/><path d="${M.pais}" class="mp-pais"/>`,
    ufs: () => M.ufs.map((u) => `<text x="${u[1]}" y="${u[2]}" class="mp-uf">${u[0]}</text>`).join(""),
    W: M.W, H: M.H,
  };

  const root = document.getElementById("mp-app");
  if (!root) return;

  const UFS = [...new Set(AER.map((a) => a[3]).filter(Boolean))].sort();
  const est = { tipo: "todos", uf: "", q: "", sel: null, vb: [0, 0, M.W, M.H], eu: null };

  root.innerHTML = `
    <div class="mp-barra">
      <input id="mp-busca" type="search" placeholder="Buscar por ICAO, nome ou cidade (ex.: SBBR, Curitiba)" aria-label="Buscar aeródromo ou escola">
      <select id="mp-uf" aria-label="Filtrar por estado"><option value="">Todos os estados</option>${UFS.map((u) => `<option>${u}</option>`).join("")}</select>
      <div class="mp-tipos" role="group" aria-label="Tipo">
        <button class="chip ativo" data-t="todos">Tudo</button>
        <button class="chip" data-t="aer">Aeródromos</button>
        <button class="chip" data-t="esc">Escolas e aeroclubes</button>
      </div>
      <button class="btn-peq" id="mp-perto">📍 Perto de mim</button>
    </div>
    <div class="mp-corpo">
      <div class="mp-mapa-wrap">
        <svg id="mp-svg" viewBox="0 0 ${M.W} ${M.H}" role="img" aria-label="Mapa do Brasil com aeródromos e escolas de aviação"></svg>
        <div class="mp-zoom">
          <button id="mp-mais" aria-label="Aproximar">+</button>
          <button id="mp-menos" aria-label="Afastar">−</button>
          <button id="mp-reset" aria-label="Ver Brasil inteiro">⌂</button>
        </div>
        <div class="mp-leg"><span><i class="mp-d aer"></i> Aeródromo</span><span><i class="mp-d esc"></i> Escola / aeroclube</span><span><i class="mp-d eu"></i> Você</span></div>
      </div>
      <aside class="mp-lado">
        <div id="mp-card" class="mp-card"><p class="mp-dica">Clique em um ponto do mapa ou da lista para ver os detalhes.</p></div>
        <div class="mp-lista-topo"><b id="mp-cont"></b></div>
        <ul id="mp-lista" class="mp-lista"></ul>
      </aside>
    </div>`;

  const svg = root.querySelector("#mp-svg");
  const $q = (s) => root.querySelector(s);

  // camadas
  svg.innerHTML = `<rect class="mp-mar" x="-2000" y="-2000" width="5000" height="5000"/>
    <g id="mp-base">${window.MapaBR.base()}</g><g id="mp-ufs">${window.MapaBR.ufs()}</g>
    <g id="mp-pts"></g><g id="mp-lab"></g><g id="mp-eu"></g>`;
  const gp = svg.querySelector("#mp-pts");

  function visiveis() {
    const q = norm(est.q.trim());
    const ok = (txt, uf) => (!est.uf || uf === est.uf) && (!q || norm(txt).includes(q));
    const aer = est.tipo === "esc" ? [] : Object.values(porIcao).filter((a) => ok(`${a.icao} ${a.nome} ${a.cidade}`, a.uf));
    const esl = est.tipo === "aer" ? [] : escolas.filter((e) => ok(`${e.n} ${e.i} ${e.ap.cidade}`, e.ap.uf));
    return { aer, esl };
  }

  function raio() { return Math.max(1.6, 5.2 * (est.vb[2] / M.W) ** 0.7); }

  // ---------- rótulos com nome (sem sobreposição) e identificação por toque ----------
  function pxW() { return svg.getBoundingClientRect().width || 700; }
  function rotular(aer, esl, r) {
    const g = svg.querySelector("#mp-lab"); if (!g) return;
    const [vx, vy, vw, vh] = est.vb, pw = pxW(), u = vw / pw; // u = unidades do mapa por pixel de tela
    const fs = 11 * u, cand = [];
    const ehSel = (k) => est.sel === k;
    esl.forEach((e) => cand.push({ k: "e:" + e.i + e.n, t: vw < M.W * 0.4 ? e.n : e.n.replace(/^(Aeroclube|Aero Clube) (de |do |da |dos |das )?/i, "AC ").replace(/\s*\(.*\)\s*$/, ""), ap: e.ap, pr: ehSel("e:" + e.i + e.n) ? 0 : 1, esc: 1 }));
    if (vw < M.W * 0.4) aer.forEach((a) => { if (!esl.some((e) => e.i === a.icao)) cand.push({ k: "a:" + a.icao, t: a.icao, ap: a, pr: ehSel("a:" + a.icao) ? 0 : 2, esc: 0 }); });
    const sa = est.sel && est.sel.startsWith("a:") ? porIcao[est.sel.slice(2)] : null;
    if (sa && !cand.some((c) => c.k === est.sel)) cand.push({ k: est.sel, t: sa.icao + " · " + sa.nome, ap: sa, pr: 0, esc: 0 });
    cand.sort((a, b) => a.pr - b.pr);
    const caixas = [], tam = 11; let h = "";
    for (const c of cand) {
      const [x, y] = proj(c.ap.lat, c.ap.lon);
      if (x < vx - 10 || x > vx + vw + 10 || y < vy - 10 || y > vy + vh + 10) continue;
      const w = c.t.length * tam * 0.58 + 6, hh = tam + 4, sx = ((x - vx) / vw) * pw, sy = ((y - vy) / vh) * (pw * vh / vw);
      let lado = 1, bx = sx + 9;
      const tenta = (bx0) => { const b = [bx0, sy - hh / 2, bx0 + w, sy + hh / 2]; return caixas.some((q) => b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1]) ? null : b; };
      let b = tenta(bx); if (!b) { b = tenta(sx - 9 - w); lado = -1; }
      if (!b && c.pr > 0) continue;
      if (!b) { b = [bx, sy - hh / 2, bx + w, sy + hh / 2]; lado = 1; }
      caixas.push(b);
      const tx = lado === 1 ? x + 9 * u : x - 9 * u;
      h += `<text class="mp-lab${c.pr === 0 ? " sel" : ""}${c.esc ? " esc" : ""}" x="${tx.toFixed(1)}" y="${(y + fs * 0.35).toFixed(1)}" text-anchor="${lado === 1 ? "start" : "end"}" style="font-size:${fs.toFixed(2)}px;stroke-width:${(3 * u).toFixed(2)}px">${esc(c.t)}</text>`;
    }
    g.innerHTML = h;
  }
  // acha o ponto mais perto do toque/clique (o SVG captura o ponteiro, então o alvo do evento não serve)
  function achar(ev) {
    const [sx, sy] = paraSvg(ev), u = est.vb[2] / pxW(), tol = Math.max(raio() * 2.2, 14 * u);
    const { aer, esl } = visiveis(); let best = null, bd = 1e9;
    esl.forEach((e) => { const [x, y] = proj(e.ap.lat, e.ap.lon), d = Math.hypot(x - sx, y - sy) * 0.8; if (d < tol && d < bd) { bd = d; best = "e:" + e.i + e.n; } });
    aer.forEach((a) => { const [x, y] = proj(a.lat, a.lon), d = Math.hypot(x - sx, y - sy); if (d < tol && d < bd) { bd = d; best = "a:" + a.icao; } });
    return best;
  }

  function desenhar() {
    const { aer, esl } = visiveis();
    const r = raio();
    let h = "";
    aer.forEach((a) => {
      const [x, y] = proj(a.lat, a.lon);
      h += `<circle class="mp-p aer${est.sel === "a:" + a.icao ? " sel" : ""}" data-k="a:${a.icao}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}"><title>${esc(a.icao)} · ${esc(a.nome)}</title></circle>`;
    });
    esl.forEach((e, i) => {
      const [x, y] = proj(e.ap.lat, e.ap.lon); const s = r * 1.5;
      h += `<path class="mp-p esc${est.sel === "e:" + e.i + e.n ? " sel" : ""}" data-k="e:${esc(e.i + e.n)}" d="M${(x).toFixed(1)} ${(y - s).toFixed(1)}L${(x + s).toFixed(1)} ${y.toFixed(1)}L${x.toFixed(1)} ${(y + s).toFixed(1)}L${(x - s).toFixed(1)} ${y.toFixed(1)}Z"><title>${esc(e.n)}</title></path>`;
    });
    gp.innerHTML = h;
    rotular(aer, esl, r);
    // "eu"
    const ge = svg.querySelector("#mp-eu");
    if (est.eu) { const [x, y] = proj(est.eu.lat, est.eu.lon); ge.innerHTML = `<circle class="mp-eu" cx="${x}" cy="${y}" r="${r * 1.3}"/>`; } else ge.innerHTML = "";
    svg.querySelectorAll(".mp-uf").forEach((t) => { t.style.fontSize = Math.max(6, 11 * (est.vb[2] / M.W) ** 0.5) + "px"; });
    // lista
    $q("#mp-cont").textContent = `${aer.length} aeródromo(s) · ${esl.length} escola(s)/aeroclube(s)`;
    const itens = [
      ...esl.map((e) => `<li><button data-k="e:${esc(e.i + e.n)}"><span class="mp-d esc"></span><b>${esc(e.n)}</b><small>${esc(e.ap.cidade)}/${esc(e.ap.uf)} · ${esc(e.i)}</small></button></li>`),
      ...aer.slice(0, 120).map((a) => `<li><button data-k="a:${a.icao}"><span class="mp-d aer"></span><b>${esc(a.icao)} · ${esc(a.nome)}</b><small>${esc(a.cidade)}/${esc(a.uf)}</small></button></li>`),
    ];
    $q("#mp-lista").innerHTML = itens.join("") + (aer.length > 120 ? `<li class="mp-mais">Mostrando 120 de ${aer.length}. Refine a busca para ver os demais.</li>` : "") || `<li class="mp-mais">Nada encontrado com esses filtros.</li>`;
  }

  // ---------- zoom / arraste ----------
  function aplicarVB() { svg.setAttribute("viewBox", est.vb.map((n) => n.toFixed(1)).join(" ")); svg.querySelectorAll(".mp-p").forEach((p) => p.remove()); desenhar(); }
  function limitar() {
    let [x, y, w, h] = est.vb;
    w = Math.min(M.W, Math.max(40, w)); h = w * (M.H / M.W);
    x = Math.min(M.W - w, Math.max(0, x)); y = Math.min(M.H - h, Math.max(0, y));
    est.vb = [x, y, w, h];
  }
  function zoom(f, cx, cy) {
    const [x, y, w, h] = est.vb; cx = cx == null ? x + w / 2 : cx; cy = cy == null ? y + h / 2 : cy;
    const nw = w * f, nh = h * f;
    est.vb = [cx - (cx - x) * f, cy - (cy - y) * f, nw, nh]; limitar(); aplicarVB();
  }
  function paraSvg(ev) { const r = svg.getBoundingClientRect(); const [x, y, w, h] = est.vb; return [x + ((ev.clientX - r.left) / r.width) * w, y + ((ev.clientY - r.top) / r.height) * h]; }
  function focar(lat, lon, w = 90) {
    const [px, py] = proj(lat, lon); const h = w * (M.H / M.W);
    est.vb = [px - w / 2, py - h / 2, w, h]; limitar(); aplicarVB();
  }
  $q("#mp-mais").onclick = () => zoom(0.6);
  $q("#mp-menos").onclick = () => zoom(1 / 0.6);
  $q("#mp-reset").onclick = () => { est.vb = [0, 0, M.W, M.H]; aplicarVB(); };
  svg.addEventListener("wheel", (ev) => { ev.preventDefault(); const [cx, cy] = paraSvg(ev); zoom(ev.deltaY < 0 ? 0.8 : 1.25, cx, cy); }, { passive: false });
  const ptrs = new Map(); let arr = null, dist0 = 0, moveu = false;
  svg.addEventListener("pointerdown", (ev) => { svg.setPointerCapture(ev.pointerId); ptrs.set(ev.pointerId, ev); moveu = false; arr = { x: ev.clientX, y: ev.clientY, vb: [...est.vb] }; if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; dist0 = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); } });
  svg.addEventListener("pointermove", (ev) => {
    if (!ptrs.has(ev.pointerId)) return; ptrs.set(ev.pointerId, ev);
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (dist0 && Math.abs(d - dist0) > 8) { zoom(dist0 / d, ...paraSvg({ clientX: (a.clientX + b.clientX) / 2, clientY: (a.clientY + b.clientY) / 2 })); dist0 = d; moveu = true; } return; }
    if (!arr) return;
    const r = svg.getBoundingClientRect(); const dx = ev.clientX - arr.x, dy = ev.clientY - arr.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) moveu = true;
    if (!moveu) return;
    est.vb = [arr.vb[0] - (dx / r.width) * arr.vb[2], arr.vb[1] - (dy / r.height) * arr.vb[3], arr.vb[2], arr.vb[3]]; limitar();
    svg.setAttribute("viewBox", est.vb.map((n) => n.toFixed(1)).join(" "));
  });
  const fim = (ev) => { const era = ptrs.size; ptrs.delete(ev.pointerId); if (ptrs.size < 2) dist0 = 0; if (moveu) { aplicarVB(); } else if (ev.type === "pointerup" && era === 1) { const k = achar(ev); if (k) selecionar(k, false); } arr = null; };
  svg.addEventListener("pointerup", fim); svg.addEventListener("pointercancel", fim);
  

  // ---------- cartão de detalhes ----------
  const dm = (v, pos, neg) => { const a = Math.abs(v); const g = Math.floor(a), m = ((a - g) * 60); return `${g}°${m.toFixed(2).padStart(5, "0")}′ ${v >= 0 ? pos : neg}`; };
  const hav = (a, b, c, d) => { const R = 3440.065, t = Math.PI / 180, dl = (c - a) * t, dn = (d - b) * t; const q = Math.sin(dl / 2) ** 2 + Math.cos(a * t) * Math.cos(c * t) * Math.sin(dn / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(q)); };
  function cartaoAer(a) {
    const prox = escolas.filter((e) => e.i !== a.icao).map((e) => ({ e, d: hav(a.lat, a.lon, e.ap.lat, e.ap.lon) })).sort((x, y) => x.d - y.d).slice(0, 3);
    const aqui = escolas.filter((e) => e.i === a.icao);
    return `<h5>${esc(a.icao)} · ${esc(a.nome)}</h5>
      <p class="mp-sub">${esc(a.cidade)} — ${esc(a.uf)}</p>
      <dl class="mp-dl"><dt>Elevação</dt><dd>${a.elev} ft (${Math.round(a.elev * 0.3048)} m)</dd>
      <dt>Coordenadas</dt><dd>${dm(a.lat, "N", "S")}<br>${dm(a.lon, "E", "W")}</dd></dl>
      ${aqui.length ? `<p class="mp-ok">🎓 Escola/aeroclube neste aeródromo: ${aqui.map((e) => esc(e.n)).join("; ")}</p>` : ""}
      ${prox.length ? `<p class="mp-sub"><b>Escolas mais próximas</b></p><ul class="mp-prox">${prox.map((p) => `<li><button data-k="e:${esc(p.e.i + p.e.n)}">${esc(p.e.n)}</button> <small>${Math.round(p.d)} NM</small></li>`).join("")}</ul>` : ""}
      <p class="mp-acoes"><button class="btn-peq" data-plan="${a.icao}" data-op="o">✈ Usar como origem</button> <button class="btn-peq" data-plan="${a.icao}" data-op="d">🛬 Usar como destino</button></p>`;
  }
  function cartaoEsc(e) {
    const a = e.ap;
    return `<h5>${e.t === "escola" ? "🎓" : "🛩"} ${esc(e.n)}</h5>
      <p class="mp-sub">${esc(a.cidade)} — ${esc(a.uf)} · base: ${esc(a.icao)} (${esc(a.nome)})</p>
      ${e.o ? `<p>${esc(e.o)}</p>` : ""}
      <dl class="mp-dl"><dt>Tipo</dt><dd>${e.t === "escola" ? "Escola de aviação" : "Aeroclube"}</dd>
      <dt>Elevação</dt><dd>${a.elev} ft</dd><dt>Fonte da informação</dt><dd>${esc(FONTES[e.f] || e.f)}</dd></dl>
      <p class="aviso">Antes de ir: confirme se continua em atividade, quais cursos tem homologados e valores, direto com a escola e na consulta de escolas da ANAC. Esta lista <b>não é exaustiva</b>.</p>
      <p class="mp-acoes"><button class="btn-peq" data-plan="${a.icao}" data-op="d">🛬 Voar até aqui (planejador)</button></p>`;
  }
  function selecionar(k, foco) {
    est.sel = k; let ap;
    if (k.startsWith("a:")) { ap = porIcao[k.slice(2)]; $q("#mp-card").innerHTML = cartaoAer(ap); }
    else { const e = escolas.find((x) => "e:" + x.i + x.n === k); if (!e) return; ap = e.ap; $q("#mp-card").innerHTML = cartaoEsc(e); }
    if (foco) focar(ap.lat, ap.lon, Math.min(est.vb[2], 120)); else { svg.querySelectorAll(".mp-p").forEach((p) => p.classList.toggle("sel", p.dataset.k === k)); desenhar(); }
    const c = $q("#mp-card"); if (window.innerWidth < 900) c.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  root.addEventListener("click", (ev) => {
    const b = ev.target.closest("button[data-k]"); if (b && !b.closest("svg")) return selecionar(b.dataset.k, true);
    const p = ev.target.closest("button[data-plan]");
    if (p) { try { guardar("asas.plano.pedido", { icao: p.dataset.plan, op: p.dataset.op }); } catch (e) {} abrirAba("planejador"); if (window.Planejador) window.Planejador.pedido(); }
  });

  // ---------- filtros ----------
  $q("#mp-busca").addEventListener("input", (e) => { est.q = e.target.value; desenhar(); });
  $q("#mp-uf").addEventListener("change", (e) => { est.uf = e.target.value; desenhar(); });
  root.querySelectorAll(".mp-tipos .chip").forEach((c) => c.addEventListener("click", () => {
    root.querySelectorAll(".mp-tipos .chip").forEach((x) => x.classList.toggle("ativo", x === c)); est.tipo = c.dataset.t; desenhar();
  }));
  $q("#mp-perto").addEventListener("click", () => {
    if (!navigator.geolocation) return toast("Seu navegador não oferece localização.");
    toast("Pedindo sua localização…");
    navigator.geolocation.getCurrentPosition((pos) => {
      est.eu = { lat: pos.coords.latitude, lon: pos.coords.longitude };
      const l = escolas.map((e) => ({ e, d: hav(est.eu.lat, est.eu.lon, e.ap.lat, e.ap.lon) })).sort((a, b) => a.d - b.d).slice(0, 5);
      $q("#mp-card").innerHTML = `<h5>📍 Perto de você</h5><p class="mp-sub">As 5 escolas/aeroclubes da lista mais próximos (em linha reta):</p><ul class="mp-prox">${l.map((x) => `<li><button data-k="e:${esc(x.e.i + x.e.n)}">${esc(x.e.n)}</button> <small>${Math.round(x.d)} NM · ${Math.round(x.d * 1.852)} km</small></li>`).join("")}</ul><p class="aviso">Sua localização fica só no seu navegador; nada é enviado.</p>`;
      focar(est.eu.lat, est.eu.lon, 160); toast("Localização encontrada.");
    }, () => toast("Não consegui obter sua localização (permissão negada ou indisponível)."), { timeout: 10000 });
  });

  desenhar();
})();
