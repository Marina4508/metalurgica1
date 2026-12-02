"use strict";

/* ===== Dados estáticos (JSON em memória) ===== */
const ATIVOS = [
  { id: "R-01", nome: "Robô Solda Ponto KUKA KR-210", setor: "Solda Ponto", estado: "Falha", icone: "🦾",
    msg: "Sobreaquecimento crítico no transformador de solda (94°C). Bloqueio automático acionado.",
    desc: "Célula principal de ponteamento estrutural do chassi — Linha Automotiva A.",
    temp: 94, limite: 80, oee: 61.5, vib: 4.2, corrente: 48.5, ciclos: 142890, revisao: "150k",
    ficha: [["Fabricante / Modelo", "KUKA Robotics KR 210 R2700"], ["Carga útil máxima", "210 kg / Alcance 2.700 mm"], ["Controlador IHM", "KR C4 Industrial Ethernet"], ["Pinça de solda", "Servo-pinça MFDC 1000Hz"], ["Protocolo IoT", "OPC-UA / MQTT Broker Planta 01"], ["Última preventiva", "12/10/2026"]],
    hist: [["Falha", "Hoje, 19:42", "Alarme E-402: temperatura do transformador excedeu 90°C."], ["Atenção", "Hoje, 18:15", "Pré-alarme térmico: 82°C detectado durante pico de ciclo."], ["Ok", "Ontem, 14:10", "Calibração de eletrodos concluída sem desvios."]] },
  { id: "R-02", nome: "Robô Solda MIG ABB IRB-2600", setor: "Solda MIG", estado: "Atenção", icone: "🦾",
    msg: "Oscilação na vazão do gás de proteção e proximidade do limite térmico (76°C).",
    desc: "Célula de soldagem MIG de travessas — Linha Automotiva B.",
    temp: 76, limite: 80, oee: 83, vib: 3.1, corrente: 41.2, ciclos: 98400, revisao: "150k",
    ficha: [["Fabricante / Modelo", "ABB IRB 2600"], ["Carga útil máxima", "20 kg / Alcance 1.650 mm"], ["Controlador IHM", "ABB IRC5"], ["Tocha", "MIG refrigerada a água"], ["Protocolo IoT", "OPC-UA / MQTT Broker Planta 01"], ["Última preventiva", "28/09/2026"]],
    hist: [["Atenção", "Hoje, 17:50", "Vazão de gás abaixo do nominal por 3 ciclos."], ["Ok", "Ontem, 09:30", "Troca de bico de contato realizada."]] },
  { id: "P-04", nome: "Prensa Hidráulica Schuler 800T", setor: "Estamparia", estado: "Falha", icone: "🏭",
    msg: "Queda abrupta de pressão no circuito hidráulico secundário e vibração elevada.",
    desc: "Prensa de estampagem de painéis — Estamparia.",
    temp: 88, limite: 80, oee: 54, vib: 6.8, corrente: 112.0, ciclos: 531200, revisao: "600k",
    ficha: [["Fabricante / Modelo", "Schuler 800T"], ["Força nominal", "8.000 kN"], ["Controlador IHM", "Siemens S7-1500"], ["Circuito hidráulico", "Bloco distribuidor B"], ["Protocolo IoT", "OPC-UA / MQTT Broker Planta 01"], ["Última preventiva", "03/08/2026"]],
    hist: [["Falha", "Hoje, 19:35", "Vazamento no bloco distribuidor hidráulico B."], ["Atenção", "Hoje, 16:20", "Vibração acima de 5 mm/s."]] },
  { id: "R-05", nome: "Robô Solda Ponto FANUC R-2000iC", setor: "Solda Ponto", estado: "Ok", icone: "🦾",
    msg: "Operando dentro dos parâmetros ideais.",
    desc: "Célula de ponteamento de portas — Linha Automotiva A.",
    temp: 58, limite: 80, oee: 94.8, vib: 1.4, corrente: 39.8, ciclos: 76200, revisao: "150k",
    ficha: [["Fabricante / Modelo", "FANUC R-2000iC/210F"], ["Carga útil máxima", "210 kg / Alcance 2.655 mm"], ["Controlador IHM", "FANUC R-30iB"], ["Pinça de solda", "Servo-pinça 1000Hz"], ["Protocolo IoT", "OPC-UA / MQTT Broker Planta 01"], ["Última preventiva", "05/11/2026"]],
    hist: [["Ok", "Hoje, 08:00", "Início de turno sem alarmes."]] },
  { id: "PT-02", nome: "Cabine Pintura Eletrostática Dürr", setor: "Pintura", estado: "Ok", icone: "🎨",
    msg: "Pressão positiva da cabine e exaustão estabilizadas.",
    desc: "Cabine de pintura eletrostática de peças estruturais.",
    temp: 26, limite: 40, oee: 91.5, vib: 0.9, corrente: 22.4, ciclos: 45100, revisao: "100k",
    ficha: [["Fabricante / Modelo", "Dürr EcoBell"], ["Aplicação", "Pintura eletrostática"], ["Controlador IHM", "Beckhoff TwinCAT"], ["Exaustão", "Duplo estágio"], ["Protocolo IoT", "OPC-UA / MQTT Broker Planta 01"], ["Última preventiva", "20/10/2026"]],
    hist: [["Ok", "Hoje, 10:12", "Filtros de exaustão verificados."]] },
  { id: "R-08", nome: "Robô Solda MIG Yaskawa Motoman", setor: "Solda MIG", estado: "Atenção", icone: "🦾",
    msg: "Contador atingiu 98,6% de vida útil preventiva do redutor do eixo 3.",
    desc: "Célula de soldagem MIG de suportes — Linha Automotiva B.",
    temp: 71, limite: 80, oee: 85.4, vib: 2.7, corrente: 37.6, ciclos: 147900, revisao: "150k",
    ficha: [["Fabricante / Modelo", "Yaskawa Motoman MA1440"], ["Carga útil máxima", "12 kg / Alcance 1.440 mm"], ["Controlador IHM", "YRC1000"], ["Tocha", "MIG refrigerada a ar"], ["Protocolo IoT", "OPC-UA / MQTT Broker Planta 01"], ["Última preventiva", "15/07/2026"]],
    hist: [["Atenção", "Hoje, 15:05", "Redutor do eixo 3 próximo ao fim da vida útil."]] }
];

