// ==========================================================
// Banco de questões de treino, parte 2 (autorais, NÃO são questões oficiais de prova)
// Acrescenta no final de window.QUESTOES (os ids antigos não mudam).
// Formato: [area, enunciado, correta, [errada1, errada2, errada3], explicação]
// ==========================================================
(function () {
  const novas = [
    // ---- Regulamentos ----
    ["reg", "O que significa a sigla CMA?", "Certificado Médico Aeronáutico", ["Controle de Manutenção Aeronáutica", "Carta de Mapeamento Aéreo", "Certificado de Matrícula Aeronáutica"], "O CMA atesta a aptidão física e mental para exercer as funções a bordo. É regulado pelo RBAC 67."],
    ["reg", "Qual é a idade mínima para obter a licença de Piloto Privado de avião (PPA)?", "18 anos", ["16 anos", "17 anos", "21 anos"], "O RBAC 61 exige 18 anos para a licença de Piloto Privado. Confirme no regulamento vigente, pois as regras podem mudar."],
    ["reg", "A sigla VFR significa:", "Regras de voo visual", ["Velocidade de voo regulamentada", "Voo por faixa de rádio", "Voo fora de rota"], "VFR (Visual Flight Rules): o piloto se orienta e se mantém separado de obstáculos e tráfego pela referência visual externa, dentro de mínimos meteorológicos."],
    ["reg", "A sigla IFR significa:", "Regras de voo por instrumentos", ["Inspeção de voo regular", "Informação de frequência de rádio", "Intervalo de voo restrito"], "IFR (Instrument Flight Rules): o voo é conduzido por referência aos instrumentos e com autorização do controle de tráfego aéreo."],
    ["reg", "O código transponder 7500 indica:", "Interferência ilícita (sequestro)", ["Emergência geral", "Falha de comunicação", "Voo VFR"], "7500 = interferência ilícita. 7700 = emergência. 7600 = falha de rádio."],
    ["reg", "A mensagem PAN PAN (dita três vezes) é usada para:", "Urgência, sem perigo grave e iminente", ["Perigo grave e iminente", "Pedir autorização de táxi", "Cancelar um plano de voo"], "PAN PAN comunica urgência, isto é, uma situação que preocupa a segurança mas ainda não é de perigo grave e iminente. Nesse caso usa-se MAYDAY."],
    ["reg", "Entre duas aeronaves em aproximação para pouso, tem preferência a que:", "Está em nível mais baixo", ["Está em nível mais alto", "É maior", "Chegou primeiro ao aeródromo, esteja no nível que estiver"], "Regra das regras do ar: a aeronave em nível mais baixo tem preferência, mas ela não pode se aproveitar disso para ultrapassar quem está na final."],
    ["reg", "Ao ultrapassar outra aeronave em voo, a aeronave que ultrapassa deve:", "Alterar o rumo para a direita e passar à direita", ["Alterar o rumo para a esquerda", "Passar por baixo", "Manter o rumo e a altitude"], "A ultrapassagem é feita pela direita, mantendo a aeronave ultrapassada à sua esquerda, até estar bem livre."],
    ["reg", "Qual é a cor da luz de navegação da asa esquerda?", "Vermelha", ["Verde", "Branca", "Amarela"], "Esquerda vermelha, direita verde, cauda branca."],
    ["reg", "O DECEA é:", "O órgão do Comando da Aeronáutica que controla o espaço aéreo brasileiro", ["A agência que regula as companhias aéreas", "A empresa que administra os aeroportos", "O órgão que investiga acidentes"], "O Departamento de Controle do Espaço Aéreo (DECEA) é responsável pelo controle do espaço aéreo. A ANAC regula a aviação civil; o CENIPA investiga e previne acidentes."],
    ["reg", "A NAV Brasil é:", "Empresa pública federal prestadora de serviços de navegação aérea", ["Agência reguladora da aviação", "Companhia aérea estatal", "Fabricante de aeronaves"], "A NAV Brasil presta serviços de navegação aérea em aeródromos, como torre e aproximação, seguindo as normas do DECEA."],
    ["reg", "O que um piloto deve fazer ao ouvir uma instrução do controle que considera insegura?", "Informar que não pode cumprir e dizer o motivo", ["Cumprir mesmo assim, porque a responsabilidade é do controlador", "Ignorar a instrução e continuar sem avisar", "Desligar o rádio"], "O comandante é responsável pela segurança. A fraseologia “UNABLE” (impossível cumprir) existe justamente para isso."],

    // ---- Teoria de voo ----
    ["voo", "O ângulo de ataque é o ângulo entre:", "A corda da asa e o vento relativo", ["A corda da asa e o horizonte", "O eixo do avião e o solo", "O vento e o solo"], "Não confunda com atitude de arfagem. O estol depende do ângulo de ataque, não da atitude."],
    ["voo", "No anemômetro, o arco verde indica:", "A faixa normal de operação", ["A faixa de operação com flaps", "A velocidade nunca excedida", "A faixa de ar calmo apenas"], "O arco verde vai de Vs1 a Vno. O branco é a faixa dos flaps; o amarelo, cautela; a linha vermelha, Vne."],
    ["voo", "No anemômetro, o arco branco indica:", "A faixa de operação com flaps estendidos", ["A faixa normal de operação", "A faixa de cautela", "A velocidade de melhor planeio"], "O arco branco vai de Vso até Vfe (velocidade máxima com flaps estendidos)."],
    ["voo", "A linha radial vermelha do anemômetro marca:", "A velocidade que nunca deve ser excedida (Vne)", ["A velocidade de estol", "A velocidade de cruzeiro", "A velocidade de melhor razão de subida"], "Vne: nunca exceder. A faixa amarela, até a Vne, só deve ser usada em ar calmo."],
    ["voo", "Dobrando a velocidade, a sustentação, mantidos os demais fatores, fica:", "Quatro vezes maior", ["Duas vezes maior", "Igual", "Oito vezes maior"], "A sustentação é proporcional ao quadrado da velocidade."],
    ["voo", "Qual é o fator de carga em uma curva nivelada com 45° de inclinação?", "Cerca de 1,4 g", ["1,0 g", "2,0 g", "0,7 g"], "Fator de carga = 1 / cos(inclinação). Para 45°, resulta em aproximadamente 1,41 g."],
    ["voo", "Para manter a altitude em uma curva nivelada, o piloto deve:", "Aumentar a sustentação (puxar o profundor e, se preciso, potência)", ["Reduzir a potência", "Baixar o nariz", "Não precisa fazer nada"], "Na curva, parte da sustentação vira força centrípeta; é preciso aumentar a sustentação total para manter o nível."],
    ["voo", "O leme de direção comanda o movimento em torno do eixo:", "Vertical (guinada)", ["Longitudinal (rolamento)", "Lateral (arfagem)", "Transversal ao vento"], "Leme: guinada. Aileron: rolamento. Profundor: arfagem."],
    ["voo", "Na recuperação de um parafuso (spin), o leme deve ser aplicado:", "Contra o sentido da rotação", ["No sentido da rotação", "Neutro", "Totalmente travado a favor"], "Sequência clássica: potência reduzida, ailerons neutros, leme contrário à rotação, profundor à frente para quebrar o estol. Siga sempre o manual da aeronave."],
    ["voo", "O compensador (trim) serve para:", "Aliviar a força que o piloto faz no comando", ["Aumentar a velocidade máxima", "Substituir o profundor", "Reduzir o consumo"], "O trim ajusta a posição de equilíbrio da superfície, reduzindo a força no manche."],

    // ---- Sistemas e motores ----
    ["sis", "O indicador de atitude (horizonte artificial) mostra:", "Inclinação (rolamento) e arfagem da aeronave", ["Apenas a proa", "A velocidade vertical", "A altitude"], "É um instrumento giroscópico que dá a atitude em relação ao horizonte."],
    ["sis", "O indicador de curva e glissada serve para mostrar:", "A taxa de curva e se a curva está coordenada", ["A altitude", "A velocidade no ar", "A temperatura do óleo"], "A bolinha indica glissada ou derrapagem; o ponteiro, a taxa de curva."],
    ["sis", "Quais são os quatro tempos de um motor a pistão?", "Admissão, compressão, combustão (expansão) e escape", ["Ignição, admissão, escape e arrefecimento", "Compressão, injeção, lubrificação e escape", "Admissão, escape, partida e parada"], "Cada ciclo completo usa duas voltas do virabrequim."],
    ["sis", "Uma mistura excessivamente pobre tende a:", "Superaquecer o motor", ["Esfriar o motor", "Aumentar a potência sem riscos", "Não ter efeito"], "Mistura pobre queima mais quente e pode causar detonação e danos."],
    ["sis", "Por que se drena uma amostra de combustível no pré-voo?", "Para detectar água e sujeira", ["Para reduzir o peso", "Para aquecer o tanque", "Para medir a octanagem"], "Água no combustível pode parar o motor. Faça a amostra em todos os pontos de dreno."],

    // ---- Meteorologia ----
    ["met", "Um vento de 270° vem de qual direção?", "Do oeste", ["Do leste", "Do norte", "Do sul"], "A direção do vento é sempre de onde ele sopra: 090 leste, 180 sul, 270 oeste, 360 norte."],
    ["met", "No METAR, CAVOK significa, de forma resumida:", "Visibilidade boa, sem nuvens significativas e sem fenômenos relevantes", ["Visibilidade inferior a 1 km", "Teto baixo", "Presença de trovoadas"], "CAVOK substitui visibilidade, tempo presente e nuvens quando as três condições são boas (visibilidade de 10 km ou mais, sem nuvens abaixo do limite e sem tempo significativo)."],
    ["met", "No METAR, o grupo 09015G25KT indica:", "Vento de 090° a 15 kt, com rajadas de 25 kt", ["Vento de 150° a 25 kt", "Vento de 090° a 25 kt constante", "Vento de 015° a 90 kt"], "Os três primeiros dígitos são a direção; os dois seguintes, a velocidade; G (gust) marca a rajada."],
    ["met", "Qual código do METAR indica trovoada?", "TS", ["FG", "RA", "BR"], "TS = trovoada; FG = nevoeiro; RA = chuva; BR = névoa úmida."],
    ["met", "No METAR, Q1013 indica:", "O QNH, em hectopascais", ["A temperatura", "A altitude de cruzeiro", "A visibilidade"], "Q seguido de quatro dígitos é o ajuste do altímetro (QNH) em hPa."],
    ["met", "A brisa marítima, durante o dia, sopra:", "Do mar para a terra", ["Da terra para o mar", "Sempre de oeste", "Só em dias nublados"], "A terra aquece mais rápido, o ar sobe e o ar do mar entra para ocupar o lugar."],
    ["met", "Em uma inversão térmica, a temperatura:", "Aumenta com a altitude, em certa camada", ["Diminui mais rápido com a altitude", "É constante em toda a atmosfera", "Não é medida"], "A inversão é estável e costuma reter neblina e fumaça perto do solo."],
    ["met", "A pressão atmosférica diminui, perto do nível do mar, cerca de 1 hPa a cada:", "30 ft de subida", ["300 ft de subida", "3 ft de subida", "3.000 ft de subida"], "Regra prática usada em navegação: aproximadamente 1 hPa por 27 a 30 ft perto do nível do mar."],

    // ---- Navegação ----
    ["nav", "Um grau de latitude equivale a quantas milhas náuticas?", "60 NM", ["30 NM", "100 NM", "10 NM"], "Um minuto de arco = 1 NM, e um grau tem 60 minutos."],
    ["nav", "Um erro de 1° de rumo, após 60 NM, afasta a aeronave da rota em cerca de:", "1 NM", ["6 NM", "10 NM", "0,1 NM"], "É a regra do “1 em 60”: 1° de erro gera cerca de 1 NM de desvio a cada 60 NM."],
    ["nav", "Com TAS de 100 kt e vento de cauda de 20 kt, a velocidade no solo (GS) é de aproximadamente:", "120 kt", ["80 kt", "100 kt", "140 kt"], "Vento de cauda soma, vento de proa subtrai."],
    ["nav", "Você tem 90 L, consome 30 L/h e quer manter reserva de 45 min (22,5 L). Qual é a autonomia utilizável?", "2 h 15 min", ["3 h", "2 h 45 min", "1 h 30 min"], "Utilizável = 90 − 22,5 = 67,5 L; 67,5 ÷ 30 = 2,25 h. As reservas mínimas oficiais dependem do tipo de voo: confira no regulamento."],
    ["nav", "O que é um VOR?", "Auxílio de rádio em VHF que fornece informação de azimute", ["Um radar meteorológico", "Um sistema de pouso por satélite", "Um tipo de altímetro"], "O VOR (rádio-farol onidirecional em VHF) permite voar radiais para a estação ou a partir dela."],
    ["nav", "O DME informa:", "A distância oblíqua até a estação", ["A direção magnética", "A altitude de pressão", "A velocidade vertical"], "É distância em linha reta entre o avião e a estação, por isso chamada de oblíqua (slant range)."],
    ["nav", "Quantos satélites são necessários, no mínimo, para uma posição 3D por GPS?", "4", ["2", "3", "6"], "Três dão posição horizontal; o quarto resolve o erro do relógio e permite a altitude."],
    ["nav", "Uma decolagem às 14:00 UTC corresponde a que horário em Brasília (UTC−3)?", "11:00", ["17:00", "14:00", "12:00"], "UTC − 3 horas. Em aviação, os horários dos METAR, TAF e NOTAM são em UTC."],

    // ---- Fatores humanos ----
    ["fh", "Ao perder a referência visual (nuvem ou escuridão), o piloto deve confiar:", "Nos instrumentos", ["Nas sensações do corpo", "Nos ouvidos", "Na memória do trajeto"], "O ouvido interno engana. Em desorientação espacial, os instrumentos mandam."],
    ["fh", "Sintomas como tontura, formigamento e respiração acelerada sugerem:", "Hiperventilação", ["Excesso de oxigênio no sangue", "Vertigem por frio", "Hipoglicemia só"], "Reduzir o ritmo da respiração e falar em voz alta ajuda a normalizar. Pode ser confundida com hipóxia, por isso confira a altitude e o oxigênio."],
    ["fh", "Consciência situacional é:", "Perceber o que ocorre ao redor, entender o que significa e prever o que vem", ["Conhecer apenas as regras", "Saber de memória o manual", "Voar sempre no piloto automático"], "Perder a consciência situacional é causa comum de incidentes."],

    // ---- Português ----
    ["por", "Assinale a palavra escrita corretamente:", "Exceção", ["Excessão", "Esceção", "Eceção"], "Exceção vem de “exceto”: grafa-se com ç."],
    ["por", "Em “Os pilotos, que estavam cansados, pousaram”, a oração destacada é:", "Subordinada adjetiva explicativa", ["Subordinada adjetiva restritiva", "Subordinada substantiva", "Coordenada aditiva"], "Entre vírgulas, ela só acrescenta uma informação sobre todos os pilotos. Sem vírgulas, seria restritiva."],
    ["por", "Assinale a frase correta quanto ao verbo haver:", "Haverá vagas para pilotos.", ["Haverão vagas para pilotos.", "Houveram vagas para pilotos.", "Haveriam vagas para pilotos."], "“Haver” no sentido de existir é impessoal: fica no singular."],
    ["por", "O sinônimo mais próximo de “profícuo” é:", "Proveitoso", ["Inútil", "Demorado", "Perigoso"], "Profícuo = que dá bons resultados, útil."],

    // ---- Raciocínio lógico ----
    ["rl", "Quantos anagramas tem a palavra AVIÃO?", "120", ["60", "24", "720"], "São 5 letras diferentes (Ã é diferente de A): 5! = 120."],
    ["rl", "Quanto é 20% de 50% de 400?", "40", ["20", "80", "100"], "50% de 400 = 200; 20% de 200 = 40."],
    ["rl", "Três pilotos fazem 12 voos em certo período. No mesmo ritmo, cinco pilotos fazem:", "20 voos", ["15 voos", "18 voos", "24 voos"], "Cada piloto faz 4 voos; 5 × 4 = 20."],
    ["rl", "A mediana do conjunto 3, 9, 1, 7, 5 é:", "5", ["7", "3", "9"], "Ordenando: 1, 3, 5, 7, 9. O valor central é 5."],

    // ---- Inglês ----
    ["ing", "“Hold short” significa:", "Pare antes do ponto indicado", ["Siga em frente", "Decole imediatamente", "Reduza a velocidade"], "“Hold short of runway 27” = parar antes da pista 27. Deve ser repetido na resposta."],
    ["ing", "“Unable” no rádio significa:", "Não posso cumprir", ["Estou pronto", "Repita", "Aguarde"], "Use “Unable” para recusar uma instrução e informe o motivo."],
    ["ing", "“Runway” é:", "Pista de pouso e decolagem", ["Pátio", "Torre", "Hangar"], "Taxiway é a pista de táxi; apron, o pátio."],
    ["ing", "O que é “visibility”?", "A maior distância em que se reconhecem objetos", ["A altura da base das nuvens", "A velocidade do vento", "A pressão ao nível do mar"], "Visibility é a distância horizontal que se enxerga; ceiling é a altura da camada de nuvens."],

    // ---- Informática ----
    ["inf", "O que é um backup?", "Uma cópia de segurança dos dados", ["Um antivírus", "Um tipo de rede", "Um programa de edição de texto"], "O ideal é guardar cópias em locais diferentes, por exemplo no computador e na nuvem."],
    ["inf", "Qual é a extensão comum de uma planilha do Excel atual?", ".xlsx", [".docx", ".pptx", ".pdf"], ".xlsx é planilha; .docx, texto; .pptx, apresentação."],
    ["inf", "A autenticação em dois fatores:", "Exige duas provas de identidade, como senha e código", ["Usa duas senhas iguais", "Dobra a velocidade da internet", "É um tipo de vírus"], "Mesmo que a senha vaze, o segundo fator impede o acesso."],

    // ---- Legislação ----
    ["leg", "Pela Constituição, a validade de um concurso público pode ser de até:", "2 anos, prorrogável uma vez por igual período", ["6 meses, sem prorrogação", "5 anos, prorrogável duas vezes", "1 ano, sem prorrogação"], "Art. 37, III, da Constituição Federal."],
    ["leg", "O princípio da publicidade, na administração pública, exige:", "Transparência e divulgação dos atos", ["Que todos os atos sejam sigilosos", "Que só o chefe conheça os atos", "Propaganda pessoal do gestor"], "A publicidade permite o controle dos atos pela sociedade. O sigilo é exceção prevista em lei."],
    ["leg", "Segundo a Constituição, compete à União explorar, diretamente ou por autorização, concessão ou permissão:", "A navegação aérea, aeroespacial e a infraestrutura aeroportuária", ["Apenas os aeroportos regionais", "Somente o transporte rodoviário", "O serviço postal dos estados"], "Art. 21, XII, c, da Constituição Federal."],
  ];
  if (window.QUESTOES) novas.forEach((q) => window.QUESTOES.push(q));
})();
