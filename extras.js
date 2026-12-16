// Pequenos toques de interatividade: voltar ao topo e entrada suave dos cartões
(function () {
  const b = document.createElement("button");
  b.id = "topo-btn"; b.type = "button"; b.setAttribute("aria-label", "Voltar ao topo"); b.textContent = "↑";
  b.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.body.appendChild(b);
  window.addEventListener("scroll", () => b.classList.toggle("vis", window.scrollY > 700), { passive: true });

  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } }), { threshold: 0.08 });
  const ligar = () => document.querySelectorAll(".cartao:not(.rev)").forEach((c, i) => { c.classList.add("rev"); c.style.transitionDelay = (i % 6) * 40 + "ms"; io.observe(c); });
  ligar();
  new MutationObserver(ligar).observe(document.getElementById("site") || document.body, { childList: true, subtree: true });
})();

// "Continuar de onde parou" na página inicial
(function () {
  try {
    const u = ler("asas.ultima", "");
    const btn = u && document.querySelector('.aba[data-alvo="' + u + '"]');
    const box = document.getElementById("continuar");
    if (!btn || !box) return;
    const nome = btn.textContent.replace(/[★✦]\s*/g, "").trim();
    box.hidden = false;
    box.innerHTML = `Você parou em <b>${nome}</b> <button type="button" class="btn-peq" data-ir="${u}">Continuar →</button>`;
  } catch (e) { /* sem armazenamento */ }
})();
