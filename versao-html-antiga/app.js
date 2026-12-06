const $ = s => document.querySelector(s);
const IDS = ['bate', 'dia', 'noite', 'trecho'];
let lang = 'pt', tela = null, pedido = novoPedido();
const t = () => TEXTOS[lang];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const reais = v => 'R$ ' + v.toLocaleString('pt-BR');
const horaTxt = (h, l = lang) => l === 'en' ? (h - 12) + ' pm' : l === 'es' ? h + ' h' : h + 'h';

function novoPedido() {
  return { pacote: null, data: '', pessoas: 2, retorno: '18', sentido: 'ida', hora: '', nome: '', embarque: '', verif: false };
}
function amanha() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
}
function total(p = pedido) {
  const P = CONFIG.precos;
  if (p.pacote !== 'dia') return P[p.pacote];
  return P.dia + (p.retorno === 'amanha' ? P.remarcar : (Number(p.retorno) - 18) * P.horaExtra);
}
function qrSvg(texto) {
  qrcode.stringToBytes = s => [...new TextEncoder().encode(s)];
  const q = qrcode(0, 'L');
  q.addData(texto);
  q.make();
  return q.createSvgTag({ cellSize: 4, margin: 16, scalable: true });
}

/* ---------- idioma e home ---------- */
function aplicarIdioma() {
  document.documentElement.lang = t().locale;
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t()[e.dataset.t]);
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  $('#voltar').ariaLabel = t().voltar;
  $('#fechar').ariaLabel = t().fechar;
  $('#barra').ariaLabel = t().barra;
  const local = ['localhost', '127.0.0.1', ''].includes(location.hostname);
  const url = CONFIG.siteUrl || (local ? '' : location.origin + location.pathname);
  $('#qrSite').innerHTML = url ? `${qrSvg(url)}<span>${t().qr}</span>` : `<span>${t().qrEspera}</span>`;
  trocarVideo();
  pintarPlay();
}
document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { lang = b.dataset.lang; aplicarIdioma(); });

/* ---------- vídeo ---------- */
const video = $('#video');
$('#filme').style.backgroundImage = `url("${CONFIG.capa}")`;
video.onloadedmetadata = () => { $('#play').hidden = $('#barra').hidden = false; };
video.onerror = () => video.hidden = true; // sem vídeo, fica a capa
video.ontimeupdate = () => { if (video.duration) $('#barra').value = video.currentTime / video.duration * 1000; };
$('#barra').oninput = e => { if (video.duration) video.currentTime = e.target.value / 1000 * video.duration; };
function pintarPlay() {
  const b = $('#play');
  b.classList.toggle('tocando', !video.paused);
  b.ariaLabel = video.paused ? t().play : t().pausa;
}
video.onplay = video.onpause = pintarPlay;
const tocar = () => video.play().catch(() => {});
$('#play').onclick = () => video.paused ? tocar() : video.pause();
function trocarVideo() {
  const v = CONFIG.videos[lang] ?? CONFIG.videos.pt; // sem vídeo no idioma, usa o português
  const src = matchMedia('(max-width:699px)').matches ? v.celular : v.tablet;
  if (video.getAttribute('src') === src) return;
  video.hidden = false;
  video.src = src;
  tocar();
}

/* ---------- pacotes e agendamento ---------- */
const folha = $('#folha');
function abrir(nova) { tela = nova; desenhar(); if (!folha.open) folha.showModal(); }
function limpar() { tela = null; pedido = novoPedido(); $('#conteudo').innerHTML = ''; }
function fechar() { folha.close(); limpar(); }
folha.addEventListener('close', () => { if (!folha.open) limpar(); }); // cobre a tecla Voltar/Esc
$('#fechar').onclick = fechar;
$('#voltar').onclick = () => {
  const anterior = { quando: 'pacotes', dados: 'quando', resumo: 'dados' }[tela];
  anterior ? abrir(anterior) : fechar();
};
$('#verPacotes').onclick = () => abrir('opcoes');
$('#agendar').onclick = () => abrir('pacotes');

function desenhar() {
  const i = ['pacotes', 'quando', 'dados', 'resumo'].indexOf(tela);
  $('#titulo').textContent = i < 0 ? t().opcoes : `${i + 1}/4 · ${t()['passo' + (i + 1)]}`;
  $('#conteudo').innerHTML = { opcoes: htmlPacotes, pacotes: htmlPacotes, quando: htmlQuando, dados: htmlDados, resumo: htmlResumo }[tela]();
  $('#conteudo').scrollTop = 0;
  ligar();
}
function htmlPacotes() {
  return `<div class="cards">${IDS.map(id => {
    const p = t()[id];
    return `<article class="card"><h3>${p.n}</h3><p class="hora">${p.h}</p><p class="preco">${reais(CONFIG.precos[id])}</p>
      <p class="mini">${t().porCarro}</p><p class="desc">${p.d}</p>
      <button class="btn" data-pacote="${id}" aria-label="${t().escolher}: ${p.n}">${t().escolher}</button></article>`;
  }).join('')}</div>`;
}
const chips = (campo, lista) => `<div class="chips" role="group">${lista.map(([v, l]) =>
  `<button type="button" data-campo="${campo}" data-v="${v}" aria-pressed="${String(pedido[campo]) === String(v)}">${l}</button>`).join('')}</div>`;
const rodape = () => `<p class="erro" role="alert"></p><div class="rodape"><div><small>${t().total}</small><strong id="total">${reais(total())}</strong></div><button class="btn">${t().continuar}</button></div>`;

