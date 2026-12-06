// Gera os filmes (H.264/MP4) no navegador. gerar('pt','tablet') devolve um Blob.
const FPS = 30, FUSAO = 14; // quadros de fusão entre cenas
// largura, altura, taxa, escala do texto, perfil H.264
const FORMATOS = { tablet: [1536, 1408, 9e6, 1, 'avc1.64002a'], celular: [1080, 1216, 5e6, 1.35, 'avc1.640028'], largo: [1920, 1080, 12e6, 1, 'avc1.640028'] };

// título 200 px abaixo do centro: no site (vídeo com 800 px de altura) e no 16:9 (1080 px)
const altura = (W, H) => .5 + 200 / (W > H * 1.5 ? 1080 : 800);

const fotos = {};
let clipe, tela; // vídeo do píer e quadro atual
async function carregar() {
  for (const n of new Set(CENAS.map(c => c.foto))) if (!fotos[n]) {
    const [src, , brilho, de] = FOTOS[n], blob = await (await fetch(src)).blob();
    if (de !== undefined) {
      clipe = document.createElement('video');
      clipe.muted = true;
      clipe.src = URL.createObjectURL(blob);
      await new Promise((r, e) => { clipe.onloadeddata = r; clipe.onerror = e; });
      tela = new OffscreenCanvas(clipe.videoWidth, clipe.videoHeight);
      fotos[n] = tela;
      continue;
    }
    const im = await createImageBitmap(blob), k = Math.min(1, 3000 / Math.max(im.width, im.height * 1.2));
    const c = new OffscreenCanvas(Math.round(im.width * k), Math.round(im.height * k)), x = c.getContext('2d');
    x.imageSmoothingQuality = 'high';
    x.filter = `saturate(1.15) contrast(1.03) brightness(${brilho})`;
    x.drawImage(im, 0, 0, c.width, c.height);
    fotos[n] = c;
  }
}
async function quadroClipe(c, f) {
  // "seeked" funciona mesmo com a aba oculta (requestVideoFrameCallback não)
  const [, , brilho, de] = FOTOS[c.foto], alvo = de + f / FPS + .001;
  if (Math.abs(clipe.currentTime - alvo) > .0005) {
    const p = new Promise(r => clipe.addEventListener('seeked', r, { once: true }));
    clipe.currentTime = alvo;
    await Promise.race([p, new Promise(r => setTimeout(r, 5000))]);
  }
  const x = tela.getContext('2d');
  x.filter = `saturate(1.15) brightness(${brilho})`;
  x.drawImage(clipe, 0, 0);
}
function plano(l) {
  let q = 0;
  return CENAS.filter(c => !c.so || c.so === l).map(c => { const r = { ...c, ini: q }; q += Math.round(c.seg * FPS); r.fim = q; return r; });
}
function desenhar(x, W, H, l, esc, c, f) {
  const im = fotos[c.foto], p = Math.min(1, f / (c.seg * FPS + FUSAO)), z = 1.02 + .07 * (c.dir > 0 ? p : 1 - p);
  const ga = x.globalAlpha, cobrir = (k0, dx = 0) => { const k = Math.max(W / im.width, H / im.height) * k0, w = im.width * k, h = im.height * k; x.drawImage(im, (W - w) * c.fx + dx, (H - h) * c.fy, w, h); };
  x.imageSmoothingQuality = 'high';
  if (c.moldura) { // foto pequena: nítida no centro, desfocada ao fundo
    x.filter = 'blur(30px) brightness(.7)';
    cobrir(1.15);
    x.filter = 'none';
    const w = Math.min(W * .86, im.width * 1.2) * z / 1.06, h = w * im.height / im.width;
    x.shadowColor = 'rgba(0,0,0,.7)';
    x.shadowBlur = 40;
    x.drawImage(im, (W - w) / 2, H * .42 - h / 2, w, h);
    x.shadowBlur = 0;
  } else cobrir(z);
  const g = x.createLinearGradient(0, H * .48, 0, H);
  g.addColorStop(0, 'rgba(0,15,30,0)');
  g.addColorStop(1, 'rgba(0,15,30,.5)');
  x.fillStyle = g;
  x.fillRect(0, H * .48, W, H * .52);
  const u = Math.min(W, H) / 1000 * esc, a = Math.min(1, Math.max(0, (f - 4) / 12)), larg = W * .88, t = c.t[l];
  const linha = (s, px, peso, y) => {
    if (!s) return;
    const fonte = v => x.font = `${peso} ${v}px 'Open Sans','Segoe UI',sans-serif`;
    fonte(px);
    const m = x.measureText(s).width;
    if (m > larg) fonte(px * larg / m);
    x.fillText(s, W / 2, y);
    x.fillText(s, W / 2, y); // duas vezes: sombra mais forte
  };
  x.textAlign = 'center';
  x.fillStyle = '#fff';
  x.shadowColor = 'rgba(0,0,0,.7)';
  x.shadowBlur = 10 * u;
  x.globalAlpha = ga * a;
  const base = H * altura(W, H) + (1 - a) * 8 * u;
  linha(t[0], (c.ini === 0 ? 64 : 46) * u, 600, base);
  linha(t[1], 25 * u, 400, base + 38 * u);
  linha(t[2], 19 * u, 400, base + 66 * u);
  x.globalAlpha = ga * .75; // crédito da imagem
  x.textAlign = 'right';
  x.font = `400 ${13 * u}px 'Segoe UI',sans-serif`;
  x.fillText('Foto: ' + FOTOS[c.foto][1], W - 18 * u, 26 * u);
  x.shadowBlur = 0;
  x.globalAlpha = ga;
}
async function quadro(x, W, H, l, esc, pl, q) {
  const i = pl.findIndex(c => q < c.fim), c = pl[i], f = q - c.ini, fundir = f < FUSAO && i > 0;
  for (const [d, n] of fundir ? [[pl[i - 1], q - pl[i - 1].ini], [c, f]] : [[c, f]]) if (FOTOS[d.foto][3] !== undefined) await quadroClipe(d, n);
  x.globalAlpha = 1;
  if (fundir) desenhar(x, W, H, l, esc, pl[i - 1], q - pl[i - 1].ini);
  x.globalAlpha = fundir ? (f + 1) / FUSAO : 1;
  desenhar(x, W, H, l, esc, c, f);
  x.globalAlpha = 1;
}
async function gerar(l, fmt) {
  await carregar();
  const [W, H, bitrate, esc, codec] = FORMATOS[fmt], cv = new OffscreenCanvas(W, H), x = cv.getContext('2d', { alpha: false });
  const pl = plano(l), total = pl.at(-1).fim, am = [];
  let avcc, erro, ult = -1;
  const e = new VideoEncoder({
    output: (c, m) => {
      if (c.timestamp <= ult) erro = new Error('quadros fora de ordem');
      ult = c.timestamp;
      const b = new Uint8Array(c.byteLength);
      c.copyTo(b);
      am.push({ b, k: c.type === 'key' });
      if (m?.decoderConfig?.description) avcc ??= [...new Uint8Array(m.decoderConfig.description)];
    },
    error: r => erro = r,
  });
  e.configure({ codec, width: W, height: H, bitrate, framerate: FPS, latencyMode: 'quality', avc: { format: 'avc' } });
  for (let q = 0; q < total; q++) {
    await quadro(x, W, H, l, esc, pl, q);
    const v = new VideoFrame(cv, { timestamp: Math.round(q * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
    e.encode(v, { keyFrame: q % 30 === 0 });
    v.close();
    // evento do codificador: setTimeout fica lento com a aba oculta
    while (e.encodeQueueSize > 6) await new Promise(r => e.addEventListener('dequeue', r, { once: true }));
    if (erro) throw erro;
  }
  await e.flush();
  e.close();
  if (erro || !avcc || am.length !== total) throw erro ?? new Error(`quadros ${am.length}/${total}`);
  return mp4(W, H, am, avcc);
}
// confere uma imagem de cada cena
async function mosaico(l, fmt, cols = 5, larg = 280) {
  await carregar();
  const [W, H, , esc] = FORMATOS[fmt], k = larg / W, c = document.querySelector('#c'), t = new OffscreenCanvas(W, H), x = t.getContext('2d'), pl = plano(l);
  c.width = cols * larg;
  c.height = Math.ceil(pl.length / cols) * H * k;
  const g = c.getContext('2d');
  g.imageSmoothingQuality = 'high';
  for (const [i, s] of pl.entries()) { await quadro(x, W, H, l, esc, pl, s.ini + 45); g.drawImage(t, i % cols * larg, (i / cols | 0) * H * k, larg, H * k); }
  return pl.at(-1).fim / FPS;
}
