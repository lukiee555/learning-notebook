---
title: RADIO Framework
summary: Requirements → Architecture → Data model → Interfaces → Optimizations. A checklist for frontend design interviews, not a rigid waterfall: revisit earlier decisions when constraints change.
tags: R ~10%, A ~20%, D ~10%, I ~20%, O ~40%
order: 1
added: 2026-10-09
updated: 2026-10-09
---

## Visual

![RADIO framework: five phases with suggested time share - Requirements 10%, Architecture 20%, Data model 10%, Interface/API 20%, Optimizations and deep dive 40%. Below, a news feed example: client architecture of View (feed list page, post detail page, post composer) over Store over Data access over Server; a data model with Post, Feed, User, NewPost and ephemeral UI data; a GET /feed?size=10&cursor= interface with paginated response; and product-relevant deep dives for feed scale, data access and frontend quality.](images/radio-framework-news-feed-example.webp "RADIO phases and time split, applied to a news feed.")

## Quick Revision

**Core idea:** cover every critical area end-to-end, then spend most of the time on the deep dives this specific product needs.

- **R (~10%)** — ask who, what, where, how well; confirm core flows, platforms, constraints and out-of-scope features.
- **A (~20%)** — draw client-side boxes and data flow: View ↔ store ↔ data access ↔ server (black box).
- **D (~10%)** — entities, fields and owners; separate server data, persisted user input and ephemeral UI state.
- **I (~20%)** — API purpose, method/event, params, response, errors; plus client component communication.
- **O (~40%)** — deep-dive only into bottlenecks relevant to the product: rendering, network, UX, a11y, security.
- **Iterate** — revisit A/D/I as constraints appear; narrate why each decision meets a requirement.
- **Prioritize** — finish an end-to-end MVP before advanced features; skip backend internals and tool debates.

## Key ideas

News feed used as the running example.

| Phase | Question to answer | Whiteboard | News feed example |
|---|---|---|---|
| **R**equirements | What exactly are we building? | Users, P0 flows, non-functional targets, exclusions | Read feed, create post, like; responsive; long lists; comments out of scope |
| **A**rchitecture | What are the major client modules? | View, shared state, data access, server boundary | `FeedPage → FeedList → FeedPost`, `PostComposer`, store → API client |
| **D**ata model | Which data exists and who owns it? | Entities, types, origin, lifetime | `Post`, `Feed{postIds, cursor}`, `User`, `Draft` |
| **I**nterfaces | How do boxes exchange data/actions? | Endpoints, request/response, events, props, errors | `GET /feed?cursor=…&size=10`, `POST /posts`, `onLike(postId)` |
| **O**ptimizations | What breaks at scale or on bad networks? | Product-specific bottlenecks, mitigations, trade-offs | Cursor pagination, virtualization, lazy media, retries, keyboard access, XSS defense |

### R — ask these first

- **Users/platforms:** who uses it, desktop/mobile, offline, SEO needed?
- **Functional:** the 2–4 flows that define success; what is explicitly excluded.
- **Non-functional:** latency, list size, network conditions, security and accessibility constraints.
- **Scope:** separate MVP from optional; repeat assumptions aloud and get agreement.

### A — client-centric diagram

```
User → Feed UI / Composer
            ↕ props, callbacks, actions
      Shared Store / Server Cache
            ↕ queries, mutations
       Data Access Layer
            ↕ HTTP / SSE / WebSocket
         Backend API (black box)
```

- **View** renders and captures interactions; **store** owns cross-view state; **data access** encapsulates fetching, caching and errors.
- Keep a modal's open state local; share post data only when multiple views need it. Don't add layers that solve no real problem.
- For each box, state its responsibility, the data it owns and the direction of flow.

### D — model frontend state, not the whole database

| Data | Origin | Owner / lifetime |
|---|---|---|
| `Post`, `User`, `Feed.cursor` | Server | Query cache or shared model; refetch/revalidate |
| New post content and upload | User input | Composer draft; persisted on submit |
| Open menu, focused item, validation error | Client | Local ephemeral component state |

Use stable IDs; consider normalized `postsById` + ordered `postIds` when several views update the same entity. One source of truth per value.

### I — contracts on both sides

```
GET /feed?size=10&cursor=abc
200 OK
{
  "results": [{ "id": "p1", "author": { "id": "u1", "name": "Sam" }, "content": "Hello" }],
  "pagination": { "nextCursor": "def", "hasMore": true }
}
```

- **States:** loading/empty/error, retryability, pagination end, duplicate-page merging.
- **Within UI:** props + callbacks down the tree, store actions for shared state, event bus only when loose coupling is justified.
- **Across network:** HTTP for fetch/mutations; SSE for one-way push; WebSocket for bidirectional real time; GraphQL when flexible nested data is a real requirement.

