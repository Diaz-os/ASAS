// ==========================================================
// Asas do Brasil — conteúdo das páginas de detalhe (parte 2)
// Formação · Habilitações · Carreira · Investimento · Dumont
// ==========================================================
(function () {
  const { ul, tb, av, dica, kv, h } = window.H;
  const S = window.S;

  Object.assign(window.DADOS, {
    // =======================================================
    //  PP — PILOTO PRIVADO
    // =======================================================
    "pp-requisitos": {
      grupo: "PP",
      t: "PP · Requisitos",
      r: "Idade, escolaridade, saúde, horas e provas.",
      h:
        kv([
          ["Idade mínima", "18 anos"],
          ["Escolaridade", "Ensino médio completo (segundo uma das fontes)"],
          ["CMA", "Certificado Médico Aeronáutico válido"],
          ["Horas mínimas", "40 h (35 h em curso aprovado)"],
          ["Horas na prática", "55 a 70 h"],
          ["Prova teórica", "Banca ANAC: 100 questões, 70% para aprovar"],
          ["Exame prático", "Cheque com examinador credenciado (INSPAC)"],
        ]) +
        h("Privilégios") +
        `<p>O PP permite voar por lazer ou uso próprio, <strong>sem remuneração</strong>, nas categorias e habilitações que você tiver.</p>` +
        av("Horas e matérias podem variar entre fontes (o número de matérias aparece como 5 ou 7). Confirme no RBAC 61 e no programa da sua escola."),
      rel: ["pp-etapas", "pp-custos", "pp-teoria"],
      f: [S.loop, S.aviato, S.pf],
    },

    "pp-etapas": {
      grupo: "PP",
      t: "PP · Passo a passo",
      r: "Do primeiro voo à licença.",
      h:
        ul([
          "<strong>1. Voo de experiência</strong> (voo de apresentação): teste se você gosta antes de pagar o curso.",
          "<strong>2. CMA:</strong> exame médico em clínica credenciada. Faça antes de qualquer pagamento grande.",
          "<strong>3. Escolha da escola:</strong> aeroclube ou escola (CIAC) com curso aprovado; peça 3 orçamentos.",
          "<strong>4. Teoria:</strong> curso teórico e preparação para a banca ANAC.",
          "<strong>5. Voos de instrução:</strong> dupla com instrutor, depois solo.",
          "<strong>6. Prova teórica:</strong> taxa de R$ 115 por tentativa.",
          "<strong>7. Exame prático:</strong> cheque com examinador credenciado.",
          "<strong>8. Emissão da licença:</strong> CHT e CIV (taxas de R$ 115 cada, segundo fonte comercial).",
        ]) +
        h("Duração") +
        `<p>Entre <strong>6 e 12 meses</strong>, conforme frequência de voo e clima.</p>`,
      rel: ["pp-requisitos", "pp-custos", "lic-cma"],
      f: [S.loop, S.pf, S.taxas],
    },

    "pp-custos": {
      grupo: "PP",
      t: "PP · Quanto custa",
      r: "De R$ 22 mil a R$ 63 mil, conforme região, escola e horas.",
      h:
        tb(
          ["Fonte", "Faixa do PP"],
          [
            ["Aviato (2026)", "R$ 39.000 a R$ 63.000 (SP/RJ) · R$ 28.000 a R$ 46.000 (interior)"],
            ["Aerocopilot (2026)", "R$ 30.000 a R$ 60.000"],
            ["Loop Aviation", "R$ 29.500 a R$ 42.500"],
            ["Estado de Minas (2026)", "R$ 22.000 a R$ 35.000"],
          ]
        ) +
        h("Composição (Aerocopilot, 2026)") +
        tb(
          ["Item", "SP/RJ", "Interior"],
          [
            ["Horas de voo (50 h)", "R$ 35.000–55.000", "R$ 25.000–40.000"],
            ["Teoria e material", "R$ 3.000–6.000", "R$ 2.000–4.000"],
            ["CMA", "R$ 500–1.000", "R$ 300–700"],
            ["Taxas ANAC", "R$ 600–1.200", "R$ 600–1.200"],
          ]
        ) +
        h("Preço da hora de voo") +
        ul([
          "Locação em escola/clube: <strong>R$ 600 a R$ 1.200/h</strong>.",
          "Clube com cota: R$ 400 a R$ 800/h, mais mensalidade.",
          "Reportagem: R$ 700 a mais de R$ 1.500/h.",
          "Exemplo de cálculo: 45 h × R$ 800 = R$ 36.000 (só horas, sem teoria, CMA, taxas e cheque).",
          "Folga de segurança sugerida para horas extras: 5% a 20%.",
        ]) +
        dica("A maioria dos alunos passa das 40 h mínimas. Planeje com 55 a 70 h e acrescente a reserva de 10% a 20%."),
      rel: ["pp-dicas", "inv-economizar", "inv-total"],
      f: [S.aviato, S.aero2, S.loop, S.em, S.pf],
    },

    "pp-teoria": {
      grupo: "PP",
      t: "PP · Prova teórica (banca ANAC)",
      r: "100 questões, 70% de aproveitamento.",
      h:
        kv([
          ["Questões", "100 objetivas"],
          ["Aprovação", "70%"],
          ["Taxa por tentativa", "R$ 115,00 (fonte comercial)"],
          ["Matérias", "5 a 7, conforme a fonte"],
        ]) +
        h("Como se preparar") +
        ul([
          "Estude pelo programa do curso aprovado da sua escola.",
          "Resolva simulados no estilo da banca.",
          "Dê atenção a regulamentos (RBAC 61, 67, 91), meteorologia, navegação e performance.",
          "Cada reprovação gera nova taxa: não agende sem estar pronto.",
        ]),
      rel: ["pp-pratica", "pp-requisitos"],
      f: [S.loop, S.taxas],
    },

    "pp-pratica": {
      grupo: "PP",
      t: "PP · Exame prático (cheque)",
      r: "Voo com examinador credenciado.",
      h:
        ul([
          "É feito com examinador credenciado da ANAC (INSPAC).",
          "Avalia manobras, navegação, procedimentos e tomada de decisão.",
          "Pergunte à escola se o <strong>voo de cheque está incluído</strong> no preço.",
          "Em caso de reprovação, há novo cheque e, em geral, horas extras de instrução.",
        ]),
      rel: ["pp-teoria", "pp-custos"],
      f: [S.loop, S.pf],
    },

    "pp-privilegios": {
      grupo: "PP",
      t: "PP · O que posso fazer com a licença",
      r: "Voar por lazer e uso próprio.",
      h:
        ul([
          "Voar aviões da sua categoria e classe sem fins de remuneração.",
          "Dividir despesas e voar de forma recreativa (dentro das regras do RBAC).",
          "Ganhar horas para seguir ao PC.",
        ]) +
        av("Não é permitido cobrar pelo voo. Transporte remunerado exige licença de piloto comercial. Confirme privilégios exatos no RBAC 61."),
      rel: ["pc-requisitos"],
      f: [S.loop],
    },

    "pp-dicas": {
      grupo: "PP",
      t: "PP · Como escolher escola e economizar",
      r: "Perguntas que valem dinheiro.",
      h:
        ul([
          "Peça orçamento em pelo menos <strong>3 escolas</strong>.",
          "Pergunte o <strong>custo médio real</strong> dos alunos (muitos levam 55 a 70 h, não 40).",
          "Confirme se o <strong>voo de check</strong>, a teoria e as taxas estão incluídos.",
          "Pacotes pré-pagos: 10 h (5–8% de desconto), 20 h (10–15%), 50 h (15–20%), PP completo (até 25%). Exigem pagamento antecipado.",
          "Voe com frequência: intervalos longos fazem você perder habilidade e gastar mais horas.",
          "Para menos de 100 h por ano, alugar costuma sair mais barato que ter avião próprio (aeronave própria C172: R$ 350 a R$ 600/h de custo total, sem hangar, seguro e revisão).",
          "Cuidado com crédito pessoal: muitas taxas passam de 2% ao mês.",
        ]),
      rel: ["pp-custos", "inv-financiar", "rbac-141"],
      f: [S.pf, S.aero2, S.fin],
    },

    // =======================================================
    //  PC — PILOTO COMERCIAL
    // =======================================================
    "pc-requisitos": {
      grupo: "PC",
      t: "PC · Requisitos",
      r: "A licença que permite trabalhar como piloto.",
      h:
        kv([
          ["Idade mínima", "18 anos"],
          ["Horas mínimas", "150 a 200 h (fontes divergem)"],
          ["CMA", "1ª classe"],
          ["Prova teórica", "Banca ANAC específica do PC"],
          ["Exame prático", "Exame de proficiência em voo"],
          ["Duração", "12 a 24 meses"],
        ]) +
        `<p>O PC permite <strong>atuar profissionalmente, com remuneração</strong>. É o passo que abre vagas de instrutor, táxi aéreo, agrícola, executiva e, com as habilitações e horas certas, linha aérea.</p>` +
        av("Horas: algumas fontes citam 200 h (150 h em curso aprovado); uma reportagem cita 110 h (80 h em curso homologado). Confirme no RBAC 61 vigente."),
      rel: ["pc-etapas", "pc-custos", "rbac-61"],
      f: [S.loop, S.trib, S.em],
    },

    "pc-etapas": {
      grupo: "PC",
      t: "PC · Passo a passo",
      r: "Do PP ao PC.",
      h:
        ul([
          "<strong>1.</strong> Ter o PP (ou fazer curso integrado) e CMA de 1ª classe.",
          "<strong>2.</strong> Fazer o curso teórico do PC e passar na banca ANAC.",
          "<strong>3.</strong> Acumular as horas exigidas, incluindo voo por instrumentos básico, navegação e voo noturno.",
          "<strong>4.</strong> Exame prático com examinador credenciado.",
          "<strong>5.</strong> Emissão da licença e habilitação.",
          "<strong>6.</strong> Próximos passos: IFR e MLTE para linha aérea.",
        ]),
      rel: ["pc-requisitos", "lic-ifr", "lic-mlte"],
      f: [S.loop, S.em],
    },

    "pc-custos": {
      grupo: "PC",
      t: "PC · Quanto custa",
      r: "De R$ 30 mil a R$ 150 mil, conforme o que a fonte inclui.",
      h:
        tb(
          ["Fonte", "Faixa do PC", "Observação"],
          [
            ["Aviato / Aerocopilot (2026)", "R$ 30.000 a R$ 60.000", "Etapa PCM"],
            ["Estado de Minas (2026)", "R$ 35.000 a R$ 70.000", "Etapa PC"],
            ["Loop Aviation", "R$ 90.500 a R$ 150.500", "Parece incluir as horas até a licença"],
          ]
        ) +
        av("As faixas diferem muito porque as fontes contam coisas diferentes (só a etapa, ou as horas acumuladas desde o PP). Peça à escola um orçamento do <strong>caminho completo</strong> até o PC, com horas e cheque incluídos."),
      rel: ["inv-total", "inv-economizar"],
      f: [S.aviato, S.em, S.loop],
    },

    "pc-privilegios": {
      grupo: "PC",
      t: "PC · O que posso fazer",
      r: "Voar de forma remunerada.",
      h:
        ul([
          "Trabalhar como piloto profissional em atividades permitidas pela licença e habilitações.",
          "Atuar como instrutor depois de obter a habilitação INVA.",
          "Ser copiloto em empresas, conforme as exigências delas (em geral IFR, MLTE, inglês e horas).",
          "Candidatar-se ao cargo de Especialista em Regulação (área 1) na ANAC, junto com graduação.",
        ]),
      rel: ["inva-requisitos", "conc-especialista"],
      f: [S.loop, S.estanac],
    },

    "pc-carreira": {
      grupo: "PC",
      t: "PC · Primeiros empregos",
      r: "Como transformar o PC em renda.",
      h:
        tb(
          ["Caminho", "Faixa citada"],
          [
            ["Instrutor (escola pequena)", "R$ 3.500 a R$ 6.000"],
            ["Instrutor (escola grande)", "R$ 6.000 a R$ 10.000"],
            ["Copiloto de táxi aéreo", "R$ 6.000 a R$ 12.000"],
            ["Copiloto agrícola", "R$ 8.000 a R$ 15.000"],
            ["Copiloto regional (início)", "R$ 7.000 a R$ 10.000"],
          ]
        ) +
        av("Faixas de um blog de marketing e de reportagem (estimativas). Contratos variam muito por empresa e região."),
      rel: ["car-instrutor", "car-taxi", "car-regional"],
      f: [S.aero, S.em],
    },

    // =======================================================
    //  INVA — INSTRUTOR
    // =======================================================
    "inva-requisitos": {
      grupo: "INVA",
      t: "INVA · Requisitos",
      r: "Como virar instrutor de voo avião.",
      h:
        ul([
          "<strong>Base:</strong> licença de piloto comercial.",
          "<strong>Curso:</strong> didática de instrução e técnicas de ensino em voo.",
          "<strong>Atuação:</strong> instrução de PP, PC e outras habilitações em aeroclubes e escolas.",
          "<strong>Duração da fase de instrutor:</strong> 12 a 24 meses (fonte).",
          "<strong>Custo:</strong> combinado com a escola, sem faixa confiável nas fontes.",
        ]) +
        av("As fontes não trazem horas mínimas nem custo do INVA. Os requisitos exatos estão no RBAC 61 e no regulamento da escola. Peça à escola o plano de formação do instrutor."),
      rel: ["inva-carreira", "inva-horas"],
      f: [S.loop, S.aero],
    },

    "inva-carreira": {
      grupo: "INVA",
      t: "INVA · Salário e carreira",
      r: "R$ 3,5 mil a R$ 10 mil como porta de entrada.",
      h:
        tb(
          ["Tipo de escola", "Faixa mensal (estimativa)"],
          [
            ["Escola pequena", "R$ 3.500 a R$ 6.000"],
            ["Escola grande", "R$ 6.000 a R$ 10.000"],
          ]
        ) +
        ul([
          "Instrução é uma forma comum de <strong>ganhar horas de voo</strong> rumo ao PLA e à linha aérea.",
          "Em algumas escolas, parte da remuneração vem em horas de voo.",
          "Instrução de voo e táxi aéreo ficam fora da convenção coletiva da linha aérea regular.",
        ]),
      rel: ["inva-horas", "car-tempo"],
      f: [S.aero, S.loop, S.fin],
    },

    "inva-horas": {
      grupo: "INVA",
      t: "INVA · Ganhando horas de voo",
      r: "A estratégia mais usada para chegar a 1.500 h.",
      h:
        ul([
          "Cada hora instruída soma ao seu total.",
          "Ao voar com frequência, você mantém proficiência e constrói currículo.",
          "A meta de muitas companhias: 500 h (copiloto em certas vagas), 1.500 h para PLA, e mais para comandante.",
        ]) +
        av("A etapa mais longa da carreira é juntar as horas até o PLA (1.500 h), segundo uma das fontes."),
      rel: ["lic-pla", "car-tempo"],
      f: [S.loop, S.latam],
    },

    // =======================================================
    //  CAVAG (pendente)
    // =======================================================
    "cavag-info": {
      grupo: "CAVAG",
      t: "CAVAG",
      r: "Conteúdo a definir.",
      h:
        av("Não encontrei uma definição confiável de “CAVAG” nas fontes de aviação civil consultadas. Me diga o que a sigla significa no seu projeto (por exemplo, o nome completo do curso) e eu preencho esta aba com requisitos, custos e carreira."),
      rel: [],
      f: [],
    },

    // =======================================================
    //  HABILITAÇÕES
    // =======================================================
    "lic-ifr": {
      grupo: "Habilitações",
      t: "IFR · Voo por instrumentos",
      r: "Voar com baixa visibilidade e nuvens.",
      h:
        kv([
          ["Duração", "3 a 6 meses"],
          ["Custo (Aviato/Aerocopilot)", "R$ 20.000 a R$ 40.000"],
          ["Custo (Loop)", "R$ 36.000 a R$ 49.500"],
          ["Simulador (proficiência)", "R$ 500 a R$ 2.000 por sessão"],
          ["Prova", "Banca ANAC IFR (R$ 115 por tentativa)"],
          ["Taxa de inclusão", "R$ 115,00"],
        ]) +
        `<p>O IFR é praticamente obrigatório para trabalhar em linha aérea e muito valorizado em táxi aéreo e aviação executiva.</p>` +
        av("A fonte não detalha horas mínimas do IFR; consulte o RBAC 61.223 e a escola."),
      rel: ["lic-mlte", "pc-etapas"],
      f: [S.aviato, S.aero2, S.loop, S.taxas],
    },

    "lic-mlte": {
      grupo: "Habilitações",
      t: "MLTE · Multimotor terrestre",
      r: "Habilitação de classe para aviões multimotores.",
      h:
        kv([
          ["Custo (Aviato)", "R$ 15.000 a R$ 30.000"],
          ["Custo (Loop)", "R$ 45.000 a R$ 81.000"],
          ["Horas (tabela de custos)", "25 a 45 h"],
          ["Taxa de inclusão", "R$ 115,00"],
        ]) +
        av("A diferença entre as faixas vem do tipo de aeronave e da escola. Peça orçamento fechado."),
      rel: ["lic-ifr", "car-linha"],
      f: [S.aviato, S.loop, S.taxas],
    },

    "lic-pla": {
      grupo: "Habilitações",
      t: "PLA · Piloto de Linha Aérea",
      r: "Topo da formação para companhias aéreas.",
      h:
        kv([
          ["Idade mínima", "21 anos"],
          ["Horas", "1.500 h"],
          ["Matérias da banca", "2"],
          ["Estudo", "4 a 8 meses"],
          ["Taxa de prova", "R$ 115,00 por tentativa"],
        ]) +
        ul([
          "Permite atuar como comandante em operações de transporte aéreo regular, conforme regras do RBAC.",
          "Muitas empresas contratam copilotos com menos horas do que o PLA, que é uma exigência para comando.",
        ]) +
        av("O custo do PLA em si é a taxa; o investimento real está em juntar as 1.500 h."),
      rel: ["car-tempo", "car-comandante", "inva-horas"],
      f: [S.loop, S.taxas],
    },

    "lic-cma": {
      grupo: "Habilitações",
      t: "CMA · Certificado Médico Aeronáutico",
      r: "Sem CMA válido não existe piloto.",
      h:
        ul([
          "Exame em clínica ou médico credenciado pela ANAC.",
          "Pilotos profissionais: <strong>1ª classe</strong>.",
          "Controladores de tráfego aéreo (NAV): CMA válido sem restrições para a atividade operacional.",
          "Revalidação anual até 60 anos e semestral depois (segundo uma fonte).",
        ]) +
        tb(
          ["Valor", "Faixa"],
          [
            ["Exame inicial", "R$ 300 a R$ 1.000 (Aviato)"],
            ["Renovação", "R$ 300 a R$ 800"],
            ["1ª classe (pilotos)", "R$ 800 a R$ 1.500 (fonte comercial)"],
            ["2ª classe (comissários)", "R$ 500 a R$ 1.200 (fonte comercial)"],
          ]
        ) +
        dica("Faça o CMA antes de pagar horas de voo. Se houver restrição, descubra cedo."),
      rel: ["rbac-67", "anac-taxas"],
      f: [S.aviato, S.taxas, S.loop],
    },

    "lic-ingles": {
      grupo: "Habilitações",
      t: "Inglês aeronáutico (ICAO nível 4)",
      r: "Exigido por empresas e para voar no exterior.",
      h:
        ul([
          "O mínimo exigido pelas empresas é <strong>ICAO nível 4</strong>.",
          "Algumas vagas pedem nível 4 ou superior, passaporte válido e, às vezes, visto americano.",
          "O exame é aplicado em esquema credenciado pela ANAC.",
        ]) +
        dica("Comece cedo: inglês fluente é uma das maiores diferenças na hora de ser chamado por uma companhia."),
      rel: ["car-linha"],
      f: [S.loop, S.azul],
    },

    // =======================================================
    //  CARREIRA E SALÁRIOS
    // =======================================================
    "car-instrutor": {
      grupo: "Carreira",
      t: "Instrutor de voo",
      r: "R$ 3,5 mil a R$ 10 mil",
      h:
        tb(["Escola", "Salário (estimativa)"], [["Pequena", "R$ 3.500 a R$ 6.000"], ["Grande", "R$ 6.000 a R$ 10.000"]]) +
        `<p>Porta de entrada para somar horas. Vale principalmente pelo currículo.</p>`,
      rel: ["inva-requisitos"],
      f: [S.aero],
    },

    "car-taxi": {
      grupo: "Carreira",
      t: "Táxi aéreo",
      r: "Copiloto R$ 6–12 mil · Comandante R$ 12–22 mil",
      h:
        tb(["Função", "Faixa mensal"], [["Copiloto", "R$ 6.000 a R$ 12.000"], ["Comandante", "R$ 12.000 a R$ 22.000"]]) +
        `<p>Fica fora da convenção coletiva da linha aérea regular. Contratos variam muito por empresa.</p>`,
      rel: ["car-executiva"],
      f: [S.aero, S.loop],
    },

    "car-agricola": {
      grupo: "Carreira",
      t: "Aviação agrícola",
      r: "Copiloto R$ 8–15 mil · Comandante R$ 18–40 mil",
      h:
        tb(["Função", "Faixa mensal"], [["Copiloto", "R$ 8.000 a R$ 15.000"], ["Comandante", "R$ 18.000 a R$ 40.000 (na safra)"]]) +
        av("A fonte apresenta números diferentes entre tabela e FAQ para a safra. Trabalho sazonal e regional."),
      rel: ["car-taxi"],
      f: [S.aero],
    },

    "car-executiva": {
      grupo: "Carreira",
      t: "Aviação executiva",
      r: "Copiloto R$ 10–18 mil · Comandante R$ 22–45 mil",
      h:
        tb(["Função", "Faixa mensal"], [["Copiloto", "R$ 10.000 a R$ 18.000"], ["Comandante", "R$ 22.000 a R$ 45.000"]]) +
        `<p>Voos de jatos e turbo-hélices particulares ou corporativos. Exige, em geral, IFR, MLTE e inglês.</p>`,
      rel: ["lic-ifr", "lic-ingles"],
      f: [S.aero],
    },

    "car-offshore": {
      grupo: "Carreira",
      t: "Helicóptero offshore",
      r: "Copiloto R$ 15–22 mil · Comandante R$ 25–50 mil",
      h:
        tb(["Função", "Faixa mensal"], [["Copiloto", "R$ 15.000 a R$ 22.000"], ["Comandante", "R$ 25.000 a R$ 50.000"]]) +
        av("Exige licença e formação específicas de helicóptero (PCH/PLH), que não detalho aqui."),
      rel: ["car-executiva"],
      f: [S.aero],
    },

    "car-regional": {
      grupo: "Carreira",
      t: "Copiloto de linha aérea regional (início)",
      r: "R$ 7–10 mil no início",
      h:
        ul([
          "Copiloto iniciante em companhia regional: R$ 7.000 a R$ 10.000 (reportagem).",
          "Piso da convenção coletiva 2025/2026 para copiloto: <strong>R$ 6.069,34</strong>.",
          "Azul abriu cerca de 220 vagas (Azul e Azul Conecta) com Embraer E1/E2, ATR 72, Cessna Caravan e Pilatus PC-12.",
        ]) +
        h("Requisitos citados (Azul, jun/2026)") +
        ul([
          "Licença de piloto comercial e habilitações compatíveis.",
          "CMA de 1ª classe válido.",
          "Passaporte válido.",
          "Inglês ICAO 4 ou superior em algumas vagas.",
          "Experiência multicrew, jet training ou visto americano em algumas posições.",
        ]),
      rel: ["car-linha", "cam-cadete"],
      f: [S.em, S.trib, S.azul],
    },

    "car-linha": {
      grupo: "Carreira",
      t: "Linha aérea · copiloto",
      r: "Pisos, benefícios e estimativas por companhia.",
      h:
        h("Estimativas (Glassdoor via reportagem; não são valores oficiais)") +
        tb(
          ["Companhia", "Copiloto", "Média"],
          [
            ["Azul", "R$ 5.000 a R$ 10.000", "R$ 8.000"],
            ["Gol", "R$ 10.000 a R$ 15.000", "R$ 13.000"],
            ["Latam", "R$ 11.000 a R$ 24.000", "R$ 17.000"],
          ]
        ) +
        h("Convenção coletiva 2025/2026 (válida até 30/11/2026)") +
        kv([
          ["Piso copiloto", "R$ 6.069,34"],
          ["Vale-alimentação", "R$ 591,95 (após experiência)"],
          ["Diária nacional (refeição)", "R$ 109,95"],
          ["Hora excedente (copiloto jato)", "R$ 56,28 após a 54ª hora"],
          ["Folgas mensais", "Mínimo de 10"],
          ["Férias", "30 dias por ano"],
        ]) +
        ul([
          "LATAM, ao abrir vagas para E195-E2: copiloto com mínimo de <strong>500 h</strong> em aviões, com bônus de contratação de R$ 80 mil.",
          "Outra fonte cita 1.500 h como mínimo geral e 3.000 h para ser competitivo em grandes empresas.",
        ]) +
        av("A convenção coletiva citada vencia em 30/11/2026. Verifique o acordo vigente. Os valores de Glassdoor incluem registros de anos anteriores."),
      rel: ["car-comandante", "car-tempo"],
      f: [S.trib, S.latam, S.aero, S.loop],
    },

    "car-comandante": {
      grupo: "Carreira",
      t: "Linha aérea · comandante",
      r: "R$ 11,6 mil de piso até R$ 70 mil em wide-body.",
      h:
        tb(
          ["Companhia", "Comandante", "Média"],
          [
            ["Azul", "R$ 14.000 a R$ 30.000", "R$ 20.000"],
            ["Gol", "R$ 8.000 a R$ 22.000", "R$ 10.000"],
            ["Latam", "R$ 24.000 a R$ 42.000", "R$ 35.000"],
          ]
        ) +
        tb(
          ["Cenário (blog Aerocopilot)", "Faixa"],
          [
            ["Comandante doméstico", "R$ 30.000 a R$ 45.000"],
            ["Comandante internacional (wide-body)", "R$ 40.000 a R$ 70.000"],
          ]
        ) +
        kv([
          ["Piso (convenção 2025/26)", "R$ 11.643,24"],
          ["Hora excedente (corredor único)", "R$ 127,31"],
          ["Hora excedente (wide-body)", "R$ 147,43"],
          ["Requisito LATAM E195-E2", "5.000 h (3.000 em jatos) e 500 h como PIC"],
          ["Bônus LATAM (E195-E2)", "R$ 160 mil para comandante"],
        ]) +
        av("As fontes divergem muito entre si (por exemplo, Gol aparece com média menor que a de Azul). Use como ordem de grandeza e confirme em vagas e acordos."),
      rel: ["car-tempo", "lic-pla"],
      f: [S.trib, S.latam, S.aero, S.aviato],
    },

    "car-tempo": {
      grupo: "Carreira",
      t: "Quanto tempo leva",
      r: "Da primeira aula ao comando.",
      h:
        tb(
          ["Etapa", "Tempo"],
          [
            ["PP", "6 a 12 meses"],
            ["PC", "12 a 24 meses"],
            ["IFR", "3 a 6 meses"],
            ["Estudo para PLA", "4 a 8 meses"],
            ["Formação completa (ritmo regular)", "3 a 5 anos"],
            ["Formação completa (dedicação integral)", "2 a 3 anos (Aviato: 18 a 30 meses de licenciamento)"],
            ["Até comandante em companhia aérea", "8 a 10 anos, normalmente"],
          ]
        ) +
        av("A etapa mais longa é juntar horas até 1.500 h (PLA). Em linha aérea, o comando pede ainda mais horas."),
      rel: ["lic-pla", "inva-horas", "car-comandante"],
      f: [S.loop, S.aviato],
    },

    "cam-cadete": {
      grupo: "Caminhos",
      t: "Programas de cadetes e processos seletivos",
      r: "Companhias aéreas que abrem vagas e bônus.",
      h:
        ul([
          "GOL, LATAM e Azul abrem programas de cadetes ocasionalmente. Os critérios mudam a cada edição.",
          "LATAM (dez/2025): vagas para E195-E2 com bônus de R$ 160 mil (comandante) e R$ 80 mil (copiloto).",
          "Azul (jun/2026): cerca de 220 vagas para pilotos e copilotos, via Banco de Talentos.",
        ]) +
        dica("Cadastre-se nos bancos de talentos das companhias assim que tiver o PC e mantenha o currículo atualizado com horas, habilitações e inglês."),
      rel: ["car-linha", "car-regional"],
      f: [S.latam, S.azul, S.fin],
    },

    "cam-militar": {
      grupo: "Caminhos",
      t: "Formação pela FAB e Marinha",
      r: "Formação gratuita por concurso, com compromisso de serviço.",
      h:
        ul([
          "<strong>FAB:</strong> Academia da Força Aérea (AFA) e Escola de Especialistas de Aeronáutica (EEAR), com formação gratuita por processo seletivo rigoroso.",
          "<strong>Marinha:</strong> programas com compromisso de serviço.",
          "<strong>Controle de tráfego aéreo:</strong> há controladores militares (FAB) e civis (NAV Brasil).",
        ]) +
        av("As fontes consultadas só citam esses caminhos de forma resumida. Idade, escolaridade, tempo de serviço e vagas variam por edital; consulte os editais oficiais."),
      rel: ["nav-oque"],
      f: [S.aero2, S.fin, S.emctr],
    },

    // =======================================================
    //  INVESTIMENTO
    // =======================================================
    "inv-total": {
      grupo: "Investimento",
      t: "Quanto investir no total",
      r: "De R$ 150 mil a R$ 400 mil até copiloto.",
      h:
        tb(
          ["Etapa", "Faixa típica"],
          [
            ["CMA (inicial)", "R$ 300 a R$ 1.000"],
            ["PP", "R$ 22.000 a R$ 63.000"],
            ["PC", "R$ 30.000 a R$ 150.500 (depende do que a fonte inclui)"],
            ["IFR", "R$ 20.000 a R$ 49.500"],
            ["MLTE", "R$ 15.000 a R$ 81.000"],
            ["Taxas ANAC (por licença/habilitação)", "R$ 115 por serviço (provas, CHT, CIV, inclusão)"],
          ]
        ) +
        h("Total até copiloto de companhia aérea") +
        tb(
          ["Fonte", "Faixa"],
          [
            ["Estado de Minas (2026)", "R$ 150.000 a R$ 250.000"],
            ["Loop Aviation (PP+PC+IFR+MLTE)", "R$ 171.000 a R$ 331.000 (Sudeste: R$ 208.950 a R$ 331.450)"],
            ["Aviato (2026)", "R$ 200.000 a R$ 400.000"],
          ]
        ) +
        dica("Use a calculadora da aba Investimento para simular o seu cenário."),
      rel: ["inv-como", "inv-retorno", "inv-financiar"],
      f: [S.em, S.loop, S.aviato],
    },

    "inv-como": {
      grupo: "Investimento",
      t: "Como investir (ordem sugerida)",
      r: "Passos para gastar menos e errar menos.",
      h:
        ul([
          "<strong>1. Valide antes:</strong> voo de experiência + CMA. Custo baixo, evita o maior risco.",
          "<strong>2. Defina o objetivo:</strong> linha aérea, instrução, aviação agrícola, executiva, ou carreira pública (ANAC/NAV).",
          "<strong>3. Compare 3 escolas</strong> (valor da hora, horas médias reais, check incluído, homologação).",
          "<strong>4. Pague por etapas</strong> e use pacotes pré-pagos apenas depois de testar a escola.",
          "<strong>5. Prefira cursos aprovados</strong> (menos horas mínimas).",
          "<strong>6. Inclua reserva de 10% a 20%</strong> para horas extras e repetição de provas.",
          "<strong>7. Priorize IFR e MLTE depois do PC</strong> se o alvo for companhia aérea.",
          "<strong>8. Invista em inglês</strong> (ICAO 4 ou mais).",
          "<strong>9. Entre como instrutor</strong> ou em vagas de entrada para somar horas.",
        ]) +
        av("Isto é informação geral, não recomendação financeira personalizada. Compare propostas por escrito e não assine contrato sem entender juros e cláusulas."),
      rel: ["inv-onde", "inv-economizar"],
      f: [S.aero2, S.pf],
    },

    "inv-onde": {
      grupo: "Investimento",
      t: "No que investir (e no que evitar)",
      r: "Prioridades de gasto.",
      h:
        h("Vale priorizar") +
        ul([
          "CMA e voo de experiência (baixo custo, alto valor de informação).",
          "Escola homologada, com instrutores estáveis e boa taxa de aprovação.",
          "Horas de voo seguidas (menos esquecimento, menos horas totais).",
          "IFR, MLTE e inglês, para vagas de linha aérea.",
          "Simulador para treinar IFR (R$ 500 a R$ 2.000 por sessão, segundo fonte).",
        ]) +
        h("Evite no começo") +
        ul([
          "Comprar aeronave: para menos de 100 h por ano, alugar costuma ser mais barato.",
          "Crédito pessoal caro (muitas taxas passam de 2% ao mês).",
          "Pacotes grandes sem testar a escola.",
          "Pagar tudo antes de ter o CMA.",
        ]),
      rel: ["inv-financiar", "inv-riscos"],
      f: [S.aero2, S.fin],
    },

    "inv-financiar": {
      grupo: "Investimento",
      t: "Formas de financiar",
      r: "Cartão, boleto, crédito, consórcio, escolas e bolsas.",
      h:
        h("Na escola") +
        ul([
          "Cartão de crédito: até 12× sem juros em muitas escolas.",
          "Boleto: 6 a 24 parcelas, juros de 1% a 2,5% ao mês.",
          "Pacotes: 10 h (5–8%), 20 h (10–15%), 50 h (15–20%), PP completo (até 25%).",
          "“Voe Agora, Pague Depois”: até 36 meses, juros de 2% a 3% ao mês.",
        ]) +
        h("Crédito bancário (faixas citadas)") +
        tb(
          ["Instituição", "Juros ao mês", "Prazo", "Máximo"],
          [
            ["Itaú, Bradesco, Santander", "1,5% a 3,5%", "12–60 meses", "R$ 100 mil"],
            ["Creditas (com garantia)", "0,8% a 1,8%", "24–240 meses", "R$ 500 mil"],
            ["BV Financeira", "1,2% a 2,8%", "12–48 meses", "R$ 80 mil"],
            ["Nubank/Inter", "1,5% a 4,0%", "6–24 meses", "R$ 50 mil"],
            ["Sicoob/Sicredi", "1,0% a 2,0%", "12–60 meses", "R$ 80 mil"],
          ]
        ) +
        h("Outros caminhos") +
        ul([
          "Consórcio de serviços: cartas de R$ 30 mil a R$ 150 mil, taxa administrativa de 15% a 25%, contemplação incerta.",
          "Sociedade em aeronave (3 a 6 pilotos).",
          "Instrutor após o PC, com parte do pagamento em horas.",
          "Bolsas: aeroclubes (1 a 2 integrais por turma, em alguns casos), SEST/SENAT (cursos subsidiados), FAB (AFA/EEAR) e programas de cadetes.",
          "BNDES Microcrédito, para quem vai atuar comercialmente.",
          "O FIES não cobre aviação civil.",
        ]) +
        av("Taxas e prazos de fontes comerciais, não verificados de forma independente. Peça simulação por escrito."),
      rel: ["inv-como", "inv-riscos"],
      f: [S.fin, S.aero2],
    },

    "inv-economizar": {
      grupo: "Investimento",
      t: "Como economizar",
      r: "Dicas práticas.",
      h:
        ul([
          "Escolha cidades do interior: PP de R$ 28 mil a R$ 46 mil, contra R$ 39 mil a R$ 63 mil em SP/RJ.",
          "Voe com frequência para reduzir horas totais.",
          "Compare clube com cota (R$ 400 a R$ 800/h mais mensalidade) com aluguel (R$ 600 a R$ 1.200/h).",
          "Negocie pacotes após experimentar a escola.",
          "Use simulador para tarefas de instrumento.",
          "Peça o preço do caminho completo, não só da primeira etapa.",
        ]),
      rel: ["pp-custos", "inv-financiar"],
      f: [S.aviato, S.aero2, S.pf],
    },

    "inv-retorno": {
      grupo: "Investimento",
      t: "Quanto vou ganhar vs. quanto investi",
      r: "Conta simples de retorno.",
      h:
        `<p>Fórmula usada na calculadora: <strong>meses para recuperar = investimento ÷ (salário bruto × % destinado)</strong>. Não considera juros nem impostos.</p>` +
        tb(
          ["Cenário", "Conta", "Resultado"],
          [
            ["R$ 250 mil · copiloto Azul (média R$ 8.000) · 30% do salário", "250.000 ÷ (0,30 × 8.000) = 250.000 ÷ 2.400", "≈ 104 meses (cerca de 8,7 anos)"],
            ["R$ 250 mil · copiloto Latam (média R$ 17.000) · 30% do salário", "250.000 ÷ (0,30 × 17.000) = 250.000 ÷ 5.100", "≈ 49 meses (cerca de 4,1 anos)"],
          ]
        ) +
        ul([
          "O retorno vem sobretudo depois de anos, com horas, cargo e empresa.",
          "Bônus de contratação (LATAM: R$ 80 mil copiloto, R$ 160 mil comandante) podem acelerar a recuperação em vagas específicas.",
          "Carreira pública (ANAC/NAV): custo de formação quase zero para o cargo de controlador e técnico, e salário inicial de R$ 4,6 mil a R$ 16,4 mil.",
        ]) +
        av("Estimativas de portais e reportagens. Salários variam e dependem de vaga, empresa, escala e contrato."),
      rel: ["inv-total", "inv-riscos"],
      f: [S.trib, S.latam, S.estnav],
    },

    "inv-riscos": {
      grupo: "Investimento",
      t: "Riscos a considerar",
      r: "O que pode dar errado.",
      h:
        ul([
          "<strong>Saúde:</strong> reprovação ou restrição no CMA depois de gastar muito.",
          "<strong>Horas extras:</strong> a maioria passa do mínimo.",
          "<strong>Juros:</strong> crédito caro pode dobrar o custo efetivo.",
          "<strong>Mercado:</strong> contratações variam com economia e expansão de frota.",
          "<strong>Entrada lenta:</strong> instrução e táxi aéreo pagam menos no início.",
          "<strong>Escola fraca:</strong> sem aprovação da ANAC, horas e certificados podem não valer.",
          "<strong>Atualização de regras:</strong> RBAC e taxas mudam.",
        ]),
      rel: ["inv-como", "lic-cma"],
      f: [S.aero2, S.fin],
    },

    // =======================================================
    //  SANTOS DUMONT
    // =======================================================
    "dumont-vida": {
      grupo: "Santos Dumont",
      t: "Santos Dumont — vida",
      r: "De Palmira a Paris.",
      h:
        `<p>Alberto Santos Dumont nasceu em <strong>20 de julho de 1873</strong>, em Palmira (hoje Santos Dumont), Minas Gerais, e morreu em
        <strong>23 de julho de 1932</strong>, no Guarujá (SP). Filho de cafeicultor, foi a Paris e dedicou a vida a balões, dirigíveis e aeroplanos.</p>` +
        ul([
          "<strong>1898:</strong> primeiro balão, o <em>Brasil</em>.",
          "<strong>1901:</strong> contorna a Torre Eiffel com o dirigível nº 6 e ganha o Prêmio Deutsch.",
          "<strong>1906:</strong> voos do 14-Bis em Bagatelle.",
          "<strong>1909:</strong> monoplano <em>Demoiselle</em>.",
        ]) +
        av("Datas e prêmios são conhecimento histórico geral; confirme em fontes especializadas se for citar."),
      rel: ["dumont-14bis", "dumont-legado"],
      f: [],
    },

    "dumont-14bis": {
      grupo: "Santos Dumont",
      t: "O 14-Bis",
      r: "O voo de 23 de outubro de 1906.",
      h:
        ul([
          "<strong>23/10/1906:</strong> voo do 14-Bis em Bagatelle, Paris, com testemunhas e comissão do Aéro-Club de France.",
          "<strong>12/11/1906:</strong> voo de mais de 200 metros, reconhecido como recorde.",
          "Decolou por meios próprios, sem catapulta nem rampa, o que é a base do reconhecimento brasileiro do feito.",
        ]) +
        av("A prioridade do “primeiro voo” é debatida na história da aviação (os irmãos Wright voaram em 1903 com um sistema de lançamento). A tradição brasileira destaca o voo público e documentado do 14-Bis."),
      rel: ["dumont-vida", "dumont-legado"],
      f: [],
    },

    "dumont-legado": {
      grupo: "Santos Dumont",
      t: "Legado",
      r: "Patrono da Aeronáutica brasileira.",
      h:
        ul([
          "Considerado Patrono da Aeronáutica brasileira.",
          "23 de outubro é lembrado como Dia do Aviador.",
          "Publicou os planos do <em>Demoiselle</em> de forma aberta, incentivando outros construtores.",
        ]),
      rel: ["dumont-vida"],
      f: [],
    },
  });

  // ---------------------------------------------------------
  // Dados para as ferramentas interativas
  // ---------------------------------------------------------

  // Custos de referência para a calculadora (fonte: Loop Aviation)
  window.CUSTOS = {
    PP: { nome: "PP — Piloto Privado", min: 29500, max: 42500 },
    PC: { nome: "PC — Piloto Comercial", min: 90500, max: 150500 },
    IFR: { nome: "IFR — Voo por instrumentos", min: 36000, max: 49500 },
    MLTE: { nome: "MLTE — Multimotor", min: 45000, max: 81000 },
  };

  // Salários por perfil (mensal bruto, estimativas)
  window.SALARIOS = [
    { n: "Instrutor — escola pequena", min: 3500, max: 6000, g: "Instrução", id: "car-instrutor" },
    { n: "Instrutor — escola grande", min: 6000, max: 10000, g: "Instrução", id: "car-instrutor" },
    { n: "Táxi aéreo — copiloto", min: 6000, max: 12000, g: "Aviação geral", id: "car-taxi" },
    { n: "Táxi aéreo — comandante", min: 12000, max: 22000, g: "Aviação geral", id: "car-taxi" },
    { n: "Agrícola — copiloto", min: 8000, max: 15000, g: "Aviação geral", id: "car-agricola" },
    { n: "Agrícola — comandante", min: 18000, max: 40000, g: "Aviação geral", id: "car-agricola" },
    { n: "Executiva — copiloto", min: 10000, max: 18000, g: "Aviação geral", id: "car-executiva" },
    { n: "Executiva — comandante", min: 22000, max: 45000, g: "Aviação geral", id: "car-executiva" },
    { n: "Offshore — copiloto", min: 15000, max: 22000, g: "Aviação geral", id: "car-offshore" },
    { n: "Offshore — comandante", min: 25000, max: 50000, g: "Aviação geral", id: "car-offshore" },
    { n: "Regional — copiloto (início)", min: 7000, max: 10000, g: "Linha aérea", id: "car-regional" },
    { n: "Piso copiloto (convenção)", min: 6069, max: 6069, g: "Linha aérea", id: "car-linha" },
    { n: "Azul — copiloto", min: 5000, max: 10000, g: "Linha aérea", id: "car-linha" },
    { n: "Gol — copiloto", min: 10000, max: 15000, g: "Linha aérea", id: "car-linha" },
    { n: "Latam — copiloto", min: 11000, max: 24000, g: "Linha aérea", id: "car-linha" },
    { n: "Copiloto internacional", min: 18000, max: 25000, g: "Linha aérea", id: "car-linha" },
    { n: "Piso comandante (convenção)", min: 11643, max: 11643, g: "Comandante", id: "car-comandante" },
    { n: "Azul — comandante", min: 14000, max: 30000, g: "Comandante", id: "car-comandante" },
    { n: "Latam — comandante", min: 24000, max: 42000, g: "Comandante", id: "car-comandante" },
    { n: "Comandante doméstico", min: 30000, max: 45000, g: "Comandante", id: "car-comandante" },
    { n: "Comandante internacional", min: 40000, max: 70000, g: "Comandante", id: "car-comandante" },
    { n: "NAV Brasil — Operador de Torre", min: 4632, max: 5944, g: "Setor público", id: "nav-salario" },
    { n: "NAV Brasil — nível superior (teto inicial)", min: 4632, max: 10869, g: "Setor público", id: "nav-salario" },
    { n: "ANAC — Técnico Administrativo", min: 7648, max: 8260, g: "Setor público", id: "conc-tec-adm" },
    { n: "ANAC — Técnico em Regulação", min: 8053, max: 14543, g: "Setor público", id: "conc-tec-reg" },
    { n: "ANAC — Analista Administrativo", min: 15050, max: 16254, g: "Setor público", id: "conc-analista" },
    { n: "ANAC — Especialista em Regulação", min: 16413, max: 16413, g: "Setor público", id: "conc-especialista" },
  ];

  // Trilha / checklist "Meu plano"
  window.PLANO = [
    { id: "p1", t: "Fazer um voo de experiência", d: "Teste se voar é para você, com custo baixo." },
    { id: "p2", t: "Fazer o CMA (exame médico)", d: "Antes de pagar qualquer curso grande." },
    { id: "p3", t: "Comparar 3 escolas e pedir orçamento por escrito", d: "Horas médias reais, check incluído, homologação." },
    { id: "p4", t: "Definir orçamento e forma de pagamento", d: "Use a calculadora e inclua reserva de 10% a 20%." },
    { id: "p5", t: "Concluir a teoria do PP e passar na banca ANAC", d: "100 questões, 70% para aprovar." },
    { id: "p6", t: "Concluir as horas e passar no cheque do PP", d: "Mínimo de 35 a 40 h; planeje para 55 a 70 h." },
    { id: "p7", t: "Iniciar o PC (teoria + horas)", d: "Meta de 150 a 200 h, conforme o curso." },
    { id: "p8", t: "Obter IFR e MLTE", d: "Fundamentais para linha aérea e executiva." },
    { id: "p9", t: "Comprovar inglês ICAO nível 4 ou mais", d: "Exigido pelas empresas." },
    { id: "p10", t: "Entrar no mercado (instrutor, táxi aéreo, regional)", d: "Somar horas e experiência." },
    { id: "p11", t: "Buscar PLA (1.500 h) e bancos de talentos das companhias", d: "Passo para linha aérea e comando." },
  ];

  // Quiz "qual caminho combina com você?"
  window.QUIZ = [
    {
      q: "Quanto você pode investir na formação?",
      o: [
        ["pouco", "Até R$ 50 mil"],
        ["medio", "De R$ 50 mil a R$ 200 mil"],
        ["alto", "Mais de R$ 200 mil"],
      ],
    },
    {
      q: "O que você mais quer?",
      o: [
        ["linha", "Voar em companhia aérea"],
        ["instrucao", "Ensinar e ganhar horas"],
        ["publico", "Carreira pública ligada à aviação"],
        ["geral", "Aviação agrícola, executiva ou outras"],
      ],
    },
    {
      q: "Sua escolaridade hoje:",
      o: [
        ["medio", "Ensino médio"],
        ["superior", "Superior (completo ou cursando)"],
      ],
    },
  ];

  // Glossário
  window.GLOSSARIO = [
    ["AFA", "Academia da Força Aérea."],
    ["ANAC", "Agência Nacional de Aviação Civil."],
    ["APP", "Controle de aproximação."],
    ["ATC", "Controle de tráfego aéreo."],
    ["CA", "Certificado de aeronavegabilidade."],
    ["CENIPA", "Centro de Investigação e Prevenção de Acidentes Aeronáuticos."],
    ["CHT", "Certificado de Habilitação Técnica."],
    ["CIAC", "Centro de Instrução de Aviação Civil (escola)."],
    ["CIV", "Caderneta/licença do tripulante emitida pela ANAC (documento de licença)."],
    ["CMA", "Certificado Médico Aeronáutico."],
    ["CNU", "Concurso Nacional Unificado."],
    ["DECEA", "Departamento de Controle do Espaço Aéreo."],
    ["EEAR", "Escola de Especialistas de Aeronáutica."],
    ["ICAO/OACI", "Organização da Aviação Civil Internacional."],
    ["IFR", "Instrument Flight Rules — regras de voo por instrumentos."],
    ["INSPAC", "Inspetor de aviação civil / examinador credenciado."],
    ["INVA", "Instrutor de Voo Avião."],
    ["MGI", "Ministério da Gestão e da Inovação em Serviços Públicos."],
    ["MLTE", "Habilitação de classe multimotor terrestre."],
    ["PC", "Piloto Comercial."],
    ["PIC", "Pilot in Command — piloto em comando."],
    ["PLA", "Piloto de Linha Aérea."],
    ["PP", "Piloto Privado."],
    ["PTNA", "Profissional Técnico de Navegação Aérea (NAV Brasil)."],
    ["RAB", "Registro Aeronáutico Brasileiro."],
    ["RBAC", "Regulamento Brasileiro da Aviação Civil."],
    ["TFAC", "Taxa de Fiscalização da Aviação Civil."],
    ["TWR", "Torre de controle."],
    ["VFR", "Visual Flight Rules — regras de voo visual."],
  ];

  // Mapeia grupos para exibir no resultado de busca
  window.GRUPOS_ORDEM = ["ANAC", "NAV Brasil", "Concursos", "PP", "PC", "INVA", "CAVAG", "Habilitações", "Carreira", "Caminhos", "Investimento", "Santos Dumont"];
})();
