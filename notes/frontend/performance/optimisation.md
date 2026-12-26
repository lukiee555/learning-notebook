---
title: Optimisation
summary: The ten optimisations behind a fast, smooth photo-sharing feed - the "O" in RADIO, worked through on an Instagram-like app.
tags: Trigger: Observer, Data: Cursor, DOM: Virtualization, UX: Optimistic UI
order: 1
added: 2026-10-09
updated: 2026-10-09
---

## Visual

![Front-end optimisation cheat sheet for an Instagram-like photo feed. Nine panels, each with benefits, trade-offs and a code snippet: 1 SSR, 2 lazy loading, 3 infinite scroll with Intersection Observer, 4 virtualization, 5 code splitting, 6 loading shimmers, 7 preserve feed state, 8 Web Workers, 9 optimistic updates. Footer shows the combined feed flow, key metrics (LCP, INP, CLS, bundle size, API latency, memory, dropped frames) and quick interview reminders.](images/optimisation-cheat-sheet.webp "Nine optimisations with benefits, trade-offs, code, the combined feed flow and key metrics.")

## Quick Revision

**Core idea:** measure first (LCP, INP, CLS), then pick the optimisation that fixes the bottleneck. Observer decides *when* to fetch, cursor decides *which* posts, virtualization decides *how many* are mounted.

- **SSR** — initial HTML from the server for faster first paint and public-page SEO; costs server time and hydration.
- **Lazy loading + code splitting** — defer offscreen media and rarely used JS; never lazy-load the LCP image.
- **Infinite scroll + Intersection Observer** — a bottom sentinel entering the viewport triggers the next page.
- **Cursor pagination** — seek after a stable `(createdAt, id)` instead of shifting offsets.
- **Virtualization** — mount only visible posts plus overscan; fetched data ≠ mounted DOM.
- **Skeletons + preserved state** — reserve media dimensions; restore cached pages and scroll anchor on back.
- **Web Workers + optimistic UI** — move heavy CPU work off the main thread; show likes instantly, then reconcile or roll back.

## Key ideas

### Context: feed requirements and metrics

- **Functional:** feed listing, pagination, images/videos, likes/comments, post creation, back navigation.
- **Non-functional:** smooth scrolling, low bandwidth, responsive interaction, accessibility, security, public-page SEO, offline tolerance.
- **Measure:** LCP (initial content), INP (interaction), CLS (layout stability), long tasks, memory, API latency, dropped frames.

### Where each optimisation lives

```
FeedPage
├── FeedHeader / Stories
├── FeedList (virtualizer)
│   ├── PostCard
│   │   ├── UserDetails
│   │   ├── PostMedia (responsive, lazy)
│   │   ├── Reactions (optimistic)
│   │   └── Comments
│   ├── PostSkeleton
│   └── LoadMoreSentinel (Intersection Observer)
└── Feed hooks / Query cache
    ├── Pages + cursors + dedup
    └── Visible post ID + scroll offset
```

| Entity | Fields |
|---|---|
| `Post` | `id, userId, caption, createdAt, mediaIds[]` |
| `Media` | `id, type, url, width, height` (dimensions reserve layout) |
| `FeedPage` | `posts[], nextCursor, hasNextPage` |
| `FeedState` | cached pages, filters, visible post ID, offset within post |

```
GET    /feed?limit=10&cursor=opaque-token
PUT    /posts/100/like
DELETE /posts/100/like
POST   /posts/100/comments

{ "posts": [...], "nextCursor": "opaque-token", "hasNextPage": true }
```

### 1. Infinite scroll + Intersection Observer — when to fetch

![Flow: feed viewport scrolls near bottom, Intersection Observer fires, GET /feed?cursor=abc&limit=10, backend runs a keyset query, client appends posts and saves nextCursor. Observer decides when to fetch; cursor decides which posts come next.](images/infinite-scroll-cursor-pagination.webp "Observer decides WHEN, cursor decides WHICH.")

