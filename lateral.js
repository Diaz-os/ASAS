// ==========================================================
// Menu lateral (teste de layout). Alterna com o menu no topo; a escolha fica salva.
// ==========================================================
(function () {
  const site = document.getElementById("site"), topo = document.querySelector(".site-topo");
  if (!site || !topo || typeof GRUPOS === "undefined") return;
  const busca = topo.querySelector(".busca"), grupos = topo.querySelector(".grupos");
  const aside = document.createElement("aside"); aside.id = "lateral"; aside.setAttribute("aria-label", "Menu principal");
  aside.innerHTML = `<div class="lat-marca"><span aria-hidden="true">✈</span><b>Asas do Brasil</b></div><div class="lat-busca"></div><nav class="lat-nav"></nav>
    <div class="lat-rodape"><button type="button" class="btn-peq" id="lat-troca">⇄ Menu no topo</button></div>`;
  const nav = aside.querySelector(".lat-nav");
  Object.keys(GRUPOS).forEach((g) => {
    const gb = document.querySelector(`.grupo[data-grupo="${g}"]`); if (!gb) return;
    const d = document.createElement("details"); d.className = "lat-grupo"; d.dataset.g = g;
    d.innerHTML = `<summary>${gb.innerHTML}</summary>` + GRUPOS[g].map((id) => {
      const a = document.querySelector(`.aba[data-alvo="${id}"]`); if (!a) return "";
      return `<button type="button" class="lat-item" data-alvo="${id}">${a.textContent.trim()}${a.classList.contains("novo") ? '<em class="lat-novo">novo</em>' : ""}</button>`;
    }).join("");
    nav.appendChild(d);
  });
  const barra = document.createElement("div"); barra.id = "lat-barra";
  barra.innerHTML = `<button type="button" id="lat-abrir" aria-label="Abrir menu" aria-expanded="false">☰</button><b>Asas do Brasil</b>`;
  const fundo = document.createElement("div"); fundo.id = "lat-fundo";
  site.prepend(aside); site.prepend(barra); site.appendChild(fundo);

  const btnTopo = document.createElement("button"); btnTopo.type = "button"; btnTopo.className = "btn-peq"; btnTopo.id = "lat-troca-topo"; btnTopo.textContent = "☰ Menu lateral"; topo.appendChild(btnTopo);
  const fecha = () => { document.body.classList.remove("lat-aberto"); barra.querySelector("#lat-abrir").setAttribute("aria-expanded", "false"); };
  barra.querySelector("#lat-abrir").onclick = () => { const a = document.body.classList.toggle("lat-aberto"); barra.querySelector("#lat-abrir").setAttribute("aria-expanded", a); };
  fundo.onclick = fecha;
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") fecha(); });
  nav.addEventListener("click", (e) => { const b = e.target.closest(".lat-item"); if (!b) return; abrirAba(b.dataset.alvo); fecha(); window.scrollTo({ top: 0 }); });

  function aplica(modo) {
    document.body.classList.toggle("lay-lateral", modo === "lateral");
    if (modo === "lateral") aside.querySelector(".lat-busca").appendChild(busca);
    else topo.insertBefore(busca, grupos);
    fecha(); guardar("asas.layout", modo);
  }
  aside.querySelector("#lat-troca").onclick = () => aplica("topo");
  btnTopo.onclick = () => aplica("lateral");

  window.atualizaLateral = (id) => {
    aside.querySelectorAll(".lat-item").forEach((b) => { const at = b.dataset.alvo === id; b.classList.toggle("ativa", at); if (at) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
    const g = grupoDe(id);
    aside.querySelectorAll(".lat-grupo").forEach((d) => { d.classList.toggle("ativo", d.dataset.g === g); d.open = d.dataset.g === g; });
  };
  aplica(ler("asas.layout", "lateral"));
  window.atualizaLateral(typeof abaAtual !== "undefined" ? abaAtual : "inicio");
})();
