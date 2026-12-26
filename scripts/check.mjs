// Finds mistakes and repeats before you publish. Repeats are only a hint.
import { loadNotes, problems, repeats, printRepeats } from './lib.mjs';
const notes = loadNotes(); const errors = problems(notes); const same = repeats(notes);
console.log(errors.length ? `Fix first:\n  ${errors.join('\n  ')}` : `${notes.length} notes are fine.`);
if (same.length) { console.log(`\n${same.length} points look repeated. Keep each in one note and link to it:`); printRepeats(same); }
process.exit(errors.length ? 1 : 0);
