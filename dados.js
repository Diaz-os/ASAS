// ==========================================================
// Asas do Brasil — conteúdo das páginas de detalhe (parte 1)
// ANAC · NAV Brasil · Concursos
// Valores marcados como "estimativa" vêm de sites de terceiros
// (escolas, portais de concurso) e podem mudar. Confirme sempre
// nas fontes oficiais antes de decidir ou pagar qualquer coisa.
// ==========================================================
window.DADOS = window.DADOS || {};

window.H = {
  ul: (a) => '<ul class="lista">' + a.map((x) => "<li>" + x + "</li>").join("") + "</ul>",
  tb: (cab, linhas) =>
    '<div class="tabela-rolagem"><table class="tabela"><thead><tr>' +
    cab.map((c) => "<th>" + c + "</th>").join("") +
    "</tr></thead><tbody>" +
    linhas.map((l) => "<tr>" + l.map((c) => "<td>" + c + "</td>").join("") + "</tr>").join("") +
    "</tbody></table></div>",
  av: (t) => '<p class="aviso">' + t + "</p>",
  dica: (t) => '<p class="dica"><strong>Dica:</strong> ' + t + "</p>",
  kv: (p) =>
    '<div class="kv">' + p.map(([k, v]) => "<div><span>" + k + "</span><strong>" + v + "</strong></div>").join("") + "</div>",
  h: (t) => "<h4>" + t + "</h4>",
};

window.S = {
  aviato: ["Aviato — Quanto custa ser piloto (2026)", "https://aviato.com.br/quanto-custa-se-tornar-piloto-no-brasil-preco-real/"],
  loop: ["Loop Aviation — Piloto civil", "https://loopaviation.com.br/piloto-civil"],
  pf: ["Piloto Fácil — Quanto custa ser piloto 2026", "https://www.pilotofacil.com.br/blog-quanto-custa-ser-piloto-2026.html"],
  taxas: ["Aprovados na ANAC — Taxas e valores", "https://aprovadosnaanac.com.br/blog/taxa-prova-anac-valores.html"],
  fin: ["Aprovados na ANAC — Financiamento de horas", "https://aprovadosnaanac.com.br/blog/financiamento-horas-voo.html"],
  aero: ["Aerocopilot — Quanto ganha piloto", "https://www.aerocopilot.ia.br/blog/quanto-ganha-piloto-aviao-brasil"],
  aero2: ["Aerocopilot — Quanto custa ser piloto", "https://www.aerocopilot.ia.br/guias/quanto-custa-ser-piloto-brasil"],
  trib: ["Tribuna Online — Quanto ganha um piloto", "https://tribunaonline.com.br/variedades/quanto-ganha-um-piloto-na-azul-gol-e-latam-em-2026-veja-as-estimativas-os-beneficios-e-o-que-muda-entre-copiloto-e-comandante/"],
  em: ["Estado de Minas — Guia do piloto", "https://www.em.com.br/trends/2026/05/7420754-quer-ser-piloto-de-aviao-o-guia-completo-de-formacao-custos-e-carreira.html"],
  emctr: ["Estado de Minas — Controlador de tráfego aéreo", "https://www.em.com.br/trends/2026/04/7407052-o-que-faz-um-controlador-de-trafego-aereo-conheca-rotina-e-salario.html"],
  cb: ["Correio Braziliense — Controlador na NAV Brasil", "https://www.correiobraziliense.com.br/aqui/2026/04/24/salario-de-controlador-de-trafego-aereo-veja-remuneracao-e-carreira-na-nav-brasil/"],
  estnav: ["Estratégia — Concurso NAV 2026", "https://concursos.estrategia.com/portal/concurso-nav-2026-edital-requisitos/"],
  lei: ["Lei nº 11.182/2005 (criação da ANAC)", "https://www2.camara.leg.br/legin/fed/lei/2005/lei-11182-27-setembro-2005-538638-normaatualizada-pl.html"],
  latam: ["InfoMoney — LATAM abre vagas", "https://www.infomoney.com.br/business/latam-abre-vagas-para-pilotos-de-avioes-da-embraer-com-bonus-de-r-160-mil/"],
  azul: ["Correio da Manhã — Azul abre 220 vagas", "https://www.correiodamanha.com.br/nacional/sao-paulo/campinas/2026/06/amp/298197-azul-abre-processo-seletivo-com-220-vagas-para-pilotos-e-copilotos.html"],
  estanac: ["Estratégia — Concurso ANAC", "https://www.estrategiaconcursos.com.br/blog/concurso-anac/"],
  gran: ["Gran Cursos — Edital ANAC (CNU)", "https://blog.grancursosonline.com.br/concurso-anac-edital-publicado-2025/"],
  jc: ["JC Concursos — Concurso ANAC 2026", "https://jcconcursos.com.br/concurso/concurso-anac-79514"],
  direcao: ["Direção Concursos — Concurso ANAC", "https://www.direcaoconcursos.com.br/noticias/concurso-anac-novo-edital-solicitado"],
  anac: ["ANAC — gov.br/anac (fonte oficial)", "https://www.gov.br/anac"],
};

