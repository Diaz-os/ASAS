// ==========================================================
// Asas do Brasil — comportamento do site
// ==========================================================

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const abertura = $("#abertura");
const site = $("#site");
const btnAbrir = $("#btn-abrir");
const btnSom = $("#btn-som");
const DADOS = window.DADOS;
const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const fmt = (v) => Math.round(v).toLocaleString("pt-BR");
const brl = (v) => "R$ " + fmt(v);
const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const semHtml = (s) => s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");

function guardar(chave, valor) {
  try { localStorage.setItem(chave, JSON.stringify(valor)); } catch (e) { /* sem armazenamento: segue normal */ }
}
function ler(chave, padrao) {
  try { const v = localStorage.getItem(chave); return v ? JSON.parse(v) : padrao; } catch (e) { return padrao; }
}

const toastEl = $("#toast");
let toastT = null;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  toastEl.classList.add("mostra");
  clearTimeout(toastT);
  toastT = setTimeout(() => { toastEl.classList.remove("mostra"); toastEl.hidden = true; }, 2200);
}

// ----------------------------------------------------------
// Melodia de entrada (original, sintetizada no navegador)
// Navegadores bloqueiam áudio automático, por isso ela começa
// no clique do selo de cera, que é o momento de "entrar" no site.
// ----------------------------------------------------------
const SEMITONS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

function frequencia(nome) {
  const m = nome.match(/^([A-G])(#?)(\d)$/);
  const semitons = SEMITONS[m[1]] + (m[2] ? 1 : 0) + (parseInt(m[3], 10) - 4) * 12 - 9;
  return 440 * Math.pow(2, semitons / 12);
}

const MELODIA = [
  ["D5", 1], ["A4", 1], ["D5", 1], ["F#5", 1],
  ["A5", 2], ["G5", 1], ["F#5", 1],
  ["E5", 1], ["F#5", 1], ["G5", 1], ["E5", 1],
  ["D5", 4],

  ["B4", 1], ["D5", 1], ["F#5", 1], ["A5", 1],
  ["B5", 2], ["A5", 1], ["G5", 1],
  ["F#5", 1], ["E5", 1], ["F#5", 1], ["G5", 1],
  ["A5", 1], ["F#5", 1], ["D5", 2],
];

const ACORDES = [
  ["D3", ["D4", "F#4", "A4"]],
  ["D3", ["D4", "F#4", "A4"]],
  ["A2", ["E4", "A4", "C#5"]],
  ["D3", ["D4", "F#4", "A4"]],
  ["G2", ["D4", "G4", "B4"]],
  ["G2", ["D4", "G4", "B4"]],
  ["A2", ["E4", "A4", "C#5"]],
  ["D3", ["D4", "F#4", "A4"]],
];

const BPM = 84;
const TEMPO = 60 / BPM;
const VOLUME = 0.22;

let ctx = null;
let mestre = null;
let tocando = false;
let fimTimeout = null;

function nota(destino, tipo, freq, inicio, duracao, volume, ataque = 0.03) {
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = tipo;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, inicio);
  g.gain.exponentialRampToValueAtTime(volume, inicio + ataque);
  g.gain.exponentialRampToValueAtTime(volume * 0.6, inicio + duracao * 0.6);
  g.gain.exponentialRampToValueAtTime(0.0001, inicio + duracao);
  osc.connect(g).connect(destino);
  osc.start(inicio);
  osc.stop(inicio + duracao + 0.05);
}

function iniciarMelodia() {
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
  } catch (e) {
    return; // sem suporte a áudio: o site funciona normalmente sem som
  }

  pararMelodia(true);

  mestre = ctx.createGain();
  mestre.gain.setValueAtTime(0.0001, ctx.currentTime);
  mestre.gain.exponentialRampToValueAtTime(VOLUME, ctx.currentTime + 1.2);

  const eco = ctx.createDelay();
  eco.delayTime.value = 0.32;
  const realimenta = ctx.createGain();
  realimenta.gain.value = 0.28;
  const ecoVol = ctx.createGain();
  ecoVol.gain.value = 0.35;
  eco.connect(realimenta).connect(eco);
  mestre.connect(eco);
  eco.connect(ecoVol).connect(ctx.destination);
  mestre.connect(ctx.destination);

  const t0 = ctx.currentTime + 0.15;

  let t = t0;
  MELODIA.forEach(([nome, tempos]) => {
    const dur = tempos * TEMPO;
    nota(mestre, "triangle", frequencia(nome), t, dur * 0.95, 0.55, 0.04);
    nota(mestre, "sine", frequencia(nome) * 2, t, dur * 0.8, 0.12, 0.04);
    t += dur;
  });
  const fim = t;

  ACORDES.forEach(([baixo, acorde], i) => {
    const inicio = t0 + i * 4 * TEMPO;
    const dur = 4 * TEMPO;
    nota(mestre, "sine", frequencia(baixo), inicio, dur, 0.45, 0.1);
    acorde.forEach((n) => nota(mestre, "sine", frequencia(n), inicio, dur, 0.13, 0.25));
  });

  tocando = true;
  atualizarBotaoSom();

  mestre.gain.setValueAtTime(VOLUME, fim - 0.2);
  mestre.gain.exponentialRampToValueAtTime(0.0001, fim + 1.6);
  fimTimeout = setTimeout(() => {
    tocando = false;
    atualizarBotaoSom();
  }, (fim - ctx.currentTime + 1.7) * 1000);
}

