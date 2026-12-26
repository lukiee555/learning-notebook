# Notebook

One place for the user's notes on every learning track of Life OS, published as a static site. `README.md` has the steps to add a note and the note format: follow it.

- **One idea, one place.** Before adding, search `notes/` for the idea. Extend the note that has it, or link to it. Run `npm run check` after.
- **To add anything the user learnt, use the `add-note` skill** (`.claude/skills/add-note/SKILL.md`), also when they only drop a link or say what they studied.
- Pictures come only from `npm run sheet`, never drawn another way. All of them have a sheet file, so change the JSON and draw again.
- Never edit `docs/`: the build writes it. Never edit `notes/.history.json` or the dates in a note by hand.
- The site is public: no personal details, Life OS data, private paths, course PDFs or paid material copied word for word.
- Tracks and sections (`tracks.json`) follow the Life OS learning tracks. When the study plan changes there, change them here. The DSA list (`data/dsa-course.json`) holds only titles, in the user's own study order, and DSA notes stand in that order: `problem:` names the question, `also:` more questions the same note answers, `after:` places an extra question that is not in the list.
- Public repository `lukiee555/learning-notebook`; GitHub Pages serves `docs/` on `main` at https://lukiee555.github.io/learning-notebook/. Commit and push only when the user asks. The git name and email are set for this repository only.
- Code: `scripts/lib.mjs` reads and checks notes, `scripts/build.mjs` writes the site, `theme/` holds its look, which follows Life OS and Trading OS (same colours, serif headings, cards; no handwriting fonts). Track colours are in `tracks.json`. No framework. Links stay relative, so the site works under any address.
