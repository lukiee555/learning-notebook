---
title: Query Tuning and Read Models
summary: After the plan and the indexes: fix the query shape, scale the box, and precompute only proven hot reads.
tags: N+1, Payload, Pools, Denormalization, Materialized views, CQRS
order: 2
added: 2026-10-19
updated: 2026-10-19
---

![Database-first read optimization: query plans, index selection, query-shape fixes, denormalization, materialized views, and read-model pipelines.](images/database-read-optimization-and-precomputation.webp "Database optimization and precomputed read models")

## Quick Revision

- Kill N+1, select only needed columns, cursor-paginate, bound fan-out.
- Scale up while it fits - simple, but has a ceiling and is still one node.
- Repeated joins/aggregates → denormalize or precompute; write model stays the truth.
- First read the plan ([How Indexes Work](../indexing/db-indexing.md)) and index the hot query ([Index Optimization](../indexing/index-optimization.md)).

## Query shape and hardware

- **N+1:** joins, `IN` batching, data loaders, bulk APIs.
- **Payload:** fetch only needed columns; skip blobs; no unbounded `SELECT *`.
- **Filters:** pre-filter before joining; bound response size and fan-out.
- **Pools:** don't push more active work than the DB can execute.
- **Vertical scale:** more RAM (buffer hit), NVMe (IOPS), CPU, network, tuned memory. Simple and often enough for a long time.

## Denormalization and read models

```
source:  posts(user_id, ...) + users(user_id, name, avatar, ...)
read:    post_view(post_id, user_id, user_name, user_avatar, title, created_at)
```

Fewer joins and predictable latency, paid for with duplicate data, write amplification, backfills, and temporary inconsistency.

**Precompute:** rating summaries, latest posts per user, feed candidates, dashboard aggregates, trending.

| Update via | Freshness | Strength | Cost |
|---|---|---|---|
| Same transaction | Immediate | Correct | More write work, longer locks |
| Trigger | Immediate | Centralized | Hidden coupling |
| Outbox + worker | Near real time | Reliable events | Eventual, more machinery |
| Scheduled refresh | Minutes-hours | Simple | Stale between runs |
| Recompute on read + cache | Seconds-minutes | Flexible | Invalidation, stampede |
| Full batch rebuild | High lag | Low online cost | Rebuild and backfill |

```
write service → OLTP DB → outbox/CDC → projector
  → denormalized store / search index / aggregates → read API
```

Version the projection, monitor lag, keep a rebuild path. Use CQRS when the read shape truly differs - not because it sounds scalable.

## Trade-offs

| Choice | Benefit | Cost |
|---|---|---|
| Denormalize | Fewer joins | Duplication, backfills |
| Materialized view | Fast aggregates | Refresh lag, rebuilds |

## Failure modes

- **Pool becomes a queue:** bound pool, fix query, admission control.
- **Stale materialized view:** monitor lag, retries/DLQ, replay, rebuild.
- **Projection loses events:** transactional outbox, checkpoints, dedupe, reconciliation.

## Interview practice

### Q: Queries slow as the dataset grows. What do you do?

Check the plan and rows scanned; fix indexes, N+1, pagination, columns; archive/partition old data; precompute aggregates. Replicas/cache only after the query is efficient.

### Q: Schema changes with replicas and read models?

Expand-contract, backward-compatible readers, versioned projections and cache keys, canary, lag monitoring, backfill.

### Q: Atlassian P40/P50: show a scalable friend count beside every post.

Canonical friendship pair indexed both directions; a `friend_count` projection per user updated transactionally or via idempotent events, plus reconciliation. Cache hot counts and batch-fetch them for all authors on the page. Counting rows on every read is exact but too expensive.