function pararMelodia(imediato = false) {
  clearTimeout(fimTimeout);
  if (mestre && ctx) {
    const agora = ctx.currentTime;
    mestre.gain.cancelScheduledValues(agora);
    mestre.gain.setValueAtTime(Math.max(mestre.gain.value, 0.0001), agora);
    mestre.gain.exponentialRampToValueAtTime(0.0001, agora + (imediato ? 0.05 : 0.4));
    const antigo = mestre;
    setTimeout(() => antigo.disconnect(), 700);
    mestre = null;
  }
  tocando = false;
  atualizarBotaoSom();
}

function atualizarBotaoSom() {
  btnSom.setAttribute("aria-pressed", String(tocando));
  btnSom.title = tocando ? "Silenciar melodia" : "Tocar melodia";
}

btnSom.addEventListener("click", () => {
  tocando ? pararMelodia() : iniciarMelodia();
});
atualizarBotaoSom();

// ----------------------------------------------------------
// Abertura: o selo de cera enrola o pergaminho e revela o site
// ----------------------------------------------------------
let siteAberto = false;

function entrarNoSite() {
  if (siteAberto) return;
  siteAberto = true;
  abertura.classList.add("oculto");
  site.classList.remove("oculto");
  btnSom.classList.remove("oculto");
  window.scrollTo({ top: 0 });
  contarNumeros();
  rota();
}

btnAbrir.addEventListener("click", () => {
  iniciarMelodia(); // o clique do usuário libera o áudio no navegador
  abertura.classList.add("saindo");
  setTimeout(entrarNoSite, reduzMovimento ? 0 : 800);
});