function htmlQuando() {
  const nums = Array.from({ length: CONFIG.maxPessoas }, (_, i) => [i + 1, i + 1]);
  let extra = '';
  if (pedido.pacote === 'dia') {
    const P = CONFIG.precos;
    const ops = [18, 19, 20, 21, 22].map(h => [h, `${horaTxt(h)}<small>${reais(P.dia + (h - 18) * P.horaExtra)}</small>`]);
    ops.push(['amanha', `${t().amanha}<small>${reais(P.dia + P.remarcar)}</small>`]);
    extra = `<div class="campo"><span>${t().retorno}</span>${chips('retorno', ops)}<p class="nota">${t().amanhaNota}</p></div>`;
  }
  if (pedido.pacote === 'trecho') {
    extra = `<div class="campo"><span>${t().sentido}</span>${chips('sentido', [['ida', t().ida], ['volta', t().volta]])}</div>
      <label class="campo"><span>${t().hora}</span><input type="time" data-in="hora" value="${esc(pedido.hora)}"></label>`;
  }
  return `<form class="form" novalidate><p class="escolhido">${t()[pedido.pacote].n} · ${t()[pedido.pacote].h}</p>
    <div class="dupla"><label class="campo"><span>${t().data}</span><input type="date" data-in="data" min="${amanha()}" value="${pedido.data}"></label>
    <div class="campo"><span>${t().pessoas}</span>${chips('pessoas', nums)}</div></div>${extra}${rodape()}</form>`;
}
function htmlDados() {
  return `<form class="form" novalidate autocomplete="off">
    <label class="campo"><span>${t().nome}</span><input data-in="nome" maxlength="50" value="${esc(pedido.nome)}"></label>
    <label class="campo"><span>${t().embarque}</span><input data-in="embarque" maxlength="90" placeholder="${t().embarqueDica}" value="${esc(pedido.embarque)}"></label>
    <div class="verif"><label><input type="checkbox" data-in="verif" ${pedido.verif ? 'checked' : ''}><b>${t().verif}</b></label>
    <p>${t().verifNota}</p><p class="mini">${t().indep}</p></div>${rodape()}</form>`;
}
function linhas(l) {
  const T = TEXTOS[l], p = pedido;
  const data = new Date(p.data + 'T12:00').toLocaleDateString(T.locale, { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric' });
  const r = [[T.translado, T[p.pacote].n], [T.data, data], [T.pessoas, p.pessoas]];
  if (p.pacote === 'dia') r.push([T.retorno, p.retorno === 'amanha' ? T.amanha : horaTxt(p.retorno, l)]);
  if (p.pacote === 'trecho') r.push([T.sentido, T[p.sentido]], [T.hora, p.hora]);
  r.push([T.nome, p.nome], [T.embarque, p.embarque], [T.total, reais(total())]);
  return r;
}
// A mensagem chega sempre em português para o motorista.
function linkWhats() {
  const msg = ['Pedido Búzios', ...linhas('pt').map(([k, v]) => `${k}: ${v}`), 'Uber Verificado: sim (a conferir)', 'Idioma: ' + lang.toUpperCase()].join('\n');
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
}
function htmlResumo() {
  const regras = ['dia', 'noite'].includes(pedido.pacote) ? `<p class="nota">${t()[pedido.pacote].d}</p>` : '';
  const lista = `<dl>${linhas(lang).map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl><p class="nota"><b>${t().pedido}</b></p>${regras}`;
  const envio = CONFIG.whatsapp
    ? `<div class="soTablet qrZap">${qrSvg(linkWhats())}<p>${t().aponte}</p></div><a class="btn soCel" target="_blank" rel="noopener" href="${esc(linkWhats())}">${t().enviar}</a>`
    : `<p class="erro">${t().semNumero}</p>`;
  return `<div class="resumo"><div>${lista}</div><div class="envio">${envio}<button class="btn claro" id="concluir">${t().novo}</button></div></div>`;
}

function ligar() {
  const c = $('#conteudo');
  c.querySelectorAll('[data-pacote]').forEach(b => b.onclick = () => { pedido.pacote = b.dataset.pacote; abrir('quando'); });
  c.querySelectorAll('[data-campo]').forEach(b => b.onclick = () => {
    pedido[b.dataset.campo] = b.dataset.v;
    b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    $('#total').textContent = reais(total());
  });
  c.querySelectorAll('[data-in]').forEach(i => i.oninput = () => pedido[i.dataset.in] = i.type === 'checkbox' ? i.checked : i.value);
  const f = c.querySelector('form');
  if (f) f.onsubmit = e => {
    e.preventDefault();
    const p = pedido;
    let erro = '';
    if (tela === 'quando') {
      if (!p.data || (p.pacote === 'trecho' && !p.hora)) erro = t().erro;
      else if (p.data < amanha()) erro = t().erroData;
    } else if (!p.nome.trim() || !p.embarque.trim() || !p.verif) erro = t().erro;
    c.querySelector('.erro').textContent = erro;
    if (!erro) abrir(tela === 'quando' ? 'dados' : 'resumo');
  };
  if ($('#concluir')) $('#concluir').onclick = fechar;
}

/* ---------- tablet: limpa os dados se ninguém tocar ---------- */
let relogio;
function acordar() {
  clearTimeout(relogio);
  relogio = setTimeout(() => {
    if (!matchMedia('(min-width:700px)').matches) return;
    if (folha.open) fechar();
    lang = 'pt';
    aplicarIdioma();
    tocar();
  }, CONFIG.segundosInatividade * 1000);
}
['pointerdown', 'keydown', 'input'].forEach(e => addEventListener(e, acordar));
aplicarIdioma();
acordar();
