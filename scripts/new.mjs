// npm run new            asks everything
// npm run new -- --track dsa --title "3 Sum"
// npm run new -- --track dsa --title "Car Fleet" --after DSA-12-03-03   an extra question, not in the course list
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, NOTES, loadNotes, slugify, formatNote, today } from './lib.mjs';
import { options, ask, pickPlace } from './ask.mjs';

const o = options(process.argv.slice(2));
const { track, section, item, after } = await pickPlace(o);
const title = item?.title || (typeof o.title === 'string' ? o.title : await ask('Title?'));
const slug = slugify(title); const notes = loadNotes();
const old = notes.find((n) => n.slug === slug || (item && n.meta.problem === item.id));
if (old) { console.log(`There is already a note: ${path.relative(ROOT, old.file)}. Add to that one.`); process.exit(1); }
const dir = path.join(NOTES, track.id, section); const file = path.join(dir, `${slug}.md`);
const order = item || after ? undefined : 1 + Math.max(0, ...notes.filter((n) => n.track === track.id && n.section === section).map((n) => Number(n.meta.order) || 0));
fs.mkdirSync(dir, { recursive: true });
const body = fs.readFileSync(path.join(ROOT, 'templates', item?.kind === 'problem' || after ? 'dsa-question.md' : 'topic.md'), 'utf8');
fs.writeFileSync(file, formatNote({ title, summary: 'One line that says what this note is about.', tags: '', problem: item?.id, after, order, added: today(), updated: today() }, body));
console.log(`Made ${path.relative(ROOT, file)}\nWrite in it, then run: npm run build`);
