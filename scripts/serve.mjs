// Shows the notebook on this Mac only, and rebuilds when a note changes.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { ROOT, NOTES } from './lib.mjs';
import { build } from './build.mjs';

const DOCS = path.join(ROOT, 'docs'); const PORT = Number(process.env.PORT) || 4180;
const TYPE = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.gif': 'image/gif' };
const LIVE = "<script>new EventSource('/__live').onmessage=()=>location.reload()</script>";
const open = new Set();
const run = () => {
  try { const { errors, written } = build({ quiet: true }); if (errors.length) console.error(`Not updated yet:\n  ${errors.join('\n  ')}`); else if (written) { console.log(`Updated ${written} files`); for (const r of open) r.write('data: 1\n\n'); } } catch (e) { console.error(e.message); }
};
run();
let timer; const later = () => { clearTimeout(timer); timer = setTimeout(run, 300); };
for (const d of [NOTES, path.join(ROOT, 'theme')]) fs.watch(d, { recursive: true }, (_, f) => { if (!String(f).includes('.history')) later(); });
http.createServer((req, res) => {
  if (req.url === '/__live') { res.writeHead(200, { 'content-type': 'text/event-stream' }); open.add(res); req.on('close', () => open.delete(res)); return; }
  let p; try { p = path.normalize(path.join(DOCS, decodeURIComponent(req.url.split('?')[0]))); } catch { p = DOCS; }
  if (p !== DOCS && !p.startsWith(DOCS + path.sep)) p = path.join(DOCS, '404.html');
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
  const ok = fs.existsSync(p); if (!ok) p = path.join(DOCS, '404.html');
  const ext = path.extname(p); let data = fs.readFileSync(p); if (ext === '.html') data = data.toString().replace('</body>', `${LIVE}</body>`);
  res.writeHead(ok ? 200 : 404, { 'content-type': TYPE[ext] || 'application/octet-stream', 'cache-control': 'no-store' }); res.end(data);
}).listen(PORT, '127.0.0.1', () => console.log(`Notebook: http://127.0.0.1:${PORT}`));