(function () {
const { ul, tb, av, dica, kv, h } = window.H;
const S = window.S;

Object.assign(window.DADOS, {
  // =========================================================
  //  ANAC
  // =========================================================
  "anac-oque": {
    grupo: "ANAC",
    t: "O que é a ANAC",
    r: "Natureza jurídica, criação, diretoria e competências.",
    h:
      `<p>A <strong>ANAC (Agência Nacional de Aviação Civil)</strong> foi criada pela <strong>Lei nº 11.182, de 27 de setembro de 2005</strong>,
      como entidade da Administração Pública Federal indireta, em <strong>regime autárquico especial</strong>, com prazo de duração indeterminado.
      Ela assumiu a regulação e a fiscalização que antes ficavam com o Departamento de Aviação Civil (DAC).</p>` +
      kv([
        ["Criação", "27/09/2005 (Lei 11.182)"],
        ["Natureza", "Autarquia em regime especial"],
        ["Sede e foro", "Distrito Federal (Brasília)"],
        ["Diretoria", "1 Diretor-Presidente + 4 Diretores"],
        ["Mandato", "5 anos, sem recondução"],
        ["Indicação", "Presidente da República, com aprovação do Senado"],
      ]) +
      h("Características do regime especial") +
      ul([
        "Independência administrativa e autonomia financeira.",
        "Ausência de subordinação hierárquica a ministérios.",
        "Mandato fixo dos dirigentes (a diretoria decide por maioria absoluta; o Diretor-Presidente tem voto de qualidade).",
      ]) +
      h("Competências principais (art. 8º da Lei)") +
      ul([
        "Implementar a política de aviação civil.",
        "Representar o País em organismos internacionais de aviação civil (exceto controle do espaço aéreo e investigação de acidentes).",
        "Negociar acordos sobre transporte aéreo internacional.",
        "Regular e fiscalizar serviços aéreos, produtos aeronáuticos, aeroportos e infraestrutura.",
        "Expedir certificados de aeronavegabilidade.",
        "Reprimir infrações e aplicar sanções: advertência, multa, suspensão ou cassação de certificados e licenças.",
      ]) +
      av("Vinculação: a lei original vinculava a ANAC ao Ministério da Defesa. Hoje a aviação civil é conduzida pela Secretaria Nacional de Aviação Civil, no Ministério de Portos e Aeroportos. Confirme a estrutura atual no portal da ANAC."),
    rel: ["anac-estrutura", "anac-rbac", "anac-seguranca"],
    f: [S.lei, S.anac],
  },

  "anac-estrutura": {
    grupo: "ANAC",
    t: "Estrutura, orçamento e taxas (TFAC)",
    r: "Como a ANAC se organiza e se financia.",
    h:
      `<p>A ANAC é dirigida por uma <strong>Diretoria Colegiada</strong> (1 Diretor-Presidente e 4 Diretores). Abaixo dela há superintendências
      que cuidam de áreas como segurança operacional, padrões operacionais, aeronavegabilidade, aeroportos, regulação econômica e
      profissionais da aviação civil.</p>` +
      h("De onde vem o dinheiro (art. 31 da Lei 11.182)") +
      ul([
        "Dotações do Orçamento Geral da União.",
        "Taxas, inclusive a <strong>Taxa de Fiscalização da Aviação Civil (TFAC)</strong>.",
        "Recursos de convênios, serviços contratuais e doações.",
      ]) +
      h("TFAC") +
      ul([
        "Fato gerador: o exercício do poder de polícia ou a prestação de serviços públicos pela ANAC.",
        "Os valores constam de anexo da Lei.",
        "Atraso no pagamento: juros, multa de mora de 20% (10% se pago até o fim do mês seguinte) e encargo de 20%.",
      ]) +
      dica("Como aluno-piloto, você paga principalmente as taxas de prova, emissão de CHT e de licença. Veja o cartão “Taxas de licenças e provas”."),
    rel: ["anac-taxas", "anac-oque"],
    f: [S.lei],
  },

  "anac-seguranca": {
    grupo: "ANAC",
    t: "Segurança operacional",
    r: "Fiscalização de empresas, aeronaves, aeródromos e voos.",
    h:
      `<p>A segurança operacional é a missão central da ANAC. Ela estabelece regras, audita e fiscaliza quem opera na aviação civil.</p>` +
      h("O que é fiscalizado") +
      ul([
        "Empresas aéreas (transporte regular, táxi aéreo, serviços aéreos especializados).",
        "Aeronaves: aeronavegabilidade, manutenção e oficinas.",
        "Aeródromos e aeroportos: certificação e condições operacionais.",
        "Escolas de aviação civil e aeroclubes (cursos homologados).",
        "Pilotos, comissários, mecânicos e demais profissionais: licenças e habilitações.",
      ]) +
      h("Como isso aparece para você, aluno-piloto") +
      ul([
        "Você só pode voar como piloto com licença e habilitações válidas e CMA em dia.",
        "O voo de exame é feito com examinador credenciado.",
        "Voar sem licença, ou com documentos vencidos, é infração sujeita a sanções.",
      ]) +
      av("Investigação de acidentes aeronáuticos não é função da ANAC: no Brasil ela é do CENIPA (Comando da Aeronáutica). A ANAC regula e fiscaliza."),
    rel: ["anac-certificacao", "rbac-91", "anac-nav-vs"],
    f: [S.lei],
  },

  "anac-certificacao": {
    grupo: "ANAC",
    t: "Certificação",
    r: "Aeronaves, empresas, escolas e tripulantes.",
    h:
      `<p>Para operar, quase tudo na aviação civil precisa de um certificado emitido ou aceito pela ANAC.</p>` +
      tb(
        ["O que é certificado", "Exemplo"],
        [
          ["Aeronave", "Certificado de aeronavegabilidade (CA), emitido a partir do inciso XXXI do art. 8º da Lei 11.182."],
          ["Empresa aérea", "Certificado de operador (ex.: operações sob RBAC 121 e 135)."],
          ["Escola de aviação", "Homologação como CIAC / curso aprovado (RBAC 141)."],
          ["Centro de treinamento", "Certificação sob RBAC 142 (ex.: simuladores)."],
          ["Piloto", "Licença + habilitações + CMA."],
          ["Aeródromo", "Certificado operacional e registro."],
        ]
      ) +
      dica("Escolha sempre uma escola com curso aprovado pela ANAC. Isso reduz as horas mínimas exigidas e garante que as horas contem para a licença."),
    rel: ["rbac-141", "anac-licencas", "anac-rab"],
    f: [S.lei],
  },

  "anac-licencas": {
    grupo: "ANAC",
    t: "Licenças, habilitações e CMA",
    r: "Como a ANAC emite e controla o documento do piloto.",
    h:
      `<p>A licença (CIV) é o seu documento de piloto. Cada licença é acompanhada de <strong>habilitações</strong> (ex.: classe de avião, IFR, multimotor)
      e do <strong>Certificado Médico Aeronáutico (CMA)</strong>, que precisa estar válido para exercer os privilégios.</p>` +
      h("Fluxo geral até a licença") +
      ul([
        "<strong>1.</strong> Fazer o exame médico e obter o CMA.",
        "<strong>2.</strong> Estudar a teoria em curso aprovado e passar na prova teórica da ANAC.",
        "<strong>3.</strong> Cumprir as horas de voo no curso e ser aprovado em exame prático (cheque) com examinador credenciado.",
        "<strong>4.</strong> Pagar a taxa de emissão e receber a licença (CIV), com a habilitação inicial.",
        "<strong>5.</strong> Manter CMA, habilitações e proficiência em inglês em dia.",
      ]) +
      kv([
        ["Prova teórica", "R$ 115,00"],
        ["Emissão de CHT", "R$ 115,00"],
        ["Emissão de licença (CIV)", "R$ 115,00"],
        ["Inclusão de habilitação", "R$ 115,00"],
      ]) +
      av("Valores de 2026 segundo um site de preparação (não oficial). Confirme a GRU no portal da ANAC antes de pagar."),
    rel: ["anac-taxas", "lic-cma", "pp-etapas"],
    f: [S.taxas, S.anac],
  },

  "anac-taxas": {
    grupo: "ANAC",
    t: "Taxas de licenças e provas",
    r: "O que a ANAC cobra do aluno-piloto.",
    h:
      tb(
        ["Serviço", "Valor (2026, estimativa)"],
        [
          ["Prova teórica (PP, PC, PLA, IFR, MMA e outras), por tentativa", "R$ 115,00"],
          ["Emissão de CHT (Certificado de Habilitação Técnica) após aprovação", "R$ 115,00"],
          ["Emissão de licença (CIV) após a formação", "R$ 115,00"],
          ["Inclusão de habilitação (IFR, MLTE, tipo de aeronave)", "R$ 115,00"],
          ["Revalidação de CHT", "R$ 115,00"],
          ["2ª via de licença (perda ou dano)", "R$ 115,00"],
          ["Exame prático", "Não informado na fonte; verifique com a escola e a ANAC"],
          ["CMA (exame médico, pago à clínica credenciada)", "R$ 300 a R$ 1.500 (varia por fonte e classe)"],
        ]
      ) +
      `<p>Fontes de escolas indicam taxas da ANAC somando <strong>R$ 600 a R$ 1.200</strong> no processo completo do PP.</p>` +
      av("Estes valores vêm de sites comerciais de preparação e escolas, não da ANAC. Confira a taxa vigente no portal oficial antes de gerar a GRU."),
    rel: ["anac-licencas", "lic-cma", "inv-total"],
    f: [S.taxas, S.aero2],
  },

  "anac-economica": {
    grupo: "ANAC",
    t: "Regulação econômica",
    r: "Mercado de transporte aéreo e aeroportos.",
    h:
      `<p>Além da segurança, a ANAC acompanha o lado econômico do setor.</p>` +
      ul([
        "Acompanha o mercado de transporte aéreo (rotas, concorrência, oferta de voos).",
        "Participa da regulação das concessões de aeroportos.",
        "Edita normas sobre condições gerais de transporte e serviços aéreos.",
        "Negocia, com o governo, acordos de transporte aéreo internacional.",
      ]) +
      dica("Para quem pensa em carreira pública: o cargo de Especialista em Regulação de Aviação Civil trabalha justamente com essa regulação."),
    rel: ["conc-especialista", "anac-oque"],
    f: [S.lei],
  },

  "anac-passageiro": {
    grupo: "ANAC",
    t: "Direitos do passageiro",
    r: "Normas de atendimento e reclamações.",
    h:
      `<p>A ANAC edita as regras de atendimento ao passageiro e recebe reclamações contra empresas aéreas pelas plataformas oficiais do governo.</p>` +
      h("Em geral, as regras tratam de") +
      ul([
        "Assistência material em caso de atraso, cancelamento ou preterição de embarque (comunicação, alimentação, hospedagem e transporte, conforme o tempo de espera).",
        "Reacomodação, reembolso ou execução por outro meio de transporte.",
        "Transporte de bagagem e direito de arrependimento em compras de passagens.",
        "Atendimento a passageiros com necessidade de assistência especial.",
      ]) +
      av("As regras mudam com o tempo. Os prazos e valores exatos estão na norma atual da ANAC (Resolução 400/2016 e alterações). Consulte o portal antes de reclamar."),
    rel: ["anac-oque"],
    f: [S.anac],
  },

  "anac-rab": {
    grupo: "ANAC",
    t: "Registro Aeronáutico Brasileiro (RAB)",
    r: "Matrícula e registro das aeronaves civis.",
    h:
      `<p>O <strong>RAB</strong> é o cadastro de aeronaves civis brasileiras. Toda aeronave civil nacional tem uma <strong>marca de matrícula</strong>
      (por exemplo, prefixos que começam com PP, PR, PT, PS ou PU).</p>` +
      ul([
        "Registra proprietário, características e situação da aeronave.",
        "É pré-requisito para obter o certificado de aeronavegabilidade.",
        "Quem comprar ou vender aeronave precisa atualizar o registro.",
      ]) +
      dica("Se você pensa em ter avião próprio (ou sociedade), peça à escola ou ao hangar o passo a passo atualizado do RAB e do seguro obrigatório."),
    rel: ["anac-certificacao"],
    f: [S.anac],
  },

  "anac-rbac": {
    grupo: "ANAC",
    t: "RBAC — Regulamentos Brasileiros da Aviação Civil",
    r: "O índice das regras que mandam na sua formação.",
    h:
      `<p>Os <strong>RBAC</strong> são as regras da ANAC. Eles são atualizados por emendas, então sempre use a versão vigente.</p>` +
      tb(
        ["RBAC", "Assunto"],
        [
          ["61", "Licenças, habilitações e certificados de pilotos (PP, PC, PLA, INVA e outros)"],
          ["67", "Exames de saúde e Certificado Médico Aeronáutico (CMA)"],
          ["91", "Regras gerais de operação de aeronaves civis"],
          ["119", "Certificação de operadores aéreos"],
          ["121", "Operações de empresas de transporte aéreo regular"],
          ["135", "Operações de táxi aéreo e complementares"],
          ["141", "Escolas de aviação civil e cursos de formação"],
          ["142", "Centros de treinamento (simuladores)"],
        ]
      ) +
      av("A lista acima é um resumo introdutório. Para requisitos exatos, abra o RBAC no site da ANAC."),
    rel: ["rbac-61", "rbac-67", "rbac-91", "rbac-141"],
    f: [S.anac],
  },

  "rbac-61": {
    grupo: "ANAC",
    t: "RBAC 61 — Licenças de pilotos",
    r: "O regulamento mais importante da sua formação.",
    h:
      `<p>O RBAC 61 define <strong>quem pode ser piloto, com que requisitos e com quais privilégios</strong>.</p>` +
      tb(
        ["Licença", "Idade mínima", "Horas mínimas (segundo escolas e portais)"],
        [
          ["PP — Piloto Privado", "18 anos", "40 h (35 h em curso aprovado); na prática, 55 a 70 h"],
          ["PC — Piloto Comercial", "18 anos", "150 a 200 h (fontes divergem; uma fonte cita 110 h, ou 80 h em curso homologado)"],
          ["PLA — Piloto de Linha Aérea", "21 anos", "1.500 h"],
        ]
      ) +
      av("As fontes pesquisadas divergem nas horas do PC. Confirme no texto vigente do RBAC 61 e com a sua escola antes de planejar o custo."),
    rel: ["lic-pla", "pp-requisitos", "pc-requisitos"],
    f: [S.loop, S.aviato, S.em, S.anac],
  },

  "rbac-67": {
    grupo: "ANAC",
    t: "RBAC 67 — Exames médicos e CMA",
    r: "Quem pode voar do ponto de vista da saúde.",
    h:
      `<p>O RBAC 67 define os exames e as classes do <strong>Certificado Médico Aeronáutico (CMA)</strong>.</p>` +
      ul([
        "O exame é feito em clínica ou médico <strong>credenciado pela ANAC</strong>.",
        "Pilotos profissionais precisam de CMA de <strong>1ª classe</strong>.",
        "Segundo uma das fontes, a revalidação é anual até 60 anos e semestral depois (confirme no RBAC 67).",
        "O CMA tem custo de clínica: faixas de R$ 300 a R$ 1.500 conforme fonte e classe.",
      ]) +
      dica("Faça o CMA <strong>antes</strong> de investir pesado. Reprovar no exame médico depois de gastar R$ 30 mil em horas é o maior risco evitável da carreira."),
    rel: ["lic-cma", "anac-taxas"],
    f: [S.loop, S.taxas],
  },

  "rbac-91": {
    grupo: "ANAC",
    t: "RBAC 91 — Regras de operação",
    r: "Regras gerais de voo para aeronaves civis.",
    h:
      `<p>Define as regras gerais de operação: planos de voo, documentos a bordo, alturas e visibilidades mínimas, equipamentos obrigatórios e responsabilidades do piloto em comando.</p>` +
      ul([
        "Aplica-se a aeronaves civis em operações que não são de transporte aéreo regular.",
        "Faz parte da matéria cobrada nas provas teóricas.",
      ]) +
      av("Este é um resumo. Valores e condições específicas dependem do texto vigente."),
    rel: ["anac-rbac"],
    f: [S.anac],
  },

  "rbac-141": {
    grupo: "ANAC",
    t: "RBAC 141 e 142 — Escolas e centros de treinamento",
    r: "Por que escolher uma escola homologada.",
    h:
      `<p>O RBAC 141 regula as escolas de aviação civil (CIAC) e o RBAC 142, os centros de treinamento com simuladores.</p>` +
      ul([
        "Curso aprovado permite menos horas mínimas para PP e PC.",
        "A escola precisa seguir programa de instrução, ter instrutores qualificados e aeronaves em dia.",
        "Você deve receber o programa de instrução e o contrato antes de pagar.",
      ]) +
      dica("Peça orçamentos em pelo menos 3 escolas, pergunte quantas horas os alunos <em>realmente</em> levam (55 a 70 h no PP, e não 40) e se o voo de cheque está incluído."),
    rel: ["pp-dicas", "anac-certificacao"],
    f: [S.pf, S.aero2],
  },

  "anac-nav-vs": {
    grupo: "ANAC",
    t: "ANAC × DECEA × NAV Brasil × CENIPA",
    r: "Quem faz o quê no sistema aeronáutico brasileiro.",
    h:
      tb(
        ["Órgão", "Papel"],
        [
          ["ANAC", "Regula e fiscaliza a aviação civil: licenças, empresas, aeronaves, aeroportos."],
          ["DECEA (Comando da Aeronáutica)", "Gerencia o controle do espaço aéreo brasileiro."],
          ["NAV Brasil", "Empresa pública (criada em 2021) responsável pelos serviços de navegação aérea e pela contratação de controladores civis."],
          ["CENIPA", "Investiga e previne acidentes aeronáuticos."],
          ["Companhias aéreas", "Operam voos; contratam pilotos que passaram pela formação ANAC."],
        ]
      ) +
      av("Resumo introdutório. A divisão de funções entre DECEA, NAV Brasil e Comando da Aeronáutica tem detalhes legais; consulte as páginas oficiais."),
    rel: ["nav-oque", "anac-oque"],
    f: [S.cb, S.emctr],
  },

  // =========================================================
  //  NAV BRASIL
  // =========================================================
  "nav-oque": {
    grupo: "NAV Brasil",
    t: "O que é a NAV Brasil",
    r: "Empresa pública de navegação aérea.",
    h:
      `<p>A <strong>NAV Brasil</strong> é uma empresa pública criada em <strong>2021</strong>, vinculada ao Ministério da Defesa. É responsável pelos
      serviços de navegação aérea e pela contratação dos <strong>controladores de tráfego aéreo civis</strong>.</p>` +
      kv([
        ["Criação", "2021"],
        ["Natureza", "Empresa pública"],
        ["Vínculo", "Ministério da Defesa"],
        ["Contratação", "Exclusivamente por concurso público"],
        ["Regime", "CLT, após período de experiência"],
      ]) +
      ul([
        "O profissional é civil e contratado pela NAV Brasil por concurso.",
        "Também há controladores militares, que ingressam pela FAB.",
        "A NAV oferece cargos operacionais (controle) e de apoio (engenharia, TI, jurídico etc.).",
      ]),
    rel: ["nav-ctr", "nav-cargos", "nav-concurso"],
    f: [S.cb, S.estnav],
  },

  "nav-ctr": {
    grupo: "NAV Brasil",
    t: "Controlador de tráfego aéreo (como funciona)",
    r: "Rotina, tipos de controle e requisitos.",
    h:
      `<p>O controlador orienta, coordena e monitora aeronaves para evitar colisões e manter o fluxo ordenado, usando radar, rádio e sistemas para se comunicar com pilotos e outros controladores.</p>` +
      tb(
        ["Tipo de controle", "Onde atua"],
        [
          ["Torre de controle", "Aeroporto: decolagens, pousos e movimentação no solo"],
          ["Controle de aproximação", "Chegada e saída em torno dos aeroportos"],
          ["Controle de área (centros)", "Voos em rota, entre regiões"],
        ]
      ) +
      h("Requisitos gerais") +
      ul([
        "Ensino médio completo (mínimo, segundo a reportagem).",
        "Fluência em inglês.",
        "Aprovação em concurso (NAV Brasil) ou ingresso pela FAB.",
        "Testes de aptidão física e psicológica.",
        "CMA válido, sem restrições para atividade operacional.",
        "Curso de formação intensivo, com aulas teóricas, simulador e estágio supervisionado.",
      ]) +
      h("Rotina") +
      ul([
        "Trabalho em turnos para cobrir 24 horas por dia, 7 dias por semana.",
        "No cargo PTNA, a escala citada é de 36 horas semanais.",
        "Ambiente de alta pressão em tráfego intenso e mau tempo; treinamentos constantes.",
      ]),
    rel: ["nav-cargos", "nav-salario", "nav-concurso"],
    f: [S.emctr, S.estnav],
  },

  "nav-cargos": {
    grupo: "NAV Brasil",
    t: "Cargos do concurso NAV Brasil 2026 e requisitos",
    r: "Lista de cargos e o que cada um exige.",
    h:
      h("Nível médio e técnico") +
      tb(
        ["Cargo", "Requisitos"],
        [
          ["Profissional Técnico de Navegação Aérea (PTNA) — Operador de Torre de Controle", "Ensino médio; CMA válido e sem restrições; aprovação no curso de formação de controlador; aprovação no Estágio Operacional."],
          ["Técnico em Infraestrutura e Manutenção (Eletrotécnica, Eletrônica, Mecânica, Edificações)", "Ensino médio; formação técnica na especialidade; registro no Conselho de Técnicos Industriais."],
        ]
      ) +
      h("Nível superior") +
      tb(
        ["Cargo", "Requisitos"],
        [
          ["Assistente Social", "Serviço Social + registro no CRESS"],
          ["Advogado", "Direito + registro na OAB"],
          ["Analista de Comunicação Social e Marketing", "Marketing ou Comunicação Social"],
          ["Analista de Gestão", "Administração, Contábeis, Economia ou Direito"],
          ["Contador", "Ciências Contábeis + CRC"],
          ["Pedagogo", "Pedagogia"],
          ["Psicólogo", "Psicologia + CRP"],
          ["Analista de Tecnologia", "Ciência/Engenharia da Computação ou Sistemas de Informação"],
          ["Engenheiros (Civil, Mecânico, Eletrônico, Eletricista)", "Engenharia na especialidade + CREA"],
          ["Engenheiro de Telecomunicações", "Engenharia de Telecomunicações + CREA"],
          ["Engenheiro de Software", "Engenharia da Computação + CREA"],
          ["Meteorologista", "Meteorologia + Curso de Especialização em Meteorologia Aeronáutica + Estágio Operacional + CREA"],
        ]
      ) +
      av("Vagas por cargo e atribuições detalhadas não constam nas fontes consultadas; veja o edital da FGV."),
    rel: ["nav-concurso", "nav-salario"],
    f: [S.estnav],
  },

  "nav-concurso": {
    grupo: "NAV Brasil",
    t: "Concurso NAV Brasil 2026 (edital, vagas e datas)",
    r: "858 oportunidades: 128 imediatas + 730 em cadastro de reserva.",
    h:
      kv([
        ["Banca", "FGV (inscrições pelo site da FGV)"],
        ["Vagas", "128 imediatas + 730 cadastro de reserva (858)"],
        ["Salários iniciais", "R$ 4.632,10 a R$ 10.868,68"],
        ["Inscrições", "27/04 a 28/05/2026"],
        ["Taxa", "R$ 83,64 a R$ 93,64 (conforme o cargo)"],
        ["Prova", "Prevista para 02/08/2026"],
        ["PTNA (torre)", "32 vagas imediatas"],
      ]) +
      h("Etapas citadas") +
      ul([
        "Prova de conhecimentos.",
        "Para controlador: Curso de Formação de Controlador de Tráfego Aéreo e Estágio Operacional (cada um é uma etapa do concurso).",
        "Para meteorologista: Curso de Especialização em Meteorologia Aeronáutica e Estágio Operacional.",
      ]) +
      av("Hoje é dezembro de 2026: a prova prevista já passou. Para saber resultado, convocações e novos editais, acompanhe a FGV e o site oficial da NAV Brasil. As fontes divergem no salário inicial do PTNA: R$ 4.632,10 (reportagem) ou R$ 5.944,03 (outra fonte)."),
    rel: ["nav-salario", "nav-cargos", "nav-ctr"],
    f: [S.estnav, S.emctr, S.cb],
  },

  "nav-salario": {
    grupo: "NAV Brasil",
    t: "Salários e progressão na NAV Brasil",
    r: "De R$ 4,6 mil a R$ 10,8 mil, conforme cargo e senioridade.",
    h:
      kv([
        ["Faixa inicial", "R$ 4.632,10 a R$ 10.868,68"],
        ["Operador de Torre (fonte 1)", "R$ 5.944,03"],
        ["PTNA inicial (fonte 2)", "R$ 4.632,10"],
        ["Teto citado (carreira)", "Mais de R$ 10 mil"],
      ]) +
      ul([
        "A progressão segue o plano de cargos e salários da empresa.",
        "Cargos de nível superior chegam a R$ 10.868,68 no início.",
        "Controladores de maior senioridade ou especialização podem superar R$ 10 mil.",
      ]) +
      av("As reportagens divergem no valor inicial do PTNA. Use o edital da FGV como referência final."),
    rel: ["nav-beneficios", "nav-concurso"],
    f: [S.cb, S.emctr, S.estnav],
  },

  "nav-beneficios": {
    grupo: "NAV Brasil",
    t: "Benefícios na NAV Brasil",
    r: "O que vem além do salário.",
    h:
      ul([
        "Vale-refeição e/ou alimentação.",
        "Cesta alimentação.",
        "Vale-transporte ou auxílio-combustível.",
        "Auxílio-creche.",
        "Assistência à saúde.",
        "Seguro de vida em grupo.",
      ]) +
      av("Lista conforme reportagem sobre o concurso. Valores e condições estão no edital e no acordo coletivo."),
    rel: ["nav-salario"],
    f: [S.cb],
  },

  // =========================================================
  //  CONCURSOS ANAC
  // =========================================================
  "conc-situacao": {
    grupo: "Concursos",
    t: "Situação geral dos concursos da ANAC",
    r: "Do CNU 2025 ao pedido de 169 vagas.",
    h:
      tb(
        ["Quando", "O que aconteceu"],
        [
          ["2015", "Último edital com todos os cargos (segundo portais de concurso)."],
          ["2023", "Edital para Especialista em Regulação de Aviação Civil (banca Cebraspe)."],
          ["2025 (pedido)", "ANAC pediu cerca de 495 vagas ao MGI (médio e superior)."],
          ["2025", "ANAC no CNU 2025 (Bloco 9, FGV): 70 vagas de Técnico em Regulação; prova objetiva em 05/10/2025 e discursivas em 07/12/2025."],
          ["Depois do CNU", "Autorizada a nomeação dos 70 aprovados."],
          ["2026 (pedido)", "Novo pedido de 169 vagas: 107 Analista Administrativo e 62 Técnico Administrativo."],
        ]
      ) +
      av("Cargos vagos: dados de abril de 2026 indicam 504 cargos vagos na ANAC. O pedido de 169 vagas dependia de autorização do Ministério da Gestão (MGI). As datas projetadas (edital em agosto, provas em outubro) já passaram; confirme no portal da ANAC e em sites de concursos se houve autorização ou novo cronograma."),
    rel: ["conc-cnu2025", "conc-pedido2026"],
    f: [S.estanac, S.gran, S.jc, S.direcao],
  },

  "conc-cnu2025": {
    grupo: "Concursos",
    t: "CNU 2025 — Técnico em Regulação de Aviação Civil",
    r: "Edital, vagas, banca e etapas.",
    h:
      kv([
        ["Concurso", "CNU 2025 (Bloco 9 — Intermediário/Regulação)"],
        ["Banca", "FGV"],
        ["Vagas", "70 imediatas"],
        ["Cargo", "Técnico em Regulação de Aviação Civil"],
        ["Escolaridade", "Ensino médio"],
        ["Salário inicial", "R$ 8.053,32 (edital)"],
        ["Teto da carreira", "R$ 14.543,18"],
        ["Taxa de inscrição", "R$ 70,00"],
        ["Prova objetiva", "05/10/2025 (228 cidades)"],
        ["Discursivas", "07/12/2025"],
      ]) +
      h("Especialidades") +
      ul(["Geral", "Manutenção Aeronáutica", "Padrões Operacionais", "Segurança em Voo"]) +
      h("Atribuições") +
      `<p>Apoio técnico às atividades de regulação, fiscalização e controle da aviação civil, estudos e implementação de políticas públicas no setor.</p>` +
      ul([
        "Jornada de 40 horas semanais.",
        "Progressão por classes e padrões, com reajustes gradativos.",
        "Estrutura salarial atualizada pela MP nº 1.286/2024.",
      ]) +
      av("Algumas matérias citam R$ 8.697,59 como remuneração dos aprovados (valor atualizado). O valor do edital é R$ 8.053,32."),
    rel: ["conc-tec-reg", "conc-situacao"],
    f: [S.gran, S.estanac],
  },

  "conc-pedido2026": {
    grupo: "Concursos",
    t: "Pedido de concurso ANAC — 169 vagas",
    r: "107 Analistas + 62 Técnicos (previsão).",
    h:
      kv([
        ["Vagas pedidas", "169 + cadastro de reserva"],
        ["Analista Administrativo", "107 vagas · superior · R$ 16.254,27"],
        ["Técnico Administrativo", "62 vagas · médio · R$ 8.260,02"],
        ["Quem decide", "Ministério da Gestão (MGI)"],
        ["Cronograma projetado", "Edital ago/2026, provas out/2026, nomeação fev/2027"],
      ]) +
      av("Pedido não é concurso autorizado. Nas fontes que encontrei, o aval do MGI ainda não havia sido confirmado e o cronograma projetado já passou. Os valores do pedido são previsões, não valem até a publicação de um edital."),
    rel: ["conc-tec-adm", "conc-analista", "conc-situacao"],
    f: [S.jc, S.direcao, S.estanac],
  },

  "conc-tec-adm": {
    grupo: "Concursos",
    t: "Técnico Administrativo",
    r: "Nível médio · R$ 7.648,17 (tabela) / R$ 8.260,02 (pedido 2026)",
    h:
      kv([
        ["Nível", "Médio"],
        ["Salário (tabela pós-2024)", "R$ 7.648,17"],
        ["Previsto no pedido de 2026", "R$ 8.260,02"],
        ["Vagas no pedido", "62"],
        ["Jornada", "40 h semanais"],
      ]) +
      `<p>Cargo de apoio administrativo à atividade-fim da agência. Exige ensino médio completo.</p>` +
      av("Valores variam entre fontes e dependem de edital. O que vale é o edital publicado."),
    rel: ["conc-pedido2026"],
    f: [S.jc, S.estanac],
  },

  "conc-tec-reg": {
    grupo: "Concursos",
    t: "Técnico em Regulação de Aviação Civil",
    r: "Nível médio · R$ 8.053,32 inicial · até R$ 14.543,18",
    h:
      kv([
        ["Nível", "Médio"],
        ["Salário inicial (CNU 2025)", "R$ 8.053,32"],
        ["Teto", "R$ 14.543,18"],
        ["Citado após ajuste", "R$ 8.697,59"],
        ["Vagas no CNU 2025", "70"],
      ]) +
      `<p>Apoio técnico à regulação, fiscalização e controle da aviação civil.</p>` +
      ul(["Especialidades: Geral, Manutenção Aeronáutica, Padrões Operacionais e Segurança em Voo.", "Banca FGV (CNU 2025)."]),
    rel: ["conc-cnu2025"],
    f: [S.gran, S.estanac],
  },

  "conc-analista": {
    grupo: "Concursos",
    t: "Analista Administrativo",
    r: "Nível superior · R$ 15.050,25 (tabela) / R$ 16.254,27 (pedido 2026)",
    h:
      kv([
        ["Nível", "Superior (qualquer área, conforme edital)"],
        ["Salário (tabela pós-2024)", "R$ 15.050,25"],
        ["Previsto no pedido de 2026", "R$ 16.254,27"],
        ["Vagas no pedido", "107"],
      ]) +
      `<p>Cargo de apoio de nível superior à atividade-fim da ANAC.</p>` +
      av("O requisito de curso depende do edital. Confirme quando for publicado."),
    rel: ["conc-pedido2026"],
    f: [S.jc, S.estanac],
  },

  "conc-especialista": {
    grupo: "Concursos",
    t: "Especialista em Regulação de Aviação Civil",
    r: "Nível superior · R$ 16.413,35 · o cargo para quem é piloto",
    h:
      kv([
        ["Nível", "Superior"],
        ["Salário inicial", "R$ 16.413,35"],
        ["Último edital", "2023 (Cebraspe)"],
        ["Jornada", "40 h semanais"],
      ]) +
      h("Para quem é piloto: Área 1") +
      `<p>Diploma de nível superior em qualquer área <strong>mais</strong> licença emitida ou convalidada pela ANAC de
      <strong>Piloto Comercial (avião ou helicóptero)</strong> ou <strong>Piloto de Linha Aérea (avião ou helicóptero)</strong>.</p>` +
      ul([
        "Há outras áreas (Área 2, Área 3 e outras) com requisitos próprios, definidos em edital.",
        "É a combinação de formação de piloto com a carreira pública.",
      ]) +
      dica("Se a carreira pública te interessa, faça o PC e uma graduação em paralelo. As duas juntas abrem a Área 1."),
    rel: ["pc-requisitos", "anac-economica"],
    f: [S.estanac, S.direcao],
  },

  "conc-estudo": {
    grupo: "Concursos",
    t: "Como se preparar para o concurso",
    r: "Passo a passo prático.",
    h:
      ul([
        "<strong>Leia o último edital</strong> do mesmo cargo: conteúdo e peso das provas mudam pouco entre edições.",
        "Estude <strong>português, raciocínio lógico, noções de administração pública e legislação do setor</strong> (Lei 11.182/2005 é essencial).",
        "Para cargos técnicos de aviação, estude também <strong>regulamentos RBAC</strong> e conceitos de segurança operacional.",
        "Inglês técnico ajuda em qualquer carreira ligada à aviação.",
        "Resolva provas anteriores da banca (FGV, Cebraspe).",
        "Acompanhe o pedido de autorização e o edital no portal da ANAC e em sites de concursos.",
      ]) +
      av("O conteúdo programático oficial de cada concurso está no edital. Este cartão é um guia geral, não substitui o edital."),
    rel: ["conc-situacao"],
    f: [S.anac],
  },
});

})();
