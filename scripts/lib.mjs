// Reads the notes. Everything else (build, check, new, add) uses this file.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const NOTES = path.join(ROOT, 'notes');
export const config = JSON.parse(fs.readFileSync(path.join(ROOT, 'tracks.json'), 'utf8'));
export const tracks = config.tracks.map((t) => ({
  ...t,
  course: t.course ? JSON.parse(fs.readFileSync(path.join(ROOT, 'data', t.course), 'utf8')) : null,
}));
export const trackById = (id) => tracks.find((t) => t.id === id);

export const slugify = (s) =>
  s.toLowerCase().replace(/&/g, 'and').replace(/['’`]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !Number.isNaN(Date.parse(s));
export function addDays(date, n) {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** Splits "--- key: value ---" from the text. Values are plain text. */
export function parseNote(text) {
  const src = text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const m = src.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { meta: {}, body: src };
  const meta = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, '$1');
  }
  return { meta, body: src.slice(m[0].length) };
}
export function formatNote(meta, body) {
  const lines = Object.entries(meta).filter(([, v]) => v !== undefined && v !== '').map(([k, v]) => `${k}: ${v}`);
  return `---\n${lines.join('\n')}\n---\n\n${body.trim()}\n`;
}

export function loadNotes() {
  const out = [];
  for (const track of tracks) {
    const dir = path.join(NOTES, track.id);
    if (!fs.existsSync(dir)) continue;
    for (const section of fs.readdirSync(dir)) {
      const sdir = path.join(dir, section);
      if (!fs.statSync(sdir).isDirectory()) continue;
      for (const file of fs.readdirSync(sdir)) {
        if (!file.endsWith('.md')) continue;
        const full = path.join(sdir, file);
        const { meta, body } = parseNote(fs.readFileSync(full, 'utf8'));
        out.push({
          track: track.id, section, slug: file.slice(0, -3), file: full, dir: sdir, meta, body,
          title: meta.title || file.slice(0, -3), summary: meta.summary || '',
          tags: (meta.tags || '').split(',').map((s) => s.trim()).filter(Boolean),
          added: meta.added, updated: meta.updated || meta.added,
        });
      }
    }
  }
  // `after: DSA-04-01-01` marks an extra question: it comes right behind that question in the study order.
  const pos = (n) => {
    const t = trackById(n.track);
    const s = t.sections.findIndex((x) => x.id === n.section);
    const c = t.course ? t.course.items.findIndex((x) => x.id === (n.meta.problem || n.meta.after)) + (n.meta.problem ? 0 : 0.5) : -1;
    return [tracks.indexOf(t), s < 0 ? 999 : s, c >= 0 ? c : Number(n.meta.order || 9999), n.title];
  };
  return out.map((n) => [pos(n), n]).sort(([a], [b]) => {
    for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] - b[i];
    return a[3].localeCompare(b[3]);
  }).map(([, n]) => n);
}

/** The questions of the course list that a note answers: its own and those in `also:`. */
export const answers = (n) => [n.meta.problem, ...(n.meta.also || '').split(',')].map((s) => (s || '').trim()).filter(Boolean);

const words = (s) => (s.match(/[\p{L}\p{N}]+/gu) || []).length;
const HISTORY = path.join(NOTES, '.history.json');
/**
 * Keeps the dates right without any work: a new note gets today's date, and a note
 * that grew by 15 words or more counts as "added to" today, so it comes up in revision.
 */
export function stampDates(notes) {
  const old = fs.existsSync(HISTORY) ? JSON.parse(fs.readFileSync(HISTORY, 'utf8')) : {};
  const next = {}; const changed = [];
  for (const n of notes) {
    const key = `${n.track}/${n.slug}`; const count = words(n.body); const before = old[key];
    let { added, updated } = n.meta;
    if (!added) added = today();
    if (!updated) updated = added;
    if (before !== undefined && count >= before + 15) updated = today();
    // Small edits add up until they reach 15 words; a shorter note starts counting again.
    next[key] = before === undefined || count >= before + 15 || count < before ? count : before;
    if (added !== n.meta.added || updated !== n.meta.updated) {
      n.meta = { ...n.meta, added, updated };
      fs.writeFileSync(n.file, formatNote(n.meta, n.body));
      changed.push(n.title);
    }
    n.added = added; n.updated = updated;
  }
  const text = JSON.stringify(next, null, 1) + '\n';
  if (!fs.existsSync(HISTORY) || fs.readFileSync(HISTORY, 'utf8') !== text) fs.writeFileSync(HISTORY, text);
  return changed;
}

/** The 7 days that end on the track's latest addition, so revision is never empty. */
export function revisionWindow(notes) {
  const dates = notes.map((n) => n.updated).filter(isDate).sort();
  if (!dates.length) return null;
  const to = dates[dates.length - 1]; const from = addDays(to, -6);
  return { from, to, notes: notes.filter((n) => n.updated >= from && n.updated <= to) };
}