// ----------------------------------------------------------
// Números rápidos (contagem animada)
// ----------------------------------------------------------
function contarNumeros() {
  $$("[data-contar]").forEach((el) => {
    const alvo = Number(el.dataset.contar);
    if (reduzMovimento) { el.textContent = fmt(alvo); return; }
    const ini = performance.now();
    const dur = 1300;
    (function passo(agora) {
      const p = Math.min(1, (agora - ini) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(alvo * e);
      if (p < 1) requestAnimationFrame(passo);
    })(ini);
  });
}

// ----------------------------------------------------------
// Abas
// ----------------------------------------------------------
const abas = $$(".aba");
const paineis = $$(".painel");
const grupoBtns = $$(".grupo");
const subAbas = $("#sub-abas");
let abaAtual = "inicio";

// cada aba pertence a um grupo; o grupo "inicio" não tem abas
const GRUPOS = {
  inicio: ["inicio", "validades", "backup"],
  formacao: ["pp", "pc", "inva", "cavag", "habilitacoes", "mapa"],
  carreira: ["carreira", "investimento", "financia", "caminhos"],
  estudar: ["aulas", "estudo", "fluxo", "treino", "simulado", "espaco"],
  voar: ["hangar", "planejador", "meteo", "trafego", "pouso", "ils", "checklist", "diario"],
  radio: ["fraseologia", "fraseo-pt", "fraseo-es", "radiovoz"],
  sobre: ["anac", "nav", "concurso", "noticias", "aeronaves", "dumont", "glossario"],
};
const grupoDe = (id) => Object.keys(GRUPOS).find((g) => GRUPOS[g].includes(id)) || "inicio";
const ultimaDoGrupo = {};

function mostrarGrupo(g) {
  grupoBtns.forEach((b) => {
    const ativo = b.dataset.grupo === g;
    b.classList.toggle("ativo", ativo);
    b.setAttribute("aria-selected", ativo);
  });
  abas.forEach((a) => { a.hidden = !GRUPOS[g].includes(a.dataset.alvo); });
  subAbas.hidden = GRUPOS[g].length < 2;
}

function abrirAba(id, atualizarHash = true) {
  if (!paineis.some((p) => p.id === id)) id = "inicio";
  abaAtual = id;
  const g = grupoDe(id);
  ultimaDoGrupo[g] = id;
  mostrarGrupo(g);
  if (typeof window.atualizaLateral === "function") window.atualizaLateral(id);
  abas.forEach((aba) => {
    const ativa = aba.dataset.alvo === id;
    aba.classList.toggle("ativa", ativa);
    aba.setAttribute("aria-selected", ativa);
    aba.tabIndex = ativa ? 0 : -1;
  });
  paineis.forEach((painel) => {
    const ativo = painel.id === id;
    painel.hidden = !ativo;
    painel.classList.toggle("ativo", ativo);
  });
  if (id !== "inicio") guardar("asas.ultima", id);
  if (atualizarHash && !detalheAberto()) {
    try { history.replaceState(null, "", "#/t/" + id); } catch (e) { /* ignore */ }
  }
}

grupoBtns.forEach((b) => b.addEventListener("click", () => {
  const g = b.dataset.grupo;
  abrirAba(ultimaDoGrupo[g] || GRUPOS[g][0]);
  window.scrollTo({ top: 0, behavior: "smooth" });
}));

abas.forEach((aba) => {
  aba.addEventListener("click", () => abrirAba(aba.dataset.alvo));
  aba.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const vis = abas.filter((a) => !a.hidden);
    const i = vis.indexOf(aba);
    const prox = vis[(i + (e.key === "ArrowRight" ? 1 : vis.length - 1)) % vis.length];
    prox.focus();
    abrirAba(prox.dataset.alvo);
  });
});
mostrarGrupo("inicio");

// ----------------------------------------------------------
// Cartões (gerados a partir do conteúdo)
// ----------------------------------------------------------
$$("[data-cards]").forEach((box) => {
  const ids = box.dataset.cards.split(",").map((s) => s.trim()).filter((id) => DADOS[id]);
  box.innerHTML = ids
    .map((id, i) => {
      const d = DADOS[id];
      return `<button type="button" class="cartao" data-d="${id}" style="--i:${i}">
        <h4>${d.t}</h4><p>${d.r}</p><span class="mais">Ver tudo →</span></button>`;
    })
    .join("");
});

// ----------------------------------------------------------
// Página de detalhe (abre ao clicar num cartão)
// ----------------------------------------------------------
const det = $("#detalhe");
const detFolha = $(".det-folha", det);
let ultimoFoco = null;
let detalheId = null;

function detalheAberto() { return !det.hidden; }

