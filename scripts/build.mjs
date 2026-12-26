// Turns notes/ into a plain website in docs/. GitHub Pages serves docs/ as it is.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { marked, Renderer } from 'marked';
import hljs from 'highlight.js/lib/common';
import { ROOT, NOTES, config, tracks, loadNotes, stampDates, revisionWindow, problems, answers, slugify, trackById, addDays } from './lib.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const niceDate = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const LANG = { java: 'Java', python: 'Python', py: 'Python', js: 'JavaScript', javascript: 'JavaScript', ts: 'TypeScript', typescript: 'TypeScript', sql: 'SQL', cpp: 'C++' };
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

function codeHtml(text, lang) {
  const l = (lang || '').split(/\s/)[0];
  const body = l && hljs.getLanguage(l) ? hljs.highlight(text, { language: l }).value : esc(text);
  return `<pre tabindex="0"><code>${body}</code></pre>`;
}

function renderNote(note, bySlug) {
  const r = new Renderer();
  r.link = function ({ href, title, tokens }) {
    const inner = this.parser.parseInline(tokens);
    const m = href.match(/([^/]+)\.md(#.*)?$/);
    if (m && !/^https?:/.test(href)) {
      const n = bySlug.get(m[1]);
      return n ? `<a href="${n.track === note.track ? '' : `../${n.track}/`}${n.slug}.html${m[2] || ''}">${inner}</a>` : inner;
    }
    const web = /^https?:/.test(href);
    if (!web && !href.startsWith('#') && !href.startsWith('mailto:')) return inner;
    return `<a href="${esc(href)}"${title ? ` title="${esc(title)}"` : ''}${web ? ' target="_blank" rel="noopener"' : ''}>${inner}</a>`;
  };
  r.image = ({ href, title, text }) => {
    const src = `../media/${note.track}/${note.section}/${href.replace(/^images\//, '')}`;
    return `<figure><button class="zoom" type="button" data-full="${esc(src)}" aria-label="Open image full size"><img src="${esc(src)}" alt="${esc(text)}" loading="lazy" decoding="async"></button>${title ? `<figcaption>${esc(title)}</figcaption>` : ''}</figure>`;
  };
  r.code = ({ text, lang }) => codeHtml(text, lang);
  r.html = ({ text }) => (text.startsWith('<!--') ? '' : esc(text));
  const base = r.table;
  r.table = function (t) { return `<div class="table">${base.call(this, t)}</div>`; };

  const all = marked.lexer(note.body, { gfm: true });
  const show = (ts) => { ts.links = all.links; return marked.parser(ts, { renderer: r }); };
  const onlyImages = (t) => t.type === 'paragraph' && t.tokens.every((x) => x.type === 'image' || (x.type === 'text' && !x.text.trim()));
  const sections = [{ title: '', id: '', html: '' }]; const questions = []; const ids = new Set();
  const list = all.filter((t) => t.type !== 'space');
  for (let i = 0; i < list.length; i++) {
    const t = list[i]; const cur = sections[sections.length - 1];
    if (t.type === 'heading' && t.depth <= 2) {
      let id = slugify(t.text); while (ids.has(id)) id += '-2'; ids.add(id);
      sections.push({ title: marked.parseInline(t.text), id, html: '' });
    } else if (t.type === 'heading' && /^Q:/.test(t.text)) {
      const answer = [];
      while (i + 1 < list.length && list[i + 1].type !== 'heading') answer.push(list[++i]);
      const q = `<details class="q"><summary><span>${marked.parseInline(t.text.replace(/^Q:\s*/, ''))}</span></summary><div class="a">${show(answer)}</div></details>`;
      questions.push(q); cur.html += q;
    } else if (t.type === 'code' && t.lang) {
      const group = [t]; const langs = new Set([t.lang]);
      while (list[i + 1]?.type === 'code' && list[i + 1].lang && LANG[t.lang] && LANG[list[i + 1].lang] && !langs.has(list[i + 1].lang)) { group.push(list[++i]); langs.add(list[i].lang); }
      if (group.length === 1) { cur.html += LANG[t.lang] ? `<div class="code"><div class="code-bar"><span>${LANG[t.lang]}</span><button class="copy" type="button">Copy</button></div>${codeHtml(t.text, t.lang)}</div>` : codeHtml(t.text, t.lang); continue; }
      cur.html += `<div class="code tabs"><div class="code-bar" role="tablist">${group.map((g, k) => `<button type="button" role="tab" data-lang="${g.lang}" aria-selected="${k === 0}">${LANG[g.lang]}</button>`).join('')}<button class="copy" type="button">Copy</button></div>${group.map((g, k) => `<div role="tabpanel" data-lang="${g.lang}"${k ? ' hidden' : ''}>${codeHtml(g.text, g.lang)}</div>`).join('')}</div>`;
    } else if (onlyImages(t)) {
      const imgs = [...t.tokens.filter((x) => x.type === 'image')];
      while (list[i + 1] && onlyImages(list[i + 1])) imgs.push(...list[++i].tokens.filter((x) => x.type === 'image'));
      cur.html += `<div class="gallery n${Math.min(imgs.length, 3)}">${imgs.map((x) => r.image(x)).join('')}</div>`;
    } else cur.html += show([t]);
  }
  const firstImage = note.body.match(/!\[([^\]]*)\]\(images\/([^)\s]+)/);
  return {
    sections: sections.filter((s) => s.html.trim()), questions,
    quick: sections.find((s) => s.id === 'quick-revision')?.html || `<p>${esc(note.summary)}</p>`,
    image: firstImage ? `../media/${note.track}/${note.section}/${firstImage[2]}` : null, alt: firstImage?.[1] || '',
    text: note.body.replace(/^```\w*$/gm, ' ').replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/\]\([^)]*\)/g, ' ').replace(/[#*`|>_[\]]/g, ' ').replace(/-{3,}/g, ' ').replace(/\s+/g, ' ').trim(),
  };
}

