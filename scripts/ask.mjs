// Questions in the terminal, and "--name value" options that answer them in advance.
import readline from 'node:readline/promises';
import { tracks, trackById, slugify } from './lib.mjs';

export function options(argv) {
  const o = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith('--')) o._.push(argv[i]);
    else if (argv[i + 1] === undefined || argv[i + 1].startsWith('--')) o[argv[i].slice(2)] = true;
    else o[argv[i].slice(2)] = argv[++i];
  }
  return o;
}
export async function ask(question) {
  if (!process.stdin.isTTY) throw new Error(`Missing answer: ${question}`);
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const a = (await rl.question(`${question} `)).trim(); rl.close(); return a;
}
export async function choose(question, list, given) {
  const find = (v) => list.find((x) => x.id === slugify(String(v)) || slugify(x.title) === slugify(String(v)));
  if (given) { const hit = find(given); if (hit) return hit; console.log(`"${given}" is not one of these:`); }
  console.log(list.map((x, i) => `  ${i + 1}. ${x.title}`).join('\n'));
  for (;;) { const a = await ask(question); const hit = list[Number(a) - 1] || (a && find(a)); if (hit) return hit; }
}
export async function pickPlace(given) {
  const track = trackById((await choose('Which track? (number)', tracks, given.track)).id);
  if (track.course && given.after) {
    const near = track.course.items.find((x) => x.id === given.after);
    if (!near) throw new Error(`"${given.after}" is not in the course list`);
    return { track, section: near.section, after: near.id };
  }
  if (track.course) {
    let q = given.problem || given.title;
    for (;;) {
      const key = slugify(String(q || '')); const items = track.course.items;
      let hits = items.filter((x) => x.id === q || slugify(x.title) === key);
      if (!hits.length && key) hits = items.filter((x) => slugify(x.title).includes(key));
      if (hits.length === 1) return { track, section: hits[0].section, item: hits[0] };
      if (hits.length) { const item = await choose('Which question? (number)', hits.map((x) => ({ ...x, title: `${x.title} (${x.section}, ${x.id})` }))); return { track, section: item.section, item: items.find((x) => x.id === item.id) }; }
      if (q) console.log('That question is not in the course list.');
      q = await ask('Question name or id?');
    }
  }
  return { track, section: (await choose('Which section? (number)', track.sections, given.section)).id };
}