function montarDetalhe(d) {
  $("#det-grupo").textContent = d.grupo || "";
  $("#det-titulo").textContent = d.t;
  $("#det-resumo").textContent = d.r || "";
  $("#det-corpo").innerHTML = d.h;

  const rel = (d.rel || []).filter((id) => DADOS[id]);
  $("#det-rel").hidden = !rel.length;
  $("#det-rel-lista").innerHTML = rel
    .map((id) => `<button type="button" class="chip" data-d="${id}">${DADOS[id].t}</button>`)
    .join("");

  const fontes = d.f || [];
  $("#det-fontes").hidden = !fontes.length;
  $("#det-fontes-lista").innerHTML = fontes
    .map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a></li>`)
    .join("");
}

function exibirDetalhe(d) {
  montarDetalhe(d);
  if (det.hidden) {
    ultimoFoco = document.activeElement;
    det.hidden = false;
    document.body.classList.add("travado");
    requestAnimationFrame(() => det.classList.add("aberto"));
  }
  detFolha.scrollTop = 0;
  detFolha.focus({ preventScroll: true });
  atualizarProgresso();
}

function ocultarDetalhe() {
  if (det.hidden) return;
  det.classList.remove("aberto");
  document.body.classList.remove("travado");
  detalheId = null;
  const fim = () => {
    det.hidden = true;
    if (ultimoFoco && ultimoFoco.focus) { try { ultimoFoco.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
  };
  reduzMovimento ? fim() : setTimeout(fim, 280);
}

function abrirDetalhe(id) {
  if (!DADOS[id]) return;
  detalheId = id;
  try { history.pushState({ det: id }, "", "#/d/" + id); } catch (e) { /* ignore */ }
  exibirDetalhe(DADOS[id]);
}

function fecharDetalhe() {
  if (det.hidden) return;
  if (history.state && history.state.det) {
    history.back(); // o popstate fecha
  } else {
    try { history.replaceState(null, "", "#/t/" + abaAtual); } catch (e) { /* ignore */ }
    ocultarDetalhe();
  }
}

function rota() {
  if (!siteAberto) return;
  const t = location.hash.match(/^#\/t\/([\w-]+)/);
  const d = location.hash.match(/^#\/d\/([\w-]+)/);
  if (t) abrirAba(t[1], false);
  if (d && DADOS[d[1]]) {
    detalheId = d[1];
    exibirDetalhe(DADOS[d[1]]);
  } else {
    ocultarDetalhe();
  }
}

window.addEventListener("popstate", rota);
window.addEventListener("hashchange", () => { if (!siteAberto && location.hash.startsWith("#/")) entrarNoSite(); });

// Clique/Enter em qualquer elemento com data-d abre o detalhe
document.addEventListener("click", (e) => {
  const alvo = e.target.closest("[data-d]");
  if (alvo) { e.preventDefault(); fecharBusca(); abrirDetalhe(alvo.dataset.d); return; }
  if (e.target.closest("[data-fechar]") || e.target.closest("#det-fechar")) fecharDetalhe();
});
document.addEventListener("keydown", (e) => {
  const alvo = e.target.closest && e.target.closest("tr[data-d], li[data-d]");
  if (alvo && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); abrirDetalhe(alvo.dataset.d); }
});

// teclado: Esc fecha, "/" foca a busca, Tab fica preso dentro do detalhe
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!det.hidden) fecharDetalhe();
    else fecharBusca();
    return;
  }
  if (e.key === "/" && siteAberto && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
    e.preventDefault();
    $("#busca-input").focus();
    return;
  }
  if (e.key === "Tab" && !det.hidden) {
    const foc = $$("a[href], button:not([disabled]), [tabindex='0']", detFolha).filter((el) => el.offsetParent !== null);
    if (!foc.length) return;
    const primeiro = foc[0];
    const ultimo = foc[foc.length - 1];
    if (e.shiftKey && (document.activeElement === primeiro || document.activeElement === detFolha)) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
  }
});

$("#det-link").addEventListener("click", async () => {
  const url = location.href;
  try { await navigator.clipboard.writeText(url); toast("Link copiado"); }
  catch (e) { window.prompt("Copie o link:", url); }
});
$("#det-imprimir").addEventListener("click", () => window.print());

// Todas as fontes
$("#ver-fontes").addEventListener("click", (e) => {
  e.preventDefault();
  const mapa = new Map();
  Object.values(DADOS).forEach((d) => (d.f || []).forEach(([t, u]) => mapa.set(u, t)));
  const itens = [...mapa.entries()].sort((a, b) => a[1].localeCompare(b[1], "pt-BR"));
  ultimoFoco = e.target;
  exibirDetalhe({
    grupo: "Fontes",
    t: "Todas as fontes consultadas",
    r: "Sites usados para reunir os valores e requisitos.",
    h:
      `<p>Preços, salários e prazos vêm de sites de escolas, portais de concurso e reportagens (não de órgãos oficiais). ` +
      `Eles divergem entre si. Para decidir ou pagar, use sempre o <strong>edital</strong>, o <strong>RBAC vigente</strong> e a <strong>proposta por escrito da escola</strong>.</p>` +
      `<ul class="lista">` + itens.map(([u, t]) => `<li><a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a></li>`).join("") + `</ul>`,
    rel: [],
    f: [],
  });
});

// barra de progresso (rolagem da página ou do detalhe)
const barra = $("#progresso");
function atualizarProgresso() {
  let p = 0;
  if (!det.hidden) {
    const max = detFolha.scrollHeight - detFolha.clientHeight;
    p = max > 0 ? detFolha.scrollTop / max : 0;
  } else {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    p = max > 0 ? window.scrollY / max : 0;
  }
  barra.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`;
}
window.addEventListener("scroll", atualizarProgresso, { passive: true });
detFolha.addEventListener("scroll", atualizarProgresso, { passive: true });

