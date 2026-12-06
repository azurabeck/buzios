/* MP4 mínimo: ftyp + moov + mdat, um só trilho de vídeo */
const u32 = n => [n >>> 24 & 255, n >>> 16 & 255, n >>> 8 & 255, n & 255];
const u16 = n => [n >> 8 & 255, n & 255];
const s4 = s => [...s].map(c => c.charCodeAt(0));
const caixa = (t, ...p) => { const b = p.flat(); return [...u32(b.length + 8), ...s4(t), ...b]; };
const Z = n => Array(n).fill(0);
const MAT = [...u32(65536), ...Z(12), ...u32(65536), ...Z(12), ...u32(1 << 30)];
function mp4(W, H, amostras, avcc) {
  const ts = 30000, d = ts / 30, n = amostras.length, dur = n * d;
  const ftyp = caixa('ftyp', s4('isom'), u32(512), s4('isomiso2avc1mp41'));
  const moov = off => {
    let o = off;
    const stco = [], stsz = [], stss = [];
    amostras.forEach((a, i) => { stco.push(...u32(o)); stsz.push(...u32(a.b.length)); if (a.k) stss.push(...u32(i + 1)); o += a.b.length; });
    const avc1 = caixa('avc1', Z(6), u16(1), Z(16), u16(W), u16(H), u32(0x480000), u32(0x480000), Z(4), u16(1), Z(32), u16(24), [255, 255], caixa('avcC', avcc));
    const stbl = caixa('stbl', caixa('stsd', Z(4), u32(1), avc1), caixa('stts', Z(4), u32(1), u32(n), u32(d)), caixa('stss', Z(4), u32(stss.length / 4), stss), caixa('stsc', Z(4), u32(1), u32(1), u32(1), u32(1)), caixa('stsz', Z(8), u32(n), stsz), caixa('stco', Z(4), u32(n), stco));
    const minf = caixa('minf', caixa('vmhd', [0, 0, 0, 1], Z(8)), caixa('dinf', caixa('dref', Z(4), u32(1), caixa('url ', [0, 0, 0, 1]))), stbl);
    const mdia = caixa('mdia', caixa('mdhd', Z(12), u32(ts), u32(dur), [0x55, 0xc4, 0, 0]), caixa('hdlr', Z(8), s4('vide'), Z(13)), minf);
    const tkhd = caixa('tkhd', [0, 0, 0, 3], Z(8), u32(1), Z(4), u32(dur), Z(16), MAT, u32(W * 65536), u32(H * 65536));
    return caixa('moov', caixa('mvhd', Z(12), u32(ts), u32(dur), u32(65536), [1, 0], Z(10), MAT, Z(24), u32(2)), caixa('trak', tkhd, mdia));
  };
  const off = ftyp.length + moov(0).length + 8, dados = amostras.reduce((s, a) => s + a.b.length, 0);
  return new Blob([new Uint8Array([...ftyp, ...moov(off), ...u32(dados + 8), ...s4('mdat')]), ...amostras.map(a => a.b)], { type: 'video/mp4' });
}
