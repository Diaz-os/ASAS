// ==========================================================
// Treinador de fraseologia: três áreas separadas (Inglês OACI, Português-BR, Español)
// Fontes: MCA 100-16 (DECEA), manual de fraseologia do Aeroclube do RS, guia ESUFA (Colombia, base OACI Doc 4444).
// ==========================================================
(function () {
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const sorteia = (a) => a[Math.floor(Math.random() * a.length)];
  const embaralha = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const norm = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

  const ALFA = [["A", "Alfa", "AL-fa"], ["B", "Bravo", "BRA-vo"], ["C", "Charlie", "TCHAR-li"], ["D", "Delta", "DEL-ta"], ["E", "Echo", "É-co"], ["F", "Foxtrot", "FOCS-trot"], ["G", "Golf", "GOLF"], ["H", "Hotel", "ro-TEL"], ["I", "India", "IN-di-a"], ["J", "Juliett", "DJU-li-ÉT"], ["K", "Kilo", "KI-lo"], ["L", "Lima", "LI-ma"], ["M", "Mike", "MAIK"], ["N", "November", "no-VEM-ber"], ["O", "Oscar", "OS-car"], ["P", "Papa", "pa-PA"], ["Q", "Quebec", "ke-BEC"], ["R", "Romeo", "RO-mi-o"], ["S", "Sierra", "si-ÉR-ra"], ["T", "Tango", "TAN-go"], ["U", "Uniform", "IU-ni-form"], ["V", "Victor", "VIC-tor"], ["W", "Whiskey", "UÍS-qui"], ["X", "X-ray", "ECS-rei"], ["Y", "Yankee", "IAN-qui"], ["Z", "Zulu", "ZU-lu"]];

  // ================= PACOTES DE IDIOMA =================
  const EN = {
    id: "en", lang: "en-US", bandeira: "🇬🇧", nome: "Inglês (OACI)",
    NUM: { 0: "zero", 1: "one", 2: "two", 3: "three", 4: "four", 5: "five", 6: "six", 7: "seven", 8: "eight", 9: "niner" },
    dec: "decimal", matPre: ["PT", "PR", "PP", "PS", "PU"], mat: "PT-ABC", tipos: ["freq", "proa", "qnh", "sq"],
    numpron: [["0", "ZE-RO"], ["1", "WUN"], ["2", "TOO"], ["3", "TREE"], ["4", "FOW-er"], ["5", "FIFE"], ["6", "SIX"], ["7", "SEV-en"], ["8", "AIT"], ["9", "NIN-er"], [".", "DAY-SEE-MAL"], ["1000", "TOUSAND"], ["100", "HUN-dred"]],
    numNota: "Na fonia, os números são ditos <b>dígito a dígito</b>, e alguns têm pronúncia própria para não se confundirem. Exceção: milhares e centenas redondos (5 000 = “five thousand”).",
    exNum: ["<b>118,7 MHz</b> → “one one eight decimal seven”", "<b>Proa 270°</b> → “heading two seven zero”", "<b>FL 350</b> → “flight level three five zero”", "<b>5 000 ft</b> → “five thousand feet”", "<b>QNH 1013</b> → “QNH one zero one three”", "<b>Squawk 4521</b> → “squawk four five two one”"],
    q: [
      { f: "Táxi", atc: "PT-ABC, runway two seven, taxi via Alpha, hold short runway two seven.", o: ["Taxi via Alpha, hold short runway two seven, PT-ABC.", "Roger, PT-ABC.", "Taxi via Alpha, runway two seven, PT-ABC."], c: 0, e: "Instruções de “hold short” de pista exigem repetição completa (readback). Omitir o “hold short” é o erro clássico que leva a incursão em pista.", v: 1 },
      { f: "Táxi", atc: "PT-ABC, hold position.", o: ["Roger.", "Hold position, PT-ABC.", "Wilco, taxiing."], c: 1, e: "Repita a instrução e o seu prefixo. Responder só “Roger” não prova que você entendeu o que fazer.", v: 1 },
      { f: "Táxi", atc: "PT-ABC, cross runway three six, taxi via Bravo.", o: ["Cross runway three six, via Bravo, PT-ABC.", "Via Bravo, PT-ABC.", "Roger, PT-ABC."], c: 0, e: "Autorização para cruzar pista é item de readback obrigatório.", v: 1 },
      { f: "Antes da decolagem", atc: "PT-ABC, line up and wait runway three six.", o: ["Cleared for takeoff three six, PT-ABC.", "Line up and wait runway three six, PT-ABC.", "Wilco."], c: 1, e: "“Line up and wait” NÃO é autorização de decolagem. Repita e espere a autorização.", v: 1 },
      { f: "Decolagem", atc: "PT-ABC, wind two four zero at one zero knots, runway two seven, cleared for takeoff.", o: ["Roger, wind copied.", "Cleared for takeoff runway two seven, PT-ABC.", "Runway two seven, taking off, PT-ABC."], c: 1, e: "Repita a autorização e a pista. A palavra “takeoff” só deve aparecer na autorização e na sua repetição.", v: 1 },
      { f: "Decolagem", atc: "PT-ABC, QNH one zero one three.", o: ["QNH one zero one three, PT-ABC.", "QNH one zero three, PT-ABC.", "Roger, QNH, PT-ABC."], c: 0, e: "Ajuste de altímetro é item de readback obrigatório, e os dígitos têm de bater um a um.", v: 1 },
      { f: "Saída", atc: "PT-ABC, squawk four five two one.", o: ["Squawk four five two one, PT-ABC.", "Squawk four two five one, PT-ABC.", "Ident, PT-ABC."], c: 0, e: "Códigos de transponder são repetidos dígito a dígito. “Ident” é outra coisa: pressionar o botão IDENT.", v: 1 },
      { f: "Saída", atc: "PT-ABC, climb to five thousand feet.", o: ["Maintain five thousand feet, PT-ABC.", "Climb to five thousand feet, PT-ABC.", "Roger, climbing."], c: 1, e: "Níveis e altitudes são itens de readback obrigatório, com o verbo da instrução (climb).", v: 1 },
      { f: "Navegação", atc: "PT-ABC, turn left heading two one zero.", o: ["Left heading two one zero, PT-ABC.", "Turning left, PT-ABC.", "Heading one two zero, PT-ABC."], c: 0, e: "Proas e velocidades são itens de readback obrigatório.", v: 1 },
      { f: "Navegação", atc: "PT-ABC, contact Tower one one eight decimal one.", o: ["Roger.", "Contact Tower one one eight decimal one, PT-ABC.", "One one eight one, PT-ABC."], c: 1, e: "Repetir a frequência não é obrigatório, mas é boa prática e evita ir para a frequência errada.", v: 1 },
      { f: "Navegação", atc: "PT-ABC, (transmissão cortada)… report… (ruído)", o: ["Roger, PT-ABC.", "Say again, PT-ABC.", "Wilco, PT-ABC."], c: 1, e: "Nunca adivinhe. Peça repetição com “Say again”. A OACI evita “repeat” para não confundir." },
      { f: "Navegação", atc: "PT-ABC, can you accept runway one eight?  (o vento está de través acima do seu limite)", o: ["Affirm, PT-ABC.", "Unable, request runway three six, PT-ABC.", "Standby, PT-ABC."], c: 1, e: "Se não pode cumprir com segurança, diga “Unable” e proponha uma alternativa." },
      { f: "Chegada", atc: "PT-ABC, join left downwind runway two seven, report downwind.", o: ["Join left downwind runway two seven, report downwind, PT-ABC.", "Join right downwind runway two seven, PT-ABC.", "Wilco, PT-ABC."], c: 0, e: "Repita o lado do circuito e a pista: errar o lado coloca você contra o tráfego.", v: 1 },
      { f: "Pouso", atc: "PT-ABC, runway two seven, cleared to land.", o: ["Landing, PT-ABC.", "Cleared to land runway two seven, PT-ABC.", "Roger."], c: 1, e: "Autorização de pouso é item de readback obrigatório.", v: 1 },
      { f: "Pouso", atc: "PT-ABC, go around.", o: ["Going around, PT-ABC.", "Say again, PT-ABC.", "Standby, PT-ABC."], c: 0, e: "Cumpra a arremetida primeiro e informe depois. Aviar-navegar-comunicar, nessa ordem.", v: 1 },
      { f: "Emergência", atc: "Situação: falha total do motor em voo, risco imediato. Que chamada você faz?", o: ["PAN-PAN, PAN-PAN, PAN-PAN…", "MAYDAY, MAYDAY, MAYDAY…", "Request priority handling…"], c: 1, e: "MAYDAY é para perigo grave e iminente. PAN-PAN é para urgência sem perigo imediato (ex.: passageiro passando mal, combustível baixo sem risco imediato)." },
      { f: "Emergência", atc: "Situação: passageiro com mal-estar, sem risco imediato à aeronave. Que chamada?", o: ["MAYDAY, MAYDAY, MAYDAY…", "PAN-PAN, PAN-PAN, PAN-PAN…", "Nenhuma, é só seguir normalmente."], c: 1, e: "Urgência que não é perigo grave e iminente usa PAN-PAN." },
    ],
    termos: [["Affirm", "“Sim”. Resposta positiva."], ["Negative", "“Não”, “permissão negada” ou “isso não está correto”."], ["Roger", "“Recebi sua última transmissão por inteiro.” Não significa que concorda nem que vai cumprir."], ["Wilco", "“Recebi e vou cumprir” (will comply)."], ["Say again", "“Repita”. Usada quando não entendeu ou não ouviu."], ["Standby", "“Aguarde”. O controlador vai chamar você; não é autorização para nada."], ["Unable", "“Não posso cumprir”. Diga o motivo se for útil."], ["Correction", "“Errei; o que vem a seguir é a versão correta”."], ["Disregard", "“Ignore a transmissão anterior”."], ["Hold short", "Pare antes do ponto indicado (ex.: antes da pista). Exige readback."], ["Hold position", "Pare exatamente onde está."], ["Line up and wait", "Entre na pista e aguarde. NÃO é autorização de decolagem."], ["Cleared for takeoff", "Autorizado a decolar. Só o ATC diz isso."], ["Cleared to land", "Autorizado a pousar."], ["Go around", "Arremeta (abortar o pouso e subir)."], ["Squawk", "Ajuste este código no transponder."], ["Ident", "Aperte o botão IDENT do transponder para o controlador identificar você no radar."], ["Report", "Informe quando/onde algo acontecer (ex.: report downwind)."], ["Request", "Pedido do piloto ao ATC."], ["Maintain", "Continue no nível/proa/velocidade atual."], ["Expedite", "Faça isso o mais rápido que puder."], ["Read back", "“Repita o que acabei de dizer” (pedido do ATC)."], ["Mayday", "Perigo grave e iminente. Dito 3 vezes."], ["Pan-pan", "Urgência sem perigo imediato. Dito 3 vezes."], ["Over / Out", "Em comunicação VHF aeronáutica normal, “Over” e “Out” não são usados."]],
    est: ["Tower", "Ground", "Approach", "Information"],
    chamada: (e, loc, mats, sit, pis) => ({ taxi: `${loc} ${e}, ${mats}, at the apron, request taxi for local flight.`, dep: `${loc} ${e}, ${mats}, holding point runway ${pis}, ready for departure.`, pouso: `${loc} ${e}, ${mats}, ten miles west, two thousand five hundred feet, inbound for landing, information received.` }[sit]),
    chNotas: { taxi: "Chame a Ground (solo) ou a Torre, conforme a rotina do aeródromo.", dep: "Só avise que está pronto. A autorização de decolagem vem do controlador.", pouso: "“Information received” só se você ouviu o ATIS/informação do aeródromo; diga a letra se houver (ex.: “information Bravo”)." },
    aviso: "Conteúdo educativo baseado na fraseologia padrão da OACI, em inglês. No voo real, siga o que a ANAC, o DECEA e o seu instrutor determinam. O áudio usa a voz do seu navegador e pode soar diferente de um rádio real.",
  };

  const PT = {
    id: "pt", lang: "pt-BR", bandeira: "🇧🇷", nome: "Português (Brasil)",
    NUM: { 0: "zero", 1: "uno", 2: "dois", 3: "três", 4: "quatro", 5: "cinco", 6: "meia", 7: "sete", 8: "oito", 9: "nove" },
    dec: "decimal", matPre: ["PT", "PR", "PP", "PS", "PU"], mat: "PT-ABC", tipos: ["proa", "qnh", "sq", "fl"],
    numpron: [["0", "ZERO"], ["1", "UNO"], ["2", "DOIS"], ["3", "TRÊS"], ["4", "QUATRO"], ["5", "CINCO"], ["6", "MEIA"], ["7", "SETE"], ["8", "OITO"], ["9", "NOVE"], ["10", "UNO ZERO"], ["100", "UNO ZERO ZERO"], ["1 000", "MIL"]],
    numNota: "No MCA 100-16 (DECEA), os números são falados <b>dígito a dígito</b>, sem “dez” ou “cem”: 10 é “UNO ZERO” e 100 é “UNO ZERO ZERO”. O 6 é dito “MEIA” para não se confundir com “seis”/“três” no rádio. Milhares redondos usam “MIL”. Seis milhas náuticas se falam “meia dúzia de milhas”.",
    exNum: ["<b>Proa 270°</b> → “dois sete zero”", "<b>FL 040</b> → “zero quatro zero”", "<b>QNH 1013</b> → “ajuste do altímetro uno zero uno três”", "<b>Pista 06</b> → “pista zero meia”", "<b>Squawk 4521</b> → “quatro cinco dois uno”"],
    q: [
      { f: "Táxi", atc: "PT-ABC, autorizado táxi para o ponto de espera da pista 1 1, via táxi K.", o: ["PT-ABC, autorizado táxi para o ponto de espera da pista 11.", "PT-ABC, ciente.", "PT-ABC, autorizado alinhar e decolar, pista 11."], c: 0, e: "O cotejamento (readback) repete a instrução inteira. Compare com o exemplo do manual de fraseologia do Aeroclube do RS: “VBO, autorizado táxi para o ponto de espera da pista 11”.", v: 1 },
      { f: "Táxi", atc: "PT-ABC, mantenha posição fora da pista 02.", o: ["Mantenha posição fora da pista 02, PT-ABC.", "PT-ABC, alinhando pista 02.", "Negativo."], c: 0, e: "“Mantenha posição” fora da pista é o equivalente de hold short. Cotejar evita incursão em pista.", v: 1 },
      { f: "Antes da decolagem", atc: "PT-ABC, alinhe e mantenha pista 1 1.", o: ["PT-ABC, autorizada decolagem pista 11.", "PT-ABC, alinha e mantém, pista 11.", "PT-ABC, decolando."], c: 1, e: "“Alinhe e mantenha” NÃO autoriza a decolagem. Exemplo do manual do aeroclube: “VBO alinha e mantém, pista 11”.", v: 1 },
      { f: "Decolagem", atc: "PT-ABC, autorizada decolagem pista 1 1, vento 1 0 0 graus 5 nós.", o: ["PT-ABC, autorizada decolagem pista 11.", "PT-ABC, decolando pista 11.", "PT-ABC, ciente, vento 100 graus."], c: 0, e: "Cote a autorização e a pista. Diga “decolagem” só ao cotejar a autorização.", v: 1 },
      { f: "Decolagem", atc: "PT-ABC, ajuste do altímetro 1 0 1 3.", o: ["Ajuste do altímetro 1 0 1 3, PT-ABC.", "Ajuste do altímetro 1 0 3, PT-ABC.", "PT-ABC, ciente."], c: 0, e: "Ajuste de altímetro é item de cotejamento obrigatório e os dígitos devem bater.", v: 1 },
      { f: "Circuito", atc: "Situação: você está na perna base da pista 27 com trem baixado e travado. Qual é a chamada?", o: ["PT-ABC, perna base, pista 27, trem baixado e travado.", "PT-ABC, final pista 27.", "PT-ABC, perna do vento pista 27."], c: 0, e: "O manual do aeroclube traz: “VBO perna base, pista 27, trem baixado e travado.”" },
      { f: "Circuito", atc: "Situação: você acabou de alinhar com a pista 27 para o pouso. Qual é a chamada?", o: ["PT-ABC, perna base pista 27.", "PT-ABC, final pista 27.", "PT-ABC, perna do vento pista 27."], c: 1, e: "Exemplo do manual: “VBO final pista 27.”" },
      { f: "Pouso", atc: "PT-ABC, pista 2 7, pouso autorizado.", o: ["Pouso autorizado pista 27, PT-ABC.", "PT-ABC, pousando.", "PT-ABC, afirmo."], c: 0, e: "A autorização de pouso é item de cotejamento obrigatório.", v: 1 },
      { f: "Pouso", atc: "PT-ABC, arremeta e circule.", o: ["Ir ao circuito de tráfego e pousar normalmente.", "Interromper o pouso, subir e permanecer no circuito de tráfego.", "Pousar e parar na pista."], c: 1, e: "No MCA 100-16, “arremeta e circule” (go around and circle) manda interromper o pouso e permanecer no circuito. “Arremeta em frente” mantém o rumo da pista." },
      { f: "Expressões", atc: "O controlador pede: “PT-ABC, coteje a pista em uso.” Você responde só “ciente”.", o: ["Está correto: ciente basta.", "Está errado: o MCA diz que CIENTE não deve ser usado quando se pede cotejamento.", "Está certo, desde que diga também “afirmo”."], c: 1, e: "Quando o ATC pede cotejamento, repita exatamente a mensagem. CIENTE só confirma o recebimento." },
      { f: "Expressões", atc: "PT-ABC, notifique perna base.", o: ["Cumprirei, PT-ABC.", "Negativo, PT-ABC.", "Corrijo, PT-ABC."], c: 0, e: "CUMPRIREI (wilco) = entendi e procederei conforme a mensagem." },
      { f: "Expressões", atc: "Você disse “pista 27” mas queria dizer “pista 09”. O que fala?", o: ["Desconsidere.", "Corrijo, pista 09.", "Afirmo, pista 09."], c: 1, e: "CORRIJO / CORREÇÃO: houve um erro; o que vem a seguir é o correto." },
      { f: "Expressões", atc: "Você não entendeu a instrução do controlador. Você diz:", o: ["Ciente.", "Repita, PT-ABC.", "Afirmo."], c: 1, e: "REPITA pede a repetição da última transmissão. Nunca adivinhe uma instrução." },
      { f: "Números", atc: "Como se fala “seis milhas náuticas” segundo o MCA 100-16?", o: ["Seis milhas.", "Meia dúzia de milhas.", "Meia milha."], c: 1, e: "Para não confundir com “meia milha”, o MCA manda falar “meia dúzia de milhas”." },
      { f: "Emergência", atc: "Situação: pane do motor em voo, perigo imediato. Qual a chamada?", o: ["PAN PAN, PAN PAN, PAN PAN…", "MAYDAY, MAYDAY, MAYDAY…", "SOLICITO PRIORIDADE…"], c: 1, e: "MAYDAY é para socorro; PAN PAN é para urgência. Ambos, de preferência, ditos três vezes (MCA 100-16, item 3.1.7)." },
      { f: "Emergência", atc: "Situação: pouco combustível, mas sem perigo imediato. Qual é o uso mais adequado?", o: ["PAN PAN, indicando “pouco combustível”.", "Nenhuma chamada especial.", "MAYDAY, indicando “pouco combustível”."], c: 0, e: "No MCA existem os termos padronizados “pouco combustível” (urgência) e “falta de combustível” (socorro, com “MAYDAY combustível”)." },
    ],
    termos: [["AFIRMO", "Sim, concordo."], ["NEGATIVO", "Não; não autorizado; ou “isto não está correto”."], ["AGUARDE / ESPERE", "Espere; eu chamarei você (standby)."], ["CIENTE", "Recebi sua última transmissão (roger). Não usar quando se pede cotejamento."], ["CUMPRIREI", "Entendi e procederei conforme a mensagem (wilco)."], ["CORRIJO / CORREÇÃO", "Há um erro na transmissão; o correto é o que vou informar."], ["COTEJE", "Repita a mensagem ou a parte indicada exatamente como recebeu (read back)."], ["CONFIRME", "Confirme o recebimento correto de uma mensagem."], ["REPITA / REPITO", "Repita a última transmissão; ou “repito”, para dar ênfase."], ["DESCONSIDERE", "Ignore a transmissão anterior."], ["CANCELE", "Anule a autorização transmitida antes."], ["MANTENHA", "Continue no nível, proa ou velocidade indicado."], ["NOTIFIQUE / REPORTE", "Informe quando ou onde algo acontecer."], ["SOLICITO", "Pedido do piloto."], ["AUTORIZADO", "Permissão para agir nas condições estabelecidas."], ["ACUSE RECEBIMENTO", "Confirme que recebeu esta mensagem."], ["ALINHE E MANTENHA", "Entre na pista e aguarde (line up and wait). Não é autorização de decolagem."], ["AUTORIZADA DECOLAGEM", "Pode decolar (cleared for take-off)."], ["POUSO AUTORIZADO", "Pode pousar (cleared to land)."], ["ARREMETA E CIRCULE", "Interrompa o pouso e permaneça no circuito de tráfego."], ["ARREMETA EM FRENTE", "Interrompa o pouso e siga em frente, na direção da pista."], ["PARE IMEDIATAMENTE", "Pare já (stop immediately), por exemplo na corrida de decolagem."], ["MAYDAY", "Socorro: perigo grave e iminente. Dito três vezes."], ["PAN PAN", "Urgência: sem perigo imediato. Dito três vezes."], ["PANE DE MOTOR / FOGO A BORDO", "Termos padronizados de emergência (engine failure / fire on board). Existem ainda “despressurização” e “ingestão de pássaros”."]],
    est: ["Solo", "Torre", "Aproximação", "Rádio"],
    chamada: (e, loc, mats, sit, pis) => ({ taxi: `${loc} ${e}, ${mats}, no pátio, solicito instruções de táxi.`, dep: `${loc} ${e}, ${mats}, ponto de espera pista ${pis}, pronto para partida.`, pouso: `${loc} ${e}, ${mats}, ingressou no circuito de tráfego pela perna contra o vento da pista ${pis}.` }[sit]),
    chNotas: { taxi: "Formato do manual do Aeroclube do RS: “VBO solicita instruções de táxi”. Se já ouviu o ATIS, informe a letra.", dep: "Modelo do manual: “Torre, PT-VBO, ponto de espera pista 11, pronto para partida.” A autorização vem do controlador.", pouso: "Modelo do manual: “VBO ingressou no circuito de tráfego pela perna contra o vento da pista 27.”" },
    aviso: "Baseado no MCA 100-16 (DECEA, Fraseologia de Tráfego Aéreo) e no manual de fraseologia do Aeroclube do Rio Grande do Sul. As frases variam entre órgãos ATS e edições do manual: o texto vigente do DECEA e a orientação do seu instrutor prevalecem. O voo internacional e muitas comunicações usam inglês (aba Inglês).",
  };

  const ES = {
    id: "es", lang: "es-ES", bandeira: "🇪🇸", nome: "Español",
    NUM: { 0: "cero", 1: "uno", 2: "dos", 3: "tres", 4: "cuatro", 5: "cinco", 6: "seis", 7: "siete", 8: "ocho", 9: "nueve" },
    dec: "coma", matPre: ["HK", "LV", "CC", "XA", "EC"], mat: "HK-ABC", tipos: ["freq", "proa", "qnh", "sq"],
    numpron: [["0", "CERO"], ["1", "UNO"], ["2", "DOS"], ["3", "TRES"], ["4", "CUATRO"], ["5", "CINCO"], ["6", "SEIS"], ["7", "SIETE"], ["8", "OCHO"], ["9", "NUEVE"], [",", "COMA"], ["100", "CIEN"], ["1 000", "MIL"]],
    numNota: "En español de la OACI, cada dígito se transmite por separado, con una pequeña pausa; el decimal se dice <b>“coma”</b> (118,7 → “uno uno ocho coma siete”). Cien y mil se dicen “cien” y “mil”.",
    exNum: ["<b>118,7 MHz</b> → “uno uno ocho coma siete”", "<b>Rumbo 270°</b> → “rumbo dos siete cero”", "<b>QNH 1013</b> → “QNH uno cero uno tres”", "<b>Pista 13L</b> → “pista uno tres izquierda”", "<b>Transpondedor 4521</b> → “cuatro cinco dos uno”"],
    q: [
      { f: "Rodaje", atc: "HK-ABC, ruede al punto de espera A1, vía calle de rodaje A5, notifique punto de espera A1 y mantenga fuera de pista.", o: ["Entendido, HK-ABC.", "Rueda al punto de espera A1, vía A5, notificaré en el punto de espera, HK-ABC.", "Autorizado a despegar, HK-ABC."], c: 1, e: "Aunque el texto exacto de la colación varía, hay que repetir los elementos clave: punto de espera, calle de rodaje y la instrucción de mantener fuera de pista. “Entendido” solo no demuestra que usted comprendió." },
      { f: "Aterrizaje", atc: "HK-ABC, pista 13L, viento en calma, autorizado aterrizar.", o: ["Autorizado aterrizar pista uno tres izquierda, HK-ABC.", "Aterrizando, HK-ABC.", "Recibido, viento en calma."], c: 0, e: "Todos los permisos para entrar, aterrizar, despegar, cruzar o rodar sobre la pista en uso deben ser colacionados por el piloto." },
      { f: "Aterrizaje", atc: "HK-ABC, haga motor y al aire, repito, haga motor y al aire, pista ocupada.", o: ["Interrumpir el aterrizaje y ascender (motor y al aire).", "Continuar el aterrizaje con precaución.", "Esperar en la frecuencia."], c: 0, e: "“Motor y al aire” corresponde a go around. Primero ejecute la maniobra y después comunique." },
      { f: "Expresiones", atc: "El controlador dice: “HK-ABC, espere.” ¿Qué significa?", o: ["Espere en la frecuencia; luego lo contactaré.", "Autorizado a despegar.", "Repita su última transmisión."], c: 0, e: "ESPERE (stand by): permanezca en la frecuencia; el controlador lo llamará. No es una autorización." },
      { f: "Expresiones", atc: "“Repita QNH, HK-ABC.” ¿Qué debe hacer?", o: ["Transmitir nuevamente la información de QNH.", "Ajustar el altímetro a 1013.", "Cancelar la autorización."], c: 0, e: "REPITA = transmita nuevamente la información (say again)." },
      { f: "Expresiones", atc: "Usted transmitió “pista 27” pero quería decir “pista 09”. ¿Qué dice?", o: ["Anule.", "Corrección, pista cero nueve.", "Afirmo, pista cero nueve."], c: 1, e: "CORRECCIÓN: hay un error en la transmisión; lo siguiente es la versión correcta. ANULE se usa para ignorar la transmisión anterior (disregard)." },
      { f: "Expresiones", atc: "El controlador dice “colacione”. ¿Qué espera de usted?", o: ["Que repita el mensaje tal como lo recibió.", "Que confirme que recibió la frecuencia.", "Que cancele su plan de vuelo."], c: 0, e: "COLACIONE = read back: repita el mensaje, o la parte indicada, exactamente como lo recibió." },
      { f: "Expresiones", atc: "“¿Puede acomodarse en la pista 18?” La componente de viento cruzado supera su límite.", o: ["Afirmo.", "Negativo, solicito pista tres seis, HK-ABC.", "Recibido."], c: 1, e: "Si no puede cumplir con seguridad, responda NEGATIVO y proponga una alternativa." },
      { f: "Emergencia", atc: "Situación: falla total del motor en vuelo, peligro inminente. ¿Qué llamada hace?", o: ["PAN-PAN, PAN-PAN, PAN-PAN…", "MAYDAY, MAYDAY, MAYDAY…", "Solicito prioridad…"], c: 1, e: "MAYDAY: peligro grave e inminente. PAN-PAN: urgencia sin peligro inmediato." },
      { f: "Emergencia", atc: "Situación: un pasajero se siente mal, sin riesgo inmediato para la aeronave.", o: ["MAYDAY, MAYDAY, MAYDAY…", "PAN-PAN, PAN-PAN, PAN-PAN…", "Ninguna llamada especial."], c: 1, e: "La urgencia que no es peligro grave e inminente usa PAN-PAN." },
    ],
    termos: [["AFIRMO", "Sí, así es, o permiso concedido (affirm)."], ["NEGATIVO", "No, permiso no concedido, o eso no es correcto (negative)."], ["ESPERE", "Espere en la frecuencia; luego lo contactaré (stand by)."], ["RECIBIDO", "Copié la información transmitida anteriormente (roger)."], ["REPITA", "Transmita nuevamente la información (say again)."], ["CORRECCIÓN", "Hay un error en la transmisión; lo siguiente es lo correcto."], ["CORRECTO", "Lo que acaba de transmitir o colacionar es correcto."], ["COLACIONE", "Repita el mensaje, o la parte indicada, exactamente como lo recibió (read back)."], ["ANULE", "Haga caso omiso de esta transmisión (disregard)."], ["CANCELE", "Anular la autorización transmitida anteriormente."], ["AUTORIZADO", "Permiso para actuar en las condiciones determinadas (cleared)."], ["ACUSE RECIBO", "Notifique que ha recibido y comprendido este mensaje (acknowledge)."], ["MOTOR Y AL AIRE", "Interrumpa el aterrizaje y ascienda (go around)."], ["COMA", "Se dice en lugar de “decimal”: 118,7 → uno uno ocho coma siete."], ["MAYDAY", "Peligro grave e inminente. Se dice tres veces."], ["PAN-PAN", "Urgencia sin peligro inmediato. Se dice tres veces."]],
    est: ["Torre", "Aproximación", "Información"],
    chamada: (e, loc, mats, sit, pis) => ({ taxi: `${e} ${loc}, ${mats}, en plataforma, solicito instrucciones de rodaje.`, dep: `${e} ${loc}, ${mats}, punto de espera pista ${pis}, listo para salida.`, pouso: `${e} ${loc}, ${mats}, diez millas al oeste, dos mil quinientos pies, para aterrizar, información recibida.` }[sit]),
    chNotas: { taxi: "Ejemplo didáctico. Los textos exactos varían por país: use el manual de fraseología de su autoridad.", dep: "Solo informe que está listo. La autorización de despegue la da el controlador.", pouso: "Ejemplo didáctico basado en la estructura OACI: estación, identificación, posición, altitud, intención." },
    aviso: "Frases tomadas de guías en español basadas en la OACI (Doc 4444), como la guía de fraseología de la ESUFA (Colombia). La fraseología en español <b>varía entre países</b>: confirme con el manual de su autoridad (AIP) y con su instructor. Las explicaciones están en português para ajudar no estudo.",
  };

  // ================= MOTOR =================
  function criar(root, P) {
    const K = (s) => `asas.fraseo.${P.id === "en" ? "" : P.id + "."}${s}`;
    const ST = () => ler(K("stats"), { ok: 0, tot: 0, seq: 0, melhor: 0 });
    const dig = (s) => String(s).split("").map((c) => (c === "." || c === "," ? P.dec : P.NUM[c] || c)).join(" ");
    const falar = (txt) => {
      if (!("speechSynthesis" in window)) return toast("Seu navegador não tem voz sintetizada.");
      try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(txt); u.lang = P.lang; u.rate = 0.85; speechSynthesis.speak(u); } catch (e) {}
    };
    const bFala = (t) => ("speechSynthesis" in window ? `<button class="btn-peq fr-fala" data-fala="${esc(t)}" aria-label="Ouvir">🔊 Ouvir</button>` : "");
    const grava = (ac) => { const s = ST(); s.tot++; if (ac) { s.ok++; s.seq++; s.melhor = Math.max(s.melhor, s.seq); } else s.seq = 0; guardar(K("stats"), s); pinta(); };
    const MODOS = [["alfa", "🔤 Alfabeto"], ["num", "🔢 Números"], ["resp", "🎧 Responda ao ATC"], ["termos", "📇 Termos"], ["chamada", "📻 Montar a chamada"]];
    let modo = "alfa";

    root.innerHTML = `<div class="fr-topo"><div class="fr-menu" role="tablist"></div><div class="fr-stats"></div></div><div class="fr-corpo"></div><p class="aviso">${P.aviso}</p>`;
    const corpo = root.querySelector(".fr-corpo"), menu = root.querySelector(".fr-menu"), statsEl = root.querySelector(".fr-stats");
    const Q$ = (s) => corpo.querySelector(s);

    function pinta() {
      const s = ST();
      statsEl.innerHTML = `<span><b>${s.ok}</b>/${s.tot} acertos</span><span>Sequência: <b>${s.seq}</b></span><span>Melhor: <b>${s.melhor}</b></span> <button class="btn-peq fr-zera">Zerar</button>`;
      statsEl.querySelector(".fr-zera").onclick = () => { if (confirm("Zerar seu placar desta área?")) { guardar(K("stats"), { ok: 0, tot: 0, seq: 0, melhor: 0 }); pinta(); } };
    }
    menu.innerHTML = MODOS.map(([id, n]) => `<button class="chip${id === modo ? " ativo" : ""}" data-m="${id}">${n}</button>`).join("");
    menu.addEventListener("click", (e) => { const b = e.target.closest("[data-m]"); if (!b) return; modo = b.dataset.m; menu.querySelectorAll(".chip").forEach((c) => c.classList.toggle("ativo", c === b)); render(); });
    root.addEventListener("click", (e) => { const f = e.target.closest("[data-fala]"); if (f) falar(f.dataset.fala); });
    const render = () => ({ alfa: telaAlfa, num: telaNum, resp: telaResp, termos: telaTermos, chamada: telaChamada })[modo]();

    function opcoes(el, certo, lista, proxFn, textoCerto, extra) {
      el.querySelectorAll(".fr-op").forEach((b) => b.onclick = () => {
        const ok = b.dataset.ok === "true"; grava(ok);
        el.querySelectorAll(".fr-op").forEach((x) => { x.disabled = true; if (x.dataset.ok === "true") x.classList.add("ok"); }); if (!ok) b.classList.add("no");
        el.querySelector(".fr-fb").innerHTML = `${ok ? "✅ Certo!" : "❌ " + textoCerto} ${extra || ""} <button class="btn-peq fr-prox">Próxima</button>`; el.querySelector(".fr-prox").onclick = proxFn;
      });
    }

    function telaAlfa() {
      corpo.innerHTML = `<div class="fr-bloco"><h4>Alfabeto fonético da OACI</h4><p>O alfabeto é o mesmo nos três idiomas. Clique em um cartão para ouvir. A pronúncia em maiúsculas é uma aproximação para falantes de português.</p>
        <div class="fr-grade">${ALFA.map(([l, p, pr]) => `<button class="fr-letra" data-fala="${p}"><b>${l}</b><span>${p}</span><small>${pr}</small></button>`).join("")}</div></div>
        <div class="fr-bloco"><h4>Treino 1 · Qual palavra?</h4><div class="fr-q1"></div></div><div class="fr-bloco"><h4>Treino 2 · Soletrar a matrícula</h4><div class="fr-q2"></div></div>`;
      q1(); q2();
    }
    function q1() {
      const el = Q$(".fr-q1"); const a = sorteia(ALFA); const op = embaralha([a, ...embaralha(ALFA.filter((x) => x !== a)).slice(0, 3)]);
      el.innerHTML = `<p class="fr-enun">Qual é a palavra para a letra <b class="fr-grande">${a[0]}</b> ?</p><div class="fr-ops">${op.map((x) => `<button class="fr-op" data-ok="${x === a}">${x[1]}</button>`).join("")}</div><p class="fr-fb"></p>`;
      opcoes(el, a, op, q1, `Era <b>${a[1]}</b>.`);
    }
    function q2() {
      const el = Q$(".fr-q2"); const pre = sorteia(P.matPre); let suf = ""; for (let i = 0; i < 3; i++) suf += sorteia(ALFA)[0];
      const resp = [...pre, ...suf].map((c) => ALFA.find((x) => x[0] === c)[1]);
      el.innerHTML = `<p class="fr-enun">Soletre a matrícula <b class="fr-grande">${pre}-${suf}</b> com o alfabeto fonético (5 palavras separadas por espaço).</p><div class="fr-linha"><input type="text" class="fr-in2" placeholder="ex.: Papa Tango ..." autocomplete="off"><button class="btn-peq fr-ok2">Conferir</button></div><p class="fr-fb"></p>`;
      const conf = () => { const dado = norm(el.querySelector(".fr-in2").value).split(" ").filter(Boolean); const cert = resp.map(norm); const ok = dado.length === cert.length && dado.every((w, i) => w === cert[i] || (cert[i] === "alfa" && w === "alpha") || (cert[i] === "juliett" && w === "juliet")); grava(ok); el.querySelector(".fr-fb").innerHTML = `${ok ? "✅ Perfeito!" : "❌ Resposta: <b>" + resp.join(" ") + "</b>"} <button class="btn-peq fr-prox2">Outra</button> ${bFala(resp.join(" "))}`; el.querySelector(".fr-prox2").onclick = q2; };
      el.querySelector(".fr-ok2").onclick = conf; el.querySelector(".fr-in2").onkeydown = (e) => { if (e.key === "Enter") conf(); };
    }

    function telaNum() {
      corpo.innerHTML = `<div class="fr-bloco"><h4>Como se pronunciam os números</h4><p>${P.numNota}</p><div class="fr-grade num">${P.numpron.map(([n, p]) => `<div class="fr-num"><b>${n}</b><span>${p}</span></div>`).join("")}</div><ul class="fr-lista">${P.exNum.map((x) => `<li>${x}</li>`).join("")}</ul></div>
        <div class="fr-bloco"><h4>Treino · Escolha a leitura certa</h4><div class="fr-qn"></div></div>`;
      qn();
    }
    function qn() {
      const el = Q$(".fr-qn"); const tipo = sorteia(P.tipos); let rot, v;
      if (tipo === "freq") { v = `${118 + Math.floor(Math.random() * 20)}.${sorteia(["0", "1", "2", "3", "5", "7", "8", "9"])}${sorteia(["", "", "5"])}`; rot = "Frecuencia/Frequência"; }
      else if (tipo === "proa") { v = String(Math.floor(Math.random() * 36) * 10 + 10).padStart(3, "0"); if (v === "370") v = "360"; rot = P.id === "es" ? "Rumbo" : "Proa"; }
      else if (tipo === "qnh") { v = String(1000 + Math.floor(Math.random() * 30)); rot = "QNH"; }
      else if (tipo === "fl") { v = String(10 * (4 + Math.floor(Math.random() * 30))).padStart(3, "0"); rot = "Nível de voo (FL)"; }
      else { v = ""; for (let i = 0; i < 4; i++) v += Math.floor(Math.random() * 8); rot = "Código transponder"; }
      const cert = dig(v), alt = new Set([cert]); let g = 0;
      while (alt.size < 4 && g++ < 60) { const p = v.split(""); const i = Math.floor(Math.random() * p.length); if (p[i] === ".") continue; p[i] = String((+p[i] + 1 + Math.floor(Math.random() * 8)) % 10); alt.add(dig(p.join(""))); }
      const op = embaralha([...alt]);
      el.innerHTML = `<p class="fr-enun">${rot}: <b class="fr-grande">${v.replace(".", ",")}</b></p><div class="fr-ops col">${op.map((x) => `<button class="fr-op" data-ok="${x === cert}">${x}</button>`).join("")}</div><p class="fr-fb"></p>`;
      opcoes(el, cert, op, qn, `O correto é “${cert}”.`, bFala(cert));
    }

    let fila = [], pos = 0, acertos = 0;
    function telaResp() {
      const fases = ["Todas", ...new Set(P.q.map((q) => q.f))];
      corpo.innerHTML = `<div class="fr-bloco"><h4>Responda ao controlador</h4><p>Leia a instrução ou a situação e escolha a <b>resposta correta</b>. Cada questão explica o porquê.</p><div class="fr-linha"><label>Fase <select class="fr-fase">${fases.map((f) => `<option>${f}</option>`).join("")}</select></label></div><div class="fr-qr"></div></div>`;
      const ini = () => { const f = Q$(".fr-fase").value; fila = embaralha(P.q.filter((q) => f === "Todas" || q.f === f)); pos = 0; acertos = 0; questao(); };
      Q$(".fr-fase").onchange = ini; ini();
    }
    function questao() {
      const el = Q$(".fr-qr");
      if (pos >= fila.length) { el.innerHTML = `<div class="fr-fim"><b>Rodada concluída: ${acertos} de ${fila.length}</b><p>${acertos === fila.length ? "Excelente!" : "Repita a rodada: o que se erra uma vez se aprende na segunda."}</p><button class="btn-peq fr-de-novo">Nova rodada</button></div>`; el.querySelector(".fr-de-novo").onclick = () => { fila = embaralha(fila); pos = 0; acertos = 0; questao(); }; return; }
      const q = fila[pos]; const idx = embaralha(q.o.map((_, i) => i));
      el.innerHTML = `<div class="fr-prog">Questão ${pos + 1}/${fila.length} · <i>${q.f}</i></div><div class="fr-atc"><span>📻</span> ${q.v ? "“" + esc(q.atc) + "” " + bFala(q.atc) : esc(q.atc)}</div><p class="fr-enun">Sua resposta:</p><div class="fr-ops col">${idx.map((i) => `<button class="fr-op" data-i="${i}">${esc(q.o[i])}</button>`).join("")}</div><div class="fr-fb"></div>`;
      el.querySelectorAll(".fr-op").forEach((b) => b.onclick = () => {
        const ok = +b.dataset.i === q.c; grava(ok); if (ok) acertos++;
        el.querySelectorAll(".fr-op").forEach((x) => { x.disabled = true; if (+x.dataset.i === q.c) x.classList.add("ok"); }); if (!ok) b.classList.add("no");
        el.querySelector(".fr-fb").innerHTML = `<div class="tr-exp ${ok ? "ok" : "no"}"><b>${ok ? "✅ Correto." : "❌ Não é essa."}</b> ${esc(q.e)}</div>${q.v ? bFala(q.o[q.c]) : ""} <button class="btn-peq fr-proxr">${pos + 1 < fila.length ? "Próxima" : "Ver resultado"}</button>`;
        el.querySelector(".fr-proxr").onclick = () => { pos++; questao(); };
      });
    }

    function telaTermos() {
      corpo.innerHTML = `<div class="fr-bloco"><h4>Termos que todo piloto precisa dominar</h4><p>Toque no cartão para virar. “Revisar” e “Conhecia” ajudam você a separar o que já domina.</p><div class="fr-linha"><button class="chip ativo" data-fl="todos">Todos</button><button class="chip" data-fl="rev">Só os marcados para revisar</button></div><div class="fr-cards"></div></div>`;
      const rev = () => ler(K("rev"), []); let filtro = "todos";
      const pinta2 = () => { const r = rev(); const l = P.termos.filter((t) => filtro !== "rev" || r.includes(t[0])); Q$(".fr-cards").innerHTML = l.map(([t, d]) => `<div class="fr-card${r.includes(t) ? " rev" : ""}" data-t="${esc(t)}" tabindex="0"><div class="fr-card-in"><div class="fr-face"><b>${esc(t)}</b></div><div class="fr-verso"><p>${esc(d)}</p><span class="fr-marc"><button class="btn-peq" data-r="1">Revisar</button><button class="btn-peq" data-r="0">Conhecia</button>${"speechSynthesis" in window ? `<button class="btn-peq" data-fala="${esc(t.split(" / ")[0])}">🔊</button>` : ""}</span></div></div></div>`).join("") || "<p>Nenhum termo marcado ainda.</p>"; };
      pinta2();
      corpo.querySelectorAll("[data-fl]").forEach((b) => b.onclick = () => { filtro = b.dataset.fl; corpo.querySelectorAll("[data-fl]").forEach((x) => x.classList.toggle("ativo", x === b)); pinta2(); });
      Q$(".fr-cards").addEventListener("click", (e) => {
        const card = e.target.closest(".fr-card"); if (!card || e.target.closest("[data-fala]")) return; const t = card.dataset.t; const m = e.target.closest("[data-r]");
        if (m) { let r = rev().filter((x) => x !== t); if (m.dataset.r === "1") r.push(t); guardar(K("rev"), r); card.classList.toggle("rev", m.dataset.r === "1"); toast(m.dataset.r === "1" ? "Marcado para revisar." : "Ótimo!"); return; }
        card.classList.toggle("virado");
      });
    }

    function telaChamada() {
      corpo.innerHTML = `<div class="fr-bloco"><h4>Estrutura de uma chamada</h4><p>A ordem usual da chamada inicial: <b>quem você chama → quem é você → onde está → o que quer</b>. Seja curto, fale devagar e <b>ouça antes de transmitir</b>.</p>
        <div class="fr-linha fr-form"><label>Estação <select class="ch-est">${P.est.map((x) => `<option>${x}</option>`).join("")}</select></label><label>Local <input class="ch-loc" value="Bacacheri"></label><label>Matrícula <input class="ch-mat" value="${P.mat}"></label>
        <label>Situação <select class="ch-sit"><option value="taxi">Pedir táxi</option><option value="dep">Pronto para decolar</option><option value="pouso">Chegando para pouso</option></select></label><label>Pista <input class="ch-pis" value="27" style="width:6em"></label></div>
        <div class="fr-atc ch-res"></div><p class="fr-fb ch-nota"></p></div>`;
      const calc = () => {
        const g = (s) => Q$(s).value.trim(); const mats = g(".ch-mat").replace(/-/g, "").split("").map((c) => { const a = ALFA.find((x) => x[0] === c.toUpperCase()); return a ? a[1] : c; }).join(" ");
        const pis = dig(g(".ch-pis")).replace(/ ?(L|R|C)$/i, "");
        const txt = P.chamada(g(".ch-est"), g(".ch-loc"), mats, g(".ch-sit"), g(".ch-pis").split("").join(" "));
        Q$(".ch-res").innerHTML = `<span>🎙</span> “${esc(txt)}” ${bFala(txt)}`; Q$(".ch-nota").textContent = P.chNotas[g(".ch-sit")];
      };
      corpo.querySelectorAll("select,input").forEach((e) => { e.oninput = calc; e.onchange = calc; }); calc();
    }
    pinta(); render();
  }

  const EXTRA = window.FRASEO_EXTRA || {};
  [["EN", EN], ["PT", PT], ["ES", ES]].forEach(([n, P]) => { if (EXTRA[n]) P.q.push(...EXTRA[n]); });
  [["fr-app", EN], ["fr-app-pt", PT], ["fr-app-es", ES]].forEach(([id, P]) => { const r = document.getElementById(id); if (r) criar(r, P); });
  window.FRASEO = { EN, PT, ES, ALFA };
})();
