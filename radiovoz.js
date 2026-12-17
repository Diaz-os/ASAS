// ==========================================================
// Treino de rádio por voz: o site fala a instrução do controlador, você responde em voz alta
// e o navegador confere o seu cotejamento (readback). Usa Web Speech API (Chrome/Edge funcionam melhor).
// ==========================================================
(function () {
  const root = document.getElementById("rv-app");
  if (!root || !window.FRASEO) return;
  const F = window.FRASEO, PACKS = { en: F.EN, pt: F.PT, es: F.ES };
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const norm = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const emb = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

  // sinônimos que o reconhecedor costuma devolver
  const SIN = {
    en: { niner: "nine", to: "two", too: "two", for: "four", fore: "four", tree: "three", fife: "five", ate: "eight", won: "one", wun: "one" },
    pt: { um: "uno", uma: "uno", seis: "meia", duas: "dois", tres: "tres" },
    es: { una: "uno" },
  };
  function tokens(txt, id) {
    const P = PACKS[id];
    let t = norm(txt).replace(/-/g, " ").replace(/[.,;:!?“”"()]/g, " ");
    // dígitos soltos (ex.: "27", "1013") viram palavras dígito a dígito
    t = t.replace(/\d+/g, (m) => " " + m.split("").map((d) => norm(P.NUM[d])).join(" ") + " ");
    return t.split(/\s+/).filter(Boolean).map((w) => (SIN[id] && SIN[id][w]) || w);
  }
  function confere(esperado, dito, id, mat) {
    const ign = new Set(tokens(mat, id).concat(mat.toLowerCase().split("-")).concat(["alfa", "bravo", "charlie", "papa", "tango", "pt", "hk", "alpha"]));
    const ex = tokens(esperado, id).filter((w) => !ign.has(w));
    const di = tokens(dito, id); const pool = [...di]; const falt = [];
    ex.forEach((w) => { const i = pool.indexOf(w); if (i >= 0) pool.splice(i, 1); else falt.push(w); });
    const pct = ex.length ? (ex.length - falt.length) / ex.length : 0;
    return { pct, falt };
  }

  let id = ler("asas.rv.idioma", "en"), fila = [], pos = 0, ouvindo = null, placar = { ok: 0, tot: 0 };
  function montaFila() { fila = emb(PACKS[id].q.filter((q) => q.v)); pos = 0; placar = { ok: 0, tot: 0 }; }
  const falar = (txt, lang) => { if (!("speechSynthesis" in window)) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(txt); u.lang = lang; u.rate = 0.9; speechSynthesis.speak(u); } catch (e) {} };

  function tela() {
    const P = PACKS[id];
    root.innerHTML = `
      <div class="fr-topo"><div class="fr-menu">${Object.values(PACKS).map((p) => `<button class="chip${p.id === id ? " ativo" : ""}" data-id="${p.id}">${p.bandeira} ${p.nome}</button>`).join("")}</div>
        <div class="fr-stats"><span><b>${placar.ok}</b>/${placar.tot} bons cotejamentos</span></div></div>
      ${SR ? "" : `<p class="aviso">Seu navegador não oferece reconhecimento de voz (funciona melhor no Chrome ou Edge, em https ou localhost). Você ainda pode treinar <b>digitando</b> o cotejamento.</p>`}
      <div class="fr-bloco" id="rv-q"></div>`;
    root.querySelectorAll("[data-id]").forEach((b) => b.onclick = () => { id = b.dataset.id; guardar("asas.rv.idioma", id); montaFila(); tela(); });
    pergunta();
  }
  function pergunta() {
    const P = PACKS[id], el = root.querySelector("#rv-q");
    if (pos >= fila.length) { el.innerHTML = `<div class="fr-fim"><b>Rodada concluída: ${placar.ok} de ${placar.tot}</b><p>Repita para fixar. Fale devagar e com pausa entre os dígitos.</p><button class="btn-peq" id="rv-novo">Nova rodada</button></div>`; el.querySelector("#rv-novo").onclick = () => { montaFila(); tela(); }; return; }
    const q = fila[pos];
    el.innerHTML = `<div class="fr-prog">Instrução ${pos + 1}/${fila.length} · <i>${esc(q.f)}</i></div>
      <div class="fr-atc"><span>📻 ATC:</span> “${esc(q.atc)}”</div>
      <div class="fr-linha"><button class="btn-peq" id="rv-ouvir">🔊 Ouvir de novo</button>
        ${SR ? `<button class="btn-grande" id="rv-gravar">🎙 Falar o cotejamento</button>` : ""}</div>
      <div class="fr-linha"><input type="text" id="rv-txt" placeholder="…ou digite seu cotejamento aqui" autocomplete="off"><button class="btn-peq" id="rv-ok">Conferir</button></div>
      <div id="rv-res" class="fr-fb"></div>`;
    falar(q.atc, P.lang);
    el.querySelector("#rv-ouvir").onclick = () => falar(q.atc, P.lang);
    const julga = (dito) => {
      if (!dito.trim()) return;
      const r = confere(q.o[q.c], dito, id, P.mat), ok = r.pct >= 0.75;
      placar.tot++; if (ok) placar.ok++;
      el.querySelector("#rv-res").innerHTML = `<div class="tr-exp ${ok ? "ok" : "no"}"><b>${ok ? "✅ Bom cotejamento" : "❌ Faltou algo"}</b> (${Math.round(r.pct * 100)}% dos elementos).<br>Você disse: “${esc(dito)}”${r.falt.length ? `<br>Faltaram: <b>${esc(r.falt.join(" "))}</b>` : ""}<br>Modelo: “${esc(q.o[q.c])}”<br><small>${esc(q.e)}</small></div><button class="btn-peq" id="rv-prox">Próxima</button>`;
      el.querySelector("#rv-prox").onclick = () => { pos++; pergunta(); root.querySelector(".fr-stats").innerHTML = `<span><b>${placar.ok}</b>/${placar.tot} bons cotejamentos</span>`; };
    };
    el.querySelector("#rv-ok").onclick = () => julga(el.querySelector("#rv-txt").value);
    el.querySelector("#rv-txt").onkeydown = (e) => { if (e.key === "Enter") julga(e.target.value); };
    const g = el.querySelector("#rv-gravar");
    if (g) g.onclick = () => {
      if (ouvindo) { try { ouvindo.stop(); } catch (e) {} return; }
      try { speechSynthesis.cancel(); } catch (e) {}
      const r = new SR(); r.lang = P.lang; r.interimResults = false; r.maxAlternatives = 3; ouvindo = r; g.textContent = "⏹ Ouvindo… (toque para parar)";
      r.onresult = (ev) => { const alts = [...ev.results[0]].map((a) => a.transcript); let melhor = alts[0], mp = -1; alts.forEach((a) => { const p = confere(q.o[q.c], a, id, P.mat).pct; if (p > mp) { mp = p; melhor = a; } }); el.querySelector("#rv-txt").value = melhor; julga(melhor); };
      r.onerror = (ev) => { toast(ev.error === "not-allowed" ? "Permita o microfone para treinar por voz." : "Não consegui ouvir. Tente de novo ou digite."); };
      r.onend = () => { ouvindo = null; const b = el.querySelector("#rv-gravar"); if (b) b.textContent = "🎙 Falar o cotejamento"; };
      try { r.start(); } catch (e) { ouvindo = null; }
    };
  }
  montaFila(); tela();
})();