// ----------------------------------------------------------
// Busca global
// ----------------------------------------------------------
const buscaInput = $("#busca-input");
const buscaRes = $("#busca-res");
let indice = null;

function montarIndice() {
  indice = Object.entries(DADOS).map(([id, d]) => ({
    id,
    d,
    t: norm(d.t),
    g: norm(d.grupo || ""),
    r: norm(d.r || ""),
    c: norm(semHtml(d.h)),
  }));
}

function buscar(q) {
  if (!indice) montarIndice();
  const termos = norm(q).split(/\s+/).filter(Boolean);
  if (!termos.length) return [];
  return indice
    .map((it) => {
      let pontos = 0;
      for (const t of termos) {
        let p = 0;
        if (it.t.includes(t)) p += 5;
        if (it.g.includes(t)) p += 3;
        if (it.r.includes(t)) p += 2;
        if (it.c.includes(t)) p += 1;
        if (!p) return null;
        pontos += p;
      }
      return { id: it.id, d: it.d, pontos };
    })
    .filter(Boolean)
    .sort((a, b) => b.pontos - a.pontos)
    .slice(0, 8);
}

function mostrarBusca() {
  const q = buscaInput.value.trim();
  if (!q) { fecharBusca(); return; }
  const res = buscar(q);
  const gl = (window.GLOSSARIO || []).filter(([s]) => norm(s) === norm(q));
  buscaRes.innerHTML =
    gl.map(([s, v]) => `<li><button type="button" class="res" data-gl="${s}"><b>${s}</b> <span>${v}</span><em>Glossário</em></button></li>`).join("") +
    (res.length
      ? res.map((r) => `<li><button type="button" class="res" data-d="${r.id}"><b>${r.d.t}</b> <span>${r.d.r || ""}</span><em>${r.d.grupo || ""}</em></button></li>`).join("")
      : gl.length ? "" : `<li class="vazio">Nada encontrado para “${q.replace(/</g, "&lt;")}”.</li>`);
  buscaRes.hidden = false;
}
function fecharBusca() { buscaRes.hidden = true; }

buscaInput.addEventListener("input", mostrarBusca);
buscaInput.addEventListener("focus", mostrarBusca);
buscaInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const primeiro = $(".res", buscaRes);
    if (primeiro) primeiro.click();
  }
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".busca")) fecharBusca();
  const gl = e.target.closest("[data-gl]");
  if (gl) {
    fecharBusca();
    abrirAba("glossario");
    $("#gl-filtro").value = gl.dataset.gl;
    renderGlossario();
    $("#glossario").scrollIntoView({ behavior: reduzMovimento ? "auto" : "smooth", block: "start" });
  }
});

// ----------------------------------------------------------
// Gráfico de salários (interativo)
// ----------------------------------------------------------
const SAL = window.SALARIOS || [];
const ESCALA = 70000;
let salGrupo = "Todos";
let salOrd = "min";

function renderSalarios() {
  const grupos = ["Todos", ...new Set(SAL.map((s) => s.g))];
  $("#sal-filtros").innerHTML = grupos
    .map((g) => `<button type="button" class="chip ${g === salGrupo ? "ativo" : ""}" data-g="${g}">${g}</button>`)
    .join("");

  const lista = SAL.filter((s) => salGrupo === "Todos" || s.g === salGrupo).sort((a, b) =>
    salOrd === "n" ? a.n.localeCompare(b.n, "pt-BR") : a[salOrd] - b[salOrd]
  );

  $("#sal-grafico").innerHTML = lista
    .map((s, i) => {
      const ponto = s.min === s.max;
      const esq = (s.min / ESCALA) * 100;
      const larg = Math.max(1.4, ((s.max - s.min) / ESCALA) * 100);
      const rotulo = ponto ? brl(s.min) : `${brl(s.min)} a ${brl(s.max)}`;
      const gcl = "g-" + norm(s.g).replace(/[^a-z]+/g, "");
      return `<button type="button" class="barra ${gcl}" data-d="${s.id}" style="--i:${i}" title="${s.n}: ${rotulo}. Clique para ver detalhes">
        <span class="b-nome">${s.n}</span>
        <span class="b-trilho"><span class="b-faixa ${ponto ? "ponto" : ""}" data-esq="${esq}" data-larg="${larg}"></span></span>
        <span class="b-val">${rotulo}</span></button>`;
    })
    .join("");

  requestAnimationFrame(() =>
    requestAnimationFrame(() =>
      $$(".b-faixa", $("#sal-grafico")).forEach((f) => {
        f.style.left = f.dataset.esq + "%";
        f.style.width = f.dataset.larg + "%";
      })
    )
  );
}

