// ==========================================================
// Simulador de aproximação por instrumentos (ILS): jogo didático.
// Intercepte o localizer, capture a rampa (glideslope) e chegue à altura de decisão com as agulhas centradas.
// Física simplificada; sensibilidades aproximadas: localizer ±2,5° e glideslope ±0,7° = 2 pontos para cada lado.
// ==========================================================
(function () {
  const root = document.getElementById("il-app");
  if (!root) return;
  const rad = (a) => (a * Math.PI) / 180, deg = (r) => (r * 180) / Math.PI;
  const KT = 0.5144, FT = 3.281, FPM = 196.85;
  const V = 55; // m/s ≈ 107 kt
  const Y0 = -17000, ALT0 = 762, DH = 60, GS = 3, RWYHDG = 270, TS = 4;
  const LOC_DOT = 1.25, GS_DOT = 0.35; // graus por ponto
  const NIVEIS = { facil: { nome: "Fácil", ws: [4, 8], g: 0, dica: true }, medio: { nome: "Médio", ws: [10, 16], g: 2, dica: false }, dificil: { nome: "Difícil", ws: [16, 22], g: 4, dica: false } };
  let nivel = ler("asas.ils.nivel", "facil"), melhor = ler("asas.ils.melhor", { facil: 0, medio: 0, dificil: 0 });
  let s = null, raf = 0, last = 0, teclas = {}, rodando = false;

  root.innerHTML = `
    <div class="fr-topo"><div class="fr-menu">${Object.entries(NIVEIS).map(([k, n]) => `<button class="chip${k === nivel ? " ativo" : ""}" data-n="${k}">${n.nome}</button>`).join("")}</div>
      <div class="fr-stats"><span>Melhor (${NIVEIS[nivel].nome}): <b>${melhor[nivel] || 0}</b></span></div></div>
    <div class="ps-wrap"><canvas id="il-cv" width="800" height="470" aria-label="Simulador de aproximação ILS"></canvas><div id="il-msg" class="ps-msg"></div></div>
    <div class="ps-ctrl">
      <div class="ps-par"><span>Curva</span><button data-k="ArrowLeft" aria-label="Curva à esquerda">◀</button><button data-k="ArrowRight" aria-label="Curva à direita">▶</button></div>
      <div class="ps-par"><span>Razão de descida</span><button data-k="ArrowUp" aria-label="Menos descida">▲ menos</button><button data-k="ArrowDown" aria-label="Mais descida">▼ mais</button></div>
      <button class="btn-grande" id="il-start">▶ Nova aproximação</button></div>`;
  const cv = root.querySelector("#il-cv"), c = cv.getContext("2d"), msg = root.querySelector("#il-msg");
  root.querySelectorAll("[data-n]").forEach((b) => b.onclick = () => { nivel = b.dataset.n; guardar("asas.ils.nivel", nivel); cancelAnimationFrame(raf); rodando = false; s = null; const novoRoot = root; novoRoot.querySelectorAll(".chip").forEach((x) => x.classList.toggle("ativo", x.dataset.n === nivel)); root.querySelector(".fr-stats b").textContent = melhor[nivel] || 0; root.querySelector(".fr-stats span").firstChild.textContent = `Melhor (${NIVEIS[nivel].nome}): `; desenha(); });

  const angLoc = () => deg(Math.atan2(s.x, -s.y));
  const angGs = () => deg(Math.atan2(s.alt, -s.y));
  const locDots = () => -angLoc() / LOC_DOT; // + = agulha à direita (você está à esquerda)
  const gsDots = () => (GS - angGs()) / GS_DOT; // + = agulha acima (você está abaixo da rampa)

  function novo() {
    const N = NIVEIS[nivel], ws = N.ws[0] + Math.random() * (N.ws[1] - N.ws[0]), sg = Math.random() < 0.5 ? -1 : 1;
    const x0 = sg * (1500 + Math.random() * 1200);
    s = { x: x0, y: Y0, alt: ALT0, psi: -sg * 30, vs: 0, wx: sg * -1 * ws * 0.8 * KT * (Math.random() < 0.5 ? 1 : -1), hw: ws * 0.4 * KT, g: N.g * KT, t: 0, fim: false, hist: [], n: 0, sl: 0, sg: 0, estab: false, minLoc: 9 };
    msg.innerHTML = N.dica ? `<div class="aviso">Dica: “voe para a agulha”. Agulha à direita, vire à direita. Agulha acima, suba (ou menos descida). Comece a descer quando a agulha da rampa chegar ao centro.</div>` : ""; rodando = true; cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(loop);
  }
  function vento() {
    const g = s.g ? s.g * (Math.sin(s.t * 1.3) * 0.6 + Math.sin(s.t * 0.5 + 1) * 0.4) : 0;
    return [s.wx + g, -s.hw];
  }
  function passo(dt) {
    const d = (teclas.ArrowRight ? 1 : 0) - (teclas.ArrowLeft ? 1 : 0);
    s.psi += d * 3 * dt; s.psi = Math.max(-60, Math.min(60, s.psi));
    const dv = (teclas.ArrowDown ? 1 : 0) - (teclas.ArrowUp ? 1 : 0);
    s.vs = Math.max(-3, Math.min(6, s.vs + dv * 1.0 * dt));
    const [wx, wy] = vento();
    const vx = V * Math.sin(rad(s.psi)) + wx, vy = V * Math.cos(rad(s.psi)) + wy;
    s.x += vx * dt; s.y += vy * dt; s.alt -= s.vs * dt; s.t += dt; s.vx = vx; s.vy = vy;
    const l = locDots(), g = gsDots();
    if (s.y > -9000 && Math.round(s.t * 2) !== s.tk) { s.tk = Math.round(s.t * 2); s.n++; s.sl += Math.min(3, Math.abs(l)); s.sg += Math.min(3, Math.abs(g)); }
    if (s.y > -9000 && Math.abs(l) < 2 && Math.abs(g) < 2) s.estab = true;
    if (Math.round(s.t) !== s.th) { s.th = Math.round(s.t); s.hist.push([s.y, s.x, s.alt]); }
    if (s.alt <= DH) termina("dh");
    else if (Math.abs(s.x) > 6000 || s.y > -200) termina("fora");
  }
  function termina(motivo) {
    s.fim = true; rodando = false;
    const l = locDots(), g = gsDots(), mL = s.n ? s.sl / s.n : 3, mG = s.n ? s.sg / s.n : 3;
    const lin = []; let pts = 0;
    if (motivo === "fora") lin.push("❌ Saiu da área de aproximação (muito fora do eixo ou passou da pista sem chegar à altura de decisão).");
    else {
      const pl = Math.max(0, 40 * (1 - mL)), pg = Math.max(0, 40 * (1 - mG)); pts += pl + pg;
      lin.push(`${mL <= 0.5 ? "✅" : mL <= 1 ? "⚠️" : "❌"} Localizer na final: desvio médio de ${mL.toFixed(1)} ponto${mL === 1 ? "" : "s"}`);
      lin.push(`${mG <= 0.5 ? "✅" : mG <= 1 ? "⚠️" : "❌"} Rampa (glideslope) na final: desvio médio de ${mG.toFixed(1)} ponto${mG === 1 ? "" : "s"}`);
      const est = Math.abs(l) <= 1 && Math.abs(g) <= 1;
      if (est) { pts += 20; lin.push(`✅ Na altura de decisão (${Math.round(DH * FT)} ft) as agulhas estão dentro de 1 ponto: você pode continuar para o pouso, se tiver referência visual.`); }
      else lin.push(`❌ Na altura de decisão, a agulha estava fora de 1 ponto (localizer ${l.toFixed(1)}, rampa ${g.toFixed(1)}). Sem aproximação estabilizada, o correto é arremeter.`);
      if (!s.estab) { pts = Math.min(pts, 40); lin.push("❌ Você não estabilizou nas agulhas antes de 5 NM."); }
      lin.push(`ℹ️ Vento de través médio de ${Math.round(Math.abs(s.wx) / KT)} kt exigiu correção de proa de cerca de ${Math.abs(s.psi).toFixed(0)}° na final.`);
    }
    pts = Math.round(Math.min(100, pts));
    const nota = pts >= 90 ? "Aproximação excelente! 🏆" : pts >= 70 ? "Boa aproximação 👏" : pts >= 40 ? "Dá para melhorar" : "Arremeta e tente de novo";
    if (pts > (melhor[nivel] || 0)) { melhor[nivel] = pts; guardar("asas.ils.melhor", melhor); root.querySelector(".fr-stats b").textContent = pts; }
    msg.innerHTML = `<div class="tr-exp ${pts >= 70 ? "ok" : "no"}"><b>${nota} · ${pts} pontos</b><ul>${lin.map((x) => `<li>${x}</li>`).join("")}</ul><p class="legenda">Simulação simplificada para treinar a leitura das agulhas. Não substitui o treinamento IFR.</p></div>`;
  }
  function loop(now) {
    if (!rodando) return;
    let dt = Math.min(0.05, (now - last) / 1000) * TS; last = now;
    passo(dt); desenha();
    if (rodando) raf = requestAnimationFrame(loop);
  }

  // ---------- desenho ----------
  function desenha() {
    c.fillStyle = "#14202a"; c.fillRect(0, 0, 800, 470);
    if (!s) { c.fillStyle = "#e8e2c9"; c.font = "20px Georgia,serif"; c.textAlign = "center"; c.fillText("Toque em “Nova aproximação”", 400, 235); return; }
    vista(); perfil(); painel();
  }
  const PX0 = 20, PW = 380, PCY = 150;
  function vista() {
    c.save(); c.beginPath(); c.rect(10, 10, 400, 290); c.clip(); c.fillStyle = "#1d3a2a"; c.fillRect(10, 10, 400, 290);
    const X = (y) => PX0 + ((y - Y0) / (0 - Y0)) * PW, Y = (x) => PCY + x * 0.055;
    // cone do localizer
    c.fillStyle = "rgba(255,230,120,.12)"; c.beginPath(); c.moveTo(X(0), Y(0)); c.lineTo(X(Y0), Y(-(-Y0) * Math.tan(rad(2.5)))); c.lineTo(X(Y0), Y((-Y0) * Math.tan(rad(2.5)))); c.closePath(); c.fill();
    c.strokeStyle = "rgba(255,255,255,.55)"; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(X(Y0), PCY); c.lineTo(X(0), PCY); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#555"; c.fillRect(X(0), PCY - 6, 22, 12); c.fillStyle = "#e8e2c9"; c.font = "11px sans-serif"; c.textAlign = "left"; c.fillText("RWY 27", X(0) - 30, PCY - 14);
    c.strokeStyle = "#e0a43a"; c.lineWidth = 1.5; c.beginPath(); s.hist.forEach(([y, x], i) => { i ? c.lineTo(X(y), Y(x)) : c.moveTo(X(y), Y(x)); }); c.lineTo(X(s.y), Y(s.x)); c.stroke(); c.lineWidth = 1;
    c.translate(X(s.y), Y(s.x)); c.rotate(rad(s.psi)); c.fillStyle = "#fff"; c.beginPath(); c.moveTo(9, 0); c.lineTo(-7, -6); c.lineTo(-4, 0); c.lineTo(-7, 6); c.closePath(); c.fill();
    c.restore(); c.fillStyle = "#e8e2c9"; c.font = "12px sans-serif"; c.textAlign = "left"; c.fillText("Vista de cima (lateral exagerada)", 16, 26);
  }
  function perfil() {
    c.save(); c.beginPath(); c.rect(10, 310, 400, 150); c.clip(); c.fillStyle = "#1c2a3a"; c.fillRect(10, 310, 400, 150);
    const X = (y) => PX0 + ((y - Y0) / (0 - Y0)) * PW, Y = (a) => 450 - a * 0.12;
    c.fillStyle = "#3a3a3a"; c.fillRect(10, 450, 400, 10);
    c.strokeStyle = "rgba(255,230,120,.7)"; c.beginPath(); c.moveTo(X(Y0), Y(-Y0 * Math.tan(rad(GS)))); c.lineTo(X(0), Y(0)); c.stroke();
    c.strokeStyle = "rgba(255,80,80,.7)"; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(X(Y0), Y(DH)); c.lineTo(X(0), Y(DH)); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#fff"; c.beginPath(); c.arc(X(s.y), Y(s.alt), 4, 0, 7); c.fill();
    c.restore(); c.fillStyle = "#e8e2c9"; c.font = "12px sans-serif"; c.textAlign = "left"; c.fillText("Perfil (amarelo: rampa de 3°, vermelho: altura de decisão)", 16, 326);
  }
  function painel() {
    const bx = 440, by = 20, S = 300; c.fillStyle = "#0b0f14"; c.fillRect(bx - 10, 10, 370, 450);
    c.strokeStyle = "#555"; c.strokeRect(bx, by, S, S);
    const cx = bx + S / 2, cy = by + S / 2, dot = 60;
    // escalas
    c.fillStyle = "#ddd"; for (let i = -2; i <= 2; i++) { c.beginPath(); c.arc(cx + i * dot, cy + 120 + 0, i === 0 ? 0 : 5, 0, 7); c.fill(); c.beginPath(); c.arc(cx + 130 + 0, cy + i * dot * 0.9, i === 0 ? 0 : 5, 0, 7); c.fill(); }
    // linhas centrais fixas
    c.strokeStyle = "#444"; c.beginPath(); c.moveTo(cx, by + 10); c.lineTo(cx, by + S - 10); c.moveTo(bx + 10, cy); c.lineTo(bx + S - 10, cy); c.stroke();
    const l = Math.max(-2.2, Math.min(2.2, locDots())), g = Math.max(-2.2, Math.min(2.2, gsDots()));
    // agulha do localizer (vertical, move na horizontal)
    const vivoL = Math.abs(angLoc()) < 3.2, vivoG = Math.abs(GS - angGs()) < 1;
    c.strokeStyle = vivoL ? "#ff4fd8" : "#666"; c.lineWidth = 4; c.beginPath(); c.moveTo(cx + l * dot, by + 25); c.lineTo(cx + l * dot, by + S - 25); c.stroke();
    c.strokeStyle = vivoG ? "#ff4fd8" : "#666"; c.beginPath(); c.moveTo(bx + 25, cy - g * dot * 0.9); c.lineTo(bx + S - 25, cy - g * dot * 0.9); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#fff"; c.beginPath(); c.moveTo(cx, cy - 10); c.lineTo(cx - 9, cy + 10); c.lineTo(cx + 9, cy + 10); c.closePath(); c.fill();
    c.fillStyle = "#e8e2c9"; c.font = "13px sans-serif"; c.textAlign = "center"; c.fillText("ILS: agulhas", cx, by - 4 + 0);
    // leituras
    const hdg = Math.round((RWYHDG + s.psi + 360) % 360), gsKt = Math.round(Math.max(0, (s.vy || V) / KT)), dme = Math.max(0, -s.y / 1852);
    c.textAlign = "left"; c.font = "15px ui-monospace,Menlo,monospace"; c.fillStyle = "#e8e2c9";
    const L = [[`PROA   ${String(hdg).padStart(3, "0")}°`, 0], [`ALT    ${Math.round(s.alt * FT)} ft`, 1], [`V/S    ${s.vs >= 0 ? "-" : "+"}${Math.abs(Math.round(s.vs * FPM))} fpm`, 2], [`DIST   ${dme.toFixed(1)} NM`, 3], [`VSOLO  ${gsKt} kt`, 4]];
    L.forEach(([t, i]) => c.fillText(t, bx, by + S + 28 + i * 20));
    c.fillStyle = Math.abs(locDots()) <= 1 && Math.abs(gsDots()) <= 1 ? "#6fcf6f" : "#e8e2c9"; c.fillText(`LOC ${locDots().toFixed(1)}  RAMPA ${gsDots().toFixed(1)}`, bx + 150, by + S + 28);
    c.fillStyle = "#e8e2c9"; c.font = "11px sans-serif"; c.fillText(`Altura de decisão: ${Math.round(DH * FT)} ft`, bx + 150, by + S + 48);
  }
  document.addEventListener("keydown", (e) => { if (e.key.startsWith("Arrow") && rodando && root.offsetParent !== null && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { teclas[e.key] = true; e.preventDefault(); } });
  document.addEventListener("keyup", (e) => { delete teclas[e.key]; });
  root.querySelectorAll("[data-k]").forEach((b) => {
    const k = b.dataset.k, on = (e) => { e.preventDefault(); teclas[k] = true; }, off = () => { delete teclas[k]; };
    b.addEventListener("pointerdown", on); b.addEventListener("pointerup", off); b.addEventListener("pointerleave", off); b.addEventListener("pointercancel", off);
  });
  root.querySelector("#il-start").onclick = novo;
  window.IlsSim = { novo, estado: () => s, V };
  desenha();
})();
