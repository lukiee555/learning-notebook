// Compiles the Java and Python in every note of a track that has "languages".
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { loadNotes, trackById } from './lib.mjs';

const JAVA = { TreeNode: 'class TreeNode { int val; TreeNode left, right; TreeNode(int v) { val = v; } }', ListNode: 'class ListNode { int val; ListNode next; ListNode(int v) { val = v; } }' };
let bad = 0; let n = 0;
for (const note of loadNotes().filter((x) => trackById(x.track).languages)) {
  for (const [, lang, code] of note.body.matchAll(/^```(java|python)\n([\s\S]*?)^```/gm)) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'code-')); let r; n++;
    if (lang === 'java') {
      const extra = Object.entries(JAVA).filter(([k]) => code.includes(k) && !code.includes(`class ${k}`)).map(([, v]) => v).join('\n');
      const imports = code.includes('import java.util') ? '' : 'import java.util.*;\n';
      fs.writeFileSync(path.join(dir, 'Solution.java'), `${imports}${code}\n${extra}`);
      r = spawnSync('javac', ['-d', dir, path.join(dir, 'Solution.java')], { encoding: 'utf8' });
    } else r = spawnSync('python3', ['-c', 'import ast,sys; ast.parse(sys.stdin.read())'], { input: code, encoding: 'utf8' });
    if (r.status !== 0) { bad++; console.error(`${note.slug} (${lang}):\n${r.stderr || r.error}`); }
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
console.log(bad ? `${bad} of ${n} code blocks do not compile` : `${n} code blocks compile`); process.exit(bad ? 1 : 0);
