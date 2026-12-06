// Servidor local só para testes. Aceita "Range", que a barra do vídeo precisa.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.dirname(fileURLToPath(import.meta.url));
const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.mp4': 'video/mp4' };

http.createServer((req, res) => {
  let rota;
  try { rota = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400).end(); return; }
  const arq = path.join(raiz, rota === '/' ? 'filme.html' : rota);
  if (!arq.startsWith(raiz + path.sep) || !fs.existsSync(arq) || !fs.statSync(arq).isFile()) { res.writeHead(404).end(); return; }
  const tam = fs.statSync(arq).size;
  const cab = { 'Content-Type': tipos[path.extname(arq)] ?? 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache' };
  const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? '');
  const ini = m ? +m[1] : 0, fim = m && m[2] ? Math.min(+m[2], tam - 1) : tam - 1;
  if (m && ini > fim) { res.writeHead(416, { 'Content-Range': `bytes */${tam}` }).end(); return; }
  if (m) cab['Content-Range'] = `bytes ${ini}-${fim}/${tam}`;
  cab['Content-Length'] = fim - ini + 1;
  res.writeHead(m ? 206 : 200, cab);
  const s = fs.createReadStream(arq, { start: ini, end: fim });
  res.on('close', () => s.destroy());
  s.on('error', () => res.destroy());
  s.pipe(res);
}).listen(4311, '127.0.0.1');
