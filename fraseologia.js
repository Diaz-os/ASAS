// ==========================================================
// Treinador de fraseologia: alfabeto, números, resposta ao ATC, termos
// Conteúdo baseado na fraseologia padrão da OACI (Doc 4444 / Doc 9432).
// ==========================================================
(function () {
  const root = document.getElementById("fr-app");
  if (!root) return;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const sorteia = (a) => a[Math.floor(Math.random() * a.length)];
  const embaralha = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const norm = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

  // ---------- dados ----------
  const ALFA = [["A", "Alfa", "AL-fah"], ["B", "Bravo", "BRAH-voh"], ["C", "Charlie", "CHAR-lee"], ["D", "Delta", "DELL-tah"], ["E", "Echo", "ECK-oh"], ["F", "Foxtrot", "FOKS-trot"], ["G", "Golf", "GOLF"], ["H", "Hotel", "hoh-TELL"], ["I", "India", "IN-dee-ah"], ["J", "Juliett", "JEW-lee-ETT"], ["K", "Kilo", "KEY-loh"], ["L", "Lima", "LEE-mah"], ["M", "Mike", "MIKE"], ["N", "November", "no-VEM-ber"], ["O", "Oscar", "OSS-cah"], ["P", "Papa", "pah-PAH"], ["Q", "Quebec", "keh-BECK"], ["R", "Romeo", "ROW-me-oh"], ["S", "Sierra", "see-AIR-rah"], ["T", "Tango", "TANG-go"], ["U", "Uniform", "YOU-nee-form"], ["V", "Victor", "VIK-tah"], ["W", "Whiskey", "WISS-key"], ["X", "X-ray", "ECKS-ray"], ["Y", "Yankee", "YANG-key"], ["Z", "Zulu", "ZOO-loo"]];
  const NUM = { 0: "zero", 1: "one", 2: "two", 3: "three", 4: "four", 5: "five", 6: "six", 7: "seven", 8: "eight", 9: "niner" };
  const NUMPRON = [["0", "ZE-RO"], ["1", "WUN"], ["2", "TOO"], ["3", "TREE"], ["4", "FOW-er"], ["5", "FIFE"], ["6", "SIX"], ["7", "SEV-en"], ["8", "AIT"], ["9", "NIN-er"], [".", "DAY-SEE-MAL"], ["1000", "TOUSAND"], ["100", "HUN-dred"]];
  const dig = (s) => String(s).split("").map((c) => (c === "." ? "decimal" : NUM[c] || c)).join(" ");

  // pergunta: {f: fase, atc: fala do controle, o: [opções], c: índice correto, e: explicação}
  const Q = [
    { f: "Táxi", atc: "PT-ABC, runway two seven, taxi via Alpha, hold short runway two seven.", o: ["Taxi via Alpha, hold short runway two seven, PT-ABC.", "Roger, PT-ABC.", "Taxi via Alpha, runway two seven, PT-ABC."], c: 0, e: "Instruções de “hold short” de pista exigem repetição completa (readback). Omitir o “hold short” é o erro clássico que leva a incursão em pista." },
    { f: "Táxi", atc: "PT-ABC, hold position.", o: ["Roger.", "Hold position, PT-ABC.", "Wilco, taxiing."], c: 1, e: "Repita a instrução e o seu prefixo. Responder só “Roger” não prova que você entendeu o que fazer." },
    { f: "Táxi", atc: "PT-ABC, cross runway three six, taxi via Bravo.", o: ["Cross runway three six, via Bravo, PT-ABC.", "Via Bravo, PT-ABC.", "Roger, PT-ABC."], c: 0, e: "Autorização para cruzar pista é item de readback obrigatório." },
    { f: "Antes da decolagem", atc: "PT-ABC, line up and wait runway three six.", o: ["Cleared for takeoff three six, PT-ABC.", "Line up and wait runway three six, PT-ABC.", "Wilco."], c: 1, e: "“Line up and wait” NÃO é autorização de decolagem. Repita e espere a autorização." },
    { f: "Decolagem", atc: "PT-ABC, wind two four zero at one zero knots, runway two seven, cleared for takeoff.", o: ["Roger, wind copied.", "Cleared for takeoff runway two seven, PT-ABC.", "Runway two seven, taking off, PT-ABC."], c: 1, e: "Repita a autorização e a pista. A palavra “takeoff” só deve aparecer na autorização e na sua repetição." },
    { f: "Decolagem", atc: "PT-ABC, QNH one zero one three.", o: ["QNH one zero one three, PT-ABC.", "QNH one zero three, PT-ABC.", "Roger, QNH, PT-ABC."], c: 0, e: "Ajuste de altímetro é item de readback obrigatório, e os dígitos têm de bater um a um." },
    { f: "Saída", atc: "PT-ABC, squawk four five two one.", o: ["Squawk four five two one, PT-ABC.", "Squawk four two five one, PT-ABC.", "Ident, PT-ABC."], c: 0, e: "Códigos de transponder são repetidos dígito a dígito. “Ident” é outra coisa: pressionar o botão IDENT." },
    { f: "Saída", atc: "PT-ABC, climb to five thousand feet.", o: ["Maintain five thousand feet, PT-ABC.", "Climb to five thousand feet, PT-ABC.", "Roger, climbing."], c: 1, e: "Níveis e altitudes são itens de readback obrigatório, com o verbo da instrução (climb)." },
    { f: "Navegação", atc: "PT-ABC, turn left heading two one zero.", o: ["Left heading two one zero, PT-ABC.", "Turning left, PT-ABC.", "Heading one two zero, PT-ABC."], c: 0, e: "Proas e velocidades são itens de readback obrigatório." },
    { f: "Navegação", atc: "PT-ABC, contact Tower one one eight decimal one.", o: ["Roger.", "Contact Tower one one eight decimal one, PT-ABC.", "One one eight one, PT-ABC."], c: 1, e: "Repetir a frequência não é obrigatório, mas é boa prática e evita ir para a frequência errada." },
    { f: "Navegação", atc: "PT-ABC, (transmissão cortada)… report… (ruído)", o: ["Roger, PT-ABC.", "Say again, PT-ABC.", "Wilco, PT-ABC."], c: 1, e: "Nunca adivinhe. Peça repetição com “Say again”. A OACI evita “repeat” para não confundir." },
    { f: "Navegação", atc: "PT-ABC, can you accept runway one eight?  (o vento está de través acima do seu limite)", o: ["Affirm, PT-ABC.", "Unable, request runway three six, PT-ABC.", "Standby, PT-ABC."], c: 1, e: "Se não pode cumprir com segurança, diga “Unable” e proponha uma alternativa." },
    { f: "Chegada", atc: "PT-ABC, join left downwind runway two seven, report downwind.", o: ["Join left downwind runway two seven, report downwind, PT-ABC.", "Join right downwind runway two seven, PT-ABC.", "Wilco, PT-ABC."], c: 0, e: "Repita o lado do circuito e a pista: errar o lado coloca você contra o tráfego." },
    { f: "Pouso", atc: "PT-ABC, runway two seven, cleared to land.", o: ["Landing, PT-ABC.", "Cleared to land runway two seven, PT-ABC.", "Roger."], c: 1, e: "Autorização de pouso é item de readback obrigatório." },
    { f: "Pouso", atc: "PT-ABC, go around.", o: ["Going around, PT-ABC.", "Say again, PT-ABC.", "Standby, PT-ABC."], c: 0, e: "Cumpra a arremetida primeiro e informe depois. Aviar-navegar-comunicar, nessa ordem." },
    { f: "Emergência", atc: "Situação: falha total do motor em voo, risco imediato. Que chamada você faz?", o: ["PAN-PAN, PAN-PAN, PAN-PAN…", "MAYDAY, MAYDAY, MAYDAY…", "Request priority handling…"], c: 1, e: "MAYDAY é para perigo grave e iminente. PAN-PAN é para urgência sem perigo imediato (ex.: passageiro passando mal, combustível baixo sem risco imediato)." },
    { f: "Emergência", atc: "Situação: passageiro com mal-estar, sem risco imediato à aeronave. Que chamada?", o: ["MAYDAY, MAYDAY, MAYDAY…", "PAN-PAN, PAN-PAN, PAN-PAN…", "Nenhuma, é só seguir normalmente."], c: 1, e: "Urgência que não é perigo grave e iminente usa PAN-PAN." },
  ];
  const TERMOS = [
    ["Affirm", "“Sim”. Resposta positiva."], ["Negative", "“Não”, “permissão negada” ou “isso não está correto”."],
    ["Roger", "“Recebi sua última transmissão por inteiro.” Não significa que concorda nem que vai cumprir."],
    ["Wilco", "“Recebi e vou cumprir” (will comply)."], ["Say again", "“Repita”. Usada quando não entendeu ou não ouviu."],
    ["Standby", "“Aguarde”. O controlador vai chamar você; não é autorização para nada."], ["Unable", "“Não posso cumprir”. Diga o motivo se for útil."],
    ["Correction", "“Errei; o que vem a seguir é a versão correta”."], ["Disregard", "“Ignore a transmissão anterior”."],
    ["Hold short", "Pare antes do ponto indicado (ex.: antes da pista). Exige readback."], ["Hold position", "Pare exatamente onde está."],
    ["Line up and wait", "Entre na pista e aguarde. NÃO é autorização de decolagem."], ["Cleared for takeoff", "Autorizado a decolar. Só o ATC diz isso."],
    ["Cleared to land", "Autorizado a pousar."], ["Go around", "Arremeta (abortar o pouso e subir)."], ["Squawk", "Ajuste este código no transponder."],
    ["Ident", "Aperte o botão IDENT do transponder para o controlador identificar você no radar."], ["Report", "Informe quando/onde algo acontecer (ex.: report downwind)."],
    ["Request", "Pedido do piloto ao ATC."], ["Maintain", "Continue no nível/proa/velocidade atual."], ["Expedite", "Faça isso o mais rápido que puder."],
    ["Read back", "“Repita o que acabei de dizer” (pedido do ATC)."], ["Mayday", "Perigo grave e iminente. Dito 3 vezes."], ["Pan-pan", "Urgência sem perigo imediato. Dito 3 vezes."],
    ["Over / Out", "Em comunicação VHF aeronáutica normal, “Over” e “Out” não são usados."],
  ];

  // ---------- estado ----------
  const ST = () => ler("asas.fraseo.stats", { ok: 0, tot: 0, seq: 0, melhor: 0 });
  const grava = (acertou) => { const s = ST(); s.tot++; if (acertou) { s.ok++; s.seq++; s.melhor = Math.max(s.melhor, s.seq); } else s.seq = 0; guardar("asas.fraseo.stats", s); pinta(); };
  let modo = "alfa";
  const MODOS = [["alfa", "🔤 Alfabeto"], ["num", "🔢 Números"], ["resp", "🎧 Responda ao ATC"], ["termos", "📇 Termos"], ["chamada", "📻 Montar a chamada"]];

  function falar(txt) {
    if (!("speechSynthesis" in window)) return toast("Seu navegador não tem voz sintetizada.");
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(txt); u.lang = "en-US"; u.rate = 0.85; speechSynthesis.speak(u); } catch (e) {}
  }
  const bFala = (t) => ("speechSynthesis" in window ? `<button class="btn-peq fr-fala" data-fala="${esc(t)}" aria-label="Ouvir">🔊 Ouvir</button>` : "");

  function pinta() {
    const s = ST(); const el = root.querySelector("#fr-stats"); if (!el) return;
    el.innerHTML = `<span><b>${s.ok}</b>/${s.tot} acertos</span><span>Sequência: <b>${s.seq}</b></span><span>Melhor: <b>${s.melhor}</b></span> <button class="btn-peq" id="fr-zera">Zerar</button>`;
    el.querySelector("#fr-zera").onclick = () => { if (confirm("Zerar seu placar de fraseologia?")) { guardar("asas.fraseo.stats", { ok: 0, tot: 0, seq: 0, melhor: 0 }); pinta(); } };
  }

  root.innerHTML = `<div class="fr-topo"><div class="fr-menu" role="tablist"></div><div id="fr-stats" class="fr-stats"></div></div><div id="fr-corpo"></div>`;
  const corpo = root.querySelector("#fr-corpo");
  const menu = root.querySelector(".fr-menu");
  menu.innerHTML = MODOS.map(([id, n]) => `<button class="chip${id === modo ? " ativo" : ""}" data-m="${id}">${n}</button>`).join("");
  menu.addEventListener("click", (e) => { const b = e.target.closest("[data-m]"); if (!b) return; modo = b.dataset.m; menu.querySelectorAll(".chip").forEach((c) => c.classList.toggle("ativo", c === b)); render(); });
  root.addEventListener("click", (e) => { const f = e.target.closest("[data-fala]"); if (f) falar(f.dataset.fala); });

  function render() { ({ alfa: telaAlfa, num: telaNum, resp: telaResp, termos: telaTermos, chamada: telaChamada })[modo](); }

  // ---------- alfabeto ----------
  function telaAlfa() {
    corpo.innerHTML = `<div class="fr-bloco"><h4>Alfabeto fonético da OACI</h4><p>Clique em um cartão para ouvir. A pronúncia entre aspas é uma aproximação para falantes de português.</p>
      <div class="fr-grade">${ALFA.map(([l, p, pr]) => `<button class="fr-letra" data-fala="${p}"><b>${l}</b><span>${p}</span><small>${pr}</small></button>`).join("")}</div></div>
      <div class="fr-bloco"><h4>Treino 1 · Qual palavra?</h4><div id="fr-q1"></div></div>
      <div class="fr-bloco"><h4>Treino 2 · Soletrar a matrícula</h4><div id="fr-q2"></div></div>`;
    quizLetra(); quizMatricula();
  }
  function quizLetra() {
    const el = corpo.querySelector("#fr-q1"); const a = sorteia(ALFA); const op = embaralha([a, ...embaralha(ALFA.filter((x) => x !== a)).slice(0, 3)]);
    el.innerHTML = `<p class="fr-enun">Qual é a palavra para a letra <b class="fr-grande">${a[0]}</b> ?</p><div class="fr-ops">${op.map((x) => `<button class="fr-op" data-ok="${x === a}">${x[1]}</button>`).join("")}</div><p class="fr-fb"></p>`;
    el.querySelectorAll(".fr-op").forEach((b) => b.onclick = () => { const ok = b.dataset.ok === "true"; grava(ok); el.querySelectorAll(".fr-op").forEach((x) => { x.disabled = true; if (x.dataset.ok === "true") x.classList.add("ok"); }); if (!ok) b.classList.add("no"); el.querySelector(".fr-fb").innerHTML = `${ok ? "✅ Certo!" : "❌ Era <b>" + a[1] + "</b>."} <button class="btn-peq" id="fr-prox1">Próxima</button>`; el.querySelector("#fr-prox1").onclick = quizLetra; });
  }
  function quizMatricula() {
    const el = corpo.querySelector("#fr-q2"); const pre = sorteia(["PT", "PR", "PP", "PS", "PU"]);
    let suf = ""; for (let i = 0; i < 3; i++) suf += sorteia(ALFA)[0];
    const resp = [...pre, ...suf].map((c) => ALFA.find((x) => x[0] === c)[1]);
    el.innerHTML = `<p class="fr-enun">Soletre a matrícula <b class="fr-grande">${pre}-${suf}</b> usando o alfabeto fonético (5 palavras separadas por espaço).</p>
      <div class="fr-linha"><input id="fr-in2" type="text" placeholder="ex.: Papa Tango ..." autocomplete="off"><button class="btn-peq" id="fr-ok2">Conferir</button></div><p class="fr-fb"></p>`;
    const conf = () => { const dado = norm(el.querySelector("#fr-in2").value).split(" ").filter(Boolean); const cert = resp.map(norm); const ok = dado.length === cert.length && dado.every((w, i) => w === cert[i] || (cert[i] === "alfa" && w === "alpha") || (cert[i] === "juliett" && w === "juliet")); grava(ok); el.querySelector(".fr-fb").innerHTML = `${ok ? "✅ Perfeito!" : "❌ Resposta: <b>" + resp.join(" ") + "</b>"} <button class="btn-peq" id="fr-prox2">Outra</button> ${bFala(resp.join(" "))}`; el.querySelector("#fr-prox2").onclick = quizMatricula; };
    el.querySelector("#fr-ok2").onclick = conf; el.querySelector("#fr-in2").onkeydown = (e) => { if (e.key === "Enter") conf(); };
  }

  // ---------- números ----------
  function telaNum() {
    corpo.innerHTML = `<div class="fr-bloco"><h4>Como se pronunciam os números</h4><p>Na fonia, os números são ditos <b>dígito a dígito</b>, e alguns têm pronúncia própria para não se confundirem. Exceção: milhares e centenas redondos (ex.: 5 000 = “five thousand”).</p>
      <div class="fr-grade num">${NUMPRON.map(([n, p]) => `<div class="fr-num"><b>${n}</b><span>${p}</span></div>`).join("")}</div>
      <ul class="fr-lista"><li><b>118,7 MHz</b> → “one one eight decimal seven”</li><li><b>Proa 270°</b> → “heading two seven zero”</li><li><b>FL 350</b> → “flight level three five zero”</li><li><b>5 000 ft</b> → “five thousand feet”</li><li><b>QNH 1013</b> → “QNH one zero one three”</li><li><b>Squawk 4521</b> → “squawk four five two one”</li></ul></div>
      <div class="fr-bloco"><h4>Treino · Escolha a leitura certa</h4><div id="fr-qn"></div></div>`;
    quizNum();
  }
  function quizNum() {
    const el = corpo.querySelector("#fr-qn"); const tipo = sorteia(["freq", "proa", "qnh", "sq"]); let rot, v;
    if (tipo === "freq") { v = `${118 + Math.floor(Math.random() * 20)}.${sorteia(["0", "1", "2", "3", "5", "7", "8", "9"])}${sorteia(["", "", "5"])}`; rot = "Frequência"; }
    else if (tipo === "proa") { v = String(Math.floor(Math.random() * 36) * 10 + 10).padStart(3, "0"); if (v === "370") v = "360"; rot = "Proa"; }
    else if (tipo === "qnh") { v = String(1000 + Math.floor(Math.random() * 30)); rot = "QNH"; }
    else { v = ""; for (let i = 0; i < 4; i++) v += Math.floor(Math.random() * 8); rot = "Código squawk"; }
    const cert = dig(v); const alt = new Set([cert]);
    let guard = 0;
    while (alt.size < 4 && guard++ < 50) { const p = v.split(""); const i = Math.floor(Math.random() * p.length); if (p[i] === ".") continue; p[i] = String((+p[i] + 1 + Math.floor(Math.random() * 8)) % 10); alt.add(dig(p.join(""))); }
    const op = embaralha([...alt]);
    el.innerHTML = `<p class="fr-enun">${rot}: <b class="fr-grande">${v}</b></p><div class="fr-ops col">${op.map((x) => `<button class="fr-op" data-ok="${x === cert}">${x}</button>`).join("")}</div><p class="fr-fb"></p>`;
    el.querySelectorAll(".fr-op").forEach((b) => b.onclick = () => { const ok = b.dataset.ok === "true"; grava(ok); el.querySelectorAll(".fr-op").forEach((x) => { x.disabled = true; if (x.dataset.ok === "true") x.classList.add("ok"); }); if (!ok) b.classList.add("no"); el.querySelector(".fr-fb").innerHTML = `${ok ? "✅ Certo!" : "❌ O correto é “" + cert + "”."} ${bFala(cert)} <button class="btn-peq" id="fr-proxn">Próxima</button>`; el.querySelector("#fr-proxn").onclick = quizNum; });
  }

  // ---------- responda ao ATC ----------
  let fila = [], pos = 0, acertosRodada = 0;
  function telaResp() {
    const fases = ["Todas", ...new Set(Q.map((q) => q.f))];
    corpo.innerHTML = `<div class="fr-bloco"><h4>Responda ao controlador</h4><p>Você está em um voo de treinamento com o prefixo <b>PT-ABC</b>. Leia a instrução e escolha a <b>resposta correta</b>. Em fraseologia, repetir (readback) os itens críticos é obrigatório.</p>
      <div class="fr-linha"><label>Fase do voo <select id="fr-fase">${fases.map((f) => `<option>${f}</option>`).join("")}</select></label></div><div id="fr-qr"></div></div>`;
    const ini = () => { const f = corpo.querySelector("#fr-fase").value; fila = embaralha(Q.filter((q) => f === "Todas" || q.f === f)); pos = 0; acertosRodada = 0; questao(); };
    corpo.querySelector("#fr-fase").onchange = ini; ini();
  }
  function questao() {
    const el = corpo.querySelector("#fr-qr");
    if (pos >= fila.length) { el.innerHTML = `<div class="fr-fim"><b>Rodada concluída: ${acertosRodada} de ${fila.length}</b><p>${acertosRodada === fila.length ? "Excelente! Fraseologia afiada." : "Repita a rodada: o que se erra uma vez se aprende na segunda."}</p><button class="btn-peq" id="fr-de-novo">Nova rodada</button></div>`; el.querySelector("#fr-de-novo").onclick = () => { fila = embaralha(fila); pos = 0; acertosRodada = 0; questao(); }; return; }
    const q = fila[pos]; const idx = embaralha(q.o.map((_, i) => i));
    el.innerHTML = `<div class="fr-prog">Questão ${pos + 1}/${fila.length} · <i>${q.f}</i></div><div class="fr-atc"><span>📻 ATC:</span> “${esc(q.atc)}” ${q.atc.startsWith("PT-ABC") && !q.atc.includes("(") ? bFala(q.atc) : ""}</div>
      <p class="fr-enun">Sua resposta:</p><div class="fr-ops col">${idx.map((i) => `<button class="fr-op" data-i="${i}">${esc(q.o[i])}</button>`).join("")}</div><div class="fr-fb"></div>`;
    el.querySelectorAll(".fr-op").forEach((b) => b.onclick = () => {
      const ok = +b.dataset.i === q.c; grava(ok); if (ok) acertosRodada++;
      el.querySelectorAll(".fr-op").forEach((x) => { x.disabled = true; if (+x.dataset.i === q.c) x.classList.add("ok"); }); if (!ok) b.classList.add("no");
      el.querySelector(".fr-fb").innerHTML = `<div class="tr-exp ${ok ? "ok" : "no"}"><b>${ok ? "✅ Correto." : "❌ Não é essa."}</b> ${esc(q.e)}</div>${bFala(q.o[q.c])} <button class="btn-peq" id="fr-proxr">${pos + 1 < fila.length ? "Próxima" : "Ver resultado"}</button>`;
      el.querySelector("#fr-proxr").onclick = () => { pos++; questao(); };
    });
  }

  // ---------- termos ----------
  function telaTermos() {
    corpo.innerHTML = `<div class="fr-bloco"><h4>Termos que todo piloto precisa dominar</h4><p>Toque no cartão para virar. “Conhecia” e “Revisar” ajudam você a separar o que já domina.</p>
      <div class="fr-linha"><button class="chip ativo" data-fl="todos">Todos</button><button class="chip" data-fl="rev">Só os que marquei para revisar</button> ${"speechSynthesis" in window ? '<button class="btn-peq" id="fr-ouve-t">🔊 Ouvir o termo</button>' : ""}</div>
      <div id="fr-cards" class="fr-cards"></div></div>`;
    const rev = () => ler("asas.fraseo.rev", []);
    const pinta2 = (filtro) => {
      const r = rev(); const l = TERMOS.filter((t) => filtro !== "rev" || r.includes(t[0]));
      corpo.querySelector("#fr-cards").innerHTML = l.map(([t, d]) => `<div class="fr-card${r.includes(t) ? " rev" : ""}" data-t="${esc(t)}" tabindex="0"><div class="fr-card-in"><div class="fr-face"><b>${esc(t)}</b></div><div class="fr-verso"><p>${esc(d)}</p><span class="fr-marc"><button class="btn-peq" data-r="1">Revisar</button><button class="btn-peq" data-r="0">Conhecia</button></span></div></div></div>`).join("") || "<p>Nenhum termo marcado ainda.</p>";
    };
    let filtro = "todos", ultimo = TERMOS[0][0]; pinta2(filtro);
    corpo.querySelectorAll("[data-fl]").forEach((b) => b.onclick = () => { filtro = b.dataset.fl; corpo.querySelectorAll("[data-fl]").forEach((x) => x.classList.toggle("ativo", x === b)); pinta2(filtro); });
    const ouve = corpo.querySelector("#fr-ouve-t"); if (ouve) ouve.onclick = () => falar(ultimo.replace(/ \/ .*/, ""));
    corpo.querySelector("#fr-cards").addEventListener("click", (e) => {
      const card = e.target.closest(".fr-card"); if (!card) return; const t = card.dataset.t; ultimo = t;
      const m = e.target.closest("[data-r]");
      if (m) { let r = rev(); r = r.filter((x) => x !== t); if (m.dataset.r === "1") r.push(t); guardar("asas.fraseo.rev", r); card.classList.toggle("rev", m.dataset.r === "1"); toast(m.dataset.r === "1" ? "Marcado para revisar." : "Ótimo!"); return; }
      card.classList.toggle("virado");
    });
  }

  // ---------- montar a chamada ----------
  function telaChamada() {
    corpo.innerHTML = `<div class="fr-bloco"><h4>Estrutura de uma chamada</h4><p>Em quase toda chamada inicial a ordem é: <b>quem você chama → quem é você → onde está → o que quer</b>. Seja curto, fale devagar e <b>ouça antes de transmitir</b> para não cortar outro piloto.</p>
      <div class="fr-linha fr-form"><label>Estação chamada <select id="ch-est"><option>Tower</option><option>Ground</option><option>Approach</option><option>Information</option></select></label>
      <label>Local <input id="ch-loc" value="Bacacheri"></label><label>Matrícula <input id="ch-mat" value="PT-ABC"></label>
      <label>Situação <select id="ch-sit"><option value="taxi">Pedir táxi</option><option value="dep">Pronto para decolar</option><option value="pouso">Chegando para pouso</option></select></label>
      <label>Pista <input id="ch-pis" value="two seven" style="width:7em"></label></div>
      <div class="fr-atc" id="ch-res"></div><p class="fr-fb" id="ch-nota"></p></div>`;
    const calc = () => {
      const g = (id) => corpo.querySelector(id).value.trim(); const est = g("#ch-est"), loc = g("#ch-loc"), mat = g("#ch-mat"), sit = g("#ch-sit"), pis = g("#ch-pis");
      const mats = mat.replace(/-/g, "").split("").map((c) => { const a = ALFA.find((x) => x[0] === c.toUpperCase()); return a ? a[1] : c; }).join(" ");
      const txt = { taxi: `${loc} ${est}, ${mats}, at the apron, request taxi for local flight.`, dep: `${loc} ${est}, ${mats}, holding point runway ${pis}, ready for departure.`, pouso: `${loc} ${est}, ${mats}, ten miles west, two thousand five hundred feet, inbound for landing, information received.` }[sit];
      corpo.querySelector("#ch-res").innerHTML = `<span>🎙 Você:</span> “${esc(txt)}” ${bFala(txt)}`;
      corpo.querySelector("#ch-nota").textContent = { taxi: "Chame a Ground (solo) ou a Torre, conforme a rotina do aeródromo.", dep: "Só avise que está pronto. A autorização de decolagem vem do controlador.", pouso: "“Information received” só se você ouviu o ATIS/informação do aeródromo; diga a letra se houver (ex.: “information Bravo”)." }[sit];
    };
    corpo.querySelectorAll("select,input").forEach((e) => { e.oninput = calc; e.onchange = calc; }); calc();
  }

  pinta(); render();
})();