$("#sal-filtros").addEventListener("click", (e) => {
  const b = e.target.closest("[data-g]");
  if (!b) return;
  salGrupo = b.dataset.g;
  renderSalarios();
});
$$("[data-ord]").forEach((b) =>
  b.addEventListener("click", () => {
    salOrd = b.dataset.ord;
    $$("[data-ord]").forEach((x) => x.classList.toggle("ativo", x === b));
    renderSalarios();
  })
);
renderSalarios();

// ----------------------------------------------------------
// Calculadora de investimento
// ----------------------------------------------------------
const CUSTOS = window.CUSTOS || {};
const calcForm = $("#calc");
const calcRes = $("#calc-res");
const selSal = $("#salalvo");
const inpSal = $("#salario");

selSal.innerHTML =
  `<option value="">Personalizado</option>` +
  SAL.map((s, i) => {
    const mid = Math.round((s.min + s.max) / 2);
    const rot = s.min === s.max ? brl(s.min) : `${brl(s.min)} a ${brl(s.max)}`;
    return `<option value="${mid}">${s.n} — ${rot} (usa ${brl(mid)})</option>`;
  }).join("");

selSal.addEventListener("change", () => {
  if (selSal.value) { inpSal.value = selSal.value; calcular(); }
});
inpSal.addEventListener("input", () => { selSal.value = ""; });

const num = (id, pad = 0) => {
  const v = parseFloat($("#" + id).value);
  return Number.isFinite(v) ? v : pad;
};

function calcular() {
  const sel = $$("input[name=lic]:checked", calcForm).map((i) => i.value);
  const cen = num("cen", 50) / 100;
  $("#o-cen").textContent = Math.round(cen * 100) + "%";
  const aj = 1 + num("ajuste") / 100;
  const res = 1 + num("reserva") / 100;

  const linhas = sel.map((k) => {
    const c = CUSTOS[k];
    const base = c.min + (c.max - c.min) * cen;
    return { k, nome: c.nome, v: base * aj * res };
  });
  const soma = linhas.reduce((s, l) => s + l.v, 0);
  const taxas = sel.length * 3 * 115;
  const cma = sel.length ? 800 : 0;
  const outros = num("outros");
  const total = soma + taxas + cma + outros;

  const entrada = Math.min(num("entrada"), total);
  const fin = total - entrada;
  const i = num("juros") / 100;
  const n = Math.max(1, Math.round(num("prazo", 1)));
  const parcela = fin <= 0 ? 0 : i > 0 ? (fin * i) / (1 - Math.pow(1 + i, -n)) : fin / n;
  const totalPago = parcela * n + entrada;
  const jurosPagos = Math.max(0, parcela * n - fin);

  const sal = num("salario");
  const perc = num("perc", 30) / 100;
  const destinado = sal * perc;
  const meses = destinado > 0 ? total / destinado : Infinity;
  const anos = meses / 12;

  if (!sel.length) {
    calcRes.innerHTML = `<p class="aviso">Marque pelo menos uma licença ou habilitação.</p>`;
    return;
  }

  const partes = [
    ...linhas.map((l) => [l.k, l.v]),
    ["Taxas ANAC", taxas],
    ["CMA", cma],
    ["Outros", outros],
  ].filter((p) => p[1] > 0);

  let veredito = "";
  if (fin > 0 && sal > 0) {
    veredito =
      parcela <= destinado
        ? `<p class="ok">A parcela de ${brl(parcela)} cabe nos ${Math.round(perc * 100)}% do salário (${brl(destinado)}).</p>`
        : `<p class="alerta">A parcela de ${brl(parcela)} é maior que os ${Math.round(perc * 100)}% do salário (${brl(destinado)}). Aumente a entrada ou o prazo, ou reduza o escopo.</p>`;
    veredito += `<p class="nota">Lembrete: você paga as parcelas durante a formação, antes de ter o salário-alvo.</p>`;
  }

  calcRes.innerHTML = `
    <div class="res-grade">
      <div class="res-card dest"><span>Investimento total</span><strong>${brl(total)}</strong></div>
      <div class="res-card"><span>Financiado</span><strong>${brl(fin)}</strong></div>
      <div class="res-card"><span>Parcela mensal</span><strong>${brl(parcela)}</strong></div>
      <div class="res-card"><span>Juros pagos</span><strong>${brl(jurosPagos)}</strong></div>
      <div class="res-card"><span>Total pago</span><strong>${brl(totalPago)}</strong></div>
      <div class="res-card"><span>Recuperar com ${Math.round(perc * 100)}% do salário</span><strong>${Number.isFinite(meses) ? `${Math.ceil(meses)} meses (≈ ${anos.toFixed(1).replace(".", ",")} anos)` : "—"}</strong></div>
    </div>
    <div class="pilha" role="img" aria-label="Composição do custo">
      ${partes.map(([nome, v], idx) => `<span class="seg s${idx % 6}" style="flex:${v}" title="${nome}: ${brl(v)}">${nome}</span>`).join("")}
    </div>
    <ul class="pilha-leg">${partes.map(([nome, v], idx) => `<li><i class="s${idx % 6}"></i>${nome}: <b>${brl(v)}</b></li>`).join("")}</ul>
    ${veredito}`;
}