- **Target:** an invisible sentinel after the last loaded post; **root** is the viewport (`null`) or the scroll container.
- **`rootMargin: "300px"`:** grows the observed area so the next page is prefetched before the user hits the bottom.
- **`threshold: 0`:** fires on crossing into view; check `entry.isIntersecting`.
- **Guard:** skip if already fetching or `!hasNextPage`; disconnect on cleanup. Cheaper than polling scroll position.
- **Fallback:** keep a Load More button for accessibility and error retry.

```
const sentinelRef = useRef(null);
useEffect(() => {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) fetchNextPage();
  }, { root: null, rootMargin: "300px", threshold: 0 });
  const node = sentinelRef.current;
  if (node) observer.observe(node);
  return () => observer.disconnect();
}, [hasNextPage, isFetchingNextPage, fetchNextPage]);
// <div ref={sentinelRef} />
```

### 2. Cursor pagination — which posts to fetch

![Cursor vs offset: after page 1 (100 to 96), a new post 101 is inserted. Offset page 2 returns 96 to 92, duplicating 96. Cursor page 2 after post 96 returns 95 to 91. Production cursors use created_at plus id with a deterministic ORDER BY and matching index; re-ranking may still need a feed snapshot.](images/cursor-vs-offset.webp "A top insert shifts offsets and duplicates post 96; a cursor continues cleanly.")

```
SELECT id, caption, created_at
FROM posts
WHERE created_at < :cursorTime
   OR (created_at = :cursorTime AND id < :cursorId)
ORDER BY created_at DESC, id DESC
LIMIT 11; -- 10 posts + 1 to know hasNextPage
```

- **Tie-breaker:** `id` makes the order unique when timestamps collide.
- **Index:** `(created_at DESC, id DESC)`; encode the cursor as an opaque token and validate it server-side.
- **Limit:** cursors aren't snapshots; re-ranking or deletes can still shift results. Use a feed-session/snapshot cursor when consistency matters.

### 3. Virtualization + lazy loading — how much to render and download

- **Virtualization:** render the visible window plus overscan. It shrinks the DOM, not the data fetched; infinite scroll alone can leave 10,000 posts mounted.
- **Dynamic heights:** reserve aspect ratios and measure rows; keep focus and scroll anchors stable.
- **Lazy media:** download offscreen images only near the viewport; load the above-the-fold (LCP) image eagerly with high priority.

### 4. Rendering and loading

- **SSR:** server renders the initial feed, then hydrates controls. Best for SEO-sensitive public profiles; personalized feeds may justify CSR or hybrid.
- **Code splitting:** `React.lazy(() => import("./ImageEditor"))` + `Suspense` for heavy, rarely used features. Over-splitting creates request waterfalls.
- **Skeletons:** stable dimensions, accessible loading status, reduced-motion support. They improve *perceived* speed, not network speed.

### 5. State and interaction

- **Preserve feed state:** cache pages and cursors; save visible post ID + offset; restore after layout. Scope caches per user.
- **Web Workers:** run image filters off the main thread via `postMessage`; no DOM access; use transferables/OffscreenCanvas.
- **Optimistic updates:** flip the like immediately, send the request, roll back on failure. Handle rapid taps, request ordering and idempotency.

```
async function handleLike(postId) {
  const previous = isLiked;
  setIsLiked(!previous);
  try {
    await updateLikeOnServer(postId, !previous);
  } catch {
    setIsLiked(previous);
    showError("Could not update like");
  }
}
```

### Cross-cutting checklist

- **Network:** responsive `srcset`, WebP/AVIF, CDN + cache headers, request dedup, prefetch margin, image priority.
- **Accessibility:** semantic feed, alt text, keyboard-accessible Like/Load More, focus management under virtualization, status announcements.
- **Security:** authorize every feed/media request, rate-limit pagination, validate cursor/limit, protect private media, sanitize captions.

## Active recall

### Q: Why combine timestamp and ID in a cursor?