### O — pick relevant deep dives

| Area | News feed deep dive |
|---|---|
| Performance | Cursor pagination, virtualization, lazy media, stable keys, preserved scroll position, fewer layout shifts |
| Network | Request dedup, cancel obsolete fetches, cache + revalidate, bounded retry/backoff, cautious next-page prefetch |
| Accessibility | Semantic articles/buttons, keyboard controls, focus retention on updates, alternatives to endless scroll, useful live announcements |
| Security | Render user content as text, sanitize allowed HTML, CSRF protection for cookie auth, server-side authorization, upload validation |

**Rule:** spend ~40% on O, but only on concerns that matter for this product. Framework, CSS-library and build-tool debates are distractions.

## Active recall

### Q: What does RADIO stand for, and what's the rough time split?

Requirements ~10%, Architecture ~20%, Data model ~10%, Interfaces ~20%, Optimizations ~40%.

### Q: What are the three client layers in the A step?

View (renders, captures input) → store/model (shared state) → data access (fetching, caching, errors). The server is a black box.

### Q: Which three kinds of data should the D step separate?

Server data (cache/refetch), user input persisted on submit (drafts), and ephemeral UI state kept local (open menu, focus, validation).

### Q: When do you pick SSE vs WebSocket?

SSE for one-way server push (simpler, auto-reconnect over HTTP); WebSocket when the client must also send in real time.

### Q: Why spend the most time on O, and how do you choose what to cover?

It shows depth. Pick 1–2 bottlenecks that follow from the requirements (e.g. long list → virtualization) and justify each trade-off, rather than listing every optimization.

## Trade-offs

| Choice | Benefit | Cost / risk |
|---|---|---|
| Local state vs shared store | Simple ownership vs easy cross-view sharing | Prop drilling vs global coupling/complexity |
| Nested vs normalized entities | Easy rendering vs consistent cross-view updates | Duplicated data vs lookup/selector overhead |
| Cache-first vs network-first | Fast/offline reads vs fresh reads | Stale results vs latency/connectivity dependence |

## Failure modes

- **Assumed feature scope:** ask for P0 use cases and exclusions before drawing.
- **Backend architecture eats the interview:** return to browser components and the API boundary.
- **Boxes with no clear responsibility:** label owner, input, output and data flow.
- **Everything in the global store:** keep ephemeral UI state local; share only what is shared.
- **Copies of the same post diverge:** stable IDs and one source of truth / normalized cache.
- **Old response overwrites a newer search:** abort or ignore stale requests by request identity.
- **Unsafe user HTML reaches the DOM:** escape text, sanitize allowed markup, validate on the server.
- **Generic optimization laundry list:** choose 1–2 bottlenecks from the requirements and justify them.
- **Lost track after an interruption:** keep RADIO visible and resume the uncovered phases.

## Interview practice

Reported questions, most recent first. Answer aloud with RADIO, then reveal.

### Q: Design a dropdown (Jio Hotstar, 2025–26)

**R** single/multi select, keyboard, async options? **A** trigger + listbox + controller. **D** selection, open, active index. **I** `value / options / onChange`. **O** focus management, ARIA, long-list rendering.

### Q: Design autocomplete (UiPath)

**R** server search and result selection. **A** input → suggestions → search client/cache. **D** query, results, active option. **I** `search(q, cursor)` + `onSelect`. **O** debounce, stale-response cancellation, caching, keyboard/ARIA.

### Q: Design a content-publishing platform (Okta, 2025)

**R** admins publish Markdown, readers browse. **A** editor/read views + content API. **D** article, role, metadata. **I** list/read/publish contracts. **O** SSR/SSG, CDN, SEO, authz, safe Markdown rendering.

### Q: Design a Netflix-like app (Microsoft)

**R** playback, catalog, devices. **A** player + catalog UI + playback data layer. **D** video, progress, player state. **I** metadata/manifest/progress APIs. **O** buffering, adaptive media, captions, accessibility.

### Q: Design a grocery listing with favorites

**R** browse, details, favorite. **A** listing + detail + favorites store. **D** product, favorite, filter. **I** list/detail/toggle favorite. **O** pagination, image performance, caching, accessible controls.

### Q: Design a live signup counter

**R** freshness and accuracy. **A** count view + subscription client. **D** count, timestamp, connection status. **I** SSE (WebSocket only if bidirectional). **O** reconnect, throttled rendering, stale indicator.

### Q: Design a news feed

**R** read/create/react, ranking out of scope. **A** feed/composer/store/data access. **D** Post, Feed, User, Draft. **I** paginated GET + POST + reaction mutation. **O** cursor pagination, virtualization, optimistic updates, a11y/security.

### Remember

Client-side only: treat the server as a black box. Cover R→I quickly as an MVP, then spend the most time on the product-specific O.
