// ==========================================================
// Mapa de tráfego aéreo ao vivo: abre serviços públicos de ADS-B já centralizados na região escolhida.
// O site não carrega nada de terceiros até você clicar. Dados e disponibilidade são dos provedores.
// ==========================================================
(function () {
  const root = document.getElementById("tf-app");
  if (!root) return;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const REG = [
    ["Brasil inteiro", -14.2, -51.9, 4], ["São Paulo (SBGR / SBSP)", -23.5, -46.6, 8], ["Rio de Janeiro (SBGL / SBRJ)", -22.9, -43.2, 8],
    ["Brasília (SBBR)", -15.87, -47.92, 8], ["Belo Horizonte (SBCF / SBBH)", -19.9, -43.95, 8], ["Curitiba (SBCT / SBBI)", -25.5, -49.2, 8],
    ["Porto Alegre (SBPA)", -30.0, -51.2, 8], ["Salvador (SBSV)", -12.9, -38.3, 8], ["Recife (SBRF)", -8.1, -34.9, 8], ["Manaus (SBEG)", -3.04, -60.05, 8],
  ];
  const aer = (window.MapaBR && MapaBR.lista()) || [];
  const U = {
    adsblol: { n: "ADSB.lol (aberto, sem anúncios)", u: (la, lo, z) => `https://globe.adsb.lol/?lat=${la}&lon=${lo}&zoom=${z}` },
    airplanes: { n: "airplanes.live", u: (la, lo, z) => `https://globe.airplanes.live/?lat=${la}&lon=${lo}&zoom=${z}` },
    adsbx: { n: "ADS-B Exchange", u: (la, lo, z) => `https://globe.adsbexchange.com/?lat=${la}&lon=${lo}&zoom=${z}` },
    fr24: { n: "Flightradar24", u: (la, lo, z) => `https://www.flightradar24.com/${la},${lo}/${z}` },
  };
  let est = ler("asas.tf", { p: "adsblol", r: 1 });
  root.innerHTML = `<div class="sm-cfg">
      <label>Região<select id="tf-reg">${REG.map((r, i) => `<option value="${i}">${esc(r[0])}</option>`).join("")}<option value="icao">Um aeródromo (digite o ICAO)…</option></select></label>
      <label id="tf-icao-l" hidden>ICAO do aeródromo<input id="tf-icao" maxlength="4" placeholder="SBBR" autocomplete="off"></label>
      <label>Serviço<select id="tf-prov">${Object.entries(U).map(([k, v]) => `<option value="${k}">${esc(v.n)}</option>`).join("")}</select></label></div>
    <div class="ps-ctrl"><button class="btn-grande" id="tf-abrir">↗ Abrir o mapa em nova aba</button><button class="btn-peq" id="tf-aqui">🖼 Mostrar aqui nesta página</button></div>
    <p class="legenda" id="tf-info"></p><div id="tf-quadro"></div>
    <p class="aviso">Mapa de terceiros, atualizado por receptores de ADS-B espalhados pelo mundo. A cobertura no Brasil varia, aeronaves sem transponder ADS-B ou com ele desligado não aparecem, e o site pode bloquear a exibição dentro de outra página (nesse caso, use “Abrir em nova aba”). Serve para curiosidade e consciência situacional; <b>não é fonte para a navegação nem para o planejamento de voo</b>.</p>`;
  const $ = (s) => root.querySelector(s);
  $("#tf-reg").value = String(est.r); $("#tf-prov").value = est.p;
  function alvo() {
    const v = $("#tf-reg").value; $("#tf-icao-l").hidden = v !== "icao";
    if (v === "icao") { const a = aer.find((x) => x.icao === $("#tf-icao").value.trim().toUpperCase()); return a ? { n: `${a.icao} · ${a.nome}`, la: a.lat.toFixed(3), lo: a.lon.toFixed(3), z: 11 } : null; }
    const r = REG[+v]; return { n: r[0], la: r[1], lo: r[2], z: r[3] };
  }
  function atualiza() {
    est = { p: $("#tf-prov").value, r: $("#tf-reg").value === "icao" ? est.r : +$("#tf-reg").value }; guardar("asas.tf", est);
    const a = alvo(); $("#tf-info").textContent = a ? `Região: ${a.n}. Serviço: ${U[$("#tf-prov").value].n}.` : "Digite um ICAO que esteja no mapa do site (ex.: SBBR, SBCT, SBSP).";
  }
  const url = () => { const a = alvo(); return a ? U[$("#tf-prov").value].u(a.la, a.lo, a.z) : null; };
  ["#tf-reg", "#tf-prov", "#tf-icao"].forEach((s) => $(s).addEventListener("input", atualiza));
  $("#tf-abrir").onclick = () => { const u = url(); if (!u) return toast("Escolha uma região ou um ICAO válido."); window.open(u, "_blank", "noopener,noreferrer"); };
  $("#tf-aqui").onclick = () => {
    const u = url(); if (!u) return toast("Escolha uma região ou um ICAO válido.");
    $("#tf-quadro").innerHTML = `<div class="tf-moldura"><iframe src="${esc(u)}" title="Mapa de tráfego aéreo" loading="lazy" referrerpolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-popups"></iframe></div><p class="legenda">Se o quadro ficar em branco, o provedor não permite exibição dentro de outras páginas: use “Abrir em nova aba”.</p>`;
  };
  atualiza();
})();