const ICON = {
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.500 4.500"/>', theme: '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500Z"/>',
  home: '<rect x="4" y="4" width="7" height="9" rx="1.500"/><rect x="13" y="4" width="7" height="5" rx="1.500"/><rect x="13" y="11" width="7" height="9" rx="1.500"/><rect x="4" y="15" width="7" height="5" rx="1.500"/>',
  book: '<path d="M5 4.500A1.500 1.500 0 0 1 6.500 3H19v15H6.500A1.500 1.500 0 0 0 5 19.500Zm0 15A1.500 1.500 0 0 0 6.500 21H19v-3M9 7.500h6"/>',
  revise: '<path d="M4 12a8 8 0 0 1 14-5.300L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.300L4 15M4 20v-5h5"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01"/>',
  tree: '<circle cx="12" cy="5" r="2.500"/><circle cx="6" cy="18" r="2.500"/><circle cx="18" cy="18" r="2.500"/><path d="m10.700 7.200-3.500 8.500M13.300 7.200l3.500 8.500"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5ZM3.500 12.500 12 17l8.500-4.500M3.500 16.500 12 21l8.500-4.500"/>',
  server: '<rect x="4" y="4" width="16" height="7" rx="2"/><rect x="4" y="13" width="16" height="7" rx="2"/><path d="M8 7.500h.01M8 16.500h.01"/>',
  window: '<rect x="3" y="4.500" width="18" height="15" rx="2.500"/><path d="M3 9.500h18M6.500 7h.01"/>',
  blocks: '<rect x="4" y="4" width="7" height="7" rx="1.500"/><rect x="13" y="13" width="7" height="7" rx="1.500"/><path d="M11 7.500h5.500V13M13 16.500H7.500V11"/>',
  spark: '<path d="M12 3.500 13.900 9l5.600 2-5.600 2L12 18.500 10.100 13l-5.600-2 5.600-2ZM19 16v4M17 18h4"/>',
  next: '<path d="m9 6 6 6-6 6"/>',
};
const ic = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[n] || ICON.book}</svg>`;
const tint = (t) => `--track:${t.color};--track-dark:${t.colorDark || t.color}`;
let counts = {};

function page({ title, desc = '', body, track = null, up = '', nav = '', cls = '', toc = '' }) {
  const links = tracks.map((t) => `<a class="side-link" style="${tint(t)}" href="${up}${t.id}/index.html"${track?.id === t.id ? ' aria-current="page"' : ''}>${ic(t.icon)}<span>${esc(t.title)}</span>${counts[t.id] ? `<b>${counts[t.id]}</b>` : ''}</a>`).join('');
  return `<!doctype html>
