// ==========================================================
// Mini-aulas de teoria: lições curtas, em português, com mini-quiz no final.
// Conteúdo didático e simplificado; confirme sempre nos regulamentos e manuais vigentes.
// ==========================================================
(function () {
  const root = document.getElementById("au-app");
  if (!root) return;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const emb = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const AULAS = [
    { id: "voo", ic: "🪽", t: "Como o avião voa", min: 5, s: [
      ["As quatro forças", "<p>Em voo, quatro forças atuam no avião: <b>sustentação</b> (gerada principalmente pelas asas), <b>peso</b> (gravidade), <b>tração</b> (da hélice ou do motor a jato) e <b>arrasto</b> (resistência do ar).</p><p>Em <b>voo reto e nivelado, com velocidade constante</b>, elas se equilibram: sustentação = peso e tração = arrasto.</p>"],
      ["Ângulo de ataque e estol", "<p>O <b>ângulo de ataque</b> é o ângulo entre a corda da asa e o vento relativo. Quanto maior, maior a sustentação, até o <b>ângulo crítico</b>: passando dele, o ar se descola da asa e ocorre o <b>estol</b>.</p><p>O estol depende do ângulo de ataque, <b>não da velocidade nem da atitude</b>. Mas a velocidade em que ele acontece sobe quando o fator de carga aumenta, por exemplo em curvas inclinadas.</p>"],
      ["Comandos", "<ul><li><b>Aileron:</b> rolamento (eixo longitudinal).</li><li><b>Profundor:</b> arfagem (nariz para cima ou para baixo).</li><li><b>Leme:</b> guinada (eixo vertical).</li><li><b>Flaps:</b> aumentam sustentação e arrasto, permitindo pousar mais devagar.</li></ul>"],
      ["Efeito solo", "<p>Perto do solo (cerca de uma envergadura de altura ou menos), o arrasto induzido diminui e a aeronave “flutua” mais na hora do pouso.</p>"],
    ], r: "O avião voa pelo equilíbrio de quatro forças, e o estol é questão de ângulo de ataque, não de velocidade.", q: [
      ["Em voo reto e nivelado, com velocidade constante, o que se equilibra?", "Sustentação com peso e tração com arrasto", ["Só a sustentação com o peso", "Só a tração com o peso", "Peso com arrasto"], "As quatro forças se equilibram em pares: sustentação e peso; tração e arrasto."],
      ["O estol ocorre quando:", "O ângulo de ataque crítico é excedido", ["A velocidade fica abaixo de 100 kt", "O motor para", "O nariz está para cima"], "Pode ocorrer em qualquer atitude e velocidade, se o ângulo crítico for passado."],
      ["O aileron comanda o movimento em torno do eixo:", "Longitudinal (rolamento)", ["Lateral (arfagem)", "Vertical (guinada)", "Transversal ao vento"], "Aileron: rolamento. Profundor: arfagem. Leme: guinada."],
    ] },
    { id: "inst", ic: "🧭", t: "Instrumentos e altímetro", min: 6, s: [
      ["Instrumentos pitot-estáticos", "<p>Usam a pressão do ar: o <b>anemômetro</b> compara a pressão total (tubo pitot) com a estática. O <b>altímetro</b> e o <b>variômetro</b> usam <b>só a pressão estática</b>.</p><p>Pitot entupido: o anemômetro erra. Tomada estática bloqueada: o altímetro “congela”. Por isso se confere o pitot no pré-voo e se conhece a fonte estática alternada.</p>"],
      ["Instrumentos giroscópicos", "<ul><li><b>Horizonte artificial:</b> atitude (inclinação e arfagem).</li><li><b>Indicador de direção:</b> proa (precisa ser acertado com a bússola de tempos em tempos).</li><li><b>Indicador de curva e glissada:</b> taxa de curva e coordenação.</li></ul>"],
      ["Ajustes do altímetro", "<ul><li><b>QNH:</b> o altímetro indica a altitude em relação ao nível do mar. No solo, marca a elevação do aeródromo.</li><li><b>QNE (1013,2 hPa):</b> usado acima da altitude de transição, nos níveis de voo.</li><li><b>QFE:</b> faz o altímetro marcar zero no aeródromo (altura).</li></ul><p>Voando de região quente para fria sem corrigir, o altímetro indica <b>mais</b> do que a altitude real.</p>"],
    ], r: "Altímetro e variômetro usam só a estática. QNH dá altitude; 1013,2 dá nível de voo.", q: [
      ["Qual destes instrumentos usa apenas a pressão estática?", "Altímetro", ["Anemômetro", "Horizonte artificial", "Indicador de curva"], "O anemômetro usa pitot e estática. Os giroscópicos não dependem de pressão do ar externo."],
      ["O ajuste que faz o altímetro marcar a elevação do aeródromo no solo é o:", "QNH", ["QNE", "QFE", "QRA"], "Com QNH, a altitude é referida ao nível do mar. O QFE faria marcar zero."],
      ["Os níveis de voo usam qual ajuste?", "1013,2 hPa (QNE)", ["O QNH local", "O QFE", "Nenhum ajuste"], "Acima da altitude de transição, todos usam a mesma referência padrão."],
    ] },
    { id: "met", ic: "⛅", t: "Meteorologia básica", min: 6, s: [
      ["Pressão, vento e frentes", "<p>O vento sopra das altas para as baixas pressões, desviado pela rotação da Terra. No <b>Hemisfério Sul</b>, ele gira em <b>sentido horário</b> em torno de uma baixa.</p><p>Uma <b>frente fria</b> costuma trazer nuvens cumuliformes, rajadas, queda de temperatura e melhora do tempo depois que passa.</p>"],
      ["Nuvens e perigos", "<ul><li><b>Cumuliformes</b> (cumulus, cumulonimbus): atmosfera instável, turbulência.</li><li><b>Estratiformes:</b> atmosfera estável, tempo mais uniforme, teto baixo.</li><li><b>Cumulonimbus:</b> trovoada, granizo, cisalhamento. Mantenha-se longe.</li><li><b>Nevoeiro:</b> aumenta o risco quando a temperatura e o ponto de orvalho ficam muito próximos.</li></ul>"],
      ["Lendo um METAR", "<p><code>SBGR 131800Z 09008KT 9999 FEW030 BKN100 27/18 Q1015=</code></p><ul><li><b>SBGR:</b> aeródromo. <b>131800Z:</b> dia 13, 18:00 UTC.</li><li><b>09008KT:</b> vento de 090° a 8 kt. <b>9999:</b> visibilidade de 10 km ou mais.</li><li><b>FEW030 BKN100:</b> poucas nuvens a 3.000 ft e nuvens quebradas (5 a 7 oitavos) a 10.000 ft.</li><li><b>27/18:</b> temperatura e ponto de orvalho. <b>Q1015:</b> QNH em hPa.</li></ul><p>Use a aba METAR e TAF e o Hangar para decodificar os seus.</p>"],
    ], r: "Instabilidade traz cumuliformes e rajadas; temperatura e ponto de orvalho próximos pedem atenção ao nevoeiro.", q: [
      ["No Hemisfério Sul, o vento gira em torno de uma baixa pressão no sentido:", "Horário", ["Anti-horário", "Não gira", "Depende da hora do dia"], "No Hemisfério Norte é o contrário (anti-horário)."],
      ["Quando temperatura e ponto de orvalho ficam muito próximos, aumenta o risco de:", "Nevoeiro", ["Turbulência de ar claro", "Ventos fortes", "Granizo"], "O ar está perto da saturação, e a umidade condensa."],
      ["BKN, no METAR, indica cobertura de:", "5 a 7 oitavos", ["1 a 2 oitavos", "3 a 4 oitavos", "8 oitavos"], "FEW 1–2, SCT 3–4, BKN 5–7, OVC 8."],
    ] },
    { id: "nav", ic: "🗺️", t: "Navegação básica", min: 6, s: [
      ["Unidades", "<p>Uma <b>milha náutica (NM)</b> = 1.852 m = 1 minuto de arco de latitude. Um <b>nó (kt)</b> é uma NM por hora. Portanto, 1° de latitude = 60 NM.</p><p><b>Tempo = distância ÷ velocidade no solo.</b> Ex.: 90 NM a 120 kt de GS = 45 minutos.</p>"],
      ["Rumos, vento e deriva", "<p>O vento empurra o avião. A diferença entre a proa e a rota percorrida é a <b>deriva</b>; a velocidade em relação ao solo é a <b>GS</b>, diferente da velocidade no ar (TAS). Vento de cauda aumenta a GS; vento de proa diminui.</p><p><b>Verdadeiro → magnético:</b> declinação Oeste soma, Leste subtrai. Ex.: 090° verdadeiro com 20°W vira 110° magnético.</p>"],
      ["Regra 1 em 60", "<p>Um erro de 1° de rumo leva a cerca de <b>1 NM de desvio a cada 60 NM</b> voadas. Serve para corrigir a rota no ar: se você está 3 NM fora depois de 30 NM, o erro é cerca de 6°.</p>"],
      ["Auxílios", "<ul><li><b>VOR:</b> informa azimute (radiais) em VHF.</li><li><b>DME:</b> distância oblíqua até a estação.</li><li><b>NDB:</b> radiofarol não direcional.</li><li><b>GPS:</b> posição por satélite (mínimo de 4 para posição 3D).</li></ul>"],
    ], r: "Tempo = distância ÷ GS. O vento muda a GS e causa deriva; a regra 1 em 60 ajuda a corrigir.", q: [
      ["Com GS de 90 kt, quanto tempo leva uma perna de 45 NM?", "30 minutos", ["20 minutos", "45 minutos", "50 minutos"], "45 ÷ 90 = 0,5 h."],
      ["Rumo verdadeiro 090° com declinação de 20°W corresponde a qual rumo magnético?", "110°", ["070°", "090°", "290°"], "Declinação Oeste soma ao converter de verdadeiro para magnético."],
      ["Pela regra 1 em 60, um erro de 2° depois de 30 NM equivale a cerca de:", "1 NM", ["2 NM", "0,25 NM", "6 NM"], "1° a 60 NM = 1 NM; 2° a 30 NM = 1 NM."],
    ] },
    { id: "regras", ic: "📜", t: "Regras do ar e espaço aéreo", min: 6, s: [
      ["VFR e IFR", "<p><b>VFR:</b> voo por referência visual, dentro de mínimos meteorológicos (VMC). <b>IFR:</b> voo por instrumentos, exige habilitação e autorização do controle. Sem habilitação IFR, o piloto só pode voar em condições visuais.</p>"],
      ["Classes de espaço aéreo", "<p>No Brasil usam-se as classes <b>A, B, C, D, E e G</b>. A <b>classe A</b> admite só IFR. A <b>classe G</b> não é controlada: o piloto pode pedir serviço de informação de voo, mas não precisa de autorização para entrar. As demais variam o nível de separação e de contato exigido.</p><p>Outros espaços: <b>CTR</b> (zona de controle de aeródromo), <b>TMA</b> (área terminal) e áreas proibidas, restritas e perigosas.</p>"],
      ["Prioridades", "<ul><li><b>Convergência:</b> quem vê a outra aeronave à sua <b>direita</b> cede passagem.</li><li><b>Proa com proa:</b> cada uma desvia para a <b>direita</b>.</li><li><b>Ultrapassagem:</b> pela <b>direita</b>.</li><li><b>Pouso:</b> tem preferência quem está em nível mais baixo, sem abusar disso.</li></ul><p>Aeronaves em emergência têm prioridade.</p>"],
    ], r: "Classe G é livre de autorização; na dúvida de prioridade, desvie para a direita.", q: [
      ["Na Classe A, quais voos são permitidos?", "Somente IFR", ["Somente VFR", "VFR e IFR sem restrição", "Nenhum"], "Todos os voos em classe A são IFR, controlados e separados."],
      ["Duas aeronaves em rota de colisão, de frente. O que cada uma faz?", "Desvia para a direita", ["Desvia para a esquerda", "Sobe", "Reduz a potência"], "Regra comum a todos os pilotos, para evitar que ambos desviem para o mesmo lado."],
      ["Na ultrapassagem, a aeronave que ultrapassa passa pelo lado:", "Direito", ["Esquerdo", "De cima", "Tanto faz"], "Assim a ultrapassada mantém a outra em seu campo de visão, à esquerda."],
    ] },
    { id: "radio", ic: "📻", t: "Rádio e fraseologia", min: 5, s: [
      ["Como falar", "<p>Fale devagar, claro e curto. Use o <b>alfabeto fonético</b> (Alfa, Bravo, Charlie…) e a ordem: <b>quem você chama, quem é você, onde está e o que quer</b>. Escute antes de transmitir.</p>"],
      ["Cotejamento (readback)", "<p>O piloto repete as partes críticas da autorização: <b>pista, altitude, proa, frequência, código de transponder, ajuste do altímetro e autorizações de táxi, decolagem e pouso</b>. “Alinhe e mantenha” <b>não</b> autoriza a decolagem.</p>"],
      ["Emergência", "<ul><li><b>MAYDAY</b> (três vezes): perigo grave e iminente.</li><li><b>PAN PAN</b> (três vezes): urgência, sem perigo grave e iminente.</li><li>Frequência internacional de emergência: <b>121,5 MHz</b>. Transponder: <b>7700</b> (emergência) e <b>7600</b> (falha de rádio).</li></ul><p>Treine nas abas de Fraseologia (inglês, português e espanhol) e no Treino por voz.</p>"],
    ], r: "Fale curto, repita o que é crítico e saiba quando usar MAYDAY e PAN PAN.", q: [
      ["“Alinhe e mantenha” (line up and wait) significa:", "Entre na pista e espere, sem decolar", ["Decole agora", "Pouse na pista", "Táxi para o pátio"], "A decolagem só é autorizada com “cleared for takeoff” ou o equivalente em português."],
      ["PAN PAN é usado para:", "Urgência, sem perigo grave e iminente", ["Perigo grave e iminente", "Cancelar o plano de voo", "Pedir informação de tempo"], "Perigo grave e iminente é MAYDAY."],
      ["Qual é a frequência internacional de emergência em VHF?", "121,5 MHz", ["118,0 MHz", "123,45 MHz", "127,0 MHz"], "É monitorada para socorro aeronáutico."],
    ] },
    { id: "fh", ic: "🧠", t: "Fatores humanos", min: 5, s: [
      ["Você é parte do sistema", "<p>A maioria dos acidentes tem fator humano. Antes de voar, use o <b>IMSAFE</b>: <b>I</b>llness (doença), <b>M</b>edication (medicação), <b>S</b>tress, <b>A</b>lcohol, <b>F</b>atigue e <b>E</b>ating/Emotion (alimentação e emoção). Se algum item falha, não voe.</p>"],
      ["Fisiologia", "<ul><li><b>Hipóxia:</b> falta de oxigênio. Sintomas: julgamento prejudicado, euforia, visão afetada, confusão. Perigosa por ser difícil de perceber.</li><li><b>Hiperventilação:</b> tontura e formigamento. Respire mais devagar.</li><li><b>Monóxido de carbono:</b> pode vazar do sistema de escapamento e aquecimento. Cabine com cheiro estranho ou dor de cabeça pedem ação imediata.</li></ul>"],
      ["Ilusões e decisões", "<p>Ao perder a referência visual (nuvem ou escuridão), o ouvido interno engana: <b>confie nos instrumentos</b>. Cuidado com a pressão para chegar (“get-there-itis”). <b>CRM</b> é usar todos os recursos disponíveis: checklists, passageiros, controle, o outro piloto.</p>"],
    ], r: "Se algum item do IMSAFE falha, não voe. Em desorientação, confie nos instrumentos.", q: [
      ["O que significa o “I” de IMSAFE?", "Doença (illness)", ["Instrução", "Instrumentos", "Imprudência"], "IMSAFE: Illness, Medication, Stress, Alcohol, Fatigue, Eating/Emotion."],
      ["Qual é um sinal típico de hipóxia?", "Julgamento prejudicado, com sensação de euforia", ["Fome forte", "Frio intenso", "Melhora da visão"], "Por isso é perigosa: a pessoa não percebe que está piorando."],
      ["Ao perder a referência visual, o piloto deve confiar:", "Nos instrumentos", ["Nas sensações do corpo", "Na memória", "No ouvido interno"], "O sistema vestibular gera ilusões que não correspondem à realidade."],
    ] },
    { id: "peso", ic: "⚖️", t: "Peso, balanceamento e desempenho", min: 6, s: [
      ["Peso e centro de gravidade", "<p>Cada aeronave tem um <b>peso máximo de decolagem</b> e uma faixa de <b>centro de gravidade (CG)</b> permitida. O <b>momento</b> é peso × braço (distância até um ponto de referência). O CG é a <b>soma dos momentos dividida pelo peso total</b>.</p>"],
      ["Efeitos do CG", "<ul><li><b>CG à frente:</b> mais estável, mas pesado de nariz, exige mais profundor e aumenta a velocidade de estol.</li><li><b>CG atrás do limite traseiro:</b> instável, difícil de recuperar de um estol. Perigoso.</li></ul><p>Sempre use o manual da aeronave: cada uma tem seus braços e limites.</p>"],
      ["Altitude-densidade", "<p>Calor, altitude elevada e umidade diminuem a densidade do ar. Resultado: <b>pista de decolagem mais longa</b>, subida mais lenta e menos potência. Em dias quentes e aeródromos altos, calcule o desempenho com cuidado.</p>"],
    ], r: "CG = soma dos momentos ÷ peso total. Quente, alto e úmido pioram o desempenho.", q: [
      ["Como se calcula a posição do CG?", "Soma dos momentos dividida pelo peso total", ["Peso total dividido pelo número de ocupantes", "Soma dos pesos multiplicada pela velocidade", "Pelo consumo de combustível"], "Momento = peso × braço."],
      ["Com altitude-densidade elevada, a distância de decolagem tende a:", "Aumentar", ["Diminuir", "Não mudar", "Depender só do vento"], "O ar menos denso reduz sustentação e potência."],
      ["CG além do limite traseiro deixa a aeronave:", "Instável", ["Mais estável", "Mais econômica", "Mais lenta, sem outros efeitos"], "A recuperação de estol pode ser difícil ou impossível."],
    ] },
  ];
  let feitas = ler("asas.aulas.feitas", {});

  function lista() {
    const n = Object.keys(feitas).length;
    root.innerHTML = `<div class="fr-topo"><div class="fr-stats"><span><b>${n}</b>/${AULAS.length} aulas concluídas</span></div></div>
      <div class="au-grade">${AULAS.map((a) => `<button class="au-card${feitas[a.id] != null ? " feita" : ""}" data-id="${a.id}"><span class="au-ic">${a.ic}</span><b>${esc(a.t)}</b><small>${a.min} min · mini-quiz de 3 questões</small>${feitas[a.id] != null ? `<em>✅ ${feitas[a.id]}/3</em>` : ""}</button>`).join("")}</div>
      <p class="aviso">Conteúdo didático e simplificado, em linguagem comum. Não substitui o manual de voo da aeronave, os regulamentos vigentes nem o instrutor.</p>`;
    root.querySelectorAll("[data-id]").forEach((b) => b.onclick = () => aula(b.dataset.id));
  }

  function aula(id) {
    const a = AULAS.find((x) => x.id === id); let i = AULAS.indexOf(a);
    root.innerHTML = `<button class="btn-peq" id="au-voltar">← Todas as aulas</button>
      <article class="au-corpo"><h4>${a.ic} ${esc(a.t)}</h4><p class="legenda">Leitura de cerca de ${a.min} minutos</p>
      ${a.s.map(([t, h]) => `<section><h5>${esc(t)}</h5>${h}</section>`).join("")}
      <div class="tr-exp ok"><b>Em uma frase:</b> ${esc(a.r)}</div></article>
      <h4 class="subtitulo-painel">Mini-quiz</h4><div id="au-quiz"></div>
      <div class="sm-nav">${i > 0 ? `<button class="btn-peq" id="au-ant">← ${esc(AULAS[i - 1].t)}</button>` : "<span></span>"}${i < AULAS.length - 1 ? `<button class="btn-peq" id="au-prox">${esc(AULAS[i + 1].t)} →</button>` : "<span></span>"}</div>`;
    root.querySelector("#au-voltar").onclick = lista;
    const an = root.querySelector("#au-ant"), pr = root.querySelector("#au-prox");
    if (an) an.onclick = () => aula(AULAS[i - 1].id); if (pr) pr.onclick = () => aula(AULAS[i + 1].id);
    quiz(a); window.scrollTo({ top: 0 });
  }

  function quiz(a) {
    const el = root.querySelector("#au-quiz"); let k = 0, ac = 0;
    const qs = a.q.map(([p, c, x, e]) => ({ p, c, e, o: emb([c, ...x]) }));
    const mostra = () => {
      if (k >= qs.length) { feitas[a.id] = Math.max(feitas[a.id] || 0, ac); guardar("asas.aulas.feitas", feitas); el.innerHTML = `<div class="fr-fim"><b>Você acertou ${ac} de ${qs.length}.</b> ${ac === qs.length ? "Aula dominada! 🎉" : "Releia os trechos das questões que errou e tente de novo."}<br><button class="btn-peq" id="au-de-novo">Refazer o quiz</button></div>`; el.querySelector("#au-de-novo").onclick = () => quiz(a); return; }
      const q = qs[k];
      el.innerHTML = `<div class="fr-prog">Questão ${k + 1}/${qs.length}</div><p class="fr-enun"><b>${esc(q.p)}</b></p><div class="fr-ops col">${q.o.map((t, j) => `<button class="fr-op" data-j="${j}">${esc(t)}</button>`).join("")}</div><div class="fr-fb"></div>`;
      el.querySelectorAll("[data-j]").forEach((b) => b.onclick = () => {
        const ok = q.o[+b.dataset.j] === q.c; if (ok) ac++;
        el.querySelectorAll("[data-j]").forEach((x) => { x.disabled = true; if (q.o[+x.dataset.j] === q.c) x.classList.add("ok"); else if (x === b) x.classList.add("no"); });
        el.querySelector(".fr-fb").innerHTML = `<div class="tr-exp ${ok ? "ok" : "no"}"><b>${ok ? "✅ Correto." : "❌ Não é essa."}</b> ${esc(q.e)}</div><button class="btn-peq" id="au-n">${k + 1 < qs.length ? "Próxima" : "Ver resultado"}</button>`;
        el.querySelector("#au-n").onclick = () => { k++; mostra(); };
      });
    };
    mostra();
  }
  lista();
})();
