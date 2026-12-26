---
title: PostgreSQL Indexing and Query Plans
summary: What is special in PostgreSQL: its index types, how to read a plan, and the schema details that matter.
tags: GIN / GiST / BRIN, EXPLAIN, Constraints, Statistics
order: 2
added: 2026-10-19
updated: 2026-10-19
---

![Social-platform schema, index selection, composite-index rules, query plans, query shaping, and denormalized read models.](images/postgresql-data-model-indexing-and-query-tuning.webp "PostgreSQL data modeling, indexing, and query tuning")

## Quick Revision

- B-tree by default; GIN for JSONB, arrays and full-text; GiST for geo and ranges; BRIN for huge time-ordered tables.
- Find the slow endpoint, read `EXPLAIN (ANALYZE, BUFFERS)`, change one thing, measure again.
- Derived counters and views are rebuildable copies, not the truth.

## Schema and invariants

```
users(id PK, email UNIQUE NOT NULL, name, created_at TIMESTAMPTZ)
posts(id PK, user_id FK→users, body CHECK(length>0), created_at)
comments(id PK, post_id FK→posts, user_id FK→users, body, created_at)
follows(follower_id, followee_id, PK(both), CHECK(follower_id <> followee_id))
likes(user_id, target_type CHECK IN('post','comment'), target_id, PK(all three))
dm_threads(id PK) · dm_participants(thread_id, user_id, PK(both))
```

- `TIMESTAMPTZ` for real instants; surrogate IDs when natural keys are big/mutable/sensitive, but keep natural uniqueness.

## Index types

| Type | Best fit | Caveat |
|---|---|---|
| B-tree | Equality, range, order, MIN/MAX | Default; weak for containment/text |
| Hash | Equality only | B-tree usually more versatile |
| GIN | Arrays, JSONB containment, full-text | Large, costly writes |
| GiST | Geo, ranges, nearest-neighbor | Operator-class specific |
| SP-GiST | Tries, quadtrees | Specialized |
| BRIN | Huge tables ordered on disk (time) | Tiny but low precision; useless for random data |

```
CREATE INDEX ON posts(created_at DESC) WHERE deleted_at IS NULL;
CREATE INDEX ON posts USING GIN (to_tsvector('english', body));
CREATE INDEX ON events USING BRIN (created_at);
CREATE INDEX ON posts(user_id, created_at DESC) INCLUDE (body);
```

## Query-plan workflow

1. Find the slow endpoint and its exact SQL.
2. Capture latency, rows returned/scanned, CPU, I/O, concurrency.
3. `EXPLAIN`, then `EXPLAIN (ANALYZE, BUFFERS)` safely.
4. Look for big seq scans, estimate/actual mismatch, nested loops on large inputs, costly sorts/hashes, heap fetches, per-row queries, disk reads.
5. Change one thing: query, index, stats, schema, or precompute.
6. Re-measure the whole endpoint.

- Filter early; short transactions; prepared statements and batching.

## Failure modes

- **Stale statistics:** bad estimates → `ANALYZE`, tune thresholds.
- **Unbounded query:** memory/temp spikes → limits, timeouts, pagination.

## Interview practice

### Q: Why can an index-only scan still hit the heap?

Visibility must be checked unless the visibility map marks the page all-visible - vacuum health matters.

### Q: When add a search engine?

Start with GIN full-text; move to Elasticsearch/OpenSearch via CDC/outbox for relevance, analyzers, facets, scale. PG stays authoritative.
