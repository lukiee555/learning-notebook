---
title: Sharding a Social Platform
summary: Requirements to key, components, schema, routing, read/write/global flows, and an online split - end to end.
tags: Requirements → key, Components, Schema, Flows, Split S3
order: 8
added: 2026-10-17
updated: 2026-10-17
---

## Quick Revision

- User-scoped reads/writes + user-owned transactions → `hash(user_id)` into 4096 buckets.
- Search, trending, analytics are derived from CDC - no live fan-out.
- Every shard group: primary + 2 replicas; epoch-versioned map.
- Celebrities: cache/replicate, pull-based feeds, dedicated placement.
- Split online with snapshot + CDC + epoch 44.

## Requirements → decisions

| Ask | Answer | Decision |
|---|---|---|
| What exceeded one DB? | Peak writes and storage | Sharding justified for capacity |
| Dominant point queries? | Profile, user's posts, settings | `user_id` in the key |
| Range queries? | User's posts by time | Local index `(user_id, created_at DESC, post_id)` |
| Transactional together? | Post + author counters/settings | Co-locate the user aggregate |
| Global queries? | Trending/search, seconds stale OK | CDC-fed read models |
| Hot keys? | Celebrities 1000× | Cache/replicate, pull feeds, dedicated placement |
| Read-after-write? | Own new post | Primary read or min-version token |
| Shard unavailable? | User-scoped failure OK | Isolate; partial results only for globals |
| Residency? | Some users region-bound | `region → user bucket` |
| Resharding window? | Hours OK, no downtime | Snapshot + CDC + versioned cutover |
| Global count accuracy? | Within 30 s | Stream aggregation |

```
Orders looked up by order_id, but workflows start from customer_id
→ shard by customer_id + global order_id → customer_id lookup
```

## Components, APIs, schema

```
Clients → API Gateway → stateless API → Shard Router (cached map) → Shard groups S0..SN
                                       → Cache
Outbox/CDC → Search index, Trending aggregator, Analytics, Cache invalidators
Migration controller + validator; per-shard metrics, backups, failover
```

```
GET  /v1/users/{userId}
GET  /v1/users/{userId}/posts?limit=20&cursor=...
POST /v1/users/{userId}/posts        Idempotency-Key: ...
GET  /v1/search/posts?q=...          (derived index)
GET  /v1/trending?region=IN&window=1h (derived)
```

```
users(user_id PK, display_name, home_region, version, created_at)
posts(user_id, created_at, post_id, body_ref, version,
      PRIMARY KEY (user_id, created_at, post_id))
outbox(event_id PK, aggregate_id, event_type, payload, created_at, published_at)
-- media in object storage/CDN; DB stores references

shard map: { epoch: 43, buckets: 384-511, shardGroup: S3, state: ACTIVE,
             primary: db-s3-primary, reads: [db-s3-r1, db-s3-r2] }
```

## Flows

- **Read:** `user_id=8472` → bucket 392 → S3 @43 → primary (own post) or replica → indexed range query → posts + cursor.
- **Write:** route to S3 primary → local transaction: post + outbox → commit → `POST_CREATED` → cache, search, trending, analytics update.
- **Global:** CDC → aggregator/search → API. Rare fallback: bounded local top-K + merge, with `complete` and `missingShards` in the response.
- **Split S3 (384-511 → S3A 384-447, S3B 448-511):** provision → snapshot/copy → replay CDC → shadow-read → publish epoch 44 → old S3 returns MOVED → canary → S3 read-only for rollback → delete after safety window.
- **Why:** user-local operations; hashing spreads ordinary users; buckets allow controlled moves; derived globals avoid fan-out; replicas give availability; outbox makes propagation reliable; epochs make stale clients visible.

## Interview practice

### Q: Why `user_id` and not `post_id`?

Dominant operations and transactions are user-scoped; `post_id` would scatter one user's timeline across shards.

### Q: How do trending and search work without fan-out?

Each shard's outbox/CDC feeds a streaming aggregator and a search index; global APIs read those.

### Q: How does a user see their own new post immediately?

Read from the primary or pass a minimum-version token so lagging replicas are skipped.

### Q: Why 4096 buckets for 48 shards?

~85 buckets per shard lets you move small units when adding capacity without changing the hash function.