<html lang="en"${track ? ` style="${tint(track)}"` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="icon" href="${up}assets/icon.svg" type="image/svg+xml">
<script>try{var t=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t}catch(e){}</script>
<link rel="stylesheet" href="${up}assets/style.css">
</head>
<body class="${cls}" data-up="${up}">
<a class="skip" href="#main">Skip to content</a>
<div class="shell">
<aside class="side" aria-label="Main menu">
<a class="brand" href="${up}index.html"><span class="mark">${ic('book')}</span>${esc(config.title)}</a>
<a class="side-link" href="${up}index.html"${cls === 'home' ? ' aria-current="page"' : ''}>${ic('home')}<span>Overview</span></a>
<p class="side-title">Tracks</p>
<nav aria-label="Tracks">${links}</nav>
${nav ? `<p class="side-title">${esc(track.title)}</p>${nav}` : ''}
</aside>
<div class="shade" hidden></div>
<div class="main">
<header class="top">
<button class="icon menu" type="button" aria-label="Open menu" aria-expanded="false">${ic('menu')}</button>
<a class="top-title" href="${up}${track ? `${track.id}/` : ''}index.html">${esc(track ? track.title : config.title)}</a>
<button class="search-open" type="button" aria-label="Search notes">${ic('search')}<span>Search notes</span><kbd>/</kbd></button>
<button class="icon theme" type="button" aria-label="Switch light or dark">${ic('theme')}</button>
</header>
<div class="view"><main id="main">${body}</main>${toc}</div>
</div>
</div>
<dialog class="search" aria-label="Search notes"><input type="search" placeholder="Search all notes" aria-label="Search all notes" autocomplete="off"><div class="results"></div></dialog>
<dialog class="viewer" aria-label="Image"><button class="icon close" type="button" aria-label="Close image">✕</button><div class="stage"><img alt=""></div></dialog>
<script src="${up}assets/app.js" defer></script>
</body>
</html>
`;
}

/* ---- visuals ---- */
const bar = (value, total, label) => `<span class="bar" role="img" aria-label="${esc(label)}"><i style="width:${total ? Math.max(value ? 2 : 0, (value / total) * 100) : 0}%"></i></span>`;
/** What a track covers: questions for a course, sections for the rest. */
function coverage(t, list) {
  if (t.course) return { done: list.flatMap(answers).length, total: t.course.items.length, unit: 'questions' };
  return { done: new Set(list.map((n) => n.section)).size, total: t.sections.length, unit: 'sections' };
}
/** Notes added per week, 12 weeks up to the last addition. */
function weekChart(notes) {
  const last = notes.map((n) => n.added).sort().pop(); if (!last) return '';
  const day = (new Date(`${last}T00:00:00Z`).getUTCDay() + 6) % 7; const monday = addDays(last, -day);
  const weeks = Array.from({ length: 12 }, (_, i) => { const from = addDays(monday, (i - 11) * 7); const to = addDays(from, 6); return { from, to, notes: notes.filter((n) => n.added >= from && n.added <= to) }; });
  const max = Math.max(...weeks.map((w) => w.notes.length)); const step = [1, 2, 5, 10, 20, 50, 100].find((s) => max / s <= 4) || 200; const top = Math.ceil(max / step) * step;
  const used = tracks.filter((t) => weeks.some((w) => w.notes.some((n) => n.track === t.id)));
  const short = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const lines = Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step);
  return `<div class="legend">${used.map((t) => `<span style="${tint(t)}"><i></i>${esc(t.title)}</span>`).join('')}</div>
<div class="weeks" role="group" aria-label="Notes added per week">${lines.map((v) => `<span class="line" style="bottom:${(v / top) * 100}%"><em>${v}</em></span>`).join('')}${weeks.map((w, i) => {
    const parts = used.map((t) => [t, w.notes.filter((n) => n.track === t.id).length]).filter(([, c]) => c);
    const say = `${short(w.from)} to ${short(w.to)}: ${parts.length ? parts.map(([t, c]) => `${t.title} ${c}`).join(', ') : 'no notes'}`;
    return `<div class="week${i > 5 ? ' right' : ''}" tabindex="0" aria-label="${esc(say)}"><div class="stack" style="height:${(w.notes.length / top) * 100}%">${[...parts].reverse().map(([t, c]) => `<i style="${tint(t)};flex:${c}"></i>`).join('')}</div><span class="tip">${esc(say)}</span><small>${i % 2 ? short(w.from) : ''}</small></div>`;
  }).join('')}</div>`;
}

export function build({ quiet = false } = {}) {
  let notes = loadNotes();
  const errors = problems(notes);
  if (errors.length) return { errors };
  const stamped = stampDates(notes);
  const bySlug = new Map(notes.map((n) => [n.slug, n]));
  const files = new Map(); const index = [];
  for (const n of notes) Object.assign(n, { r: renderNote(n, bySlug) });

  counts = Object.fromEntries(tracks.map((t) => [t.id, notes.filter((n) => n.track === t.id).length]));

  const nav = (t, list, slug) => {
    const w = revisionWindow(list);
    return `<nav><a class="side-link" href="index.html"${slug === '' ? ' aria-current="page"' : ''}>${ic('list')}<span>${t.course ? 'All questions' : 'All sections'}</span></a>${w ? `<a class="side-link" href="revision.html"${slug === '*' ? ' aria-current="page"' : ''}>${ic('revise')}<span>Revision</span><b>${w.notes.length}</b></a>` : ''}${t.sections.map((s) => {
      const ns = list.filter((n) => n.section === s.id); if (!ns.length) return '';
      const here = ns.some((n) => n.slug === slug);
      return `<details${here || t.sections.length < 4 ? ' open' : ''}><summary>${esc(s.title)}<b>${ns.length}</b></summary>${ns.map((n) => `<a href="${n.slug}.html"${n.slug === slug ? ' aria-current="page"' : ''}>${esc(n.title)}</a>`).join('')}</details>`;
    }).join('')}</nav>`;
  };

  for (const t of tracks) {
    const list = notes.filter((n) => n.track === t.id); const w = revisionWindow(list);
    const secTitle = (id) => t.sections.find((s) => s.id === id).title;
    const revise = w ? `<a class="revise" href="revision.html"><span><b>Revise the last 7 days of notes</b><small>${plural(w.notes.length, 'note')}, ${niceDate(w.from)} to ${niceDate(w.to)}</small></span>${ic('next')}</a>` : '';

    /* track page */
    let main;
    if (t.course) {
      const noteFor = new Map(list.flatMap((n) => answers(n).map((id) => [id, n]))); const extras = (id) => list.filter((n) => n.meta.after === id); const items = t.course.items;
      main = `<section class="card"><div class="card-head"><h2>Topics</h2><p>${noteFor.size} of ${items.length} questions have notes</p></div><div class="cover">${t.sections.map((s) => { const all = items.filter((x) => x.section === s.id); const has = all.filter((x) => noteFor.has(x.id)).length; return `<a href="#${s.id}"><span>${esc(s.title)}</span>${bar(has, all.length, `${has} of ${all.length}`)}<b>${has}/${all.length}</b></a>`; }).join('')}</div></section><p class="hint">The order follows <a href="${esc(t.course.url)}" target="_blank" rel="noopener">${esc(t.course.name)}</a>, in my own study order. Extra questions stand behind the one they are closest to. A question becomes a link once it has a note.</p>
${t.sections.map((s) => {
        const its = items.filter((x) => x.section === s.id); const done = its.filter((x) => noteFor.has(x.id)).length;
        const parts = [...new Set(its.map((x) => x.part))];
        return `<details class="topic" id="${s.id}"${done ? ' open' : ''}><summary><span>${esc(s.title)}</span><b>${done ? `${done} of ${its.length}` : its.length}</b></summary>${parts.map((p) => `<h3>${esc(p)}</h3><ol>${its.filter((x) => x.part === p).map((x) => {
          const n = noteFor.get(x.id);
          return `<li>${n ? `<a href="${n.slug}.html">${esc(x.title)}</a>` : `<span>${esc(x.title)}</span>`}${x.kind === 'lesson' ? '<em>Lesson</em>' : x.level ? `<em class="${x.level.toLowerCase()}">${esc(x.level)}</em>` : ''}</li>${extras(x.id).map((e) => `<li class="extra"><a href="${e.slug}.html">${esc(e.title)}</a><em>Extra</em></li>`).join('')}`;
        }).join('')}</ol>`).join('')}</details>`;
      }).join('')}`;
    } else {
      const full = t.sections.filter((s) => list.some((n) => n.section === s.id)); const empty = t.sections.filter((s) => !full.includes(s));
      const most = Math.max(1, ...t.sections.map((s) => list.filter((n) => n.section === s.id).length));
      main = (list.length ? `<section class="card"><div class="card-head"><h2>Notes by section</h2><p>${full.length} of ${t.sections.length} sections started</p></div><div class="cover">${t.sections.map((s) => { const c = list.filter((n) => n.section === s.id).length; const inner = `<span>${esc(s.title)}</span>${bar(c, most, plural(c, 'note'))}<b>${c}</b>`; return c ? `<a href="#${s.id}">${inner}</a>` : `<div>${inner}</div>`; }).join('')}</div></section>` : '') + full.map((s) => `<section class="group"><h2 id="${s.id}">${esc(s.title)}</h2><div class="rows card">${list.filter((n) => n.section === s.id).map((n) => `<a href="${n.slug}.html"><b>${esc(n.title)}</b><span>${esc(n.summary)}</span></a>`).join('')}</div></section>`).join('')
        + (!full.length ? `<section class="card"><div class="card-head"><h2>Sections ready for notes</h2><p>${plural(empty.length, 'section')}</p></div><ol class="plan">${empty.map((s) => `<li>${esc(s.title)}</li>`).join('')}</ol></section>` : '');
    }
    files.set(`${t.id}/index.html`, page({ title: `${t.title} · ${config.title}`, desc: t.about, track: t, up: '../', cls: 'list', nav: nav(t, list, ''), body: `<div class="head"><h1>${esc(t.title)}</h1><p>${esc(t.about)}</p></div>${revise}${main}` }));

    /* note pages */
    list.forEach((n, i) => {
      const item = t.course?.items.find((x) => x.id === n.meta.problem);
      const secs = n.r.sections.map((s) => (s.title ? `<section class="s-${s.id}"><h2 id="${s.id}">${s.title}</h2>${s.html}</section>` : s.html)).join('');
      const tocItems = n.r.sections.filter((s) => s.title);
      const toc = tocItems.length > 2 ? `<nav class="toc" aria-label="On this page"><b>On this page</b>${tocItems.map((s) => `<a href="#${s.id}">${s.title}</a>`).join('')}</nav>` : '';
      const pn = (x, d) => (x ? `<a class="${d}" href="${x.slug}.html"><small>${d === 'prev' ? 'Previous' : 'Next'}</small>${esc(x.title)}</a>` : '<span></span>');
      const chips = [item?.level, ...n.tags].filter(Boolean);
      const lk = n.meta.link && /^https:\/\//.test(n.meta.link) ? ` · <a href="${esc(n.meta.link)}" target="_blank" rel="noopener">${item ? 'Open the question' : 'Source'}</a>` : '';
      files.set(`${t.id}/${n.slug}.html`, page({
        title: `${n.title} · ${t.title}`, desc: n.summary, track: t, up: '../', cls: 'note', nav: nav(t, list, n.slug), toc,
        body: `<article class="card"><div class="head"><p class="crumb"><a href="index.html">${esc(t.title)}</a> / ${esc(secTitle(n.section))}</p><h1>${esc(n.title)}</h1><p>${esc(n.summary)}</p>${chips.length ? `<p class="chips">${chips.map((x) => `<span>${esc(x)}</span>`).join('')}</p>` : ''}<p class="meta">Added ${niceDate(n.added)}${n.updated !== n.added ? `, updated ${niceDate(n.updated)}` : ''}${lk}</p></div>${secs}<nav class="pager" aria-label="More notes">${pn(list[i - 1], 'prev')}${pn(list[i + 1], 'next')}</nav></article>`,
      }));
      index.push({ t: n.title, k: t.title, s: secTitle(n.section), u: `${t.id}/${n.slug}.html`, g: n.tags.join(' '), b: n.r.text });
    });

    /* revision page */
    if (w) {
      const days = [...new Set(w.notes.map((n) => n.updated))].sort().reverse(); let first = true;
      const qs = w.notes.reduce((a, n) => a + n.r.questions.length, 0);
      files.set(`${t.id}/revision.html`, page({
        title: `Revision · ${t.title}`, desc: `The last 7 days of ${t.title} notes`, track: t, up: '../', cls: 'revision', nav: nav(t, list, '*'),
        body: `<div class="head"><h1>${esc(t.title)} revision</h1><p>${niceDate(w.from)} to ${niceDate(w.to)}: the 7 days up to your last addition.</p><p class="meta">${plural(w.notes.length, 'note')}, ${plural(qs, 'question')}</p></div>
<div class="tools"><button class="primary quiz-start" type="button"${qs ? '' : ' hidden'}>Quiz me</button><button class="plain open-all" type="button">Open all</button></div>
<section class="quiz" hidden aria-live="polite"><p class="quiz-count"></p><div class="quiz-card"></div><div class="tools"><button class="primary quiz-next" type="button">Next question</button><button class="plain quiz-stop" type="button">Back to notes</button></div></section>
<div class="cards">${days.map((d) => `<h2>${niceDate(d)}</h2>${w.notes.filter((n) => n.updated === d).map((n) => {
          const open = first; first = false;
          return `<details class="card" data-title="${esc(n.title)}"${open ? ' open' : ''}><summary><span>${esc(n.title)}<small>${esc(secTitle(n.section))}</small></span></summary><div class="card-body">${n.r.quick}${n.r.image ? `<div class="gallery n1"><figure><button class="zoom" type="button" data-full="${esc(n.r.image)}" aria-label="Open image full size"><img src="${esc(n.r.image)}" alt="${esc(n.r.alt)}" loading="lazy" decoding="async"></button></figure></div>` : ''}${n.r.questions.length ? `<details class="recall"><summary>${plural(n.r.questions.length, 'question')}</summary>${n.r.questions.join('')}</details>` : ''}<p><a href="${n.slug}.html">Open the full note</a></p></div></details>`;
        }).join('')}`).join('')}</div>`,
      }));
    }
  }

  /* home */
  const recent = [...notes].sort((a, b) => b.added.localeCompare(a.added)).slice(0, 7);
  const asked = notes.reduce((a, n) => a + n.r.questions.length, 0);
  const pics = notes.reduce((a, n) => a + (n.body.match(/!\[/g) || []).length, 0);
  const dsa = tracks.find((t) => t.course); const dsaDone = dsa ? notes.filter((n) => n.track === dsa.id).flatMap(answers).length : 0;
  const stat = (v, label, sub) => `<div><b>${v}</b><span>${label}</span><small>${sub}</small></div>`;
  files.set('index.html', page({
    title: config.title, desc: 'Notes for every learning track, with revision.', cls: 'home',
    body: `<div class="head"><h1>Overview</h1><p>Everything learnt so far, across ${tracks.length} tracks.</p></div>
<section class="card stats">${stat(notes.length, 'Notes', `in ${tracks.filter((t) => counts[t.id]).length} tracks`)}${stat(asked, 'Practice questions', 'with answers')}${stat(pics, 'Diagrams', 'and revision sheets')}${dsa ? stat(`${dsaDone}<em>/${dsa.course.items.length}</em>`, `${esc(dsa.title)} questions`, 'have a note') : ''}</section>
<div class="two">
<section class="card"><div class="card-head"><h2>Notes added</h2><p>Per week, last 12 weeks</p></div>${weekChart(notes)}</section>
<section class="card"><div class="card-head"><h2>Revise</h2><p>Last 7 days of notes in each track</p></div><div class="todo">${tracks.map((t) => { const w = revisionWindow(notes.filter((n) => n.track === t.id)); return w ? `<a href="${t.id}/revision.html" style="${tint(t)}"><span class="mark">${ic(t.icon)}</span><span><b>${esc(t.title)}</b><small>${plural(w.notes.length, 'note')}, ${plural(w.notes.reduce((a, n) => a + n.r.questions.length, 0), 'question')}</small></span>${ic('next')}</a>` : ''; }).join('')}</div></section>
</div>
<section class="card"><div class="card-head"><h2>Tracks</h2><p>How much of each track has notes</p></div><div class="track-rows">${tracks.map((t) => { const list = notes.filter((n) => n.track === t.id); const c = coverage(t, list); return `<a href="${t.id}/index.html" style="${tint(t)}"><span class="mark">${ic(t.icon)}</span><span class="name"><b>${esc(t.title)}</b><small>${list.length ? plural(list.length, 'note') : 'No notes yet'}</small></span>${bar(c.done, c.total, `${c.done} of ${c.total} ${c.unit}`)}<span class="of">${c.done} of ${c.total}<small>${c.unit}</small></span></a>`; }).join('')}</div></section>
<section class="card"><div class="card-head"><h2>Added last</h2></div><div class="recent">${recent.map((n) => { const t = trackById(n.track); return `<a href="${n.track}/${n.slug}.html" style="${tint(t)}"><b>${esc(n.title)}</b><span><i></i>${esc(t.title)}</span><time datetime="${n.added}">${niceDate(n.added)}</time></a>`; }).join('')}</div></section>`,
  }));
  files.set('404.html', page({ title: `Not found · ${config.title}`, cls: 'home', body: '<div class="head"><h1>This page is not here</h1><p>It may have been renamed. Search for it, or <a href="./index.html">go to the start</a>.</p></div>' })
    // Shown for any missing address, however deep, so its links need the site's start folder.
    .replace('<meta charset="utf-8">', `<meta charset="utf-8">\n<script>document.write('<base href="' + (/\\.github\\.io$/.test(location.hostname) ? '/' + location.pathname.split('/')[1] + '/' : '/') + '">')</script>`));
  files.set('.nojekyll', '');
  files.set('assets/search-index.js', `window.SEARCH=${JSON.stringify(index)};\n`);
  for (const f of fs.readdirSync(path.join(ROOT, 'theme'))) if (!f.startsWith('.')) files.set(`assets/${f}`, fs.readFileSync(path.join(ROOT, 'theme', f)));
  for (const t of tracks) for (const s of t.sections) {
    const dir = path.join(NOTES, t.id, s.id, 'images');
    if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) if (!f.startsWith('.')) files.set(`media/${t.id}/${s.id}/${f}`, fs.readFileSync(path.join(dir, f)));
  }

  /* write only what changed, remove pages that no longer exist */
  const out = path.join(ROOT, 'docs'); let written = 0;
  for (const [name, data] of files) {
    const p = path.join(out, name); const buf = Buffer.isBuffer(data) ? data : Buffer.from(data);
    if (fs.existsSync(p) && fs.readFileSync(p).equals(buf)) continue;
    fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, buf); written++;
  }
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
  for (const p of walk(out)) if (!files.has(path.relative(out, p).split(path.sep).join('/')) && path.basename(p) !== 'CNAME') fs.unlinkSync(p);
  if (!quiet) {
    if (stamped.length) console.log(`Dated today: ${stamped.join(', ')}`);
    console.log(`Built ${notes.length} notes, ${files.size} files (${written} changed). Open docs/index.html or run npm start.`);
  }
  return { errors: [], notes, written };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { errors } = build();
  if (errors.length) { console.error(`Not built. Fix ${errors.length === 1 ? 'this' : 'these'} first:\n  ${errors.join('\n  ')}`); process.exit(1); }
}
