// ==========================================================
// Controle de validades: CMA, habilitações, seguro, inspeções… com alerta e lembrete no calendário (.ics).
// Os dados ficam só neste navegador (use "Meus dados e backup" para guardar uma cópia).
// ==========================================================
(function () {
  const root = document.getElementById("vl-app");
  if (!root) return;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const TIPOS = ["CMA (certificado médico)", "Habilitação de classe ou tipo", "Habilitação IFR", "Proficiência em inglês (OACI)", "Cheque ou curso de proficiência", "Seguro da aeronave", "Inspeção anual da aeronave (IAM)", "Certificado de aeronavegabilidade", "Outro"];
  let itens = ler("asas.val.itens", []);
  const salva = () => guardar("asas.val.itens", itens);
  const hoje = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
  const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const dias = (s) => Math.round((parse(s) - hoje()) / 864e5);
  const fmt = (s) => parse(s).toLocaleDateString("pt-BR");
  const estado = (d) => d < 0 ? ["vencido", "🔴", "Vencido"] : d <= 30 ? ["logo", "🟠", "Vence em breve"] : d <= 90 ? ["atencao", "🟡", "Atenção"] : ["ok", "🟢", "Em dia"];
  const txt = (d) => d < 0 ? `venceu há ${-d} dia${d === -1 ? "" : "s"}` : d === 0 ? "vence hoje" : `faltam ${d} dia${d === 1 ? "" : "s"}`;

  function tela(msg) {
    const ord = itens.map((x, i) => ({ ...x, i, d: dias(x.v) })).sort((a, b) => a.d - b.d);
    const nV = ord.filter((x) => x.d < 0).length, nL = ord.filter((x) => x.d >= 0 && x.d <= 30).length, nOk = ord.length - nV - nL;
    root.innerHTML = `<div class="res-grade">
        <div class="res-card${nV ? " dest" : ""}"><span>Vencidos</span><strong>${nV}</strong><small>${nV ? "renove antes de voar" : "nenhum"}</small></div>
        <div class="res-card"><span>Vencem em 30 dias</span><strong>${nL}</strong><small>planeje a renovação</small></div>
        <div class="res-card"><span>Em dia</span><strong>${nOk}</strong><small>de ${ord.length} cadastrados</small></div></div>
      ${msg ? `<div class="tr-exp ok" role="status">${msg}</div>` : ""}
      <form id="vl-form" class="vl-form"><label>O que vence<select id="vl-tipo">${TIPOS.map((t) => `<option>${esc(t)}</option>`).join("")}</select></label>
        <label id="vl-outro-l" hidden>Nome<input id="vl-outro" maxlength="60"></label>
        <label>Vence em<input type="date" id="vl-data" required></label>
        <label>Observação (opcional)<input id="vl-obs" maxlength="80" placeholder="ex.: 1ª classe, matrícula PT-XYZ"></label>
        <button class="btn-grande" type="submit">+ Adicionar</button></form>
      ${ord.length ? `<ul class="vl-lista">${ord.map((x) => { const [c, ic, nome] = estado(x.d); return `<li class="vl-${c}"><span class="vl-ic" title="${nome}">${ic}</span><div><b>${esc(x.n)}</b>${x.o ? ` <small>· ${esc(x.o)}</small>` : ""}<br><span>${fmt(x.v)} · ${txt(x.d)}</span></div><div class="vl-bt"><button class="btn-peq" data-ics="${x.i}" aria-label="Lembrete no calendário">📅</button><button class="btn-peq" data-ed="${x.i}" aria-label="Alterar data">✏️</button><button class="btn-peq" data-rm="${x.i}" aria-label="Remover">🗑</button></div></li>`; }).join("")}</ul>` : `<p class="legenda">Nada cadastrado ainda. Adicione o vencimento do seu CMA, das habilitações e do que mais precisar acompanhar.</p>`}
      <p class="aviso">As datas e os prazos de validade são os que <b>você</b> informa: confira no seu documento, no RBAC aplicável e com a ANAC. Este controle é só um lembrete e não substitui a verificação oficial.</p>`;
    const tipo = root.querySelector("#vl-tipo"); tipo.onchange = () => { root.querySelector("#vl-outro-l").hidden = tipo.value !== "Outro"; };
    root.querySelector("#vl-form").onsubmit = (e) => {
      e.preventDefault(); const n = tipo.value === "Outro" ? root.querySelector("#vl-outro").value.trim() : tipo.value, v = root.querySelector("#vl-data").value;
      if (!n || !v) return toast("Preencha o nome e a data.");
      itens.push({ n, v, o: root.querySelector("#vl-obs").value.trim() }); salva(); tela("Adicionado. Use o 📅 para criar um lembrete no seu calendário."); alerta();
    };
    root.querySelectorAll("[data-rm]").forEach((b) => b.onclick = () => { if (!b.dataset.sim) { b.dataset.sim = 1; b.textContent = "Remover?"; setTimeout(() => { if (b.isConnected) { delete b.dataset.sim; b.textContent = "🗑"; } }, 3000); return; } itens.splice(+b.dataset.rm, 1); salva(); tela(); alerta(); });
    root.querySelectorAll("[data-ed]").forEach((b) => b.onclick = () => { const x = itens[+b.dataset.ed]; const li = b.closest("li"); li.querySelector("div:nth-child(2)").innerHTML = `<b>${esc(x.n)}</b><br><input type="date" value="${x.v}" id="vl-nova"> <button class="btn-peq" id="vl-ok">Salvar</button>`; li.querySelector("#vl-ok").onclick = () => { const nv = li.querySelector("#vl-nova").value; if (nv) { x.v = nv; salva(); tela("Data atualizada."); alerta(); } }; });
    root.querySelectorAll("[data-ics]").forEach((b) => b.onclick = () => ics(itens[+b.dataset.ics]));
  }

  function ics(x) {
    const d = x.v.replace(/-/g, ""), nx = new Date(parse(x.v).getTime() + 864e5), d2 = `${nx.getFullYear()}${String(nx.getMonth() + 1).padStart(2, "0")}${String(nx.getDate()).padStart(2, "0")}`;
    const lim = (t) => t.replace(/[\\;,]/g, " ").replace(/\r?\n/g, " ");
    const al = (p, t) => `BEGIN:VALARM\r\nTRIGGER:${p}\r\nACTION:DISPLAY\r\nDESCRIPTION:${t}\r\nEND:VALARM\r\n`;
    const out = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Asas do Brasil//Validades//PT\r\nBEGIN:VEVENT\r\nUID:${Date.now()}-${Math.random().toString(36).slice(2)}@asas-do-brasil\r\nDTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "")}\r\nDTSTART;VALUE=DATE:${d}\r\nDTEND;VALUE=DATE:${d2}\r\nSUMMARY:Vence: ${lim(x.n)}\r\nDESCRIPTION:${lim(x.o || "Confira a validade e renove.")}\r\n${al("-P30D", "Vence em 30 dias: " + lim(x.n))}${al("-P7D", "Vence em 7 dias: " + lim(x.n))}END:VEVENT\r\nEND:VCALENDAR\r\n`;
    const blob = new Blob([out], { type: "text/calendar" }), u = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = u; a.download = "validade-" + x.n.normalize("NFD").replace(/[^\w]+/g, "-").slice(0, 30) + ".ics"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000);
  }

  // alerta na página inicial
  function alerta() {
    let el = document.getElementById("val-alerta");
    const ini = document.querySelector("#inicio .inicio-hero") || document.querySelector("#inicio");
    if (!ini) return;
    if (!el) { el = document.createElement("div"); el.id = "val-alerta"; ini.after(el); }
    const prox = itens.map((x) => ({ ...x, d: dias(x.v) })).filter((x) => x.d <= 30).sort((a, b) => a.d - b.d);
    if (!prox.length) { el.hidden = true; el.innerHTML = ""; return; }
    el.hidden = false; el.className = "vl-alerta" + (prox[0].d < 0 ? " vencido" : "");
    el.innerHTML = `<b>${prox[0].d < 0 ? "⚠️ Documento vencido" : "⏰ Vencimento próximo"}:</b> ${prox.slice(0, 3).map((x) => `${esc(x.n)} (${txt(x.d)})`).join("; ")}${prox.length > 3 ? ` e mais ${prox.length - 3}` : ""}. <button class="btn-peq" data-ir="validades">Abrir controle</button>`;
  }
  tela(); alerta();
})();
