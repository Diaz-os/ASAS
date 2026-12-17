// ==========================================================
// Simulador de pouso com vento de través (jogo didático)
// Física simplificada: o avião voa a velocidade fixa na direção da proa; o vento desloca a trajetória.
// ==========================================================
(function () {
  const root = document.getElementById("ps-app");
  if (!root) return;
  const rad = (a) => (a * Math.PI) / 180, deg = (r) => (r * 180) / Math.PI;
  const KT = 0.5144, FT = 3.281, FPM = 196.85; // kt→m/s, m→ft, m/s→ft/min
  const NIVEIS = { facil: { nome: "Fácil", ws: [4, 8], gust: 0 }, medio: { nome: "Médio", ws: [10, 16], gust: 3 }, dificil: { nome: "Difícil", ws: [16, 22], gust: 6 } };
  let nivel = ler("asas.pouso.nivel", "facil"), melhor = ler("asas.pouso.melhor", { facil: 0, medio: 0, dificil: 0 });
  const V = 33; // m/s ≈ 64 kt (aproximação de avião leve)
  const RWY_LEN = 1200, X0 = -2800, ALT0 = 150;
  let s = null, raf = 0, teclas = {}, rodando = false;

  root.innerHTML = `
    <div class="fr-topo"><div class="fr-menu">${Object.entries(NIVEIS).map(([k, n]) => `<button class="chip${k === nivel ? " ativo" : ""}" data-n="${k}">${n.nome}</button>`).join("")}</div>
      <div class="fr-stats"><span>Melhor (${NIVEIS[nivel].nome}): <b id="ps-melhor">${melhor[nivel] || 0}</b></span></div></div>
    <div class="ps-wrap"><canvas id="ps-cv" width="800" height="470" aria-label="Simulador de pouso"></canvas>
      <div id="ps-msg" class="ps-msg"></div></div>
    <div class="ps-ctrl" aria-label="Controles">
      <div class="ps-par"><span>Proa</span><button data-k="ArrowLeft" aria-label="Esquerda">◀</button><button data-k="ArrowRight" aria-label="Direita">▶</button></div>
      <div class="ps-par"><span>Razão de descida</span><button data-k="ArrowUp" aria-label="Menos descida">▲ menos</button><button data-k="ArrowDown" aria-label="Mais descida">▼ mais</button></div>
      <button class="btn-grande" id="ps-start">▶ Novo pouso</button></div>
    <p class="legenda">Teclado: setas ◀ ▶ giram a proa, ▲ ▼ ajustam a razão de descida. Objetivo: tocar dentro da pista, perto do eixo, entre 150 e 600 m da cabeceira, com razão de descida suave (abaixo de 300 ft/min) e trajetória alinhada à pista.</p>`;
  const cv = root.querySelector("#ps-cv"), c = cv.getContext("2d"), msg = root.querySelector("#ps-msg");

  function novo() {
    const N = NIVEIS[nivel]; const ws = N.ws[0] + Math.random() * (N.ws[1] - N.ws[0]);
    const sinal = Math.random() < 0.5 ? -1 : 1; const wd = 360 + sinal * (60 + Math.random() * 30); // vento quase de través
    const wdir = wd % 360; // direção de ONDE vem, relativa à pista (0 = de proa)
    s = { x: (Math.random() - 0.5) * 160, y: X0, alt: ALT0, psi: 0, vs: 1.7, ws, wdir, gust: N.gust, t: 0, fim: false, hist: [] };
    msg.innerHTML = ""; rodando = true; cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(loop);
  }
  let last = 0;
  function vento() {
    const g = s.gust ? s.gust * (Math.sin(s.t * 1.7) * 0.5 + Math.sin(s.t * 0.6 + 2) * 0.5) : 0;
    const w = (s.ws + g) * KT, d = rad(s.wdir);
    return [-w * Math.sin(d), -w * Math.cos(d)]; // vetor para onde o vento sopra (x lateral, y ao longo da pista)
  }
  function passo(dt) {
    const dpsi = (teclas.ArrowRight ? 1 : 0) - (teclas.ArrowLeft ? 1 : 0);
    s.psi += dpsi * 6 * dt; s.psi = Math.max(-40, Math.min(40, s.psi));
    const dv = (teclas.ArrowDown ? 1 : 0) - (teclas.ArrowUp ? 1 : 0);
    s.vs = Math.max(0.3, Math.min(6, s.vs + dv * 1.2 * dt));
    const [wx, wy] = vento();
    const vx = V * Math.sin(rad(s.psi)) + wx, vy = V * Math.cos(rad(s.psi)) + wy;
    s.x += vx * dt; s.y += vy * dt; s.alt -= s.vs * dt; s.t += dt; s.vx = vx; s.vy = vy;
    if (Math.round(s.t * 4) % 2 === 0) s.hist.push([s.y, s.x, s.alt]);
    if (s.alt <= 0) termina("toque");
    else if (s.y > RWY_LEN) termina("longo");
  }
  function termina(motivo) {
    s.fim = true; rodando = false; s.alt = Math.max(0, s.alt);
    const track = deg(Math.atan2(s.vx, s.vy)), sink = s.vs * FPM, dentro = Math.abs(s.x) <= 15 && s.y >= 0 && s.y <= RWY_LEN;
    let pts = 0, linhas = [];
    if (motivo === "longo") { linhas.push("❌ Passou do fim da pista sem tocar: era hora de arremeter."); }
    else if (!dentro) { linhas.push(`❌ Tocou fora da pista (${Math.round(s.x)} m do eixo, ${Math.round(s.y)} m da cabeceira).`); }
    else {
      const lat = Math.abs(s.x), pL = Math.max(0, 35 - lat * 2.3); pts += pL; linhas.push(`${lat <= 4 ? "✅" : lat <= 9 ? "⚠️" : "❌"} Desvio do eixo: ${lat.toFixed(1)} m`);
      const zona = s.y < 150 ? "curto" : s.y <= 600 ? "ok" : "longo"; const pZ = zona === "ok" ? 25 : Math.max(0, 25 - (zona === "curto" ? (150 - s.y) / 6 : (s.y - 600) / 20)); pts += pZ;
      linhas.push(`${zona === "ok" ? "✅" : "⚠️"} Ponto de toque: ${Math.round(s.y)} m da cabeceira ${zona === "curto" ? "(curto: perigoso)" : zona === "longo" ? "(longo: pista que sobra será menor)" : ""}`);
      const pS = Math.max(0, 25 - Math.max(0, sink - 200) / 20); pts += pS; linhas.push(`${sink <= 300 ? "✅" : sink <= 500 ? "⚠️" : "❌"} Razão de descida no toque: ${Math.round(sink)} ft/min`);
      const pT = Math.max(0, 15 - Math.abs(track) * 3); pts += pT; linhas.push(`${Math.abs(track) <= 2 ? "✅" : "⚠️"} Trajetória sobre o solo vs. pista: ${track.toFixed(1)}°`);
      linhas.push(`ℹ️ Proa no toque: ${s.psi.toFixed(0)}° (ângulo de “crab”). No avião real, o piloto tira o crab no arredondamento com o leme e baixa a asa do lado do vento; nesta simulação simples, o foco é a trajetória.`);
    }
    pts = Math.round(Math.min(100, pts)); const nota = pts >= 90 ? "Excelente! 🏆" : pts >= 70 ? "Bom pouso 👏" : pts >= 40 ? "Pousou, mas dá para melhorar" : "Pouso perigoso: tente de novo";
    if (pts > (melhor[nivel] || 0)) { melhor[nivel] = pts; guardar("asas.pouso.melhor", melhor); root.querySelector("#ps-melhor").textContent = pts; }
    msg.innerHTML = `<div class="tr-exp ${pts >= 70 ? "ok" : "no"}"><b>${nota} · ${pts} pontos</b><ul>${linhas.map((l) => `<li>${l}</li>`).join("")}</ul></div>`;
  }

  function desenha() {
    c.clearRect(0, 0, 800, 470); c.fillStyle = "#e6d3a3"; c.fillRect(0, 0, 800, 470);
    const px = (y) => 40 + ((y - X0) / (RWY_LEN - X0)) * 740;
    const topo = { y0: 20, h: 190 }, base = { y0: 250, h: 190 };
    // ---- vista de cima (lateral exagerada)
    c.fillStyle = "#d9e8c2"; c.fillRect(40, topo.y0, 740, topo.h); c.strokeStyle = "#8a5a2b"; c.strokeRect(40, topo.y0, 740, topo.h);
    const ly = (x) => topo.y0 + topo.h / 2 + x * 0.55;
    c.fillStyle = "#555"; c.fillRect(px(0), ly(-15), px(RWY_LEN) - px(0), 30 * 0.55);
    c.strokeStyle = "#fff"; c.setLineDash([10, 8]); c.beginPath(); c.moveTo(px(0), ly(0)); c.lineTo(px(RWY_LEN), ly(0)); c.stroke(); c.setLineDash([]);
    c.strokeStyle = "rgba(60,90,160,.6)"; c.beginPath(); c.moveTo(40, ly(0)); c.lineTo(px(0), ly(0)); c.stroke(); // eixo estendido
    c.fillStyle = "#3b2a1a"; c.font = "13px Arial"; c.fillText("Vista de cima (distâncias laterais exageradas)", 48, topo.y0 + 16);
    // ---- vista lateral
    c.fillStyle = "#d6e6f2"; c.fillRect(40, base.y0, 740, base.h); c.strokeStyle = "#8a5a2b"; c.strokeRect(40, base.y0, 740, base.h);
    const ay = (h) => base.y0 + base.h - 10 - (h / 190) * (base.h - 30);
    c.fillStyle = "#555"; c.fillRect(px(0), ay(0), px(RWY_LEN) - px(0), 6);
    c.strokeStyle = "rgba(200,60,40,.7)"; c.setLineDash([6, 5]); c.beginPath(); c.moveTo(px(X0), ay(-X0 * Math.tan(rad(3)) * 1)); c.lineTo(px(0), ay(0)); c.stroke(); c.setLineDash([]);
    c.fillStyle = "rgba(60,150,60,.25)"; c.fillRect(px(150), ay(0) - 4, px(600) - px(150), 8);
    c.fillStyle = "#3b2a1a"; c.fillText("Vista lateral · linha vermelha = rampa de 3° · faixa verde = zona de toque", 48, base.y0 + 16);
    if (!s) return;
    // rastro
    c.strokeStyle = "rgba(143,29,29,.55)"; c.beginPath(); s.hist.forEach((p, i) => { const X = px(p[0]); i ? c.lineTo(X, ly(p[1])) : c.moveTo(X, ly(p[1])); }); c.stroke();
    c.beginPath(); s.hist.forEach((p, i) => { const X = px(p[0]); i ? c.lineTo(X, ay(p[2])) : c.moveTo(X, ay(p[2])); }); c.stroke();
    // avião (vista de cima, com a proa) e lateral
    const X = px(Math.min(s.y, RWY_LEN + 40)), Y = ly(Math.max(-250, Math.min(250, s.x)));
    c.save(); c.translate(X, Y); c.rotate(rad(s.psi * 1.2)); c.fillStyle = "#8f1d1d"; c.beginPath(); c.moveTo(11, 0); c.lineTo(-7, -9); c.lineTo(-4, 0); c.lineTo(-7, 9); c.closePath(); c.fill(); c.restore();
    c.fillStyle = "#8f1d1d"; c.beginPath(); c.arc(X, ay(Math.max(0, s.alt)), 5, 0, 7); c.fill();
    // vento
    c.save(); c.translate(700, 70); c.rotate(rad(s.wdir) + Math.PI); c.strokeStyle = "#2f5f8a"; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -24); c.lineTo(0, 24); c.lineTo(-7, 14); c.moveTo(0, 24); c.lineTo(7, 14); c.stroke(); c.restore();
    c.fillStyle = "#1f3a52"; c.font = "bold 13px Arial"; c.fillText(`Vento ${Math.round(s.ws)} kt`, 662, 112);
    // HUD
    const hud = [`Alt ${Math.round(s.alt * FT)} ft`, `Dist ${Math.max(0, Math.round(-s.y))} m`, `Desv ${Math.round(s.x)} m`, `Proa ${s.psi >= 0 ? "+" : ""}${s.psi.toFixed(0)}°`, `Descida ${Math.round(s.vs * FPM)} ft/min`];
    c.fillStyle = "#3b2a1a"; c.font = "bold 14px Arial"; hud.forEach((t, i) => c.fillText(t, 50 + i * 150, 462));
  }
  function loop(t) {
    const panel = document.getElementById("pouso");
    if (panel && panel.hidden) { raf = requestAnimationFrame(loop); last = t; return; }
    let dt = Math.min(0.05, (t - last) / 1000) * 2; last = t; // ritmo 2×
    if (s && !s.fim) for (let i = 0; i < 2; i++) passo(dt / 2);
    desenha(); if (s && !s.fim) raf = requestAnimationFrame(loop);
  }
  document.addEventListener("keydown", (e) => { if (e.key.startsWith("Arrow") && rodando && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { teclas[e.key] = true; e.preventDefault(); } });
  document.addEventListener("keyup", (e) => { delete teclas[e.key]; });
  root.querySelectorAll(".ps-ctrl [data-k]").forEach((b) => {
    const k = b.dataset.k; const on = (e) => { e.preventDefault(); teclas[k] = true; }, off = () => { delete teclas[k]; };
    b.addEventListener("pointerdown", on); b.addEventListener("pointerup", off); b.addEventListener("pointerleave", off); b.addEventListener("pointercancel", off);
  });
  root.querySelector("#ps-start").onclick = novo;
  root.querySelectorAll("[data-n]").forEach((b) => b.onclick = () => { nivel = b.dataset.n; guardar("asas.pouso.nivel", nivel); root.querySelectorAll("[data-n]").forEach((x) => x.classList.toggle("ativo", x === b)); root.querySelector("#ps-melhor").textContent = melhor[nivel] || 0; });
  window.PousoSim = { novo, estado: () => s };
  desenha();
})();
