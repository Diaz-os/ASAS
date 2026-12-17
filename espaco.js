// ==========================================================
// Quiz de espaço aéreo, sinais, altimetria e pistas (conceitos da OACI, com observações para o Brasil)
// ==========================================================
(function () {
  const root = document.getElementById("ea-app");
  if (!root) return;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const emb = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const Q = (c, p, o, k, e) => ({ c, p, o, k, e });
  const BANCO = [
    Q("Espaço aéreo", "Qual sigla designa a região de espaço aéreo controlado em torno de um aeródromo, do solo até um limite superior?", ["CTR (zona de controle)", "FIR", "AWY", "UIR"], 0, "CTR é a zona de controle de aeródromo. A FIR é a região de informação de voo, muito maior; AWY é aerovia; UIR é a região superior de informação de voo."),
    Q("Espaço aéreo", "O que é uma FIR?", ["Região de informação de voo, onde se presta serviço de informação de voo e de alerta", "Um tipo de aerovia de baixa altitude", "Uma pista de pouso curta"], 0, "A FIR (Flight Information Region) cobre grandes áreas e dá serviço de informação de voo e de alerta. O Brasil é dividido em várias FIR."),
    Q("Espaço aéreo", "No espaço aéreo de Classe G (não controlado), o que o piloto recebe da órgão ATS?", ["Serviço de informação de voo (quando solicitado), mas não separação de tráfego", "Separação de todas as aeronaves", "Autorização obrigatória para cada manobra"], 0, "Em Classe G não há controle de tráfego: só informação de voo. A responsabilidade de ver e evitar é do piloto."),
    Q("Espaço aéreo", "Na Classe A, que regra de voo é permitida?", ["Somente IFR", "Somente VFR", "VFR e IFR sem restrições"], 0, "Classe A: apenas voos IFR, todos controlados e separados entre si."),
    Q("Espaço aéreo", "Qual prefixo designa as áreas proibidas no Brasil?", ["SBP", "SBR", "SBD", "SBA"], 0, "No Brasil: SBP = Proibida, SBR = Restrita, SBD = Perigosa."),
    Q("Espaço aéreo", "Uma área designada SBR (restrita) significa que:", ["O voo só é permitido sob as condições especificadas, geralmente com autorização", "Qualquer voo é proibido sempre", "É apenas uma área de treinamento sem restrições"], 0, "Restrita: o voo é limitado às condições especificadas (horários, altitudes, autorização). Proibida: não se pode voar."),
    Q("Espaço aéreo", "Uma TMA (área de controle terminal) normalmente fica:", ["Acima e ao redor de um ou mais aeródromos, onde se concentram saídas e chegadas", "Somente sobre o oceano", "Apenas no solo, sobre a pista"], 0, "A TMA organiza o tráfego de chegada e saída em torno de aeroportos movimentados."),
    Q("Sinais luminosos", "Luz VERDE FIXA da torre para uma aeronave NO AR significa:", ["Autorizado a pousar", "Aeródromo inseguro: não pouse", "Dê passagem e continue no circuito"], 0, "Verde fixo no ar = autorizado a pousar (ICAO Anexo 2). Vermelho fixo = dê passagem; vermelho intermitente = aeródromo inseguro."),
    Q("Sinais luminosos", "Luz VERMELHA INTERMITENTE da torre para uma aeronave no ar significa:", ["Aeródromo inseguro: não pouse", "Autorizado a pousar", "Retorne para pousar"], 0, "Vermelho intermitente no ar: aeródromo inseguro, não pouse."),
    Q("Sinais luminosos", "Luz VERDE INTERMITENTE da torre para uma aeronave no ar significa:", ["Retorne para pouso (aguarde a autorização para pousar)", "Autorizado a pousar imediatamente", "Aeródromo fechado"], 0, "Verde intermitente no ar: retorne para pouso; depois, aguarde a luz verde fixa para pousar."),
    Q("Sinais luminosos", "Luz VERMELHA FIXA da torre para uma aeronave NO SOLO significa:", ["Pare", "Autorizado a decolar", "Táxi autorizado"], 0, "No solo: vermelho fixo = pare; verde fixo = autorizado a decolar; verde intermitente = autorizado a taxiar; vermelho intermitente = livre a pista de pouso; branco intermitente = retorne ao ponto de partida."),
    Q("Sinais luminosos", "Luz VERDE FIXA da torre para uma aeronave NO SOLO (na cabeceira) significa:", ["Autorizado a decolar", "Pare imediatamente", "Retorne ao ponto de partida"], 0, "Verde fixo no solo = autorizado a decolar."),
    Q("Altimetria", "Que ajuste de altímetro indica a ALTITUDE acima do nível médio do mar?", ["QNH", "QFE", "1013,2 hPa (QNE) em qualquer caso"], 0, "QNH: o altímetro indica altitude (referida ao nível médio do mar). QFE: altura acima do aeródromo. 1013,2 hPa: padrão, usado nos níveis de voo."),
    Q("Altimetria", "Acima da altitude de transição, o piloto ajusta o altímetro para:", ["1013,2 hPa (pressão padrão)", "O QNH do aeródromo de partida", "O QFE da destinação"], 0, "Acima da altitude de transição se voa por níveis de voo (FL), com o altímetro na pressão padrão (1013,2 hPa)."),
    Q("Altimetria", "Com o QFE ajustado, o altímetro, ao pousar, indica:", ["Zero (altura sobre o aeródromo)", "A elevação do aeródromo", "O nível de voo"], 0, "QFE faz o altímetro marcar altura acima do ponto de referência do aeródromo, ou seja, zero no solo."),
    Q("Altimetria", "Quando a pressão (QNH) cai de 1013 para 1003 hPa e você não corrige o altímetro, ele indica:", ["Mais alto do que a altitude real (você está mais baixo)", "Mais baixo do que a real", "Exatamente a real"], 0, "“De alto para baixo, cuidado com o chão”: ao voar para pressão menor sem corrigir, o altímetro indica mais do que a altitude real."),
    Q("Pistas", "Uma pista com proa magnética aproximada de 274° recebe o número:", ["27", "274", "07", "36"], 0, "O número é a proa magnética aproximada dividida por 10 e arredondada: 274° → 27."),
    Q("Pistas", "A pista oposta à pista 09 tem número:", ["27", "18", "90", "36"], 0, "Pistas opostas diferem de 180° (18 no número): 09 + 18 = 27."),
    Q("Pistas", "Pistas paralelas 18L e 18R: o que significa a letra L?", ["Left (esquerda)", "Longa", "Livre"], 0, "L = esquerda, R = direita, C = central (em três pistas paralelas)."),
    Q("Pistas", "Vento de 270° a 20 kt e pista 27: qual a componente de través?", ["Zero: o vento é de proa", "20 kt de través", "10 kt de cauda"], 0, "Se o vento vem exatamente da direção da pista, é todo de proa (componente de través nula)."),
    Q("Pistas", "Vento de 180° a 20 kt e pista 27: qual a componente de través (aproximada)?", ["20 kt", "10 kt", "Zero"], 0, "A pista aponta 270°. O vento vem de 180°: ângulo de 90°, o vento é todo de través (20 kt)."),
    Q("Níveis de cruzeiro", "Em voo VFR com rota magnética de 090°, qual é o nível de cruzeiro previsto pela tabela da OACI (rotas 000°–179°)?", ["Milhar ímpar + 500 ft (ex.: 3 500, 5 500 ou 7 500 ft)", "Milhar par + 500 ft (ex.: 4 500 ou 6 500 ft)", "Qualquer altitude"], 0, "Rotas magnéticas de 000° a 179°: níveis ímpares (IFR) e ímpares + 500 ft (VFR). De 180° a 359°: pares e pares + 500. Confirme a tabela vigente (ICA 100-12) e as exceções."),
    Q("Níveis de cruzeiro", "Em voo IFR com rota magnética de 270°, que tipo de nível se usa na tabela da OACI?", ["Milhares pares (ex.: 4 000, 6 000 ft)", "Milhares ímpares (ex.: 5 000, 7 000 ft)", "Milhar + 500 ft"], 0, "Rotas de 180° a 359°: níveis pares (IFR) e pares + 500 ft (VFR)."),
    Q("Transponder", "Qual código de transponder indica EMERGÊNCIA geral?", ["7700", "7600", "7500", "1200"], 0, "7700 = emergência; 7600 = falha de comunicação; 7500 = interferência ilícita."),
    Q("Transponder", "Qual código indica FALHA DE COMUNICAÇÃO (rádio)?", ["7600", "7700", "7500"], 0, "7600 = perda de comunicação."),
    Q("Transponder", "Qual código indica INTERFERÊNCIA ILÍCITA (sequestro)?", ["7500", "7600", "7700"], 0, "7500 = interferência ilícita."),
    Q("Regras", "O que significa VMC?", ["Condições meteorológicas de voo visual", "Velocidade máxima de cruzeiro", "Voo por meio de comunicações"], 0, "VMC = Visual Meteorological Conditions. IMC = condições por instrumentos."),
    Q("Regras", "Qual frequência de emergência internacional em VHF é monitorada para socorro aeronáutico?", ["121,5 MHz", "118,0 MHz", "123,45 MHz"], 0, "121,5 MHz é a frequência de emergência aeronáutica em VHF. Se não tiver contato, chame “MAYDAY” nela."),
  ];
  (window.ESPACO_EXTRA || []).forEach((a) => BANCO.push(Q(...a)));
  const CATS = ["Todas", ...new Set(BANCO.map((q) => q.c))];
  let cat = "Todas", fila = [], pos = 0, ac = 0, erros = ler("asas.ea.erros", []);
  const st = () => ler("asas.ea.stats", { ok: 0, tot: 0 });
  function inicia() { fila = emb(BANCO.filter((q) => cat === "Todas" || q.c === cat)); pos = 0; ac = 0; tela(); }
  function tela() {
    const s = st();
    root.innerHTML = `<div class="fr-topo"><div class="fr-menu">${CATS.map((c) => `<button class="chip${c === cat ? " ativo" : ""}" data-c="${c}">${c}</button>`).join("")}</div>
      <div class="fr-stats"><span><b>${s.ok}</b>/${s.tot} acertos no total</span><button class="btn-peq" id="ea-erros">📒 Revisar erros (${erros.length})</button></div></div><div class="fr-bloco" id="ea-q"></div>
      <p class="aviso">Conceitos baseados no Anexo 2 da OACI e em informações do DECEA. As regras e valores exatos do Brasil (níveis, altitudes de transição, classes de cada espaço) constam na ICA 100-12, ICA 100-37 e nas cartas/AIP vigentes: confirme neles.</p>`;
    root.querySelectorAll("[data-c]").forEach((b) => b.onclick = () => { cat = b.dataset.c; inicia(); });
    root.querySelector("#ea-erros").onclick = () => { if (!erros.length) return toast("Você ainda não tem erros guardados."); fila = emb(BANCO.filter((q) => erros.includes(q.p))); pos = 0; ac = 0; pergunta(); };
    pergunta();
  }
  function pergunta() {
    const el = root.querySelector("#ea-q");
    if (pos >= fila.length) { el.innerHTML = `<div class="fr-fim"><b>Rodada concluída: ${ac} de ${fila.length}</b><button class="btn-peq" id="ea-de-novo">Nova rodada</button></div>`; el.querySelector("#ea-de-novo").onclick = inicia; return; }
    const q = fila[pos], idx = emb(q.o.map((_, i) => i));
    el.innerHTML = `<div class="fr-prog">Questão ${pos + 1}/${fila.length} · <i>${q.c}</i></div><p class="fr-enun"><b>${esc(q.p)}</b></p><div class="fr-ops col">${idx.map((i) => `<button class="fr-op" data-i="${i}">${esc(q.o[i])}</button>`).join("")}</div><div class="fr-fb"></div>`;
    el.querySelectorAll(".fr-op").forEach((b) => b.onclick = () => {
      const ok = +b.dataset.i === q.k, s = st(); s.tot++; if (ok) { s.ok++; ac++; erros = erros.filter((x) => x !== q.p); } else if (!erros.includes(q.p)) erros.push(q.p);
      guardar("asas.ea.stats", s); guardar("asas.ea.erros", erros);
      el.querySelectorAll(".fr-op").forEach((x) => { x.disabled = true; if (+x.dataset.i === q.k) x.classList.add("ok"); }); if (!ok) b.classList.add("no");
      el.querySelector(".fr-fb").innerHTML = `<div class="tr-exp ${ok ? "ok" : "no"}"><b>${ok ? "✅ Correto." : "❌ Não é essa."}</b> ${esc(q.e)}</div><button class="btn-peq" id="ea-prox">${pos + 1 < fila.length ? "Próxima" : "Ver resultado"}</button>`;
      el.querySelector("#ea-prox").onclick = () => { pos++; pergunta(); };
      const t = root.querySelector(".fr-stats span b"); if (t) t.parentElement.innerHTML = `<b>${s.ok}</b>/${s.tot} acertos no total`;
    });
  }
  inicia();
})();
