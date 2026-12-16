// ==========================================================
// Planos por cargo (ANAC e NAV Brasil) — complementa dados3.js
// Pesos (p) e tópicos são SUGESTÕES de organização, não o conteúdo oficial.
// Sempre confira o edital do cargo.
// ==========================================================
(function () {
  const P = window.PLANOS;

  // renomeia os planos antigos
  P["anac-tec"] = P.anac; delete P.anac;
  P["nav-torre"] = P.nav; delete P.nav;

  const M = (n, p, t) => ({ n, p, t });
  const PORT = M("Língua Portuguesa", 18, ["Interpretação de textos", "Coesão, coerência e tipologia", "Gramática: classes e concordância", "Regência, crase e pontuação", "Semântica e reescrita", "Redação oficial"]);
  const INGL = (p) => M("Inglês", p, ["Leitura e interpretação", "Gramática essencial", "Vocabulário técnico e de aviação", "Tempos verbais e conectores", "Compreensão auditiva"]);
  const RL = (p) => M("Raciocínio lógico", p, ["Lógica proposicional", "Argumentação e diagramas", "Sequências e padrões", "Combinatória e probabilidade", "Porcentagem, razão e tabelas"]);
  const LEGET = (p) => M("Legislação e ética", p, ["Estatuto das estatais (Lei 13.303/2016)", "Anticorrupção (Lei 12.846/2013)", "LGPD (Lei 13.709/2018)", "Ética e conduta profissional", "Regimento e código de conduta da empresa"]);
  const INFO = (p) => M("Informática", p, ["Sistemas operacionais", "Editor de texto e planilhas", "Internet, e-mail e redes", "Segurança da informação", "Nuvem e ferramentas colaborativas"]);

  const ANAC_DOC = [1, "Ler o edital (ou o último do mesmo cargo): requisitos, datas, taxa e conteúdo."];

  Object.assign(P, {
    "anac-esp": {
      grupo: "anac", cargo: "Especialista em Regulação",
      nome: "Concurso ANAC — Especialista em Regulação de Aviação Civil",
      banca: "Nível superior · banca e conteúdo definidos no edital (confirme) · a área 1 pede também PC ou PLA",
      semanas: 28, horas: 12, detalhe: "conc-especialista",
      paralelo: [
        ANAC_DOC,
        [1, "Conferir o requisito de formação da sua área (e PC ou PLA, se for a área 1)."],
        [3, "Separar diploma, registros e certificados que valem como títulos."],
        [6, "Escolher curso, material e banco de questões da banca anunciada."],
        ["R-3", "Conferir inscrição, local de prova e documentos."],
        ["R", "Treinar a discursiva cronometrada, se o edital tiver."],
      ],
      materias: [
        M("Língua Portuguesa", 12, ["Interpretação de textos", "Coesão e coerência", "Gramática e pontuação", "Redação oficial"]),
        INGL(8),
        RL(8),
        M("Direito Constitucional", 10, ["Princípios e direitos fundamentais", "Organização do Estado", "Administração pública (art. 37)", "Controle de constitucionalidade"]),
        M("Direito Administrativo", 14, ["Princípios e poderes", "Atos administrativos", "Licitações e contratos (Lei 14.133/2021)", "Agentes públicos", "Processo administrativo (Lei 9.784/1999)", "Responsabilidade civil do Estado"]),
        M("Regulação e agências reguladoras", 16, ["Papel regulador do Estado", "Lei 13.848/2019 (agências)", "Análise de Impacto Regulatório (AIR)", "Processo sancionador", "Defesa da concorrência e regulação econômica"]),
        M("Aviação civil: legislação e regulamentos", 14, ["Lei 11.182/2005 (criação da ANAC)", "Código Brasileiro de Aeronáutica (Lei 7.565/1986)", "Convenção de Chicago e ICAO", "Estrutura do RBAC", "Segurança operacional (SMS)"]),
        M("Conhecimentos específicos da área", 18, ["Tópicos 1 e 2 do conteúdo do cargo (edital)", "Tópicos 3 e 4 do conteúdo do cargo", "Tópicos 5 e 6 do conteúdo do cargo", "Tópicos 7 e 8 do conteúdo do cargo", "Questões comentadas da área"]),
      ],
    },
    "anac-analista": {
      grupo: "anac", cargo: "Analista Administrativo",
      nome: "Concurso ANAC — Analista Administrativo",
      banca: "Nível superior · banca e conteúdo definidos no edital (confirme)",
      semanas: 24, horas: 12, detalhe: "conc-analista",
      paralelo: [
        ANAC_DOC,
        [3, "Separar diploma e títulos (pós-graduação, cursos, inglês)."],
        [6, "Escolher curso, material e banco de questões da banca."],
        ["R-3", "Conferir inscrição, local e documentos."],
        ["R", "Treinar a discursiva, se houver."],
      ],
      materias: [
        PORT, RL(10),
        M("Administração geral e pública", 15, ["Teorias da administração", "Planejamento e estratégia", "Gestão por processos", "Governança e controle", "Gestão pública e novos modelos"]),
        M("Direito Administrativo", 15, ["Princípios e poderes", "Atos administrativos", "Licitações e contratos (Lei 14.133/2021)", "Agentes públicos", "Processo administrativo"]),
        M("Direito Constitucional", 8, ["Direitos fundamentais", "Administração pública (art. 37)", "Organização do Estado", "Controle e fiscalização"]),
        M("Orçamento e finanças públicas", 12, ["Princípios orçamentários", "PPA, LDO e LOA", "Receita e despesa pública", "Lei de Responsabilidade Fiscal"]),
        M("Gestão de pessoas e de projetos", 10, ["Recrutamento, desempenho e clima", "Gestão por competências", "Ciclo de vida de projetos", "Riscos e indicadores"]),
        M("Setor de aviação civil", 7, ["Lei 11.182/2005", "Estrutura e competências da ANAC", "Noções de RBAC"]),
        INFO(8),
      ],
    },
    "anac-tec-adm": {
      grupo: "anac", cargo: "Técnico Administrativo",
      nome: "Concurso ANAC — Técnico Administrativo",
      banca: "Nível médio · banca e conteúdo definidos no edital (confirme)",
      semanas: 20, horas: 10, detalhe: "conc-tec-adm",
      paralelo: [
        ANAC_DOC,
        [2, "Separar documentos e comprovante de escolaridade."],
        [4, "Escolher curso, material e banco de questões da banca."],
        ["R-3", "Conferir inscrição, local e documentos."],
        ["R", "Revisar resumos e erro-log."],
      ],
      materias: [
        M("Língua Portuguesa", 25, ["Interpretação de textos", "Coesão e coerência", "Gramática e concordância", "Pontuação e crase", "Redação oficial"]),
        M("Raciocínio lógico e matemática", 20, ["Lógica e argumentação", "Porcentagem e razão", "Regra de três e juros", "Sequências", "Tabelas e gráficos"]),
        INFO(15),
        M("Noções de administração pública", 15, ["Princípios da administração", "Organização do serviço público", "Atendimento e protocolo", "Gestão de documentos", "Noções de licitação"]),
        M("Noções de Direito", 15, ["Constitucional básico", "Administrativo básico", "Atos e agentes públicos", "Ética no serviço público"]),
        M("Setor de aviação civil", 10, ["Lei 11.182/2005", "Competências da ANAC", "Noções de segurança operacional"]),
      ],
    },
    "nav-tec": {
      grupo: "nav", cargo: "Técnico em Infraestrutura e Manutenção",
      nome: "Concurso NAV Brasil — Técnico em Infraestrutura e Manutenção",
      banca: "FGV (conforme edital) · nível médio/técnico · exige formação técnica e registro no conselho",
      semanas: 20, horas: 12, detalhe: "nav-cargos",
      paralelo: [
        [1, "Ler o edital: especialidade, requisitos e registro no conselho."],
        [2, "Providenciar o registro e os documentos da formação técnica."],
        [4, "Escolher material de questões da FGV para a especialidade."],
        ["R-3", "Conferir inscrição, local e documentos."],
        ["R", "Revisar fórmulas, normas e erro-log."],
      ],
      materias: [
        M("Língua Portuguesa", 18, ["Interpretação de textos", "Gramática e pontuação", "Coesão e coerência", "Redação oficial"]),
        INGL(12),
        RL(8),
        LEGET(10),
        M("Conhecimentos da sua especialidade", 52, ["Fundamentos e cálculo da especialidade", "Instalações e sistemas (conforme edital)", "Instrumentação, medição e ensaios", "Manutenção preventiva, preditiva e corretiva", "Normas técnicas e segurança do trabalho (NR)", "Desenho técnico, leitura de projetos e orçamento", "Questões comentadas da especialidade"]),
      ],
    },
    "nav-sup": {
      grupo: "nav", cargo: "Nível superior (gestão, jurídico, etc.)",
      nome: "Concurso NAV Brasil — Cargos de nível superior",
      banca: "FGV (conforme edital) · Analista de Gestão, Advogado, Contador, Psicólogo, Pedagogo e outros",
      semanas: 24, horas: 12, detalhe: "nav-cargos",
      paralelo: [
        [1, "Ler o edital do seu cargo: formação, registro no conselho e conteúdo."],
        [3, "Separar diploma e registro profissional (OAB, CRC, CRP etc.)."],
        [6, "Escolher curso e banco de questões da FGV para o cargo."],
        ["R-3", "Conferir inscrição, local e documentos."],
        ["R", "Revisar resumos e erro-log."],
      ],
      materias: [
        PORT, INGL(10), RL(8), LEGET(10),
        M("Conhecimentos específicos do cargo", 54, ["Bloco 1 do conteúdo do cargo (edital)", "Bloco 2 do conteúdo do cargo", "Bloco 3 do conteúdo do cargo", "Bloco 4 do conteúdo do cargo", "Bloco 5 do conteúdo do cargo", "Legislação específica da profissão", "Questões comentadas do cargo"]),
      ],
    },
    "nav-eng": {
      grupo: "nav", cargo: "Engenharias",
      nome: "Concurso NAV Brasil — Engenheiros (Civil, Mecânico, Eletrônico, Eletricista, Telecom, Software)",
      banca: "FGV (conforme edital) · exige engenharia na especialidade e registro no CREA",
      semanas: 24, horas: 12, detalhe: "nav-cargos",
      paralelo: [
        [1, "Ler o edital da sua especialidade e confirmar o registro no CREA."],
        [3, "Separar diploma, CREA e documentos."],
        [6, "Escolher material e questões da FGV para a especialidade."],
        ["R-3", "Conferir inscrição, local e documentos."],
        ["R", "Revisar fórmulas e erro-log."],
      ],
      materias: [
        M("Língua Portuguesa", 10, ["Interpretação de textos", "Gramática e pontuação", "Coesão e coerência", "Redação oficial"]),
        INGL(12), LEGET(8),
        M("Conhecimentos da sua engenharia", 70, ["Fundamentos e cálculo da especialidade", "Projetos e dimensionamento", "Sistemas e instalações (conforme edital)", "Normas técnicas aplicáveis", "Gestão de obras, contratos e manutenção", "Segurança e qualidade", "Tópicos avançados do edital", "Questões comentadas da especialidade"]),
      ],
    },
    "nav-meteoro": {
      grupo: "nav", cargo: "Meteorologista",
      nome: "Concurso NAV Brasil — Meteorologista",
      banca: "FGV (conforme edital) · exige Meteorologia, especialização aeronáutica, estágio e CREA",
      semanas: 24, horas: 12, detalhe: "nav-cargos",
      paralelo: [
        [1, "Ler o edital: curso de especialização em Meteorologia Aeronáutica, estágio e CREA."],
        [3, "Conferir diploma, registro no CREA e documentos."],
        [6, "Montar banco de questões de meteorologia sinótica e aeronáutica."],
        ["R-3", "Conferir inscrição, local e documentos."],
        ["R", "Revisar códigos METAR, TAF e SIGMET e o erro-log."],
      ],
      materias: [
        M("Língua Portuguesa", 10, ["Interpretação de textos", "Gramática e pontuação", "Coesão e coerência", "Redação oficial"]),
        INGL(15),
        M("Meteorologia geral", 25, ["Termodinâmica da atmosfera", "Dinâmica da atmosfera", "Meteorologia sinótica", "Circulação geral e climatologia do Brasil", "Física de nuvens e precipitação"]),
        M("Meteorologia aeronáutica", 25, ["METAR, SPECI, TAF e SIGMET", "Fenômenos perigosos (cisalhamento, gelo, turbulência)", "Trovoadas e nevoeiro", "Anexo 3 da ICAO e serviços meteorológicos", "Cartas meteorológicas aeronáuticas"]),
        M("Observação e previsão", 15, ["Radar e satélite", "Estações automáticas", "Previsão numérica e modelos", "Previsão de curtíssimo prazo (nowcasting)"]),
        LEGET(10),
      ],
    },
  });

  // metadados dos planos existentes
  P.pp.grupo = "pp"; P.pc.grupo = "pc";
  P["anac-tec"].grupo = "anac"; P["anac-tec"].cargo = "Técnico em Regulação";
  P["nav-torre"].grupo = "nav"; P["nav-torre"].cargo = "Operador de Torre";

  window.GRUPOS_PLANO = {
    pp:   { nome: "PP",         sub: "Piloto Privado",    plano: "pp" },
    pc:   { nome: "PC",         sub: "Piloto Comercial",  plano: "pc" },
    anac: { nome: "ANAC",       sub: "Concurso ANAC",     cargos: ["anac-tec", "anac-esp", "anac-analista", "anac-tec-adm"] },
    nav:  { nome: "NAV Brasil", sub: "Concurso NAV Brasil", cargos: ["nav-torre", "nav-tec", "nav-sup", "nav-eng", "nav-meteoro"] },
  };
})();
