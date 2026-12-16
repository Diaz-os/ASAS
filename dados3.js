// ==========================================================
// Asas do Brasil — parte 3
// CAVAG (piloto agrícola) · Plano de estudo · Fluxogramas
// ==========================================================
(function () {
  const { ul, tb, av, dica, kv, h } = window.H;
  const S = window.S;

  Object.assign(S, {
    anacpaga: ["gov.br — Incluir habilitação de Piloto Agrícola (PAGA/PAGH)", "https://www.gov.br/pt-br/servicos/incluir-habilitacao-para-piloto-agricola-aviao-paga-ou-helicoptero-pagh"],
    agair: ["AgAir Update — Curso de formação de pilotos agrícolas (CAVAG)", "https://www.agairupdate.com/curso-de-formacao-de-pilotos-agricolas-cavag/"],
    apg: ["Aeroclube de Ponta Grossa — Aviação agrícola", "https://aeroclubepg.com.br/agricola.html"],
    jc2: ["Jornal do Comércio — Escola de aviação agrícola de Cachoeira do Sul", "https://www.jornaldocomercio.com/mapa-economico-2023/regiao-centro/2026/05/1246069-escola-de-aviacao-agricola-de-cachoeira-do-sul-forma-pilotos-de-todo-o-brasil.html"],
    ts02: ["gov.br — Tomada de Subsídios 02/SPL/2024 (formação de pilotos agrícolas)", "https://www.gov.br/participamaisbrasil/tomada-de-subsidios-n-02-spl-anac-sobre-a-formacao-de-pilotos-agricolas"],
    fgvb9: ["FGV — Bloco temático 9 do CNU 2025", "https://conhecimento.fgv.br/sites/default/files/concursos/cpnu2_anexo_blocotematico9.pdf"],
    focus: ["Focus Concursos — Concurso NAV Brasil: o que estudar", "https://noticias.focusconcursos.com.br/noticias/concurso-nav-brasil-veja-o-que-estudar-e-como-se-preparar-para-as-provas-da-fgv"],
    fgvnav: ["FGV — Concurso NAV Brasil 2026 (edital e provas)", "https://conhecimento.fgv.br/concursos/navbrasil26"],
    manuais: ["ANAC — Manuais de cursos (MCA 58)", "https://www.gov.br/anac/pt-br/centrais-de-conteudo/biblioteca/manuais-de-cursos-da-anac-1"],
    rbac61: ["ANAC — RBAC 61 (texto vigente)", "https://www.anac.gov.br/assuntos/legislacao/legislacao-1/rbha-e-rbac/rbac/rbac-61"],
    orient: ["ANAC — Orientações aos candidatos das provas", "https://www2.anac.gov.br/arquivos/pdf/OrientacoesAosCandidatos.pdf"],
  });

  Object.assign(window.DADOS, {
    // =======================================================
    //  CAVAG — Curso de Aviação Agrícola
    // =======================================================
    "cavag-info": {
      grupo: "CAVAG",
      t: "O que é o CAVAG",
      r: "Curso de Aviação Agrícola: a especialização do piloto agrícola.",
      h:
        `<p><strong>CAVAG</strong> é o <strong>Curso de Aviação Agrícola</strong>. Ele forma o piloto agrícola, que opera aviões em aplicação de defensivos,
        semeadura, fertilização e combate a incêndio florestal, trabalhando em empresas de serviço aeroagrícola ou para proprietários rurais.</p>` +
        kv([
          ["O que é", "Curso de Aviação Agrícola"],
          ["Resultado", "Habilitação de Piloto Agrícola Avião (PAGA) ou Helicóptero (PAGH)"],
          ["Pré-requisito de horas", "Cerca de 370 h de voo (veja “Requisitos e horas”)"],
          ["Voo prático do curso", "30 a 32 h (avião); 23 h (helicóptero)"],
          ["Teoria", "Cerca de 120 h de aula"],
          ["Total para a habilitação", "400 h de voo (200 na categoria, 100 como piloto em comando)"],
        ]) +
        h("Onde o CAVAG entra no caminho") +
        ul([
          "<strong>PP</strong> (cerca de 40 h) → <strong>PC</strong> (soma até cerca de 150 h) → ganhar horas (por exemplo como <strong>instrutor</strong>) → <strong>CAVAG</strong>.",
          "Uma escola de Cachoeira do Sul descreve exatamente essa sequência: PP, PC, INVA e, por último, a especialização agrícola.",
        ]) +
        av("A ANAC abriu consulta pública (Tomada de Subsídios 02/SPL/2024) para revisar as regras de formação de pilotos agrícolas, incluindo as 400 horas. Antes de se matricular, confirme as regras vigentes no RBAC 61 e na escola."),
      rel: ["cavag-requisitos", "cavag-etapas", "cavag-habilitacao", "car-agricola"],
      f: [S.agair, S.anacpaga, S.jc2, S.ts02],
    },

    "cavag-requisitos": {
      grupo: "CAVAG",
      t: "CAVAG · Requisitos e horas",
      r: "370 h para entrar, 400 h para a habilitação.",
      h:
        `<p>Há dois números que parecem divergir, mas se complementam: a <strong>escola</strong> pede cerca de <strong>370 h</strong> para você <em>começar</em> o curso, e a
        <strong>regra da ANAC</strong> exige <strong>400 h</strong> no total para a <em>habilitação</em> (370 h anteriores + 30 a 32 h do curso prático).</p>` +
        tb(
          ["Exigência", "Valor", "Quem cita"],
          [
            ["Horas totais de voo para a habilitação PAGA", "400 h", "ANAC (RBAC 61, subparte N)"],
            ["Horas na categoria da aeronave", "Pelo menos 200 h", "ANAC"],
            ["Horas como piloto em comando", "Pelo menos 100 h", "ANAC"],
            ["Horas para entrar no CAVAG (Ponta Grossa)", "370 h, com 100 h em comando e 200 h em avião", "Aeroclube de Ponta Grossa"],
            ["Horas que podem contar", "Planador, helicóptero e experimental registrado na ANAC contam para o mínimo", "Aeroclube de Ponta Grossa"],
            ["Habilitação de classe", "Monomotor válida", "Aeroclube de Ponta Grossa"],
            ["CMA", "Válido", "Aeroclube de Ponta Grossa"],
            ["Licença", "Piloto Comercial (AgAir, 2018)", "AgAir Update"],
            ["Curso teórico", "Aprovado pela ANAC, concluído com aproveitamento", "ANAC"],
            ["Prova teórica", "Aprovação em exame da ANAC nos últimos 12 meses", "ANAC"],
            ["Exame de proficiência", "Como piloto em comando, nas manobras do RBAC 61.243(a)(4)", "ANAC"],
          ]
        ) +
        av("As regras estão sob revisão (consulta pública de 2024). Confirme o texto vigente do RBAC 61 e o programa de instrução (IS 141-007D)."),
      rel: ["cavag-caminho", "cavag-etapas", "cavag-habilitacao"],
      f: [S.anacpaga, S.apg, S.agair, S.ts02],
    },

    "cavag-caminho": {
      grupo: "CAVAG",
      t: "CAVAG · Caminho completo e horas",
      r: "De zero a piloto agrícola: PP → PC → horas → CAVAG.",
      h:
        tb(
          ["Etapa", "Horas (referência)", "Observação"],
          [
            ["PP", "40 h (35 h em curso aprovado; na prática 55 a 70 h)", "Sem remuneração"],
            ["PC", "Soma até cerca de 150 h (fontes divergem: 110 a 200 h)", "Permite voar profissionalmente"],
            ["Ganhar horas até ~370 h", "Faltam cerca de 220 h", "Instrução (INVA), táxi aéreo, voos de aprimoramento"],
            ["CAVAG (prático)", "30 a 32 h", "Primeira fase em duplo comando, depois solo e carga crescente"],
            ["Total", "Cerca de 400 h", "Habilitação PAGA"],
          ]
        ) +
        dica("A etapa que mais pesa no bolso é juntar as ~220 h entre o PC e o CAVAG. Ser instrutor (INVA) é a forma mais citada de somar essas horas sendo pago."),
      rel: ["inva-horas", "inva-requisitos", "cavag-custos"],
      f: [S.jc2, S.agair, S.loop],
    },

    "cavag-etapas": {
      grupo: "CAVAG",
      t: "CAVAG · Como é o curso (etapas)",
      r: "Teoria, fase básica, fase avançada e checagem.",
      h:
        h("Teoria (cerca de 120 h)") +
        ul([
          "Aviação agrícola e agricultura: semeadura, defensivos, toxicologia, pragas e doenças.",
          "Meteorologia aplicada, legislação aeroagrícola, calibração de aeronaves, teoria da gota, DGPS agrícola.",
          "Controle de vetores, combate a incêndios florestais e custos operacionais.",
        ]) +
        h("Prática (30 a 32 h no avião)") +
        ul([
          "<strong>Fase básica:</strong> aeronaves de duplo comando (por exemplo Aeroboero 180, American Champion Citabria, Piper PA-18), avaliação inicial, treino de aplicação com DGPS simulado e primeiro voo solo (cerca de 12 h na AgAir).",
          "<strong>Fase avançada:</strong> aeronaves agrícolas (Embraer Ipanema 201/201A e Piper Pawnee PA-25-235), voos com carga para calibração e áreas de aplicação com DGPS.",
          "Manobras de voo a baixa altura, identificação de obstáculos e normas de segurança.",
        ]) +
        h("Avaliação") +
        ul(["Voo de checagem e prova teórica.", "Aprovado, você segue para o processo de inclusão da habilitação na ANAC."]) +
        av("As informações dos modelos de avião e das horas vêm de duas escolas (Ponta Grossa e AgAir) e de uma reportagem. O programa oficial está na IS 141-007D (seções 7.8 e 8.8)."),
      rel: ["cavag-habilitacao", "cavag-estudo"],
      f: [S.apg, S.agair, S.jc2, S.ts02],
    },

    "cavag-habilitacao": {
      grupo: "CAVAG",
      t: "CAVAG · Como pedir a habilitação (PAGA) na ANAC",
      r: "Documentos, taxa de R$ 150, prazo e validade.",
      h:
        kv([
          ["Taxa", "TFAC código 010101: R$ 150,00"],
          ["Análise", "Até 10 dias corridos"],
          ["Validade da habilitação", "24 meses"],
          ["Acesso", "Conta gov.br nível Prata ou Ouro"],
          ["Sistema", "SACI da ANAC"],
        ]) +
        h("Documentos") +
        ul([
          "Requerimento padrão preenchido, datado e assinado.",
          "Documento oficial de identificação com foto.",
          "Certificado do curso teórico (concluído nos últimos 12 meses).",
          "Certificado do curso prático.",
          "Comprovante de aprovação no exame de proficiência.",
          "Comprovante de pagamento da TFAC.",
        ]) +
        h("Passo a passo") +
        ul([
          "Abra a solicitação no SACI e gere a GRU da TFAC.",
          "Pague a taxa.",
          "Abra o processo no SACI informando o CANAC e os 6 primeiros dígitos do número da solicitação, anexando os documentos digitalizados.",
        ]) +
        dica("Se a aeronave tiver só um tripulante, o exame de proficiência pode ser feito por avaliação de campo, com o avaliador no solo."),
      rel: ["cavag-requisitos"],
      f: [S.anacpaga],
    },

    "cavag-custos": {
      grupo: "CAVAG",
      t: "CAVAG · Quanto custa",
      r: "O valor do curso não é divulgado nas fontes. Veja como estimar.",
      h:
        av("Nenhuma das páginas que consultei (AgAir, Aeroclube de Ponta Grossa, escola de Cachoeira do Sul) publica o preço do CAVAG. Peça orçamento por escrito às escolas.") +
        `<p>Como montar sua estimativa:</p>` +
        tb(
          ["Parte do custo", "Referência"],
          [
            ["PP", "R$ 22 mil a R$ 63 mil (conforme fonte, região e escola)"],
            ["PC", "R$ 30 mil a R$ 150 mil (depende do que a fonte inclui)"],
            ["Horas entre o PC e ~370 h (cerca de 220 h)", "Se você paga: horas × valor da hora (R$ 600 a R$ 1.200/h para locação). Se for instrutor, as horas entram como parte da renda"],
            ["CAVAG (30 a 32 h de voo + teoria)", "Peça orçamento; aeronave agrícola costuma ter hora própria"],
            ["TFAC da habilitação", "R$ 150,00"],
          ]
        ) +
        dica("Pergunte: o valor inclui teoria, voo de checagem, material, alojamento e a taxa da prova? Há turmas fixas (por exemplo, o aeroclube lista seis datas de início por ano)?"),
      rel: ["inv-total", "cavag-caminho", "car-agricola"],
      f: [S.apg, S.aero2, S.anacpaga],
    },

    "cavag-mercado": {
      grupo: "CAVAG",
      t: "CAVAG · Mercado e salário do piloto agrícola",
      r: "Copiloto R$ 8–15 mil · Comandante R$ 18–40 mil (estimativas).",
      h:
        tb(
          ["Função", "Faixa mensal (estimativa)"],
          [
            ["Copiloto agrícola", "R$ 8.000 a R$ 15.000"],
            ["Comandante agrícola", "R$ 18.000 a R$ 40.000 (na safra)"],
          ]
        ) +
        ul([
          "Uma escola afirma que cerca de 95% dos formados entram rapidamente no mercado (dado da própria escola, não verificado).",
          "A operação exige equipe: piloto, engenheiro agrônomo responsável e técnico agrícola.",
          "Há fiscalização da ANAC, do Ministério da Agricultura, de órgãos ambientais e do Ibama.",
          "Trabalho sazonal e regional (ligado ao calendário das safras).",
          "A ANAC limita atualmente a formação de alunos estrangeiros.",
        ]) +
        av("Faixas de um blog de marketing; a própria fonte traz números diferentes entre tabela e FAQ. Valide com empresas aeroagrícolas."),
      rel: ["car-agricola", "cavag-custos"],
      f: [S.aero, S.jc2],
    },

    "cavag-estudo": {
      grupo: "CAVAG",
      t: "CAVAG · O que estudar",
      r: "Plano de estudo para a teoria agrícola.",
      h:
        ul([
          "<strong>Agricultura:</strong> culturas, semeadura, adubação, defensivos e pragas.",
          "<strong>Toxicologia e segurança:</strong> classes de produtos, EPI, descontaminação, emergências.",
          "<strong>Aplicação aérea:</strong> teoria da gota, deriva, calibração de barras e bicos, faixa de aplicação, DGPS.",
          "<strong>Meteorologia aplicada:</strong> vento, temperatura, umidade e inversão térmica na aplicação.",
          "<strong>Legislação aeroagrícola:</strong> regras da ANAC, do Ministério da Agricultura e ambientais.",
          "<strong>Operação:</strong> planejamento da missão, obstáculos, baixa altura, combate a incêndio florestal.",
          "<strong>Gestão:</strong> custos operacionais.",
        ]) +
        dica("Use o cronograma de 8 a 12 semanas na aba Plano de estudo (monte o seu pelo gerador) e dedique 2 semanas só a aplicação aérea e meteorologia."),
      rel: ["cavag-etapas", "est-metodo"],
      f: [S.agair, S.jc2],
    },

    // =======================================================
    //  PLANO DE ESTUDO — método e recursos
    // =======================================================
    "est-metodo": {
      grupo: "Plano de estudo",
      t: "Método: como estudar para passar",
      r: "Estudar menos horas, com mais retenção.",
      h:
        h("A regra dos três tempos") +
        ul([
          "<strong>Aprender</strong> (teoria, leitura ativa, resumo próprio).",
          "<strong>Praticar</strong> (questões, simulados, problemas de navegação e cálculo).",
          "<strong>Revisar</strong> (revisão espaçada e erro-log).",
        ]) +
        tb(
          ["Fase do plano", "Teoria", "Questões", "Revisão"],
          [
            ["Base", "55%", "25%", "20%"],
            ["Aprofundamento", "25%", "55%", "20%"],
            ["Reta final", "10%", "50% (simulados)", "40%"],
          ]
        ) +
        h("Bloco de estudo") +
        ul([
          "50 minutos de foco total + 10 minutos de pausa. Celular fora da mesa.",
          "No fim de cada bloco, escreva em 3 linhas o que aprendeu (sem olhar).",
          "Estude a matéria mais difícil no seu melhor horário.",
        ]) +
        h("Questões") +
        ul([
          "Sempre leia o gabarito comentado, inclusive das que acertou por chute.",
          "Registre cada erro no erro-log (veja o cartão específico).",
          "Para provas de banca (ANAC, FGV), treine o <strong>estilo</strong> da banca, não só o conteúdo.",
        ]) +
        av("Percentuais e tempos são recomendações práticas comuns em preparação para provas, não regras oficiais."),
      rel: ["est-revisao", "est-errolog", "est-simulados", "est-rotina"],
      f: [],
    },

    "est-rotina": {
      grupo: "Plano de estudo",
      t: "Rotina semanal modelo",
      r: "Como distribuir as horas ao longo da semana.",
      h:
        tb(
          ["Dia", "Foco"],
          [
            ["Segunda", "Teoria nova (matéria 1) + 10 questões"],
            ["Terça", "Teoria nova (matéria 2) + 10 questões"],
            ["Quarta", "Questões das duas matérias da semana + erro-log"],
            ["Quinta", "Teoria nova (continuação) + revisão de 24 h"],
            ["Sexta", "Questões mistas + revisão de 7 dias"],
            ["Sábado", "Simulado (parcial ou completo) + correção"],
            ["Domingo", "Planejar a próxima semana, revisar o erro-log, descanso"],
          ]
        ) +
        ul([
          "Com 5 h por semana: 3 dias de estudo (cerca de 1h40 por dia).",
          "Com 6 a 12 h por semana: 5 dias.",
          "Acima disso: 6 dias, mantendo 1 dia sem estudo para descansar.",
        ]) +
        dica("Marque os blocos no calendário como compromisso. O plano falha mais por falta de horário fixo do que por falta de vontade."),
      rel: ["est-metodo", "est-descanso"],
      f: [],
    },

    "est-revisao": {
      grupo: "Plano de estudo",
      t: "Revisão espaçada (24 h, 7 dias, 30 dias)",
      r: "Como não esquecer o que já estudou.",
      h:
        ul([
          "<strong>24 horas depois:</strong> releia seu resumo e refaça 5 questões do tema.",
          "<strong>7 dias depois:</strong> refaça as questões que errou e 5 novas.",
          "<strong>30 dias depois:</strong> revisão rápida e uma bateria curta de questões.",
          "Antes de cada simulado, passe os olhos nos resumos das matérias de maior peso.",
        ]) +
        av("Técnica amplamente usada em estudo para provas. Os intervalos são orientativos."),
      rel: ["est-metodo", "est-errolog"],
      f: [],
    },

    "est-simulados": {
      grupo: "Plano de estudo",
      t: "Simulados: quando e como",
      r: "A forma mais rápida de achar pontos fracos.",
      h:
        ul([
          "Faça simulados com o <strong>mesmo número de questões e o mesmo tempo</strong> da prova real.",
          "Comece na fase de aprofundamento (um a cada 2 semanas) e passe a semanal na reta final.",
          "Meta realista: subir a nota um pouco a cada simulado. Se a nota empacar, o problema costuma ser método, não horas.",
          "Depois do simulado, gaste o mesmo tempo corrigindo: classifique cada erro (falta de conteúdo, desatenção, interpretação, tempo).",
        ]) +
        tb(
          ["Prova", "Meta de simulado sugerida"],
          [
            ["PP ANAC", "Acima de 80% para entrar com margem (a aprovação é 70%)"],
            ["PC ANAC", "Acima de 80% (aprovação em 70%, segundo a documentação consultada)"],
            ["Concursos (ANAC e NAV)", "Acima da nota de corte da última prova da mesma banca, com folga"],
          ]
        ),
      rel: ["est-errolog", "est-diaprova"],
      f: [S.orient],
    },

    "est-errolog": {
      grupo: "Plano de estudo",
      t: "Erro-log (caderno de erros)",
      r: "Transforme erro em ponto de estudo.",
      h:
        `<p>Uma planilha ou caderno com colunas simples:</p>` +
        tb(
          ["Data", "Matéria", "Tópico", "Tipo de erro", "O que a resposta correta ensina"],
          [["12/01", "Meteorologia", "Frentes frias", "Conteúdo", "Frente fria: ar frio avança sob o quente, nuvens cumuliformes"]]
        ) +
        ul([
          "Tipos de erro: <strong>conteúdo</strong>, <strong>desatenção</strong>, <strong>interpretação</strong>, <strong>tempo</strong>, <strong>cálculo</strong>.",
          "Revise o erro-log todo domingo e antes de cada simulado.",
          "Os tópicos que mais aparecem no erro-log viram prioridade da semana seguinte.",
        ]),
      rel: ["est-revisao", "est-simulados"],
      f: [],
    },

    "est-descanso": {
      grupo: "Plano de estudo",
      t: "Descanso, saúde e constância",
      r: "Sem isso, o plano quebra.",
      h:
        ul([
          "Dormir bem vale mais do que uma hora a mais de estudo.",
          "1 dia por semana sem estudar.",
          "Para os planos de piloto e de NAV Brasil: cuide do <strong>CMA</strong> e da saúde (visão, audição, pressão) desde o início.",
          "Para o NAV Brasil: o curso de formação e os testes de aptidão física e psicológica pedem condicionamento; inclua exercícios na rotina.",
          "Se a vida apertar, use o mínimo de <strong>30 minutos por dia</strong> em vez de parar.",
        ]),
      rel: ["flx-desvios", "est-rotina"],
      f: [S.emctr],
    },

    "est-diaprova": {
      grupo: "Plano de estudo",
      t: "Semana e dia da prova",
      r: "Checklist para não perder pontos à toa.",
      h:
        ul([
          "<strong>2 semanas antes:</strong> só simulados completos, resumos e erro-log. Nada de matéria nova.",
          "<strong>3 dias antes:</strong> confirme local, horário, documentos e como chegar.",
          "<strong>Véspera:</strong> revisão leve e sono completo.",
          "<strong>No dia:</strong> chegue com antecedência, leve documento com foto e caneta (se a prova for em papel).",
          "<strong>Durante:</strong> leia todas as alternativas, marque as dúvidas e volte depois. Cuide do tempo.",
          "<strong>Depois:</strong> compare com o gabarito, anote a nota e use o resultado para ajustar o próximo passo.",
        ]) +
        av("As regras exatas (horários, documentos e itens permitidos) estão no edital ou nas orientações da ANAC para cada prova."),
      rel: ["est-simulados"],
      f: [S.orient],
    },

    "est-recursos": {
      grupo: "Plano de estudo",
      t: "Onde estudar (materiais)",
      r: "Fontes oficiais e como usá-las.",
      h:
        ul([
          "<strong>RBAC 61, 67 e 91</strong> e demais regulamentos: no site da ANAC.",
          "<strong>Manuais de cursos da ANAC (MCA 58)</strong>: conteúdo de referência dos cursos de piloto.",
          "<strong>Orientações da ANAC aos candidatos</strong> e ementas das provas teóricas (veja no portal da ANAC).",
          "<strong>Editais e provas anteriores</strong> da FGV: página do concurso no site da FGV (NAV Brasil 2026 e CNU 2025, Bloco 9).",
          "<strong>Sua escola ou aeroclube:</strong> apostilas, simulados e aulas.",
          "<strong>Simulados:</strong> use os da escola e de plataformas confiáveis; confira sempre a atualização do conteúdo.",
        ]) +
        dica("Prefira materiais atualizados com o RBAC vigente: regulamentos mudam por emendas e questões antigas podem ter respostas desatualizadas."),
      rel: ["est-metodo"],
      f: [S.manuais, S.rbac61, S.orient, S.fgvnav, S.fgvb9],
    },

    // =======================================================
    //  MATÉRIAS DE CADA PROVA
    // =======================================================
    "mat-pp": {
      grupo: "Plano de estudo",
      t: "PP · Matérias e tópicos",
      r: "O que estudar para a banca ANAC do Piloto Privado.",
      h:
        kv([
          ["Questões", "100 objetivas (fonte: Loop Aviation)"],
          ["Aprovação", "70%"],
          ["Taxa por tentativa", "R$ 115,00"],
        ]) +
        tb(
          ["Matéria (peso sugerido de estudo)", "Tópicos principais"],
          [
            ["Regulamentos e legislação (20%)", "CBA (Lei 7.565/1986), Lei do Aeronauta (7.183/1984), RBAC 61, 67 e 91, ICA 100-12 (regras do ar e serviços de tráfego aéreo), plano de voo, SIPAER e prevenção de acidentes"],
            ["Teoria de voo (20%)", "Atmosfera padrão, forças do voo, sustentação e arrasto, estol e parafuso, estabilidade e controle, flaps, fator de carga, efeito solo, hélice"],
            ["Conhecimentos técnicos e sistemas (20%)", "Motor a pistão, hélice, combustível e lubrificação, sistema elétrico, instrumentos (pitot-estático, giroscópicos), peso e balanceamento, performance"],
            ["Meteorologia (20%)", "Pressão, temperatura, umidade, vento, nuvens e estabilidade, frentes, trovoadas, gelo, nevoeiro, METAR/TAF/SIGMET"],
            ["Navegação aérea (15%)", "Cartas, coordenadas, rumos, deriva, triângulo de vento, tempo, distância e combustível, rádio-auxílios (VOR/NDB), GPS, planejamento VFR"],
            ["Fatores humanos e segurança (5%)", "Fisiologia do voo, hipóxia, desorientação, CRM, tomada de decisão"],
          ]
        ) +
        av("Os pesos são sugestões para organizar o estudo, não pesos oficiais. As fontes divergem no número de matérias (5 ou 7); a lista exata está na ementa da ANAC e no programa do seu curso. Uma lista antiga de prova citava ICA 100-11/12, MCA 100-11, regras do ar, VFR, SIPAER, CBA, Lei do Aeronauta e RBHA 91 (subpartes A a D)."),
      rel: ["pp-teoria", "est-recursos"],
      f: [S.loop, S.orient, S.manuais],
    },

    "mat-pc": {
      grupo: "Plano de estudo",
      t: "PC · Matérias e tópicos",
      r: "O que estudar para a banca ANAC do Piloto Comercial.",
      h:
        kv([
          ["Questões", "Confirme na ANAC (a fonte consultada não informa)"],
          ["Aprovação", "70% (segundo documentação consultada)"],
          ["Diferença para o PP", "Soma regras de voo por instrumentos (IFR) e conteúdos mais avançados"],
        ]) +
        tb(
          ["Matéria (peso sugerido de estudo)", "Tópicos principais"],
          [
            ["Regulamentos e profissão (20%)", "RBAC 61 (PC), 67, 91, noções de 119/121/135, CBA, Lei do Aeronauta (jornada e repouso), ICA 100-12, responsabilidades do piloto em comando"],
            ["Teoria de voo e performance (20%)", "Performance de decolagem, subida, cruzeiro e pouso, altitude-densidade, alcance e autonomia, peso e balanceamento avançado, estol e recuperações"],
            ["Conhecimentos técnicos e sistemas (15%)", "Hélice de passo variável, trem retrátil, sistemas hidráulico, elétrico e de pressurização, noções de turbina, aviônicos e piloto automático"],
            ["Meteorologia (15%)", "Meteorologia sinótica, jet stream, cisalhamento, tempestades, gelo, cartas significativas, METAR/TAF/SIGMET"],
            ["Navegação e voo por instrumentos (20%)", "Regras IFR, cartas IFR (SID/STAR/IAC), espera e aproximação, VOR/ILS/GNSS, planejamento IFR, fraseologia ATC"],
            ["Fatores humanos, CRM e segurança (10%)", "CRM e gerenciamento de ameaças e erros, fadiga, fisiologia, SMS"],
          ]
        ) +
        av("Uma fonte lista 5 matérias no resumo e 9 no passo a passo do PC. Use a ementa oficial e o programa do seu curso como referência final."),
      rel: ["pc-requisitos", "est-recursos"],
      f: [S.loop, S.orient, S.manuais],
    },

    "mat-anac": {
      grupo: "Plano de estudo",
      t: "Concurso ANAC · Matérias (modelo CNU Bloco 9)",
      r: "Estrutura da prova do Técnico em Regulação (CNU 2025, FGV).",
      h:
        kv([
          ["Prova objetiva", "68 questões (peso 1, nota máxima 68)"],
          ["Português e Realidade Brasileira", "20 questões"],
          ["Direito", "11 questões"],
          ["Matemática", "13 questões"],
          ["Regulação", "24 questões"],
          ["Redação (discursiva)", "Peso 1, nota máxima 30"],
          ["Títulos", "Peso 2, nota máxima 2"],
          ["Nota final", "100 pontos"],
        ]) +
        tb(
          ["Matéria", "Tópicos prováveis"],
          [
            ["Português e Realidade Brasileira", "Interpretação de textos (estilo FGV), coesão e coerência, gramática, pontuação, redação oficial; atualidades, história, geografia e economia do Brasil"],
            ["Direito", "Constitucional (direitos fundamentais, administração pública), administrativo (princípios, atos, poderes, licitações, serviços públicos), processo administrativo, agentes públicos"],
            ["Matemática", "Razão e proporção, porcentagem, regra de três, juros, probabilidade, análise combinatória, lógica, tabelas e gráficos"],
            ["Regulação", "Papel regulador do Estado, agências reguladoras, boas práticas regulatórias, análise de impacto, processo administrativo sancionador"],
            ["Redação", "Dissertação argumentativa, estrutura, argumentos e coesão (treino semanal)"],
          ]
        ) +
        ul([
          "O edital do Bloco 9 <strong>não traz</strong> um conteúdo programático específico de aviação civil; a matéria de Regulação trata de temas gerais.",
          "Os <strong>títulos</strong> (nota máxima 2) incluem licença de piloto, cursos técnicos e certificado de inglês.",
          "Nível superior (Analista e Especialista) terá conhecimentos específicos próprios no edital futuro.",
        ]) +
        av("Os tópicos de cada matéria são prováveis, com base na estrutura divulgada. O conteúdo oficial está no edital. Um novo concurso pode mudar a estrutura."),
      rel: ["conc-cnu2025", "conc-estudo"],
      f: [S.fgvb9, S.gran, S.estanac],
    },

    "mat-nav": {
      grupo: "Plano de estudo",
      t: "Concurso NAV Brasil · Matérias (Operador de Torre)",
      r: "Português, Raciocínio Lógico, Inglês, Legislação e Informática.",
      h:
        kv([
          ["Disciplinas", "Português, Legislação e Ética, Raciocínio Lógico, Informática e Inglês"],
          ["Peso destacado", "Inglês e Raciocínio Lógico"],
          ["Duração (nível médio)", "3h30"],
          ["Formato", "Objetiva, 5 alternativas"],
          ["Aprovação", "Pelo menos 50% no total e nota maior que zero em cada matéria"],
          ["Depois da prova", "Curso de formação de controlador e Estágio Operacional, com CMA válido sem restrições"],
        ]) +
        tb(
          ["Matéria", "Tópicos prováveis"],
          [
            ["Inglês", "Leitura e interpretação, gramática, vocabulário de aviação, compreensão auditiva, fraseologia aeronáutica"],
            ["Raciocínio Lógico", "Lógica proposicional, argumentos, sequências, conjuntos, combinatória, probabilidade, porcentagem, tabelas"],
            ["Português", "Interpretação de textos (FGV), gramática, coesão, pontuação, redação oficial"],
            ["Legislação e Ética", "Estatuto das estatais (Lei 13.303/2016), anticorrupção (Lei 12.846/2013), LGPD, conduta e ética profissional, noções de legislação trabalhista"],
            ["Informática", "Sistemas operacionais, pacote de escritório, internet, segurança da informação, nuvem"],
          ]
        ) +
        h("Fora da prova, mas decisivo") +
        ul([
          "<strong>CMA</strong> válido e sem restrições para atividade operacional.",
          "Testes de aptidão física e psicológica.",
          "Fluência em inglês para o curso de formação.",
        ]) +
        av("Os tópicos são prováveis. A estrutura vem de uma matéria de preparação e do edital da FGV. Confirme no edital oficial."),
      rel: ["nav-concurso", "nav-ctr", "est-diaprova"],
      f: [S.focus, S.fgvnav, S.emctr, S.estnav],
    },

    // =======================================================
    //  FLUXOGRAMA — regras e desvios
    // =======================================================
    "flx-regras": {
      grupo: "Fluxograma",
      t: "Regras de ouro do planejamento",
      r: "O objetivo é fixo; o caminho se ajusta.",
      h:
        ul([
          "<strong>1. O objetivo nunca muda por cansaço, atraso ou medo.</strong> Ele só muda por uma decisão consciente, tomada com calma e depois de 30 dias de reflexão.",
          "<strong>2. O que muda é o caminho:</strong> prazo, método, ritmo, recurso financeiro, escola ou concurso-alvo.",
          "<strong>3. Todo desvio tem uma correção escrita.</strong> Se atrasou, replaneje no mesmo dia.",
          "<strong>4. Decida em checkpoints, não no impulso.</strong> Use os checkpoints da semana, da quinzena e do mês.",
          "<strong>5. Registre.</strong> Erro-log, horas estudadas, horas voadas e dinheiro gasto.",
          "<strong>6. Peça ajuda cedo:</strong> instrutor, escola, colegas de estudo.",
        ]),
      rel: ["flx-desvios", "flx-checkpoints"],
      f: [],
    },

    "flx-desvios": {
      grupo: "Fluxograma",
      t: "Tipos de desvio e como corrigir",
      r: "Atraso, método, dinheiro, saúde e motivação.",
      h:
        tb(
          ["Desvio", "Sinal", "Correção (sem mudar o objetivo)"],
          [
            ["Atraso de cronograma", "Menos de 80% da meta da semana", "Compense (até 20%), replaneje cortando tópicos de baixo peso (20 a 50%) ou faça diagnóstico (mais de 50%)"],
            ["Método fraco", "Estuda muito e a nota não sobe", "Troque leitura por questões, use revisão espaçada e erro-log"],
            ["Falta de dinheiro", "Orçamento não cobre a próxima etapa", "Adiar a data, mudar de escola ou região, pacotes, parcelas, bolsas, instrução; nunca endividar-se sem simular"],
            ["Reprovação em prova", "Nota abaixo do corte", "Analise a prova, reforce as matérias fracas, reagende (taxa de R$ 115 nas bancas ANAC) ou mire o próximo edital"],
            ["Saúde (CMA, física)", "Restrição ou lesão", "Siga orientação médica, busque recurso ou ajuste e mantenha o resto do plano"],
            ["Vida (trabalho, família)", "Semanas sem tempo", "Reduza a carga ao mínimo de 30 min por dia e retome o ritmo"],
            ["Motivação", "Procrastinação", "Revise o porquê, divida em metas pequenas e busque parceiro de estudo"],
          ]
        ),
      rel: ["flx-regras", "est-descanso"],
      f: [],
    },

    "flx-checkpoints": {
      grupo: "Fluxograma",
      t: "Checkpoints: semana, quinzena e mês",
      r: "Quando parar para decidir.",
      h:
        tb(
          ["Quando", "Pergunta", "Se a resposta for ruim"],
          [
            ["Toda semana", "Cumpri pelo menos 80% da meta?", "Ver fluxo de estudo: compensar ou replanejar"],
            ["A cada 2 semanas", "O simulado chegou na meta?", "Reforçar as matérias fracas"],
            ["Todo mês", "Estou no prazo do plano geral e do orçamento?", "Ajustar prazo ou recursos; manter o objetivo"],
            ["A cada etapa (PP, PC, edital)", "Preciso mudar de escola, método ou data?", "Decidir com dados do erro-log e do orçamento"],
          ]
        ),
      rel: ["flx-regras", "flx-desvios"],
      f: [],
    },
  });

  // ---------------------------------------------------------
  // Glossário extra
  // ---------------------------------------------------------
  window.GLOSSARIO.push(
    ["CAVAG", "Curso de Aviação Agrícola."],
    ["PAGA / PAGH", "Habilitação de Piloto Agrícola Avião / Helicóptero."],
    ["SACI", "Sistema da ANAC usado para abrir solicitações e processos de licenças e habilitações."],
    ["DGPS", "GPS diferencial (usado na aplicação agrícola)."],
    ["MCA", "Manual do Comando da Aeronáutica (ex.: MCA 58-17, curso de piloto agrícola)."],
    ["ICA", "Instrução do Comando da Aeronáutica (ex.: ICA 100-12, regras do ar)."],
    ["CBA", "Código Brasileiro de Aeronáutica (Lei 7.565/1986)."],
    ["SIPAER", "Sistema de Investigação e Prevenção de Acidentes Aeronáuticos."],
    ["METAR", "Observação meteorológica regular de aeródromo."],
    ["TAF", "Previsão meteorológica de aeródromo."],
    ["SIGMET", "Aviso de fenômenos meteorológicos significativos em rota."],
    ["CRM", "Gerenciamento de recursos da tripulação."],
    ["Erro-log", "Caderno de erros usado para estudar."]
  );
  window.GLOSSARIO.sort((a, b) => a[0].localeCompare(b[0], "pt-BR"));

  // ---------------------------------------------------------
  // Planos de estudo (geradores usam estes dados)
  // p = peso sugerido de estudo (não é peso oficial da prova)
  // ---------------------------------------------------------
  window.PLANOS = {
    pp: {
      nome: "Piloto Privado (PP)",
      banca: "Banca ANAC · 100 questões · aprovação 70%",
      semanas: 16,
      horas: 8,
      detalhe: "mat-pp",
      paralelo: [
        [1, "Fazer o voo de experiência e o CMA (clínica credenciada)."],
        [1, "Pedir orçamento em 3 escolas e confirmar horas médias reais."],
        [2, "Matricular-se e receber o programa de instrução."],
        ["R-2", "Agendar a banca ANAC (taxa de R$ 115) e conferir documentos."],
        ["R", "Combinar com a escola o voo de cheque e as horas de reforço."],
      ],
      materias: [
        { n: "Regulamentos e legislação", p: 20, t: ["CBA e Lei do Aeronauta", "RBAC 61 e 67 (licenças e CMA)", "RBAC 91 (regras gerais)", "ICA 100-12 (regras do ar)", "Plano de voo e serviços de tráfego aéreo", "SIPAER e prevenção de acidentes"] },
        { n: "Teoria de voo", p: 20, t: ["Atmosfera padrão e forças do voo", "Sustentação, arrasto e perfil", "Estol e parafuso", "Estabilidade e controle", "Flaps, fator de carga e efeito solo", "Hélice e efeitos do motor"] },
        { n: "Conhecimentos técnicos e sistemas", p: 20, t: ["Motor a pistão", "Hélice, combustível e lubrificação", "Sistema elétrico", "Instrumentos pitot-estáticos e giroscópicos", "Peso e balanceamento", "Performance e manual de voo"] },
        { n: "Meteorologia", p: 20, t: ["Pressão, temperatura e umidade", "Vento e circulação", "Nuvens e estabilidade", "Massas de ar e frentes", "Trovoadas, gelo e nevoeiro", "METAR, TAF e SIGMET"] },
        { n: "Navegação aérea", p: 15, t: ["Cartas e coordenadas", "Rumos, deriva e triângulo de vento", "Tempo, distância e combustível", "Rádio-auxílios e GPS", "Planejamento de voo VFR"] },
        { n: "Fatores humanos e segurança", p: 5, t: ["Fisiologia do voo", "CRM e tomada de decisão"] },
      ],
    },
    pc: {
      nome: "Piloto Comercial (PC)",
      banca: "Banca ANAC · aprovação 70% (confirme nº de questões)",
      semanas: 24,
      horas: 10,
      detalhe: "mat-pc",
      paralelo: [
        [1, "Verificar o CMA de 1ª classe válido e o PP em dia."],
        [1, "Fechar orçamento completo do caminho até o PC (horas e cheque incluídos)."],
        [2, "Definir a escola e o cronograma de voos (frequência semanal)."],
        ["R-2", "Agendar a banca ANAC do PC e conferir o programa de instrução."],
        ["R", "Combinar com a escola o voo de proficiência."],
      ],
      materias: [
        { n: "Regulamentos e profissão", p: 20, t: ["RBAC 61 (PC) e 67", "RBAC 91 e noções de 119, 121 e 135", "CBA e Lei do Aeronauta (jornada e repouso)", "ICA 100-12 e serviços de tráfego", "Responsabilidades do piloto em comando"] },
        { n: "Teoria de voo e performance", p: 20, t: ["Performance de decolagem e pouso", "Subida, cruzeiro e alcance", "Altitude-densidade", "Peso e balanceamento avançado", "Estol e recuperações"] },
        { n: "Conhecimentos técnicos e sistemas", p: 15, t: ["Hélice de passo variável e trem retrátil", "Sistemas hidráulico e elétrico", "Pressurização e noções de turbina", "Aviônicos e piloto automático"] },
        { n: "Meteorologia", p: 15, t: ["Meteorologia sinótica e jet stream", "Cisalhamento e tempestades", "Gelo e turbulência", "Cartas significativas", "METAR, TAF e SIGMET"] },
        { n: "Navegação e voo por instrumentos", p: 20, t: ["Regras IFR", "Cartas IFR (SID, STAR, IAC)", "Espera e aproximação", "VOR, ILS e GNSS", "Planejamento IFR", "Fraseologia ATC"] },
        { n: "Fatores humanos, CRM e segurança", p: 10, t: ["CRM e gerenciamento de ameaças e erros", "Fadiga e fisiologia", "SMS e cultura de segurança"] },
      ],
    },
    anac: {
      nome: "Concurso ANAC (Técnico em Regulação, modelo CNU)",
      banca: "FGV · 68 questões objetivas + redação (30 pts) + títulos",
      semanas: 24,
      horas: 12,
      detalhe: "mat-anac",
      paralelo: [
        [1, "Ler o edital (ou o último) e listar requisitos, datas e taxa."],
        [1, "Separar documentos e comprovar os requisitos do cargo."],
        [2, "Reunir os títulos: licença de piloto, cursos técnicos e certificado de inglês (valem pontos)."],
        [4, "Escolher curso, material e banco de questões da FGV."],
        ["R-3", "Conferir inscrição, local de prova e documentos."],
        ["R", "Treinar a redação cronometrada."],
      ],
      materias: [
        { n: "Regulação", p: 30, t: ["Papel regulador do Estado", "Agências reguladoras", "Boas práticas regulatórias e AIR", "Processo administrativo sancionador", "Lei 11.182/2005 e setor de aviação civil"] },
        { n: "Português e Realidade Brasileira", p: 25, t: ["Interpretação de textos (FGV)", "Coesão e coerência", "Gramática e pontuação", "Redação oficial", "Atualidades e realidade brasileira"] },
        { n: "Matemática e raciocínio", p: 15, t: ["Razão, proporção e porcentagem", "Regra de três e juros", "Probabilidade e combinatória", "Lógica", "Tabelas e gráficos"] },
        { n: "Direito", p: 15, t: ["Constitucional: direitos e administração pública", "Administrativo: princípios e atos", "Poderes e serviços públicos", "Licitações e contratos", "Processo administrativo e agentes públicos"] },
        { n: "Redação (discursiva)", p: 15, t: ["Estrutura da dissertação", "Argumentação e repertório", "Coesão e revisão", "Treino cronometrado"] },
      ],
    },
    nav: {
      nome: "Concurso NAV Brasil (Operador de Torre)",
      banca: "FGV · objetiva de 5 alternativas · mínimo de 50% e nota maior que zero em cada matéria",
      semanas: 20,
      horas: 12,
      detalhe: "mat-nav",
      paralelo: [
        [1, "Ler o edital: requisitos, CMA, curso de formação e estágio."],
        [1, "Verificar a saúde e iniciar o preparo do CMA válido sem restrições."],
        [2, "Iniciar condicionamento físico regular."],
        [4, "Incluir prática semanal de inglês oral e auditivo."],
        ["R-3", "Conferir inscrição, local e documentos."],
        ["R", "Revisar fraseologia e resumos."],
      ],
      materias: [
        { n: "Inglês", p: 30, t: ["Leitura e interpretação", "Gramática e vocabulário", "Vocabulário de aviação", "Compreensão auditiva", "Fraseologia aeronáutica"] },
        { n: "Raciocínio Lógico", p: 25, t: ["Lógica proposicional e argumentos", "Sequências e padrões", "Conjuntos", "Combinatória e probabilidade", "Porcentagem e tabelas"] },
        { n: "Português", p: 20, t: ["Interpretação de textos (FGV)", "Gramática e pontuação", "Coesão e coerência", "Redação oficial"] },
        { n: "Legislação e Ética", p: 12, t: ["Estatuto das estatais (Lei 13.303/2016)", "Anticorrupção (Lei 12.846/2013)", "LGPD", "Ética e conduta profissional"] },
        { n: "Informática", p: 13, t: ["Sistemas operacionais", "Pacote de escritório", "Internet e redes", "Segurança da informação"] },
      ],
    },
  };

  // ---------------------------------------------------------
  // Explicações dos nós dos fluxogramas  [o que fazer, se não der certo]
  // ---------------------------------------------------------
  const Q = (o, e) => ({ o, e });
  window.FLUXO_INFO = {
    piloto: {
      OBJ: Q("Escreva seu objetivo em uma frase (ex.: ser copiloto em companhia aérea até 2031). Ele fica fixo; tudo abaixo ajusta o caminho.", "Se um dia pensar em desistir, use a regra dos 30 dias antes de decidir."),
      A1: Q("Faça um voo de experiência numa escola ou aeroclube. Custo baixo e mostra se voar é para você.", "Se foi desconfortável, repita em outra escola ou aeronave antes de decidir."),
      D1: Q("Pergunte-se: ainda quero depois do voo? Converse com 2 pilotos e 1 instrutor.", "Dúvida não é desistência: vá para a correção."),
      C1: Q("Mais um voo e conversas com pilotos para ter dados reais da rotina e do custo.", "Volte à decisão com a resposta escrita."),
      A2: Q("Marque o exame em clínica ou médico credenciado pela ANAC (CMA de 1ª classe se a meta é carreira).", "Faça isso antes de gastar com horas."),
      D2: Q("Verifique se o resultado permite voar e quais restrições existem.", "Restrição simples pode ser contornada; negativa definitiva exige recurso."),
      C2: Q("Consulte o médico examinador e veja se existe ajuste (por exemplo, correção visual) ou recurso.", "Volte a fazer o exame quando a pendência for resolvida."),
      C3: Q("Busque o recurso previsto na ANAC. O objetivo só muda por decisão sua, depois de refletir e consultar profissionais.", "Se o recurso não resolver, avalie alternativas ligadas à aviação, sem pressa."),
      A3: Q("Peça orçamento por escrito em 3 escolas: valor da hora, horas médias reais, check incluído, homologação.", "Sem orçamento claro, não pague."),
      D3: Q("Compare o total com o que você tem hoje (entrada, parcelas, reserva de 10% a 20%).", "Se não cobre, ajuste a rota sem mudar o objetivo."),
      C4: Q("Opções: escola no interior (mais barata), pacotes pré-pagos depois de testar, parcelas curtas, bolsas e adiar a data.", "Simule juros antes de assinar qualquer financiamento."),
      A4: Q("Estude o programa do curso e treine com simulados. A banca é de 100 questões e a aprovação é 70%.", "Veja o plano de estudo do PP na aba Plano de estudo."),
      D4: Q("Meta: simulados acima de 80% antes de agendar a prova.", "Abaixo disso, adie a prova e reforce."),
      C5: Q("Use o erro-log, reforce as matérias fracas e reagende (taxa de R$ 115 por tentativa).", "Não agende de novo sem subir a nota nos simulados."),
      A5: Q("Voe com frequência (poucos dias de intervalo). Faça solo e prepare o cheque com o instrutor.", "Registre os pontos fracos em cada voo."),
      D5: Q("O cheque é com examinador credenciado. Combine com a escola quando estiver pronto.", "Reprovar faz parte; o ajuste é pontual."),
      C6: Q("Faça horas extras focadas no ponto fraco apontado pelo examinador e agende novo cheque.", "Pergunte se o novo cheque está incluído no preço."),
      K1: Q("Checkpoint: PP emitido (taxas de CHT e CIV). Você pode voar sem remuneração.", "Atualize o orçamento do PC com o que gastou de fato."),
      A6: Q("Curso teórico do PC e horas (fontes citam de 150 a 200 h; confirme no RBAC 61).", "Peça o orçamento do caminho completo."),
      D6: Q("A banca do PC e o exame de proficiência precisam estar aprovados.", "Reforço pontual resolve a maioria dos casos."),
      C7: Q("Identifique a matéria ou a manobra que falhou e treine antes de tentar de novo.", "Mantenha o cronograma de voos para não perder prática."),
      K2: Q("Checkpoint: PC emitido. Agora você pode ser pago para voar.", "Escolha a meta de carreira com dados de salário e de custo."),
      D7: Q("Escolha entre linha aérea, instrução, aviação agrícola ou executiva/táxi aéreo.", "Pode mudar de meta mais tarde; o objetivo continua 'voar profissionalmente'."),
      A7: Q("Faça IFR (R$ 20 mil a R$ 49,5 mil), MLTE (R$ 15 mil a R$ 81 mil) e inglês ICAO 4 ou mais.", "Veja as faixas de custo em Habilitações."),
      A8: Q("Torne-se instrutor (INVA) para ganhar horas e renda (R$ 3,5 mil a R$ 10 mil).", "Sirva de ponte para linha aérea, agrícola e táxi aéreo."),
      A9: Q("Some horas até cerca de 370 h (100 h em comando, 200 h em avião) com instrução ou táxi aéreo.", "Veja o caminho em CAVAG."),
      A10: Q("Faça IFR e candidate-se a vagas de entrada em táxi aéreo e aviação executiva.", "Mantenha currículo e horas atualizados."),
      D8: Q("Compare suas horas com o que as empresas pedem (algumas vagas de copiloto citam 500 h; outras fontes, 1.500 h).", "Se faltam horas, volte a somar horas como instrutor."),
      A11: Q("Cadastre-se nos bancos de talentos (Azul, LATAM, GOL) e acompanhe processos seletivos.", "Mantenha passaporte, CMA e inglês em dia."),
      D9: Q("Resultado do processo: provas, simulador, entrevistas e inglês.", "Reprovar não encerra: peça feedback."),
      C8: Q("Treine inglês, simulador e entrevistas, e reaplique.", "Considere vagas regionais como degrau."),
      F1: Q("Meta de linha aérea alcançada. Próximo degrau: PLA (1.500 h) e comando.", "Planeje as horas para comandante (5.000 h em algumas vagas)."),
      A12: Q("Faça o CAVAG (teoria cerca de 120 h e prático de 30 a 32 h) e peça a habilitação PAGA (TFAC de R$ 150).", "Confirme as regras vigentes (consulta pública de 2024)."),
      F2: Q("Piloto agrícola. Mercado sazonal e regional, com boas faixas de salário.", ""),
      F3: Q("Táxi aéreo ou executiva. Mantenha IFR e inglês em dia para subir de função.", ""),
    },
    concurso: {
      OBJ: Q("Escreva o cargo e o órgão que você quer (ex.: Técnico em Regulação na ANAC). O objetivo é fixo; os editais e prazos mudam.", "Se um edital passar, o objetivo continua: ajuste a data."),
      B1: Q("Escolha o concurso-alvo e o cargo pelo seu nível (médio ou superior) e pelos requisitos.", "Você pode ter mais de um alvo (ANAC e NAV Brasil) se a matéria for parecida."),
      D1: Q("Verifique no site do órgão e da banca se há edital aberto.", "Sem edital, não pare: estude pelo último."),
      B3: Q("Estude pelo edital anterior (CNU 2025 Bloco 9 e NAV Brasil 2026) e acompanhe as notícias oficiais.", "Os pedidos de vagas não equivalem a edital publicado."),
      B2: Q("Leia o edital inteiro: requisitos, datas, taxa de inscrição, estrutura da prova, etapas e títulos.", "Dúvidas: leia de novo e anote perguntas."),
      D2: Q("Confira escolaridade, registro profissional, licença, CMA e outros requisitos do cargo.", "Se falta algo, vá para o plano de adequação."),
      C1: Q("Monte um plano para cumprir o requisito antes da posse: diploma, CMA, curso, registro ou licença.", "Alguns requisitos têm prazo na posse; confira no edital."),
      B4: Q("Use o gerador de plano da aba Plano de estudo: escolha semanas e horas por semana.", "Se mudar a data da prova, regere o plano."),
      B5: Q("Siga o ciclo semanal: planejar, estudar em blocos, fazer questões e revisar.", "Veja o fluxo de estudo e correção de desvios."),
      D3: Q("A cada 2 semanas, faça simulado no estilo da banca.", "Abaixo da meta: reforço das matérias de maior peso."),
      C2: Q("Erro-log e foco nas matérias de maior peso (Regulação e Português no modelo ANAC; Inglês e Raciocínio Lógico no NAV).", "Reveja o método se a nota não subir em 2 simulados."),
      D4: Q("Inscreva-se dentro do prazo, pague a taxa e confirme o local.", "Perder o prazo é o desvio mais caro."),
      C3: Q("Corrija agora: inscrição, pagamento e documentos.", "Anote os prazos no calendário."),
      B6: Q("Reta final: simulados completos, resumos, sono e logística.", "Nada de matéria nova nos últimos dias."),
      D5: Q("Compare com o gabarito e a nota de corte.", "Não passou ou ficou fora das vagas: há correções abaixo."),
      C4: Q("Analise a prova, ajuste o plano e mire o próximo edital sem parar de estudar.", "Mantenha o ritmo mínimo para não perder o que aprendeu."),
      C5: Q("Fique no cadastro de reserva, mantenha documentos prontos e continue estudando.", "Vagas surgem por desistências e novas autorizações."),
      B7: Q("Cumpra as etapas do edital: discursiva, títulos, curso de formação, estágio e CMA, conforme o cargo.", "Prazos de recurso são curtos."),
      D6: Q("Verifique se todas as etapas foram concluídas e se há pendências.", "Pendência: recurso ou reforço da etapa."),
      C6: Q("Recorra dentro do prazo ou reforce a etapa (inglês, físico, discursiva).", "Mantenha o contato com o órgão."),
      K1: Q("Checkpoint: convocação.", "Prepare os documentos da posse."),
      F1: Q("Nomeação e posse. Objetivo alcançado.", ""),
    },
    estudo: {
      OBJ: Q("Escreva a prova e a data (ex.: banca ANAC do PP em 15/03). Ela não muda; o plano muda.", ""),
      S1: Q("Todo domingo: defina metas por matéria, marque blocos no calendário e escolha as questões.", "Se perdeu o domingo, planeje na segunda cedo."),
      S2: Q("Blocos de 50 min com 10 min de pausa, sem celular.", "Comece pela matéria mais difícil no melhor horário."),
      S3: Q("Questões após a teoria e revisão em 24 h, 7 dias e 30 dias.", "Sem questões, o estudo não fixa."),
      D1: Q("Compare o que fez com a meta da semana.", "Se ficou abaixo de 80%, vá para a análise do atraso."),
      S4: Q("Feche a semana: registre horas, questões e erros.", ""),
      D4: Q("Simulado a cada 2 semanas, no estilo da banca.", "Abaixo da meta: reforço antes de seguir."),
      C0: Q("Mais questões e menos leitura nas matérias fracas, guiado pelo erro-log.", "Se o erro for de interpretação, treine com textos da banca."),
      D5: Q("Se faltam 2 semanas ou menos, entre na fase final.", "Se não, volte ao planejamento semanal."),
      F1: Q("Simulados completos, resumos, revisão do erro-log e descanso.", "Nada de matéria nova."),
      F2: Q("Dia da prova: confira o checklist de dia da prova.", ""),
      D2: Q("Meça o atraso em % da meta semanal.", "Atrasos pequenos se resolvem sem grandes mudanças."),
      C1: Q("Compense na semana seguinte com mais 1 bloco por dia, sem acumular mais de 2 semanas de compensação.", "Se acumular, vá para o replanejamento."),
      C2: Q("Replaneje: corte tópicos de baixo peso e mantenha os de alto peso. Ajuste o prazo se preciso.", "Registre o que foi cortado para decidir depois."),
      D3: Q("Identifique a causa real: tempo, método, saúde/vida ou motivação.", "Seja honesto: a correção depende da causa."),
      C3: Q("Reduza o bloco, fixe o horário no calendário e proteja esse horário.", ""),
      C4: Q("Troque leitura por questões e revisão espaçada; peça ajuda de professor ou colega.", ""),
      C5: Q("Pause até 7 dias, cuide da saúde e retome com no mínimo 30 minutos por dia.", "Não deixe a pausa virar abandono."),
      C6: Q("Releia o seu porquê, defina metas pequenas e busque parceiro de estudo.", ""),
      R1: Q("Prazo ajustado, objetivo mantido. Volte ao planejamento semanal.", ""),
    },
  };
})();