calcForm.addEventListener("input", calcular);
calcForm.addEventListener("change", calcular);
calcular();

// ----------------------------------------------------------
// Quiz: qual caminho combina com você?
// ----------------------------------------------------------
const QUIZ = window.QUIZ || [];
const quizEl = $("#quiz");
let quizResp = [];

function btnDet(id, txt) {
  return `<button type="button" class="chip" data-d="${id}">${txt}</button>`;
}

function recomendar(r) {
  const [orc, obj, esc] = r;
  let titulo = "";
  let texto = "";
  let ids = [];

  if (obj === "publico") {
    titulo = "Carreira pública";
    if (esc === "superior") {
      texto = "Com nível superior, os cargos de Analista Administrativo e Especialista em Regulação (a área 1 pede também PC ou PLA) na ANAC, e as vagas de nível superior da NAV Brasil, são o alvo. O custo de formação é só o de estudo, mas depende de edital.";
      ids = ["conc-analista", "conc-especialista", "nav-cargos", "conc-estudo"];
    } else {
      texto = "Com ensino médio, olhe Técnico em Regulação e Técnico Administrativo (ANAC) e Operador de Torre (NAV Brasil, exige CMA e curso de formação). Acompanhe os editais; o investimento é principalmente tempo de estudo.";
      ids = ["conc-tec-reg", "conc-tec-adm", "nav-concurso", "nav-ctr"];
    }
  } else if (obj === "instrucao") {
    titulo = "PC + INVA";
    texto = "O caminho é PP → PC → INVA e, com isso, ganhar horas e renda ao mesmo tempo (R$ 3,5 mil a R$ 10 mil, conforme a escola). Planeje o CMA primeiro e escolha uma escola com bom programa de instrutores.";
    ids = ["inva-requisitos", "inva-carreira", "pc-custos", "inv-economizar"];
  } else if (obj === "linha") {
    if (orc === "pouco") {
      titulo = "Comece pelo menor risco";
      texto = "Faça o CMA e o voo de experiência, compare escolas do interior (PP mais barato) e olhe caminhos de menor custo: bolsas de aeroclubes, SEST/SENAT, FAB (AFA/EEAR) e programas de cadetes. A linha aérea exige PC, IFR, MLTE e inglês; planeje por etapas.";
      ids = ["lic-cma", "cam-militar", "cam-cadete", "inv-financiar"];
    } else if (orc === "medio") {
      titulo = "PP → PC → IFR por etapas";
      texto = "Seu orçamento cobre boa parte da formação, mas o caminho completo até copiloto costuma ficar entre R$ 150 mil e R$ 400 mil. Pague por etapas, reserve 10% a 20% para horas extras e avalie financiamento com juros baixos.";
      ids = ["inv-total", "pp-custos", "lic-ifr", "inv-financiar"];
    } else {
      titulo = "Formação completa";
      texto = "Você pode planejar PP, PC, IFR e MLTE em ritmo mais intenso (2 a 3 anos em dedicação integral), mais inglês ICAO 4+. Depois, inscreva-se nos bancos de talentos das companhias e some horas até o PLA.";
      ids = ["car-tempo", "lic-mlte", "lic-ingles", "car-linha"];
    }
  } else {
    titulo = "Aviação agrícola, executiva e outras";
    texto = "Obtenha o PC e IFR (e MLTE se a vaga pedir). Aviação agrícola, executiva, táxi aéreo e offshore pagam bem, mas costumam pedir horas e experiência; a instrução é uma boa porta de entrada.";
    ids = ["car-agricola", "cavag-info", "car-executiva", "car-taxi", "pc-requisitos"];
  }

  return `<div class="quiz-res"><h5>${titulo}</h5><p>${texto}</p><div class="chips">${ids.map((id) => btnDet(id, DADOS[id].t)).join("")}</div>
    <button type="button" class="btn-peq" id="quiz-reset">Refazer</button></div>`;
}