Timestamps can tie; the ID makes the sort order unique and deterministic so no post is skipped or repeated.

### Q: Does virtualization reduce the number of posts fetched?

No. It limits mounted DOM nodes. Fetching is controlled by infinite scroll and pagination.

### Q: What do `rootMargin` and `threshold` do for the sentinel?

`rootMargin: 300px` prefetches before the bottom is reached; `threshold: 0` fires as soon as the sentinel crosses into the observed area.

### Q: When should you NOT lazy-load an image?

When it is above the fold / the likely LCP element - load it eagerly with high priority.

### Q: When is a Web Worker the right tool?

CPU-heavy work like image filters that would block input. Not for ordinary fetch calls.

## Trade-offs

| Choice | Benefit | Cost / risk |
|---|---|---|
| SSR vs CSR | Early HTML, public SEO | Server cost, hydration |
| Lazy vs eager media | Less bandwidth | Late media; LCP risk |
| Infinite scroll vs Load More | Continuous browsing | Accessibility/navigation complexity |
| Cursor vs offset | Stable continuation on inserts; efficient seek | No page jumps; complex cursors |
| Virtualization vs full DOM | Less DOM and memory | Dynamic height/focus complexity |
| Code splitting vs one bundle | Smaller startup JS | Loading waterfalls |
| Skeleton vs spinner | Perceived progress, reserved layout | More UI work |
| Preserve vs reset feed | Fast back navigation | Memory, stale cache |
| Worker vs main thread | Responsive UI under CPU load | Startup/message overhead |
| Optimistic vs confirmed update | Instant response | Rollback and race conditions |

## Failure modes

- **Duplicate next-page calls:** in-flight guard, query dedup, observer cleanup.
- **Duplicate/skipped posts after inserts:** stable composite cursor, not offsets.
- **Missing posts after re-ranking:** feed session/snapshot or refresh.
- **Endless fetching:** respect `hasNextPage`; handle empty/error states with a retry button.
- **Scroll jank from thousands of nodes:** virtualization with overscan.
- **Images jump while loading:** reserve aspect ratios/dimensions.
- **Feed resets on back:** cache pages; restore anchor + offset after layout.
- **Focus lost in a virtualized list:** keep the focused item mounted or restore focus.
- **Private posts visible after account switch:** user-scoped cache + server authorization.

## Interview practice

Representative questions; answer aloud, then reveal. For the full feed design, see [RADIO](../interview-method/radio-framework.md#interview-practice).

### Q: Design infinite scrolling without duplicate requests.

Bottom sentinel + Intersection Observer with `rootMargin`; guard on in-flight and `hasNextPage`; dedup in the query cache; disconnect on cleanup; Load More/retry fallback.

### Q: Offset or cursor pagination for a changing feed?

Cursor/keyset: stable continuation and indexed range scans. Offset only when users need direct page jumps.

### Q: How do you render 10,000 posts smoothly?

Virtualize the visible window with overscan, measure dynamic heights, reserve media dimensions, keep focus stable.

### Q: How do you restore the feed after back navigation?

Keep pages and cursors in cache; save visible post ID + offset; restore after layout settles.

### Q: SSR or CSR for a social app?

SSR for public, SEO-sensitive pages; personalized feeds weigh hydration and caching cost, often hybrid.

### Q: How do you implement optimistic likes?

Update locally, send the mutation, roll back/reconcile on error; handle rapid taps, ordering and idempotent endpoints (`PUT`/`DELETE`).

### Q: How do you improve LCP, CLS and INP?

LCP: prioritize the hero image, SSR. CLS: reserve dimensions, skeletons. INP: less main-thread work - code splitting, workers.

### Q: What are the accessibility risks of virtualization?

Focused elements get unmounted and reading order breaks; keep focus mounted, use proper feed semantics, offer Load More.

### Remember

Trigger: Observer · Data: Cursor · DOM: Virtualization · UX: Optimistic UI. Measure before optimising.
