# Learning Notebook

Notes for every learning track in one place, with revision. Notes are plain Markdown files. A small script turns them into a website in `docs/` that GitHub Pages can serve as it is.

## Add what you learnt

### With Claude (easiest)

Open this folder in Claude Code and type `/add-note` with whatever you have:

```
/add-note backend https://example.com/article-about-kafka
/add-note system-design  (then paste the text)
/add-note dsa 3 Sum, I used two pointers after sorting
/add-note inbox/my-chat.zip
```

Claude reads the source, finds the right section, leaves out what another note already says, writes the note, draws the revision picture and checks everything. The steps it follows are in `.claude/skills/add-note/SKILL.md`: change them there if you want notes made differently.

### Other ways

| You have | Do this |
|---|---|
| A long learning chat in ChatGPT or Claude | Paste `prompts/make-note.md` at the end of it. Put the zip in `inbox/`, then `/add-note inbox/<file>`, or `npm run add` to file it without Claude |
| A PDF, screenshots or a photo of handwritten notes | Give the file to `/add-note` |
| A video | Paste its transcript, or your own points, after `/add-note` |
| A few words right after studying | `/add-note <track>` and say them, however rough |
| Time to write it yourself | `npm run new`, then write in the file it makes. Teaching it in your own words helps most |
| Something small to add | Open the note in `notes/` and type |

### See it, then publish

1. `npm start`, then open http://127.0.0.1:4180. The page refreshes as you save.
2. `npm run check` finds broken links and pictures, and points another note already makes. `npm run code` compiles the Java and Python in DSA notes.
3. `npm run build`, commit, push. GitHub Pages updates by itself.

First time on a new computer: `npm install`. Pictures also need Google Chrome.

## Pictures

All new pictures come from one maker, so they always match: `sheets/` holds what each one says, `npm run sheet` draws it. See `sheets/README.md`.

## How a note is written

Notes live in `notes/<track>/<section>/<name>.md`, with pictures in the `images/` folder next to them.

```markdown
---
title: Read Replicas
summary: One line that says what the note is about.
tags: Lag, Failover
---

## Quick Revision

- 5 to 7 short points. Revision shows these first.

## Any other heading

![What the picture shows](images/read-replicas.webp "Caption")

See also [Cache Failures](../caching/cache-failures.md).

### Q: A question to test yourself?

The answer. It stays hidden until you open it.
```

- Dates fill in by themselves. A new note gets today's date. A note that grows by 15 words or more counts as added to today.
- A `java` block directly followed by a `python` block becomes two tabs.
- DSA notes also have `problem: DSA-03-03-10`, which links them to the question in the course list. `npm run new` fills it in.
  - DSA notes always follow the study order in `data/dsa-course.json`, on the track page, in the side menu and with Previous and Next. Nothing to number.
  - A question that is not in the course list gets `after: DSA-12-03-03` instead. It then stands right behind that question, marked Extra: `npm run new -- --track dsa --title "Car Fleet" --after DSA-12-03-03`.
  - `also: DSA-03-03-05, DSA-03-03-06` is for one note that answers more than one question of the list.
- `link: https://...` adds a link to the source, or to the question for DSA.

## One idea, one place

Each idea is explained in one note only. Other notes link to it. `npm run check` and `npm run add` show points that look repeated.

## Revision

Every track has a revision page with the last 7 days of additions. The 7 days end on the day you last added something to that track, so a break never leaves the page empty. "Quiz me" asks the questions from those notes in random order.

## Tracks and sections

They are listed in `tracks.json`. To add a track or a section, add it there. The DSA list is in `data/dsa-course.json`.

## Turn on GitHub Pages

In the repository: Settings, Pages, "Deploy from a branch", branch `main`, folder `/docs`.