function renderQuiz() {
  const p = quizResp.length;
  if (p >= QUIZ.length) {
    quizEl.innerHTML = recomendar(quizResp);
    return;
  }
  const q = QUIZ[p];
  quizEl.innerHTML = `<div class="quiz-q"><span class="quiz-p">Pergunta ${p + 1} de ${QUIZ.length}</span>
    <h5>${q.q}</h5>
    <div class="quiz-op">${q.o.map(([v, t]) => `<button type="button" class="btn-op" data-q="${v}">${t}</button>`).join("")}</div></div>`;
}
quizEl.addEventListener("click", (e) => {
  const b = e.target.closest("[data-q]");
  if (b) { quizResp.push(b.dataset.q); renderQuiz(); return; }
  if (e.target.closest("#quiz-reset")) { quizResp = []; renderQuiz(); }
});
renderQuiz();

// ----------------------------------------------------------
// Meu plano de voo (checklist salvo no navegador)
// ----------------------------------------------------------
const PLANO = window.PLANO || [];
const planoEl = $("#plano");
let feitos = new Set(ler("asas.plano", []));

function renderPlano() {
  const pct = PLANO.length ? Math.round((feitos.size / PLANO.length) * 100) : 0;
  planoEl.innerHTML = `
    <div class="plano-topo"><div class="plano-barra"><span style="width:${pct}%"></span></div>
    <b>${pct}%</b> <button type="button" class="btn-peq" id="plano-limpar">Limpar</button></div>
    <ol>${PLANO.map((p) => `<li class="${feitos.has(p.id) ? "feito" : ""}">
      <label><input type="checkbox" data-p="${p.id}" ${feitos.has(p.id) ? "checked" : ""}>
      <span><strong>${p.t}</strong><small>${p.d}</small></span></label></li>`).join("")}</ol>`;
}
planoEl.addEventListener("change", (e) => {
  const c = e.target.closest("[data-p]");
  if (!c) return;
  c.checked ? feitos.add(c.dataset.p) : feitos.delete(c.dataset.p);
  guardar("asas.plano", [...feitos]);
  renderPlano();
});
planoEl.addEventListener("click", (e) => {
  if (e.target.closest("#plano-limpar")) { feitos = new Set(); guardar("asas.plano", []); renderPlano(); }
});
renderPlano();

// ----------------------------------------------------------
// Glossário
// ----------------------------------------------------------
function renderGlossario() {
  const q = norm($("#gl-filtro").value.trim());
  const lista = (window.GLOSSARIO || []).filter(([s, v]) => !q || norm(s).includes(q) || norm(v).includes(q));
  $("#gl-lista").innerHTML = lista.length
    ? lista.map(([s, v]) => `<div><dt>${s}</dt><dd>${v}</dd></div>`).join("")
    : `<p class="aviso">Nenhuma sigla encontrada.</p>`;
}
$("#gl-filtro").addEventListener("input", renderGlossario);
renderGlossario();

// ----------------------------------------------------------
// Início: se o endereço já aponta para uma página, pula a abertura
// ----------------------------------------------------------
if (location.hash.startsWith("#/")) entrarNoSite();
