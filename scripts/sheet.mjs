// Draws the revision pictures. The look is fixed here, so every picture matches.
// sheets/<track>/<section>/<name>.json  ->  notes/<track>/<section>/images/<name>.webp
//   npm run sheet                 draws every sheet that changed
//   npm run sheet -- <file.json>  draws one
// What a sheet file can hold is explained in sheets/README.md.
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';
import { ROOT, config } from './lib.mjs';

const SHEETS = path.join(ROOT, 'sheets');
const TONES = ['blue', 'green', 'orange', 'purple', 'red', 'yellow', 'teal'];
const CHROME = [process.env.CHROME_PATH, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/usr/bin/google-chrome', '/usr/bin/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find((p) => p && fs.existsSync(p));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rich = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
const tone = (t, none = '') => { if (!t) return none; if (!TONES.includes(t)) throw new Error(`no colour "${t}". Use ${TONES.join(', ')}`); return ` t-${t}`; };

const ICONS = {
  user: '<circle cx="12" cy="7" r="4"/><path d="M4 21c0-5 3.5-8 8-8s8 3 8 8"/>',
  db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M7 7.5h.01M7 16.5h.01"/>',
  cloud: '<path d="M7 19a5 5 0 0 1-.5-10A6 6 0 0 1 18 10.5 4.3 4.3 0 0 1 17.500 19Z"/>',
  browser: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M6.500 6.500h.01"/>',
  phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18.500h2"/>',
  queue: '<rect x="2" y="8" width="20" height="8" rx="1"/><path d="M7 8v8M12 8v8M17 8v8"/>',
  doc: '<path d="M6 2h8l5 5v15H6Z"/><path d="M14 2v5h5M9 13h7M9 17h7"/>',
  search: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="m16 16 5 5"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>',
  gear: '<circle cx="12" cy="12" r="3.500"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.800 2.800M16.200 16.200 19 19M19 5l-2.800 2.800M7.800 16.200 5 19"/>',
  brain: '<path d="M12 4a3.500 3.500 0 0 0-6.500 2A3.500 3.500 0 0 0 4 12a3.500 3.500 0 0 0 2.500 6A3 3 0 0 0 12 19ZM12 4a3.500 3.500 0 0 1 6.500 2A3.500 3.500 0 0 1 20 12a3.500 3.500 0 0 1-2.500 6A3 3 0 0 1 12 19Z"/>',
  tool: '<path d="M14.500 6.500a4.500 4.500 0 0 0-6 5.500L3 17.500 6.500 21l5.500-5.500a4.500 4.500 0 0 0 5.500-6L14.500 12 12 9.500Z"/>',
  star: '<path d="m12 3 2.700 5.700 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.8Z"/>',
};
const icon = (n) => { if (!n) return ''; if (!ICONS[n]) throw new Error(`no icon "${n}". Use ${Object.keys(ICONS).join(', ')}`); return `<svg class="ic" viewBox="0 0 24 24">${ICONS[n]}</svg>`; };

const node = (n, attrs = '') => {
  const o = typeof n === 'string' ? { t: n } : n;
  return `<div class="node${tone(o.tone, ' t-blue')}"${attrs}>${icon(o.icon)}<span>${rich(o.t)}</span>${o.s ? `<small>${rich(o.s)}</small>` : ''}</div>`;
};
const list = (items, cls, tag = 'ul') => `<${tag} class="${cls}">${items.map((x) => `<li>${rich(x)}</li>`).join('')}</${tag}>`;

const BLOCKS = {
  points: (v) => list(v, 'points'),
  checks: (v) => list(v, 'checks'),
  crosses: (v) => list(v, 'crosses'),
  numbered: (v) => list(v, 'numbered', 'ol'),
  text: (v) => `<p>${rich(v)}</p>`,
  code: (v) => `<pre>${esc(v)}</pre>`,
  table: (v) => `<table>${v.map((r, i) => `<tr>${r.map((c) => (i ? `<td>${rich(c)}</td>` : `<th>${rich(c)}</th>`)).join('')}</tr>`).join('')}</table>`,
  flow: (v, b) => `<div class="flow${b.down ? ' down' : ''}">${v.map((n, i) => (i ? `<i class="to">${typeof n === 'object' && n.by ? `<em>${rich(n.by)}</em>` : ''}</i>` : '') + node(n)).join('')}</div>`,
  cols: (v) => `<div class="cols" style="grid-template-columns:repeat(${v.length},minmax(0,1fr))">${v.map((c) => `<div class="col">${blocks(c)}</div>`).join('')}</div>`,
  graph: (v) => {
    const all = Object.entries(v.nodes); const ids = new Set(all.map(([id]) => id));
    for (const e of v.edges || []) for (const id of e.slice(0, 2)) if (!ids.has(id)) throw new Error(`an arrow points to "${id}", which is not in the graph`);
    const cols = Math.max(...all.map(([, n]) => n.at[0] + (n.w || 1) - 1));
    return `<div class="graph${v.round ? ' round' : ''}" style="grid-template-columns:repeat(${cols},minmax(0,1fr))" data-edges="${esc(JSON.stringify(v.edges || []))}">${all.map(([id, n]) => node(n, ` data-id="${esc(id)}" style="grid-column:${n.at[0]}/span ${n.w || 1};grid-row:${n.at[1]}"`)).join('')}</div>`;
  },
  sequence: (v) => {
    const at = (a) => { const i = v.actors.indexOf(a); if (i < 0) throw new Error(`"${a}" is not one of the actors`); return i; };
    const n = v.actors.length;
    return `<div class="seq" style="grid-template-columns:repeat(${n * 2},minmax(0,1fr))">${v.actors.map((a, i) => `<div class="node t-${TONES[i % TONES.length]}" style="grid-column:${i * 2 + 1}/span 2;grid-row:1"><span>${rich(a)}</span></div><i class="life" style="grid-column:${i * 2 + 2};grid-row:2/span ${v.messages.length}"></i>`).join('')}${v.messages.map(([a, b, text, kind], i) => {
      const x = at(a); const y = at(b); const lo = Math.min(x, y); const hi = Math.max(x, y);
      return x === y ? `<div class="msg self" style="grid-column:${Math.max(1, lo * 2 + 1)}/span 2;grid-row:${i + 2}"><span>${rich(text)}</span></div>`
        : `<div class="msg${y < x ? ' back' : ''}${kind === 'dashed' ? ' dashed' : ''}" style="grid-column:${lo * 2 + 2}/${hi * 2 + 2};grid-row:${i + 2}"><span>${rich(text)}</span></div>`;
    }).join('')}</div>`;
  },
  // cells: values; marks: {index: colour}; pointers: {index: "left"}
  array: (v) => `<div class="arr">${v.label ? `<b>${rich(v.label)}</b>` : ''}${v.cells.map((c, i) => `<div><small>${v.index === false ? '' : i}</small><span class="cell${tone(v.marks?.[i])}">${rich(c)}</span><em>${v.pointers?.[i] ? `↑<br>${rich(v.pointers[i])}` : ''}</em></div>`).join('')}</div>`,
  // nodes and keys sit on a circle: deg is clockwise from the top
  ring: (v) => {
    const at = (d, r) => [150 + r * Math.sin((d * Math.PI) / 180), 105 - r * Math.cos((d * Math.PI) / 180)].map((x) => x.toFixed(1));
    const dot = (n, key) => {
      const [x, y] = at(n.deg, 70); const [a, b] = at(n.deg, key ? 50 : 87); const s = Math.sin((n.deg * Math.PI) / 180);
      const side = key ? 'middle' : s > 0.3 ? 'start' : s < -0.3 ? 'end' : 'middle';
      return `<g class="${tone(n.tone, key ? ' t-red' : ' t-blue').trim()}"><circle cx="${x}" cy="${y}" r="${key ? 4.5 : n.t ? 8 : 5}" fill="${key ? 'var(--c)' : 'var(--f)'}" stroke="var(--c)" stroke-width="2"/><text x="${a}" y="${b}" dy=".35em" text-anchor="${side}" fill="var(--c)">${esc(n.t || '')}</text>${n.gone ? `<path d="M${x - 9} ${y - 9}l18 18m0-18l-18 18" stroke="#b04a40" stroke-width="2.5"/>` : ''}</g>`;
    };
    const mid = (v.text || '').split('\n');
    return `<div class="svg ring"><svg viewBox="30 0 240 210"><circle cx="150" cy="105" r="70" fill="none" stroke="#8c8175" stroke-width="2"/><path d="M150 35l-9-5v10z" transform="rotate(8 150 105)" fill="#8c8175"/>${mid.map((t, i) => `<text x="150" y="${105 + (i - (mid.length - 1) / 2) * 15}" dy=".35em" text-anchor="middle" fill="#776d63" font-weight="400">${esc(t)}</text>`).join('')}${v.nodes.map((n) => dot(n)).join('')}${(v.keys || []).map((n) => dot(n, true)).join('')}</svg></div>`;
  },
  // [label, percent of the width, words at the end, colour]
  bars: (v) => `<div class="bars">${v.map(([l, n, t, c]) => `<span>${rich(l)}</span><i class="${tone(c, ' t-blue').trim()}"><u style="width:${Math.max(1, Math.min(100, n))}%"></u></i><em>${rich(t)}</em>`).join('')}</div>`,
  svg: (v) => { if (/<script|\bon\w+=|href=|<foreignObject/i.test(v)) throw new Error('the drawing may only hold shapes and text'); return `<div class="svg">${v}</div>`; },
};
const EXTRA = new Set(['title', 'tone', 'down']);
function blocks(list_) {
  return list_.map((b) => {
    const body = Object.keys(b).filter((k) => !EXTRA.has(k)).map((k) => { if (!BLOCKS[k]) throw new Error(`no block "${k}". Use ${Object.keys(BLOCKS).join(', ')}`); return BLOCKS[k](b[k], b); }).join('');
    return `<div class="block${b.tone ? ` box${tone(b.tone)}` : ''}${b.graph || b.flow || b.sequence || b.svg || b.ring || b.array ? ' pic' : ''}">${b.title ? `<h3>${rich(b.title)}</h3>` : ''}${body}</div>`;
  }).join('');
}

const HAND = config.sheetStyle === 'handwritten';
const CSS = `
@font-face{font-family:Hand;src:url(data:font/woff2;base64,${HAND ? fs.readFileSync(path.join(ROOT, 'node_modules/@fontsource/patrick-hand/files/patrick-hand-latin-400-normal.woff2')).toString('base64') : ''})}
:root{--ink:#16213f;--c:#2f6fc4;--f:#dfecfd}*{box-sizing:border-box;margin:0;padding:0}
.t-blue{--c:#2f6fc4;--f:#dfecfd}.t-green{--c:#3d8b45;--f:#e2f3dd}.t-orange{--c:#cc6b1c;--f:#fde8d6}.t-purple{--c:#6a4fb8;--f:#ebe4fc}.t-red{--c:#bd3a46;--f:#fbe0e1}.t-yellow{--c:#b98a0e;--f:#fdf2c8}.t-teal{--c:#178573;--f:#daf2ec}
body{width:1600px;background:#fdfbf4;color:var(--ink);font-family:Hand,sans-serif;line-height:1.28}
#sheet{width:1600px;height:1067px;padding:22px 26px 24px;display:flex;flex-direction:column;gap:14px;overflow:hidden;font-size:var(--s)}
header{position:relative;text-align:center;flex:none}header h1{display:inline-block;font-size:46px;line-height:1.05;letter-spacing:.6px;text-transform:uppercase;-webkit-text-stroke:.9px var(--ink);border-bottom:3px solid var(--ink);border-radius:0 0 60% 4px/0 0 5px 4px;padding:0 18px 3px}
header p{font-size:22px;color:#4b587a;margin-top:6px}header .ic{position:absolute;left:8px;top:4px;width:62px;height:62px;color:#2f6fc4}header aside{position:absolute;right:4px;top:4px;max-width:250px;text-align:right;font-size:17px;color:#2f6fc4;line-height:1.2}
.ic{width:1.9em;height:1.9em;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.panels{flex:1;min-height:0;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:14px;grid-auto-rows:auto;align-content:stretch}
.panel{border:2.4px solid var(--c);border-radius:15px 12px 16px 11px/12px 16px 11px 15px;background:#fffefa;display:flex;flex-direction:column;min-width:0;overflow:hidden}
.panel>h2{display:flex;align-items:center;gap:11px;background:var(--f);border-bottom:2px solid var(--c);padding:5px 13px;font-size:1.4em;font-weight:400;-webkit-text-stroke:.45px var(--ink);line-height:1.15}
.panel>h2 b{flex:none;width:1.45em;height:1.45em;border-radius:50%;background:var(--c);color:#fff;border:2px solid var(--ink);display:grid;place-items:center;font-weight:400;font-size:.92em;-webkit-text-stroke:.3px #fff}
.in,.col{flex:1;display:flex;flex-direction:column;gap:.55em;min-width:0}.in{padding:.6em .75em .65em;justify-content:space-evenly}.block{min-width:0}.col .block:only-child{flex:1}
.box{border:1.8px solid var(--c);border-radius:10px 8px 11px 7px;background:var(--f);padding:.4em .65em .45em}
h3{font-size:1.08em;font-weight:400;-webkit-text-stroke:.4px currentColor;margin-bottom:.15em;color:var(--h,#2559a8)}.box h3{color:var(--ink)}
ul,ol{list-style:none}li{position:relative;padding-left:1.05em;margin:.13em 0}.points li:before{content:"";position:absolute;left:.25em;top:.52em;width:.34em;height:.34em;border-radius:50%;background:var(--c)}
.checks li,.crosses li{padding-left:1.5em}.checks li:before,.crosses li:before{position:absolute;left:0;top:.13em;width:1.12em;height:1.12em;border-radius:50%;color:#fff;font:700 .78em/1.45 system-ui;text-align:center;width:1.45em;height:1.45em}.checks li:before{content:"✓";background:#3d8b45}.crosses li:before{content:"✕";background:#bd3a46}
.numbered{counter-reset:n}.numbered li{counter-increment:n;padding-left:1.35em}.numbered:has(li:nth-child(10)) li{padding-left:1.8em}.numbered li:before{content:counter(n) ".";position:absolute;left:0;color:var(--c);-webkit-text-stroke:.4px var(--c)}
b{font-weight:400;-webkit-text-stroke:.55px currentColor}code,pre{font-family:Menlo,Consolas,monospace;font-size:.78em}code{background:#eef0f6;border-radius:4px;padding:0 .3em}.box code{background:#ffffffa8}
pre{background:#f5f7fc;border:1.5px solid #8b97b5;border-radius:8px;padding:.6em .8em;line-height:1.42;white-space:pre}
table{border-collapse:collapse;width:100%;font-size:.95em}th,td{border:1.4px solid #a9b4cf;padding:.28em .5em;text-align:left;vertical-align:top;line-height:1.2}th{background:var(--f);font-weight:400;-webkit-text-stroke:.4px var(--ink)}td:first-child{-webkit-text-stroke:.3px var(--ink)}
.node{border:1.9px solid var(--c);background:var(--f);border-radius:9px 7px 10px 7px;padding:.32em .5em;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.15;min-width:0;position:relative;z-index:1}.node .ic{color:var(--c);margin-bottom:.05em}.node small{font-size:.86em;color:#46527a}
.flow{display:flex;align-items:stretch}.flow .node{flex:1 1 0}.to{flex:0 0 1.9em;position:relative;font-style:normal;align-self:center;height:2px;background:var(--ink)}.to:after{content:"";position:absolute;right:0;top:50%;transform:translateY(-50%);border:.34em solid transparent;border-left:.55em solid var(--ink);border-right:0}.to em{position:absolute;bottom:.25em;left:50%;transform:translateX(-50%);font-style:normal;font-size:.82em;white-space:nowrap}
.flow.down{flex-direction:column;align-items:center}.flow.down .node{flex:none;min-width:62%;max-width:100%}.flow.down .to{flex:0 0 1.35em;width:2px;height:auto}.flow.down .to:after{right:50%;top:auto;bottom:0;transform:translateX(50%);border:.34em solid transparent;border-top:.55em solid var(--ink);border-bottom:0}.flow.down .to em{left:.7em;bottom:.15em;transform:none}
.to.gap{flex-basis:.7em;background:none}.to.gap:after{content:none}.cols{display:grid;gap:.6em}.graph{position:relative;display:grid;gap:1.9em 1.5em;align-items:center}.graph>.node{justify-self:center;min-width:min(100%,3.2em)}.graph.round .node{border-radius:50%;width:2.7em;height:2.7em;min-width:0;padding:0;overflow:visible}.graph.round .node small{position:absolute;top:100%;white-space:nowrap}
.graph>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:0}.graph .lab{position:absolute;transform:translate(-50%,-50%);background:#fffefa;padding:0 .3em;font-size:.85em;z-index:2;line-height:1.1;white-space:nowrap}
.seq{display:grid;row-gap:.28em}.seq .node{margin:0 .25em}.life{border-left:1.8px dashed #8b97b5;margin-left:-1px}.msg{position:relative;text-align:center;padding:.1em .7em .22em;border-bottom:1.9px solid var(--ink);font-size:.93em;line-height:1.12}.msg span{background:#fffefa;padding:0 .25em}.msg:after{content:"";position:absolute;right:0;bottom:-.36em;border:.34em solid transparent;border-left:.55em solid var(--ink);border-right:0}.msg.back:after{right:auto;left:0;border:.34em solid transparent;border-right:.55em solid var(--ink);border-left:0}.msg.dashed{border-bottom-style:dashed}.msg.self{border:1.5px solid #8b97b5;border-radius:7px;background:#fff8dd;z-index:1}.msg.self span{background:none}.msg.self:after{content:none}
.arr{display:flex;align-items:flex-start;justify-content:center;gap:0}.arr>b{align-self:center;margin-right:.6em}.arr>div{text-align:center;min-width:2.7em}.arr small{display:block;color:#5d6888;font-size:.8em;min-height:1.1em}.cell{display:block;border:1.9px solid #6b7796;margin-left:-1.9px;padding:.3em .4em;background:var(--f,#fff);font-size:1.12em}.cell:not([class*=t-]){background:#fff}.arr em{display:block;font-style:normal;font-size:.9em;line-height:1.05;color:#bd3a46;min-height:1em}
.svg svg{display:block;width:100%;height:auto;max-height:100%;font-family:Hand}
.rule{flex:none;border:2.4px solid #b98a0e;border-radius:13px;background:#fffaf0;padding:.4em .75em .6em}.rule h2{font-size:1.25em;font-weight:400;-webkit-text-stroke:.45px var(--ink);display:flex;align-items:center;gap:.4em;margin-bottom:.2em}.rule h2 .ic{width:1.3em;height:1.3em;color:#b98a0e;fill:#fdf2c8}.rule .node{padding:.3em .6em}
${HAND ? '' : `
/* Clean style: same fonts, paper and corners as the site */
:root{--ink:#2a2520}.t-blue{--c:#3b6db3;--f:#eaf0f9}.t-green{--c:#4a8445;--f:#e9f2e6}.t-orange{--c:#b9602f;--f:#fbece2}.t-purple{--c:#5b4e9a;--f:#efecf8}.t-red{--c:#b04a40;--f:#f9e7e3}.t-yellow{--c:#94710f;--f:#f8f0d9}.t-teal{--c:#2f7182;--f:#e3eff1}
body{background:#f5f0e8;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;line-height:1.36}#sheet{padding:28px 30px 28px}
b,.panel>h2,.panel>h2 b,h3,th,td:first-child,.rule h2,header h1,.numbered li:before{-webkit-text-stroke:0}b,h3,th{font-weight:650}td:first-child{font-weight:550}
header{text-align:left;padding-right:420px}header:has(.ic){padding-left:66px}header h1{border:0;padding:0;font:600 42px/1.1 "Iowan Old Style",Palatino,Georgia,serif;letter-spacing:-.015em;text-transform:none}header p{color:#776d63;font-size:20px;margin-top:4px}header .ic{left:0;top:6px;width:50px;height:50px;color:#5b4e9a}header aside{top:8px;max-width:400px;padding:9px 15px;border-radius:12px;background:#fffcf7;border:1px solid #e6ddd0;color:#51493f;font-size:16px;line-height:1.3;text-align:left}
.panel{border:1px solid #e6ddd0;border-radius:16px;background:#fffcf7}.panel>h2{background:none;border:0;padding:12px 16px 0;font:600 1.3em/1.2 "Iowan Old Style",Palatino,Georgia,serif}.panel>h2 b{width:1.35em;height:1.35em;border:0;border-radius:.42em;background:var(--f);color:var(--c);font:650 .82em -apple-system,Arial,sans-serif}
.in{padding:.55em 16px .85em}h3{color:var(--c)}.box{border:0;border-radius:10px;padding:.55em .8em}.box h3{color:var(--c)}li{margin:.22em 0}.points li:before{top:.55em;width:.3em;height:.3em}
.node{border:1px solid color-mix(in srgb,var(--c) 45%,#fff);border-radius:10px;padding:.42em .6em;font-weight:600}.node small{font-weight:400;color:#51493f;font-size:.84em;margin-top:.1em}
.to{background:#8c8175}.to:after{border-left-color:#8c8175}.flow.down .to:after{border-top-color:#8c8175}.msg{border-color:#8c8175}.msg:after{border-left-color:#8c8175}.msg.back:after{border-right-color:#8c8175}
table{font-size:.92em}th,td{border:0;border-bottom:1px solid #eee6da;padding:.42em .55em;line-height:1.25}th{background:none;color:#776d63;font-size:.9em}tr:last-child td{border-bottom:0}.in>.block:has(>table,>ul,>ol):not(.box){flex:1 1 auto;display:flex;flex-direction:column}.in>.block>table{flex:1 1 auto}.in>.block>table td,.in>.block>table th{vertical-align:middle}.in>.block:not(.box)>ul,.in>.block:not(.box)>ol{flex:1 1 auto;display:flex;flex-direction:column;justify-content:space-evenly}
code{background:#f1eadf;border-radius:5px}pre{background:#faf5ec;border:1px solid #eee6da;border-radius:11px;line-height:1.55}.cell{min-height:2.1em;border:1px solid #cbbfae;margin-left:-1px;border-radius:0;font-weight:600}.arr em{color:#b04a40;font-size:.85em}
.svg svg{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}.ring svg{max-height:calc(var(--s)*13.5);font-size:13.5px;font-weight:600}.bars{display:grid;grid-template-columns:max-content 1fr max-content;gap:.4em .7em;align-items:center}.bars i{background:#f1eadf;border-radius:6px;height:1.05em}.bars u{display:block;height:100%;border-radius:6px;background:var(--c)}.bars em{font-style:normal;color:#51493f}
.rule{border:1px solid #e6ddd0;border-radius:16px;background:#fffcf7;padding:.6em 16px .8em}.rule h2{font:600 1.2em/1.2 "Iowan Old Style",Palatino,Georgia,serif;margin-bottom:.45em}.rule h2 .ic{color:#94710f;fill:#f8f0d9}
`}`;

function html(s) {
  if (!s.title || !Array.isArray(s.panels) || !s.panels.length) throw new Error('needs "title" and "panels"');
  let n = 0; const order = ['blue', 'green', 'orange', 'purple', 'red', 'teal', 'yellow'];
  const panels = s.panels.map((p, i) => `<section class="panel${tone(p.tone || order[i % order.length])}" style="grid-column:span ${p.span || 4}"><h2>${s.panels.length > 1 ? `<b>${++n}</b>` : ''}<span>${rich(p.title)}</span></h2><div class="in">${blocks(p.blocks)}</div></section>`).join('');
  const steps = s.steps ? `<div class="flow steps">${s.steps.map((x, i) => (i ? '<i class="to"></i>' : '') + node({ tone: order[i % order.length], ...(typeof x === 'string' ? { t: x } : x) })).join('')}</div>` : '';
  const rule = s.rule ? `<footer class="rule"><h2>${icon('star')}${rich(s.rule.title || 'How to decide')}</h2><div class="flow">${s.rule.steps.map(([t, d], i) => (i ? `<i class="to${s.rule.inOrder ? '' : ' gap'}"></i>` : '') + node({ t: `**${t}**`, s: d, tone: order[i % order.length] })).join('')}</div></footer>` : '';
  return `<!doctype html><meta charset="utf-8"><style>${CSS}</style><div id="sheet"${s.tall ? ' data-tall="1"' : ''}><header>${icon(s.icon)}<h1>${rich(s.title)}</h1>${s.subtitle ? `<p>${rich(s.subtitle)}</p>` : ''}${s.aside ? `<aside>${rich(s.aside)}</aside>` : ''}</header>${steps}<div class="panels">${panels}</div>${rule}</div>`;
}

// Runs in the page: largest writing that fits, then the arrows, then a check for clipped text.
function fit({ min, good, max, LINE }) {
  const sheet = document.getElementById('sheet'); const panels = document.querySelector('.panels');
  const fits = () => { const p = panels.getBoundingClientRect(); return [...panels.children].every((x) => x.getBoundingClientRect().bottom <= p.bottom + 1 && x.scrollHeight <= x.clientHeight + 1) && sheet.scrollHeight <= sheet.clientHeight + 1; };
  const wide = () => [...document.querySelectorAll('.panel,.node,.box,pre,td,th,.block')].filter((x) => x.scrollWidth > x.clientWidth + 2 && !x.closest('.round'));
  // A crowded sheet grows taller before its writing gets small
  let size = max; const tall = sheet.dataset.tall;
  for (const height of tall ? [1640, 1820] : [1067, 1160, 1260, 1360]) {
    sheet.style.height = `${height}px`;
    for (size = max; size >= min; size -= 0.25) { sheet.style.setProperty('--s', `${size}px`); if (fits() && !wide().length) break; }
    if (size >= good) break;
  }
  const ok = size >= min;
  // Little content makes a shorter sheet, not empty panels
  const full = sheet.clientHeight; sheet.style.height = 'auto'; panels.style.flex = 'none'; const own = sheet.offsetHeight; sheet.style.height = `${Math.max(620, Math.min(full, own + panels.children.length * 6))}px`; panels.style.flex = '';
  const over = [];
  for (const g of document.querySelectorAll('.graph')) {
    const o = g.getBoundingClientRect(); const NS = 'http://www.w3.org/2000/svg'; const svg = document.createElementNS(NS, 'svg');
    const box = (id) => { const r = g.querySelector(`[data-id="${CSS.escape(id)}"]`).getBoundingClientRect(); return { x: r.left - o.left + r.width / 2, y: r.top - o.top + r.height / 2, w: r.width / 2, h: r.height / 2 }; };
    const round = g.classList.contains('round');
    for (const [a, b, label, kind] of JSON.parse(g.dataset.edges)) {
      const A = box(a); const B = box(b); const dx = B.x - A.x; const dy = B.y - A.y; const len = Math.hypot(dx, dy) || 1;
      const edge = (R, s) => { const k = round ? R.w / len : Math.min(dx ? R.w / Math.abs(dx) : 9, dy ? R.h / Math.abs(dy) : 9); return [R.x + s * dx * k, R.y + s * dy * k]; };
      const [x1, y1] = edge(A, 1); const [x2, y2] = edge(B, -1); const plain = kind === 'line'; const ux = dx / len; const uy = dy / len; const h = 11;
      const others = [...g.querySelectorAll('[data-id]')].filter((x) => x.dataset.id !== a && x.dataset.id !== b).map((x) => [x.dataset.id, box(x.dataset.id)]);
      for (const [id, R] of others) for (let k = 0; k <= 40; k++) if (Math.abs(x1 + (x2 - x1) * k / 40 - R.x) < R.w && Math.abs(y1 + (y2 - y1) * k / 40 - R.y) < R.h) { over.push(`${a} to ${b} runs over ${id}`); break; }
      const l = document.createElementNS(NS, 'path'); l.setAttribute('d', `M${x1} ${y1}L${x2 - (plain ? 0 : ux * h * 0.7)} ${y2 - (plain ? 0 : uy * h * 0.7)}`); l.setAttribute('stroke', LINE); l.setAttribute('stroke-width', 2); l.setAttribute('fill', 'none'); if (kind === 'dashed') l.setAttribute('stroke-dasharray', '6 5'); svg.append(l);
      if (!plain) { const t = document.createElementNS(NS, 'path'); t.setAttribute('d', `M${x2} ${y2}L${x2 - ux * h - uy * 5.5} ${y2 - uy * h + ux * 5.5}L${x2 - ux * h + uy * 5.5} ${y2 - uy * h - ux * 5.5}Z`); t.setAttribute('fill', LINE); svg.append(t); }
      if (label) { const d = document.createElement('div'); d.className = 'lab'; d.textContent = label; d.style.left = `${(x1 + x2) / 2}px`; d.style.top = `${(y1 + y2) / 2}px`; g.append(d); const q = d.getBoundingClientRect(); const X = q.left - o.left + q.width / 2; const Y = q.top - o.top + q.height / 2; for (const x of g.querySelectorAll('[data-id]')) { const R = box(x.dataset.id); if (Math.abs(X - R.x) < R.w + q.width / 2 - 5 && Math.abs(Y - R.y) < R.h + q.height / 2 - 5) over.push(`the words "${label}" cover ${x.dataset.id}`); } }
    }
    g.append(svg);
  }
  const p = panels.getBoundingClientRect(); const used = [...document.querySelectorAll('.in')].map((x) => [...x.children].reduce((a, c) => a + c.getBoundingClientRect().height, 0) / x.clientHeight);
  return { ok, size, over, clipped: wide().slice(0, 4).map((x) => x.textContent.trim().slice(0, 60)), empty: used.map((u, i) => (u < 0.55 ? i + 1 : 0)).filter(Boolean), h: p.height };
}

const args = process.argv.slice(2); const force = args.includes('--all');
const walk = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.json') ? [path.join(d, e.name)] : [])) : []);
const target = (f) => { const [track, section, name, more] = path.relative(SHEETS, f).split(path.sep); if (!name || more || track === '..') throw new Error('save it as sheets/<track>/<section>/<name>.json'); return path.join(ROOT, 'notes', track, section, 'images', name.replace(/\.json$/, '.webp')); };
const given = args.filter((a) => !a.startsWith('--')).map((a) => path.resolve(a));
const self = fs.statSync(new URL(import.meta.url)).mtimeMs;
const jobs = given.length ? given : walk(SHEETS).filter((f) => { const t = target(f); return force || !fs.existsSync(t) || fs.statSync(t).mtimeMs < Math.max(fs.statSync(f).mtimeMs, self); });
if (!jobs.length) { console.log('Every sheet is up to date.'); process.exit(0); }
if (!CHROME) { console.error('Drawing needs Google Chrome. Install it, or set CHROME_PATH.'); process.exit(1); }
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
let failed = false;
try {
  for (const f of jobs) {
    const name = path.relative(ROOT, f);
    try {
      const out = target(f); const page = await browser.newPage();
      await page.setViewport({ width: 1600, height: 1067, deviceScaleFactor: 1.5 }); await page.setContent(html(JSON.parse(fs.readFileSync(f, 'utf8')))); await page.evaluate(() => document.fonts.ready);
      const r = await page.evaluate(fit, { min: HAND ? 14 : 13, good: 16, max: HAND ? 23 : 20, LINE: HAND ? '#16213f' : '#8c8175' });
      if (!r.ok) throw new Error(`too much for one sheet${r.clipped.length ? ` (too wide: ${r.clipped.join(' | ')})` : ''}. Shorten it, give panels more span, or split it into two sheets`);
      if (r.over.length) throw new Error(`arrows are in the way: ${r.over.join('; ')}. Move a box, or drop the label`);
      fs.mkdirSync(path.dirname(out), { recursive: true });
      await sharp(await (await page.$('#sheet')).screenshot({ type: 'png' })).webp({ quality: 86 }).toFile(out); await page.close();
      console.log(`Drew ${path.relative(ROOT, out)} (writing ${r.size} px${r.empty.length ? `; panels with a lot of empty space: ${r.empty.join(', ')}` : ''})`);
    } catch (e) { failed = true; console.error(`${name}: ${e.message}`); }
  }
} finally { await browser.close(); }
process.exit(failed ? 1 : 0);
