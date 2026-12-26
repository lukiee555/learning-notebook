# Revision pictures

One JSON file makes one picture: `sheets/<track>/<section>/<name>.json` becomes `notes/<track>/<section>/images/<name>.webp`. Run `npm run sheet`. Fonts, colours, borders, spacing and size are fixed in `scripts/sheet.mjs`, so every picture matches. To change them all at once, edit it there and run `npm run sheet -- --all`. `sheetStyle` in `tracks.json` can be `clean` or `handwritten`.

```json
{
  "title": "Topic", "subtitle": "One line", "aside": "The one thing to remember", "icon": "db",
  "steps": ["First", "Then", "Last"],
  "panels": [ { "title": "Panel", "span": 4, "blocks": [ { "points": ["..."] } ] } ],
  "rule": { "title": "How to decide", "steps": [["If this?", "Do that"]], "inOrder": false }
}
```

- `title` and `panels` are required. Panels sit on a grid of 12: spans in one row must add up to 12, such as 4+4+4 or 5+4+3.
- `steps` is a strip of steps under the title. `rule` is the strip at the bottom; `"inOrder": true` draws arrows between its boxes.
- `"tall": true` allows a taller sheet, for a full design with a lot to show.
- Text can have `**bold**` and `` `code` ``.
- Colours (`tone`): blue, green, orange, purple, red, yellow, teal. Green is good or chosen, red is a problem, yellow is a warning.
- Icons: user, db, server, cloud, browser, phone, queue, doc, search, lock, clock, bolt, gear, brain, tool, star.

## Blocks

Any block can have a `title`, and a `tone`, which puts it in a coloured box.

| Block | Example |
|---|---|
| Bullets, ticks, crosses, numbers | `{"points": ["a", "b"]}`, `checks`, `crosses`, `numbered` |
| Text, code | `{"text": "..."}`, `{"code": "line 1\nline 2"}` |
| Table, first row is the heading | `{"table": [["Choice", "Cost"], ["Cache", "Stale data"]]}` |
| Boxes joined by arrows | `{"flow": ["Client", {"t": "API", "s": "small text", "icon": "server", "tone": "green", "by": "HTTP"}]}`, add `"down": true` for top to bottom |
| Side by side | `{"cols": [[blocks], [blocks]]}` |
| Any diagram: `at` is column, row; `w` is width in columns | `{"graph": {"nodes": {"a": {"t": "API", "at": [1, 1]}, "b": {"t": "DB", "at": [3, 1], "icon": "db"}}, "edges": [["a", "b", "reads", "dashed"]]}}`. The label can be `""`. Kinds: `dashed`, `line` (no arrowhead). `"round": true` draws circles, for trees and graphs |
| Who calls whom, in order | `{"sequence": {"actors": ["Client", "API"], "messages": [["Client", "API", "GET /x"], ["API", "Client", "200", "dashed"]]}}` |
| Array with pointers | `{"array": {"label": "nums", "cells": ["2", "7"], "marks": {"0": "green"}, "pointers": {"0": "left"}}}` |
| Bars to compare | `{"bars": [["Node A", 55, "55% of keys", "red"]]}`: label, width out of 100, words at the end, colour |
| Hash ring | `{"ring": {"text": "clockwise", "nodes": [{"t": "A", "deg": 0}], "keys": [{"t": "K1", "deg": 40}]}}`: `deg` is clockwise from the top, `"gone": true` crosses a node out |
| A special drawing | `{"svg": "<svg viewBox='0 0 200 100'>...</svg>"}` |

The maker picks the largest writing that fits, and a crowded sheet grows taller. It refuses a diagram where an arrow or its label runs over another box: move the boxes. If it says there is too much, shorten the text or split it into two sheets. If it names panels with a lot of empty space, give them less span or more content.