/* ---- checks ---- */
const outsideCode = (body) => body.replace(/^```[\s\S]*?^```/gm, '').replace(/`[^`\n]*`/g, '');
export const links = (body) => [...outsideCode(body).matchAll(/(!?)\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)]
  .map((m) => ({ image: m[1] === '!', text: m[2], href: m[3] }));

export function problems(notes) {
  const errors = []; const seen = new Map(); const asked = new Map(); const images = new Set();
  for (const n of notes) {
    const at = path.relative(ROOT, n.file); const t = trackById(n.track);
    const bad = (s) => errors.push(`${at}: ${s}`);
    if (/!\[[^\]\n]*\[/.test(outsideCode(n.body))) bad('use no [ ] inside an image description');
    if (!n.meta.title) bad('no title');
    if (!n.meta.summary) bad('no summary');
    if (!t.sections.some((s) => s.id === n.section)) bad(`section "${n.section}" is not in tracks.json`);
    if (n.meta.added && !isDate(n.meta.added)) bad('"added" must look like 2027-01-31');
    if (n.meta.updated && !isDate(n.meta.updated)) bad('"updated" must look like 2027-01-31');
    if (seen.has(n.slug)) bad(`same file name as ${seen.get(n.slug)}`); else seen.set(n.slug, at);
    if (!/^## Quick Revision\s*$/m.test(n.body) && n.slug !== 'important-questions') bad('no "## Quick Revision" section (revision needs it)');
    if ((n.body.match(/^```/gm) || []).length % 2) bad('a code block is not closed');
    if (t.course) {
      const find = (id) => t.course.items.find((x) => x.id === id);
      const item = find(n.meta.problem || n.meta.after);
      if (!item) bad(`"problem: ${n.meta.problem || ''}" is not in the course list (an extra question needs "after: <id>")`);
      else {
        if (item.section !== n.section) bad(`this question belongs in the ${item.section} folder`);
        for (const id of answers(n)) {
          if (!find(id)) bad(`"${id}" is not in the course list`);
          if (asked.has(id)) bad(`${id} already has a note: ${asked.get(id)}`); else asked.set(id, at);
        }
        if (n.meta.after || item.kind === 'problem') for (const l of t.languages || []) if (!new RegExp(`^\`\`\`${l}\\b`, 'm').test(n.body)) bad(`no ${l} code`);
      }
    }
    for (const l of links(n.body)) {
      if (/^(https?:|mailto:|#)/.test(l.href)) { if (l.image) bad(`image from the web: ${l.href}. Save it in images/`); continue; }
      const target = path.resolve(n.dir, decodeURIComponent(l.href.split('#')[0]));
      if (!fs.existsSync(target)) bad(`${l.image ? 'image' : 'link'} not found: ${l.href}`);
      else if (l.image) { images.add(target); if (!l.text) bad(`image without a description: ${l.href}`); }
    }
  }
  for (const t of tracks) for (const s of t.sections) {
    const dir = path.join(NOTES, t.id, s.id, 'images');
    if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) if (!f.startsWith('.') && !images.has(path.join(dir, f))) errors.push(`${path.relative(ROOT, path.join(dir, f))}: this image is not used by any note`);
  }
  return errors;
}

const STOP = new Set('a an the of to in for and or with is are be by on at as it its from that this then not no use only per one when what how do does you your why vs'.split(' '));
const tokens = (s) => new Set((s.toLowerCase().match(/[a-z0-9_]+/g) || []).filter((w) => w.length > 1 && !STOP.has(w)).map((w) => w.replace(/(ing|ed|es|s)$/, '')));
function points(n) {
  const out = []; const L = n.body.split('\n'); let code = false;
  for (let i = 0; i < L.length; i++) {
    let l = L[i].trim();
    if (l.startsWith('```')) { code = !code; continue; }
    if (code || !l || l.startsWith('![') || l.startsWith('|--') || l.startsWith('## ') || /\bO\(.*\bO\(/.test(l)) continue; // lines with time and space look alike in every question
    if (l.startsWith('### Q:')) { let j = i + 1; while (j < L.length && !L[j].trim()) j++; l += ' ' + (L[j] || ''); i = j; }
    const t = tokens(l); if (t.size >= 6) out.push({ text: l.replace(/^(- |### Q: |\d+\. )/, ''), t });
  }
  return out;
}
/** Points that say almost the same thing in two different notes. */
export function repeats(notes, only = null, limit = 0.6) {
  const all = notes.map((n) => ({ n, p: points(n) })); const found = [];
  for (let a = 0; a < all.length; a++) for (let b = a + 1; b < all.length; b++) {
    if (only && all[a].n.slug !== only && all[b].n.slug !== only) continue;
    for (const x of all[a].p) for (const y of all[b].p) {
      let both = 0; for (const w of x.t) if (y.t.has(w)) both++;
      const score = both / (x.t.size + y.t.size - both);
      if (score >= limit) found.push({ score, a: all[a].n, b: all[b].n, x: x.text, y: y.text });
    }
  }
  return found.sort((p, q) => q.score - p.score);
}
export const printRepeats = (list) => {
  for (const r of list.slice(0, 15)) console.log(`  ${r.a.slug} ↔ ${r.b.slug}\n    ${r.x.slice(0, 130)}\n    ${r.y.slice(0, 130)}`);
};
