# Make a note from this chat

Turn what we covered in this chat into one revision note. Keep it short, correct and complete. Use only what we discussed or shared here, and tell me separately if you think something important is missing.

## What to give me

One zip file with `notes.md`, plus an `images/` folder only if I shared screenshots worth keeping.

`notes.md` starts with this block:

```
---
title: Topic name
summary: One line that says what the note is about.
tags: Three, To, Five, Keywords
track: one of dsa, system-design, backend, frontend, lld, applied-ai
section: the section name, if I told you
---
```

Then these headings, in this order. Leave out any that do not fit the topic.

1. `## Quick Revision`: 5 to 7 bullet points I should remember. Always include this one.
2. One or more headings for the topic itself: how it works, an example, numbers, a design, deep dives.
3. `## Trade-offs`: a table with Choice, Benefit, Cost.
4. `## Failure modes`: what goes wrong, why, and the fix.
5. `## Interview practice`: each question as `### Q: The question?` with a short answer under it. Name a company or a date only if you have a real source, and link it.

**For a DSA question**, use these headings instead: Quick Revision (pattern, what to remember, cost), Problem, Approach, Dry run, Code, Mistakes to avoid, Test yourself. Under Code, give a full `java` block directly followed by a full `python` block. Write `title` exactly as the question is named in my course.

## Rules

- Short bullets and tables. No introductions, no filler, and no point said twice.
- If a point belongs to another topic, name that topic in one line instead of explaining it again.
- No numbers in headings, and no `[ ]` brackets inside a picture's description.
- Do not make any pictures. My notebook draws them, so they all match. Instead, end `notes.md` with an HTML comment (`<!-- ... -->`) that describes the 2 or 3 diagrams that would explain this best.
- For screenshots I shared: `![What it shows](images/lowercase-name.png "Short caption")`.
