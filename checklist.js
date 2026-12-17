// ==========================================================
// Checklists interativos de voo (didáticos, genéricos)
// NÃO substituem o checklist do manual (POH/AFM) da aeronave.
// ==========================================================
(function () {
  const root = document.getElementById("ck-app");
  if (!root) return;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const BASE = [
    { id: "doc", t: "Documentos e preparo", i: [["Documentos da aeronave a bordo (certificados, seguro, manual)", "Confirme a validade e o que a sua escola exige."], ["Licença, CMA e habilitações válidos", ""], ["Meteorologia, NOTAM e plano do voo conferidos", "Briefing oficial antes de decidir."], ["Peso e balanceamento dentro dos limites", ""], ["Combustível suficiente para o voo + reserva", ""], ["Estado físico e psicológico adequado (IMSAFE)", "Doença, medicação, álcool, estresse, cansaço, alimentação."]] },
    { id: "ext", t: "Inspeção externa", i: [["Chave de ignição retirada, magnetos desligados", ""], ["Superfícies de comando livres e sem danos", ""], ["Hélice sem trincas ou entalhes", ""], ["Pneus, freios e amortecedores em bom estado", ""], ["Tanques: quantidade e tampas fechadas", "Confirme visualmente, sem confiar só no indicador."], ["Dreno de combustível: sem água ou sujeira", "Colha amostra em todos os pontos de dreno."], ["Nível de óleo dentro da faixa e tampa fechada", ""], ["Tubo de pitot e entradas estáticas desobstruídos", "Sem capa ou insetos."], ["Calços, cabos e capas retirados", ""]] },
    { id: "int", t: "Cabine e antes da partida", i: [["Cintos de segurança e passageiros instruídos", ""], ["Bancos e pedais ajustados e travados", ""], ["Comandos livres e com movimento correto", ""], ["Freio de estacionamento aplicado", ""], ["Seletor de combustível no tanque correto", ""], ["Aviônicos e luzes desligados", "Reduz carga na partida."], ["Altímetro ajustado (QNH/elevação) e relógio conferido", ""]] },
    { id: "par", t: "Partida do motor", i: [["Área da hélice livre: “livre!”", ""], ["Mistura rica, bomba/prime conforme o manual", ""], ["Master ligado, luz anticolisão ligada", ""], ["Acionar o motor, mão no manete", ""], ["Pressão de óleo sobe em poucos segundos", "Se não subir, corte o motor."], ["Aviônicos ligados e rádio ajustado", ""]] },
    { id: "taxi", t: "Táxi e ponto de espera", i: [["Freios testados ao iniciar o táxi", ""], ["Instrumentos de giro/proa funcionando nas curvas", ""], ["Cheque de motor: rotação, magnetos, pressão e temperatura", "Faça o cheque contra o vento, com a aeronave bem freada."], ["Controles livres e compensador na posição de decolagem", ""], ["Portas e cintos travados", ""], ["Briefing de decolagem (incluindo falha de motor)", ""]] },
    { id: "dec", t: "Decolagem e subida", i: [["Pista livre; autorização recebida", ""], ["Potência de decolagem e instrumentos do motor verdes", ""], ["Velocidade de rotação conforme o manual", ""], ["Subida na velocidade recomendada; luzes e flaps conforme o manual", ""], ["Reduzir potência/compensar para subida", ""]] },
    { id: "cru", t: "Cruzeiro", i: [["Potência e mistura de cruzeiro", ""], ["Cheque de motor e combustível a cada intervalo", "Anote o horário de cada troca de tanque."], ["Acompanhe a rota, hora e combustível no navlog", ""], ["Escuta na frequência e transponder ajustado", ""]] },
    { id: "des", t: "Descida e aproximação", i: [["Ajuste do altímetro (QNH) e informações do aeródromo", ""], ["Mistura rica, aquecimento do carburador se previsto", ""], ["Briefing de pouso: pista, vento, circuito", ""], ["Entrada no circuito pelo procedimento", ""]] },
    { id: "pou", t: "Antes do pouso", i: [["Cintos apertados", ""], ["Flaps e velocidade de aproximação conforme o manual", ""], ["Hélice/mistura conforme o manual", ""], ["Autorização de pouso recebida", ""], ["Decisão de arremeter sempre pronta", ""]] },
    { id: "apo", t: "Após o pouso e corte", i: [["Livre a pista antes de mexer em flaps e rádio", ""], ["Aviônicos e luzes desligados", ""], ["Parar o motor conforme o manual; mistura em corte", ""], ["Magnetos e master desligados", ""], ["Calçar, travar comandos, fechar o plano de voo", ""], ["Registrar horas e discrepâncias no livro de bordo", ""]] },
  ];
  const RETRATIL = {
    ext: [["Trem de pouso e portas: sem folga ou vazamento hidráulico", ""]],
    taxi: [["Ciclar a hélice de passo variável conforme o manual no cheque de motor", ""]],
    dec: [["Trem recolhido com subida positiva e sem pista restante", ""]],
    pou: [["Trem baixado e travado: três luzes verdes (ou indicações do manual)", "Diga em voz alta: “trem baixado e travado”."]],
  };
  const EMERG = [
    { id: "em", t: "Emergência: falha de motor em voo (genérico)", i: [["Aviar: velocidade de melhor planeio", "Primeiro, controle da aeronave."], ["Escolha o local de pouso e a direção do vento", ""], ["Tente o reinício: combustível, mistura, bomba, magnetos, aquecimento do carburador", "A ordem exata vem do manual do seu avião."], ["Chamar MAYDAY na frequência e no 121,5; transponder 7700", ""], ["Preparar a cabine: cintos, portas destravadas, combustível e ignição cortados antes do toque", ""]] },
  ];
  const PERFIS = { base: { nome: "Monomotor a pistão (genérico)", extra: {} }, retratil: { nome: "Trem retrátil / hélice de passo variável", extra: RETRATIL } };
  let perfil = ler("asas.ck.perfil", "base"), fases = [], marc = {}, extras = ler("asas.ck.extras", {}), inicio = {}, tempos = {};

  function monta() {
    const ex = PERFIS[perfil].extra;
    fases = BASE.map((f) => ({ ...f, i: [...f.i, ...(ex[f.id] || []), ...((extras[f.id] || []).map((t) => [t, "Item seu"]))] })).concat(EMERG.map((f) => ({ ...f, em: true })));
    marc = ler("asas.ck.m." + perfil, {});
  }
  const chave = (f, i) => f.id + ":" + i;
  const total = () => fases.filter((f) => !f.em).reduce((s, f) => s + f.i.length, 0);
  const feitos = () => fases.filter((f) => !f.em).reduce((s, f) => s + f.i.filter((_, i) => marc[chave(f, i)]).length, 0);

  function desenha() {
    const T = total(), F = feitos(), pct = Math.round((F / T) * 100);
    root.innerHTML = `
      <div class="fr-topo"><div class="fr-menu">${Object.entries(PERFIS).map(([k, p]) => `<button class="chip${k === perfil ? " ativo" : ""}" data-p="${k}">${p.nome}</button>`).join("")}</div>
        <div class="fr-stats"><span><b>${F}</b>/${T} itens</span><button class="btn-peq" id="ck-zera">Novo voo (zerar)</button><button class="btn-peq" id="ck-imp">🖨 Imprimir</button></div></div>
      <div class="ck-barra" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i><span>${pct}%</span></div>
      ${fases.map((f) => { const ok = f.i.filter((_, i) => marc[chave(f, i)]).length; const tudo = ok === f.i.length;
        return `<details class="ck-fase${tudo ? " ok" : ""}${f.em ? " em" : ""}" ${(!tudo && !f.em && (fases.find((x) => !x.em && x.i.some((_, i) => !marc[chave(x, i)])) === f)) ? "open" : ""}>
          <summary><b>${f.em ? "🚨 " : tudo ? "✅ " : ""}${esc(f.t)}</b><span>${ok}/${f.i.length}${tempos[f.id] ? " · " + tempos[f.id] + " s" : ""}</span></summary>
          <ul>${f.i.map(([t, d], i) => `<li><label><input type="checkbox" data-c="${chave(f, i)}" ${marc[chave(f, i)] ? "checked" : ""}><span>${esc(t)}${d ? `<small>${esc(d)}</small>` : ""}</span></label></li>`).join("")}</ul>
          ${f.em ? "" : `<div class="ck-add"><input type="text" data-add="${f.id}" placeholder="Adicionar um item seu a esta fase" maxlength="120"><button class="btn-peq" data-addb="${f.id}">+</button></div>`}
        </details>`; }).join("")}
      <p class="aviso">Checklist <b>didático e genérico</b>. Para voar, use sempre o checklist do <b>manual de voo (POH/AFM) da sua aeronave</b> e as normas da sua escola. Seus itens extras e marcações ficam só neste navegador.</p>`;
    root.querySelectorAll("[data-p]").forEach((b) => b.onclick = () => { perfil = b.dataset.p; guardar("asas.ck.perfil", perfil); monta(); desenha(); });
    root.querySelectorAll("[data-c]").forEach((cb) => cb.onchange = () => {
      const k = cb.dataset.c, f = fases.find((x) => x.id === k.split(":")[0]);
      if (cb.checked) { marc[k] = 1; if (!inicio[f.id]) inicio[f.id] = Date.now(); } else delete marc[k];
      if (f.i.every((_, i) => marc[chave(f, i)])) tempos[f.id] = Math.round((Date.now() - (inicio[f.id] || Date.now())) / 1000);
      guardar("asas.ck.m." + perfil, marc); const abertos = [...root.querySelectorAll("details")].map((d) => d.open); desenha(); root.querySelectorAll("details").forEach((d, i) => (d.open = abertos[i]));
    });
    root.querySelector("#ck-zera").onclick = () => { marc = {}; inicio = {}; tempos = {}; guardar("asas.ck.m." + perfil, marc); desenha(); };
    root.querySelector("#ck-imp").onclick = () => window.print();
    const add = (id) => { const inp = root.querySelector(`[data-add="${id}"]`); const v = inp.value.trim(); if (!v) return; (extras[id] = extras[id] || []).push(v); guardar("asas.ck.extras", extras); monta(); desenha(); root.querySelector(`details:nth-of-type(${fases.findIndex((f) => f.id === id) + 1})`).open = true; };
    root.querySelectorAll("[data-addb]").forEach((b) => b.onclick = () => add(b.dataset.addb));
    root.querySelectorAll("[data-add]").forEach((i) => i.onkeydown = (e) => { if (e.key === "Enter") add(i.dataset.add); });
  }
  monta(); desenha();
})();
