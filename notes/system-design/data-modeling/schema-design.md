---
title: Schema Design: Keys, Indexes, Normalization
summary: Stable IDs, invariants as constraints, indexes derived from queries, and a normalized source of truth with selective denormalization.
tags: PK / FK, Constraints, Cardinality, Composite indexes, Denormalization
order: 2
added: 2026-10-11
updated: 2026-10-11
---

## Cheat sheets

![Social-schema example with stable primary keys, foreign keys, indexes, and uniqueness constraints.](images/keys-and-constraints.webp "Keys and constraints")

![One-to-many, many-to-many through a junction table, and limited one-to-one cases.](images/relationship-cardinalities.webp "Relationship cardinalities")

![Mapping from API to query shape to composite index or uniqueness rule.](images/access-pattern-indexes.webp "Access patterns → indexes")

![Normalized truth, selective immutable denormalization, and a rebuildable cached projection.](images/normalization-strategies.webp "Normalization strategies")

## Quick Revision

- Stable generated IDs as PKs - never email, phone, or username.
- Business invariants → `UNIQUE`, `NOT NULL`, `CHECK`, or a transaction; DB constraints are race-safe.
- 1:N → FK on the child; N:M → junction table; 1:1 → usually merge.
- Every important index comes from an API; composite order = equality first, then range/sort.
- Normalize first; denormalize only proven hot reads, immutable snapshots, audit/events, search/analytics, rebuildable caches.

## Entities, keys, constraints, relationships

- **Entities:** important domain nouns. Social: `users, posts, comments, likes, follows`. Booking: `venues, shows, seats, holds, bookings, payments`. Commerce: `products, inventory, carts, orders, order_items, payments`.
- **Primary keys:** stable IDs (`user_id`, `order_id`) keep references stable when business rules change.
- **Foreign keys:** prevent orphans, but add write cost. Across shards/services, enforce in workflows + reconciliation.
- **Constraints:** `NOT NULL` mandatory data, `UNIQUE` identity and idempotency, `CHECK` ranges/states. App-only read-then-write checks race.
- **Cardinality:** 1:N `posts.user_id`; N:M `likes(user_id, post_id)`; 1:1 only for security, ownership, lifecycle, size, or access-frequency reasons.

## Access patterns and indexes

- **Start from the API:** write the approximate query, then choose indexes.
- **Index:** critical filters, joins, uniqueness checks, range scans, ordering. Not every column.

Column order, covering indexes and pagination: [Index Optimization](../indexing/index-optimization.md).

## Normalization and denormalization

- **Normalize first:** each mutable fact in one place; fewer anomalies and conflicting copies; joins are fine while fast enough.
- **Denormalize selectively:** immutable snapshots (`order_items.unit_price_at_purchase`), audit/event records, search documents, analytics tables, precomputed feeds/aggregates.
- **Define ownership:** who updates the copy, acceptable staleness, retries, reconciliation, rebuild.
- **Cached projection:** source DB stays normalized; cache holds a read-ready joined object; disposable and rebuildable.
- **Slow joins:** try targeted index, cached projection, materialized view, or precomputation before abandoning SQL.

## Trade-offs

| Choice | Benefit | Cost / risk |
|---|---|---|
| Normalized source of truth | One authoritative value, simpler updates | More joins or read composition |
| Selective denormalization | Faster reads, fewer joins | Storage, write amplification, stale copies |
| Foreign keys | DB-enforced referential integrity | Validation cost; hard across shards/services |
| Application-enforced integrity | Works across services and stores | Orphans, races, reconciliation, cleanup |
| Embedded children | One read returns the aggregate | Large documents, contention, unbounded growth |
| Referenced children | Independent growth and pagination | Extra query or join |

## Failure modes

- **Email/username as PK:** generated ID + `UNIQUE` business field.
- **Missing uniqueness invariant:** `UNIQUE` or composite PK.
- **Unbounded embedded array:** separate table/collection + pagination.
- **Denormalizing all mutable data:** keep normalized truth; copy only proven read projections.

## Interview practice

### Q: How do you prevent duplicate likes?

`PRIMARY KEY(user_id, post_id)` or a unique constraint + idempotent insert (`ON CONFLICT DO NOTHING`).

### Q: Why is "check then insert" in app code insufficient?

Concurrent requests can both pass the check; the DB constraint is the race-safe guard.

### Q: Embed comments in the post document?

Only with a strict small bound; otherwise store separately by `post_id`.

### Q: When and how do you denormalize?

After indexing and caching still leave a critical read too slow. Authoritative write + outbox/CDC, idempotent consumers, lag monitoring, replay/rebuild.

### Q: Mutable product names in old orders?

Keep products normalized; copy immutable "at purchase" fields into `order_items` as a snapshot.

### Q: When should foreign keys be removed?

Only when write scale, service ownership, or sharding makes them impractical; replace with validated workflows, idempotency, reconciliation, orphan cleanup.

### Q: How do you prevent double booking?

A row per seat per show, unique constraint or atomic state transition, short-lived hold with expiry, confirm in a transaction.

### Q: How do you change a schema safely?

Expand-and-contract: add compatible fields, deploy dual-compatible code, backfill, switch reads/writes, remove old fields.
