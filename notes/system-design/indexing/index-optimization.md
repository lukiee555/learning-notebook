---
title: Index Optimization Patterns
summary: Design indexes from real query shapes - composite, covering, partial, expression - then prove them with the plan.
tags: Composite order, Covering, Partial, Expression, Cursor pagination
order: 3
added: 2026-10-11
updated: 2026-10-11
---

![Query-first index design, composite key ordering, separate versus composite versus covering indexes, partial and expression indexes, and plan verification.](images/composite-covering-index-patterns.webp "Composite and covering index patterns")

## Quick Revision

- Start from the query: filters, joins, ranges, sort, returned columns, limit, match count, frequency.
- Composite order: **equality → range/order → extra filters → payload**.
- Covering (`INCLUDE`) can skip table fetches; MVCC may still visit the heap.
- Partial index for a small hot subset; expression index for `lower(email)`.
- Keep keys narrow; use cursor pagination, not large `OFFSET`.
- Build big indexes online and watch replicas.

## Patterns

```
-- feed: tenant, newest first, cursor
CREATE INDEX idx_posts_tenant_time
  ON posts (tenant_id, created_at DESC)
  INCLUDE (post_id, status, total);

-- login lookup, unique
CREATE UNIQUE INDEX idx_users_email ON users(email);

-- comments on a post, oldest first
CREATE INDEX idx_comments_post_created ON comments(post_id, created_at ASC);
```

- **Composite:** `(user_id, created_at DESC)` serves `WHERE user_id = ? ORDER BY created_at DESC`. "Leftmost prefix" is a heuristic; some engines skip-scan, but match the recurring query.
- **Separate vs composite:** `INDEX(A)` + `INDEX(B)` means bitmap intersect and lost order but reusable for A-only/B-only; `INDEX(A,B)` wins for frequent `A AND B`.
- **Covering:** payload columns avoid random row fetches; cost: bigger index, heavier writes, cache pressure. Check `Heap Fetches`.
- **Partial:** `ON jobs(created_at) WHERE status = 'PENDING'`. Query predicate must imply the index predicate.
- **Expression:** `ON users(lower(email))` for `WHERE lower(email) = ?`; collation and casts must match.
- **Narrow keys:** more entries per page, higher fan-out, less WAL, cheaper secondaries.
- **Pagination:** `WHERE (created_at, id) < (?, ?) ORDER BY created_at DESC, id DESC LIMIT 50` with a matching index; `id` breaks ties.
- **Health:** monitor usage, size, bloat, page splits, cache hit, WAL, estimate accuracy, unused/redundant indexes. Rebuild on evidence.
- **Safe build:** estimate size/temp disk, online/concurrent build, know lock phases, throttle, watch replica lag, validate plan, drop redundant indexes later.
- `(a, b, c)` serves `a`, `(a, b)`, `(a, b, c)` - usually not `b` alone.

Basics: [How Indexes Work](db-indexing.md). Schema context: [Schema Design](../data-modeling/schema-design.md).

`user_id` narrows by equality, `created_at` is pre-sorted inside it, so PostgreSQL stops after 20 entries.

## Trade-offs

| Choice | Benefit | Cost / risk |
|---|---|---|
| Separate single-column indexes | Flexible; optimizer may combine | Multiple scans, set ops, lost order |
| Composite index | One traversal for a recurring multi-column query | Order-sensitive; less reusable |
| Narrow index | Fan-out, cache locality, cheap writes | Extra fetches for other columns |
| Covering index | May skip heap fetches | Larger, heavier writes; MVCC heap checks |
| Full index | Handles every row | Wasteful for a small queried subset |
| Partial index | Small and cheap for a hot subset | Query must imply the predicate |
| Online/concurrent build | Less blocking | Slower, more I/O, extra phases |

## Failure modes

- **Composite ignored:** leading order doesn't match → equality first, then range/order.
- **Function-wrapped predicate:** index on `email`, query on `lower(email)` → expression index or normalize.
- **Boolean/status index useless:** low selectivity → partial index or combine with a selective key.
- **Index-only scan still hits heap:** visibility unknown → healthy vacuum, slow-changing tables.
- **Covering index too big:** include only narrow, frequently returned columns.
- **Later pages slower:** `OFFSET` scans and discards → keyset pagination.

## Interview practice

### Q: Zomato: separate indexes on A and B - how does `WHERE A=10 AND B=20` run? Is `(A,B)` better?

Optimizer uses the more selective index and filters, or intersects two bitmaps before fetching. `(A,B)` seeks directly to the contiguous range and keeps order - usually better for a frequent combined predicate; separate indexes serve A-only/B-only queries. Compare plans.

### Q: Design an index for a per-user feed with cursor pagination.

`(user_id, created_at DESC, post_id DESC)`; include narrow output columns only if index-only scans matter. `post_id` makes pagination deterministic.

### Q: Roll out a new index on a billion-row table.

Estimate disk/WAL headroom, online/concurrent build, watch locks, I/O, CPU, write latency, replicas, temp space; validate the plan; enable gradually; drop redundant indexes after observing.

### Q: Why not index every column?

Each index costs storage and write maintenance, plus planning choices, cache pressure, WAL, and backup size. Index only real query value.
