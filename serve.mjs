// سيرفر للمعاينة على الجهاز بس: node serve.mjs
import http from 'node:http'; import { readFile } from 'node:fs/promises'; import path from 'node:path';
const root = path.join(import.meta.dirname, 'docs'), T = { html:'text/html', css:'text/css', js:'text/javascript', svg:'image/svg+xml', png:'image/png' };
http.createServer(async (q, r) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(root, p); if (!f.startsWith(root)) return r.writeHead(403).end();
  try { const b = await readFile(f); r.writeHead(200, { 'content-type': (T[path.extname(f).slice(1)] || 'application/octet-stream') + ';charset=utf-8', 'cache-control':'no-store' }).end(b); } catch { r.writeHead(404).end('404'); }
}).listen(4321, '127.0.0.1');