const OS_INICIAIS = [
  { id: "OS-2026-089", equip: "[P-04] Prensa Hidráulica Schuler 800T", prio: "Crítica (Linha Parada)",
    diag: "Vazamento identificado no bloco distribuidor hidráulico B. Necessária substituição de vedação.",
    nome: "Marcos Oliveira (Mat. 3104)", hora: "Hoje, 19:35" }
];
const COMUNICADOS_INICIAIS = [
  { cat: "Decisão de Engenharia", titulo: "Redirecionamento Temporário de Lote — Célula R-01 para R-05",
    texto: "Devido ao sobreaquecimento do transformador no Robô R-01, o lote #442 de chassis deve ser absorvido pela célula FANUC R-05 até a conclusão da Ordem de Serviço.",
    resp: "Eng. Rodrigo Rabenhorst", hora: "Hoje, 19:45" },
  { cat: "Segurança / NR-12", titulo: "Inspeção Obrigatória de Cortinas de Luz NR-12 (Estamparia)",
    texto: "Antes de rearmar qualquer prensa hidráulica após manutenção corretiva, validar o teste de intertravamento óptico junto ao líder de turno.",
    resp: "Segurança do Trabalho", hora: "Hoje, 14:00" }
];

const CHAVE = { os: "ihm.os", rasc: "ihm.osRascunho", com: "ihm.comunicados" };

