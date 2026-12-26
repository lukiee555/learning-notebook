// Files finished notes: npm run add            takes everything in inbox/
//                      npm run add -- my.zip   takes one zip, folder or .md file
// --update replaces a note that already exists and keeps its first date.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
import { ROOT, NOTES, loadNotes, parseNote, formatNote, slugify, today, repeats, printRepeats } from './lib.mjs';
import { options, pickPlace } from './ask.mjs';

const o = options(process.argv.slice(2));
const INBOX = path.join(ROOT, 'inbox');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).filter((e) => !e.name.startsWith('.') && !e.name.startsWith('__MACOSX') && !e.isSymbolicLink())
  .flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

async function addOne(source) {
  let dir = source; let temp = null;
  if (/\.zip$/i.test(source)) { temp = fs.mkdtempSync(path.join(os.tmpdir(), 'note-')); execFileSync('unzip', ['-q', '-o', source, '-d', temp]); dir = temp; }
  try {
    const files = fs.statSync(dir).isDirectory() ? walk(dir) : [dir];
    const mds = files.filter((f) => /\.md$/i.test(f));
    const main = mds.length === 1 ? mds[0] : mds.find((f) => /^notes\.md$/i.test(path.basename(f))) || mds.find((f) => /^readme\.md$/i.test(path.basename(f)));
    if (!main) throw new Error('needs one .md file, or one called notes.md');
    const parsed = parseNote(fs.readFileSync(main, 'utf8')); let { body } = parsed; const { meta } = parsed;
    const h1 = body.match(/^# (.+)$/m); if (h1) body = body.replace(h1[0], '');
    const title = (meta.title || h1?.[1] || path.basename(source).replace(/\.\w+$/, '').replace(/[-_]/g, ' ')).trim();
    // "## 1. Quick Revision" and "## Interview Q&A" become the headings used here.
    body = body.replace(/^(##+) \d+[.)] /gm, '$1 ').replace(/^## Quick revision.*$/gim, '## Quick Revision').replace(/^### (?:Q\d*[.:)]\s*)?(.+\?)\s*$/gm, '### Q: $1');
    const place = await pickPlace({ track: o.track || meta.track, section: o.section || meta.section, problem: o.problem || meta.problem, after: o.after || (o.problem ? undefined : meta.after), title });
    const name = place.item?.title || title; const slug = slugify(name); const notes = loadNotes();
    const old = notes.find((n) => n.slug === slug || (place.item && n.meta.problem === place.item.id));
    if (old && !o.update) throw new Error(`there is already a note at ${path.relative(ROOT, old.file)}. Add your new points there, or run again with --update to replace it`);
    const target = old ? old.file : path.join(NOTES, place.track.id, place.section, `${slug}.md`);
    const imgDir = path.join(path.dirname(target), 'images');

    // Find every image first, so nothing is written when one is missing.
    const jobs = new Map();
    body = body.replace(/(!\[[^\]]*\]\()\s*<?([^)\s>]+)>?(\s+"[^"]*")?\s*\)/g, (all, head, href, cap = '') => {
      if (/^https?:/.test(href)) throw new Error(`image from the web: ${href}. Put the file in the zip`);
      const clean = decodeURIComponent(href);
      const from = [path.resolve(path.dirname(main), clean), ...files.filter((f) => path.basename(f) === path.basename(clean))].find((f) => files.includes(f) || (!temp && fs.existsSync(f)));
      if (!from) throw new Error(`image not found: ${href}`);
      if (!jobs.has(from)) {
        const ext = /\.(svg|gif)$/i.exec(from)?.[0].toLowerCase() || '.webp'; const stem = slugify(path.basename(from).replace(/\.\w+$/, ''));
        const base = stem.startsWith(slug) ? stem : `${slug}-${stem}`; let out = `${base}${ext}`;
        for (let i = 2; [...jobs.values()].includes(out); i++) out = `${base}-${i}${ext}`;
        jobs.set(from, out);
      }
      return `${head}images/${jobs.get(from)}${cap})`;
    });
    if (jobs.size) fs.mkdirSync(imgDir, { recursive: true });
    for (const [from, out] of jobs) {
      if (/\.(svg|gif)$/.test(out)) fs.copyFileSync(from, path.join(imgDir, out));
      else await sharp(from).rotate().resize({ width: 2000, withoutEnlargement: true }).webp({ quality: 84 }).toFile(path.join(imgDir, out));
    }
    const order = place.item || place.after ? undefined : old?.meta.order || 1 + Math.max(0, ...notes.filter((n) => n.track === place.track.id && n.section === place.section).map((n) => Number(n.meta.order) || 0));
    const first = body.match(/^(?:- )?([A-Z*][^\n]{20,})$/m)?.[1].replace(/[*`]/g, '') || name;
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, formatNote({ title: name, summary: meta.summary || first.slice(0, 160), tags: meta.tags, problem: place.item?.id, also: old?.meta.also, after: place.after, link: meta.link, order, added: old?.meta.added || today(), updated: today() }, body));
    // Pictures only the replaced version used
    if (old) { const after = loadNotes().map((n) => n.body).join('\n'); for (const m of old.body.matchAll(/\]\(images\/([^)\s]+)/g)) if (!after.includes(`images/${m[1]}`)) fs.rmSync(path.join(imgDir, m[1]), { force: true }); }
    console.log(`Filed ${path.relative(ROOT, target)} with ${jobs.size} image${jobs.size === 1 ? '' : 's'}`);
    const same = repeats(loadNotes(), path.basename(target, '.md'));
    if (same.length) { console.log('Already said in another note. Remove it here and link instead:'); printRepeats(same); }
  } finally { if (temp) fs.rmSync(temp, { recursive: true, force: true }); }
}

const given = o._.map((p) => path.resolve(p));
const list = given.length ? given : fs.readdirSync(INBOX).filter((f) => !f.startsWith('.') && f !== 'done' && f !== 'README.md').map((f) => path.join(INBOX, f));
if (!list.length) console.log('Nothing in inbox/. Put a zip, a folder or a .md file there.');
let failed = false;
for (const s of list) {
  try {
    await addOne(s);
    if (path.dirname(s) === INBOX) { const done = path.join(INBOX, 'done'); fs.mkdirSync(done, { recursive: true }); let to = path.join(done, path.basename(s)); for (let i = 2; fs.existsSync(to); i++) to = path.join(done, `${i}-${path.basename(s)}`); fs.renameSync(s, to); }
  } catch (e) { failed = true; console.error(`${path.basename(s)}: ${e.message}`); }
}
if (failed) process.exit(1);
