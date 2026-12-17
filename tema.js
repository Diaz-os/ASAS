// Tema (pergaminho, claro, escuro) e tamanho da letra. A primeira parte roda no <head>, antes de desenhar a página, para não piscar.
(function () {
  const lerLS = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const grava = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignora */ } };
  const TEMAS = [["pergaminho", "📜 Pergaminho"], ["claro", "☀️ Claro"], ["escuro", "🌙 Escuro"]];
  let tema = lerLS("asas.tema", "pergaminho"), fonte = lerLS("asas.fonte", 0);
  if (!TEMAS.some((t) => t[0] === tema)) tema = "pergaminho";
  fonte = Math.max(-1, Math.min(3, +fonte || 0));
  const aplica = () => { const h = document.documentElement; h.dataset.tema = tema; h.style.fontSize = (100 + fonte * 8) + "%"; };
  aplica();
  window.addEventListener("DOMContentLoaded", () => {
    const rotulo = () => TEMAS.find((t) => t[0] === tema)[1];
    const fazer = () => {
      const d = document.createElement("div"); d.className = "tema-ctl";
      d.innerHTML = `<button type="button" class="btn-peq" data-tbtn aria-label="Mudar o tema">${rotulo()}</button><button type="button" class="btn-peq" data-f="-1" aria-label="Diminuir a letra">A−</button><button type="button" class="btn-peq" data-f="1" aria-label="Aumentar a letra">A+</button>`;
      return d;
    };
    const atualiza = () => document.querySelectorAll("[data-tbtn]").forEach((b) => { b.textContent = rotulo(); });
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-tbtn],[data-f]"); if (!b) return;
      if (b.hasAttribute("data-tbtn")) { tema = TEMAS[(TEMAS.findIndex((t) => t[0] === tema) + 1) % TEMAS.length][0]; grava("asas.tema", tema); }
      else { fonte = Math.max(-1, Math.min(3, fonte + (+b.dataset.f))); grava("asas.fonte", fonte); }
      aplica(); atualiza();
    });
    [".lat-rodape", ".site-topo", "#lat-barra"].forEach((s) => { const el = document.querySelector(s); if (el) el.appendChild(fazer()); });
    atualiza();
  });
})();