/* ===== Utilitários ===== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// Sanitização: todo texto vindo do usuário passa por aqui antes de entrar no DOM
function esc(txt) {
  return String(txt).replace(/[&<>"'`]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;", "`": "&#96;" }[c]));
}
function ler(chave, padrao) {
  try { const v = JSON.parse(localStorage.getItem(chave)); return v ?? padrao; } catch { return padrao; }
}
function gravar(chave, valor) {
  try { localStorage.setItem(chave, JSON.stringify(valor)); } catch { /* armazenamento indisponível */ }
}
const agora = () => "Hoje, " + new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
const fmt = n => n.toLocaleString("pt-BR");
const rotuloEstado = e => e === "Falha" ? "FALHA" : e === "Atenção" ? "ATENÇÃO" : "OK";

/* ===== Estado ===== */
let ordens = ler(CHAVE.os, OS_INICIAIS);
let comunicados = ler(CHAVE.com, COMUNICADOS_INICIAIS);
let filtro = { texto: "", setor: "Todos", estado: "Todos" };
let ativoAtual = ATIVOS[0].id;

/* ===== Navegação ===== */
function irPara(tela) {
  $$(".tela").forEach(t => t.hidden = t.id !== "tela-" + tela);
  $$(".aba").forEach(a => {
    const on = a.dataset.tela === tela;
    a.classList.toggle("is-ativa", on);
    if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  window.scrollTo({ top: 0 });
}
$$(".aba").forEach(a => a.addEventListener("click", () => irPara(a.dataset.tela)));

$$(".modo").forEach(b => b.addEventListener("click", () => {
  $$(".modo").forEach(m => { m.classList.toggle("is-ativo", m === b); m.setAttribute("aria-pressed", m === b); });
  document.body.classList.toggle("modo-engenheiro", b.dataset.modo === "engenheiro");
}));

function relogio() {
  $("#turno").textContent = "Turno 02 • " + new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

/* ===== Tela 1: monitoramento ===== */
function renderResumo() {
  const n = e => ATIVOS.filter(a => a.estado === e).length;
  const media = ATIVOS.reduce((s, a) => s + a.oee, 0) / ATIVOS.length;
  $("#kpiOee").textContent = media.toFixed(1).replace(".", ",") + "%";
  $("#kpiOk").textContent = `${n("Ok")} de ${ATIVOS.length}`;
  $("#kpiAt").textContent = n("Atenção");
  $("#kpiFa").textContent = n("Falha");
  $("#cntAlertas").textContent = n("Atenção") + n("Falha");

  const falhas = ATIVOS.filter(a => a.estado === "Falha");
  const b = $("#bannerCritico");
  b.hidden = !falhas.length;
  if (falhas.length) {
    const a = falhas[0];
    b.innerHTML = `<div><span class="banner__tag">AÇÃO IMEDIATA NECESSÁRIA</span> <span class="nota">${falhas.length} equipamento(s) em falha crítica</span>
      <h3 class="banner__tit">${esc(a.nome)} (${a.id}) — ${esc(a.setor)}</h3><p>${esc(a.msg)}</p></div>
      <div class="banner__acoes"><button class="btn btn--claro" data-detalhe="${a.id}">Inspecionar Robô</button>
      <button class="btn btn--vermelho" data-os="${a.id}">Abrir OS Urgente</button></div>`;
  }
}

function filtrar() {
  const t = filtro.texto.trim().toLowerCase();
  return ATIVOS.filter(a =>
    (!t || a.id.toLowerCase().includes(t) || a.nome.toLowerCase().includes(t) || a.setor.toLowerCase().includes(t)) &&
    (filtro.setor === "Todos" || a.setor === filtro.setor) &&
    (filtro.estado === "Todos" || a.estado === filtro.estado));
}

function renderGrade() {
  const lista = filtrar();
  $("#vazio").hidden = lista.length > 0;
  $("#grade").innerHTML = lista.map(a => `
    <article class="ativo ativo--${a.estado}">
      <div class="ativo__topo"><span class="cod">${a.id}</span><span class="st st--${a.estado}">● ${rotuloEstado(a.estado)}</span></div>
      <div><h3 class="ativo__nome">${esc(a.nome)}</h3><p class="ativo__setor">Setor: <b>${esc(a.setor)}</b></p></div>
      <p class="ativo__msg">${esc(a.msg)}</p>
      <div class="mini">
        <div><span>TEMP.</span><b class="${a.temp > a.limite + 5 ? "is-fa" : ""}">${a.temp}°C</b></div>
        <div><span>OEE</span><b>${String(a.oee).replace(".", ",")}%</b></div>
        <div><span>VIBRAÇÃO</span><b>${String(a.vib).replace(".", ",")}</b></div>
      </div>
      <div class="ativo__btns">
        <button class="btn btn--claro" data-detalhe="${a.id}">Detalhes</button>
        <button class="btn ${a.estado === "Falha" ? "btn--vermelho" : "btn--azul"}" data-os="${a.id}">Abrir OS</button>
      </div>
    </article>`).join("");
}

function renderFiltrosSetor() {
  const setores = ["Todos", ...new Set(ATIVOS.map(a => a.setor))];
  $("#setor").innerHTML = setores.map(s => `<option value="${esc(s)}">${s === "Todos" ? `Todos os Setores (${setores.length - 1})` : esc(s)}</option>`).join("");
}

function limparFiltros() {
  filtro = { texto: "", setor: "Todos", estado: "Todos" };
  $("#busca").value = ""; $("#setor").value = "Todos";
  $$(".chip").forEach(c => { const on = c.dataset.estado === "Todos"; c.classList.toggle("is-ativo", on); c.setAttribute("aria-pressed", on); });
  renderGrade();
}

$("#busca").addEventListener("input", e => { filtro.texto = e.target.value; renderGrade(); });
$("#setor").addEventListener("change", e => { filtro.setor = e.target.value; renderGrade(); });
$$(".chip").forEach(c => c.addEventListener("click", () => {
  filtro.estado = c.dataset.estado;
  $$(".chip").forEach(x => { x.classList.toggle("is-ativo", x === c); x.setAttribute("aria-pressed", x === c); });
  renderGrade();
}));
$("#limpar").addEventListener("click", limparFiltros);
$("#redefinir").addEventListener("click", limparFiltros);

// Delegação: botões "Detalhes", "Abrir OS" e "Inspecionar"
document.addEventListener("click", e => {
  const d = e.target.closest("[data-detalhe]");
  const o = e.target.closest("[data-os]");
  if (d) { mostrarDetalhe(d.dataset.detalhe); irPara("detalhe"); }
  if (o) { abrirOSPara(o.dataset.os); }
});

/* ===== Tela 2: detalhe ===== */
function mostrarDetalhe(id) {
  const a = ATIVOS.find(x => x.id === id) || ATIVOS[0];
  ativoAtual = a.id;
  $("#trocar").value = a.id;
  $("#detalheCab").innerHTML = `
    <div class="ficha__ico" aria-hidden="true">${a.icone}</div>
    <div class="ficha__corpo">
      <div class="ficha__tags"><span class="cod">${a.id}</span><span class="st st--${a.estado}">${rotuloEstado(a.estado)}</span><span class="selo selo--cinza">Setor: ${esc(a.setor)}</span></div>
      <h3>${esc(a.nome)}</h3><p class="nota">${esc(a.desc)}</p>
    </div>
    <button class="btn btn--azul" data-os="${a.id}">Abrir Ordem de Serviço para este Ativo</button>`;
  const cls = a.temp > a.limite ? "is-fa" : "";
  const vcls = a.vib > 5 ? "is-fa" : a.vib > 3 ? "is-at" : "";
  $("#detalheTele").innerHTML = `
    <div class="tele"><span>TEMPERATURA</span><b class="${cls}">${a.temp} °C</b><small>Limite nominal: ${a.limite} °C</small></div>
    <div class="tele"><span>CORRENTE ELÉTRICA</span><b>${String(a.corrente).replace(".", ",")} A</b><small>Trifásico 380V</small></div>
    <div class="tele"><span>CICLOS OPERADOS</span><b>${fmt(a.ciclos)}</b><small>Revisão a cada ${a.revisao}</small></div>
    <div class="tele"><span>VIBRAÇÃO EIXO</span><b class="${vcls}">${String(a.vib).replace(".", ",")} mm/s</b><small>ISO 10816-3</small></div>`;
  $("#detalheSpecs").innerHTML = a.ficha.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("");
  $("#detalheHist").innerHTML = a.hist.map(([e, h, t]) => `
    <li class="ev ev--${e}"><div class="ev__cab"><span>${rotuloEstado(e)}</span><time>${esc(h)}</time></div>${esc(t)}</li>`).join("");
}
$("#voltar").addEventListener("click", () => irPara("monitoramento"));
$("#trocar").addEventListener("change", e => mostrarDetalhe(e.target.value));

/* ===== Tela 3: Ordem de Serviço ===== */
const CAMPOS_OS = ["osEquip", "osPrio", "osNome", "osEmail", "osTel", "osDiag"];

function validarCampo(id) {
  const el = $("#" + id), v = el.value.trim();
  let msg = "";
  if (!v) msg = "Campo obrigatório.";
  else if (id === "osEmail" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = "Informe um e-mail válido (ex.: tecnico@metalurgica.com.br).";
  else if (id === "osTel" && v.replace(/\D/g, "").length < 10) msg = "O telefone deve ter pelo menos 10 dígitos.";
  else if (id === "osDiag" && v.length < 15) msg = `O diagnóstico precisa de no mínimo 15 caracteres (${v.length}/15).`;
  el.setAttribute("aria-invalid", msg ? "true" : "false");
  el.setAttribute("aria-describedby", "erro-" + id);
  $("#erro-" + id).textContent = msg;
  return !msg;
}

function popularEquipOS() {
  $("#osEquip").innerHTML = `<option value="">Selecione o equipamento...</option>` +
    ATIVOS.map(a => `<option value="${a.id}">[${a.id}] ${esc(a.nome)}</option>`).join("");
}
function abrirOSPara(id) {
  irPara("os");
  $("#osEquip").value = id;
  $("#osPrio").value = ATIVOS.find(a => a.id === id)?.estado === "Falha" ? "Crítica (Linha Parada)" : "";
  $("#osNome").focus();
}

function renderOS() {
  $("#osQtd").textContent = `${ordens.length} ativa(s)`;
  $("#cntOS").textContent = ordens.length;
  $("#listaOS").innerHTML = ordens.length ? ordens.map(o => `
    <article class="os os--${esc(o.prio.split(" ")[0])}">
      <div class="os__topo"><span class="cod">${esc(o.id)}</span><span class="os__prio">${esc(o.prio)}</span></div>
      <h4>${esc(o.equip)}</h4><p>${esc(o.diag)}</p>
      <div class="os__rod"><span><b>Solicitante:</b> ${esc(o.nome)}</span><time>${esc(o.hora)}</time></div>
    </article>`).join("") : `<p class="nota">Nenhuma OS ativa no momento.</p>`;
}

function salvarRascunho(silencioso) {
  const d = {}; CAMPOS_OS.forEach(id => d[id] = $("#" + id).value);
  gravar(CHAVE.rasc, d);
  if (!silencioso) mensagemOS("Rascunho salvo neste navegador.");
}
function carregarRascunho() {
  const d = ler(CHAVE.rasc, null);
  if (!d) return;
  CAMPOS_OS.forEach(id => { if (d[id] != null) $("#" + id).value = d[id]; });
  mensagemOS("Rascunho recuperado automaticamente.");
}
function mensagemOS(t) { $("#osStatus").textContent = t; }
function limparFormOS() {
  CAMPOS_OS.forEach(id => { const el = $("#" + id); el.value = ""; el.removeAttribute("aria-invalid"); $("#erro-" + id).textContent = ""; });
  localStorage.removeItem(CHAVE.rasc);
}

CAMPOS_OS.forEach(id => $("#" + id).addEventListener("input", () => {
  if ($("#" + id).getAttribute("aria-invalid") === "true" || $("#" + id).dataset.tocado) validarCampo(id);
}));
CAMPOS_OS.forEach(id => $("#" + id).addEventListener("blur", e => { e.target.dataset.tocado = "1"; validarCampo(id); }));
$("#osRascunho").addEventListener("click", () => salvarRascunho(false));
$("#osLimpar").addEventListener("click", () => { limparFormOS(); mensagemOS("Formulário limpo."); });

$("#formOS").addEventListener("submit", e => {
  e.preventDefault();
  const ok = CAMPOS_OS.map(validarCampo).every(Boolean);
  if (!ok) { mensagemOS(""); $("#formOS [aria-invalid='true']").focus(); return; }
  const ativo = ATIVOS.find(a => a.id === $("#osEquip").value);
  const seq = String(89 + ordens.length + 1 - OS_INICIAIS.length).padStart(3, "0");
  ordens.unshift({
    id: `OS-2026-${seq}`, equip: `[${ativo.id}] ${ativo.nome}`, prio: $("#osPrio").value,
    diag: $("#osDiag").value.trim(), nome: $("#osNome").value.trim(), hora: agora()
  });
  gravar(CHAVE.os, ordens);
  limparFormOS(); renderOS();
  mensagemOS(`Ordem de serviço ${ordens[0].id} emitida com sucesso.`);
});

/* ===== Tela 4: Comunicados ===== */
const classeCat = c => c.startsWith("Seg") ? "cat cat--seg" : c.startsWith("Pass") ? "cat cat--tur" : "cat";

function renderMural() {
  $("#mural").innerHTML = comunicados.map(c => `
    <article class="aviso">
      <div class="aviso__cab"><span class="${classeCat(c.cat)}">${esc(c.cat)}</span><time>${esc(c.hora)}</time></div>
      <h3>${esc(c.titulo)}</h3><p>${esc(c.texto)}</p>
      <footer>Publicado por: <b>${esc(c.resp)}</b></footer>
    </article>`).join("");
}

function validarCom(id) {
  const el = $("#" + id), ok = el.value.trim().length > 0;
  el.setAttribute("aria-invalid", !ok);
  $("#erro-" + id).textContent = ok ? "" : "Campo obrigatório.";
  return ok;
}
$("#formCom").addEventListener("submit", e => {
  e.preventDefault();
  const ok = ["cTitulo", "cResp", "cInstr"].map(validarCom).every(Boolean);
  if (!ok) { $("#formCom [aria-invalid='true']").focus(); return; }
  comunicados.unshift({
    cat: $("#cCat").value, titulo: $("#cTitulo").value.trim(), texto: $("#cInstr").value.trim(),
    resp: $("#cResp").value.trim(), hora: agora()
  });
  gravar(CHAVE.com, comunicados);
  e.target.reset();
  ["cTitulo", "cResp", "cInstr"].forEach(id => $("#" + id).removeAttribute("aria-invalid"));
  renderMural();
});

/* ===== Inicialização ===== */
function init() {
  renderFiltrosSetor();
  const opcoes = ATIVOS.map(a => `<option value="${a.id}">[${a.id}] ${esc(a.nome)}</option>`).join("");
  $("#trocar").innerHTML = opcoes;
  popularEquipOS();
  renderResumo(); renderGrade();
  mostrarDetalhe(ativoAtual);
  renderOS(); renderMural();
  carregarRascunho();
  relogio(); setInterval(relogio, 30000);
  irPara("monitoramento");
}
init();
