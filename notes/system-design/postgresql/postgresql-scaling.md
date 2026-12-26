---
title: Scaling PostgreSQL: Partitioning and Sharding
summary: Scale one step at a time. Partitioning keeps one cluster manageable; sharding splits ownership across clusters and should come last.
tags: Scaling path, Partitioning, Sharding, Migrations, Search and analytics
order: 5
added: 2026-10-19
updated: 2026-10-19
---

![Progressive PostgreSQL scale-up path, table partitioning versus sharding, specialized read stores, alternatives, and operational signals.](images/postgresql-scaling-partitioning-and-alternatives.webp "PostgreSQL scaling, partitioning, and alternatives")

## Quick Revision

- Schema → queries → indexes → tuning → pooling → scale up → cache → replicas → partition → offload → shard.
- Partitioning = child tables in one cluster; it's not sharding.
- Shard only when one primary's measured storage or write limit remains.
- Writes scale via short transactions, batching/COPY, fewer indexes, less hot-row contention.
- Migrations: expand → backfill in batches → switch → contract.

## Scaling progression

1. Correct normalized schema and constraints.
2. Measure slow queries and app bottlenecks.
3. Fix query shapes; add selective indexes.
4. Keep statistics fresh; tune memory/storage conservatively.
5. Bounded connection pool.
6. Scale the primary up while economical.
7. Cache repeated hot reads.
8. Read replicas with freshness-aware routing.
9. Partition large tables.
10. Move specialized reads to search, analytics, cache, object storage.
11. Shard only at a measured single-primary limit.

## Partitioning vs sharding

```
CREATE TABLE events (
  id BIGINT NOT NULL, user_id BIGINT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL, payload JSONB NOT NULL
) PARTITION BY RANGE (created_at);

CREATE TABLE events_2026_10 PARTITION OF events
  FOR VALUES FROM ('2026-10-01') TO ('2026-11-01');
```

- **Partitioning:** time retention, partition pruning, smaller indexes, drop/detach old data fast, manageable big tables. Still one cluster.
- **Sharding:** ownership across clusters with routing. Costs: cross-shard joins/transactions, global uniqueness, resharding, multi-shard migrations, hot shards/tenants, harder backup/failover/ops.

## Migrations and integrations

- **Schema migrations:** additive first, batched backfills, readers that handle both shapes, low-impact constraint validation, switch writes, drop old columns later. Never one giant transaction.
- **Analytics:** no unbounded scans on the OLTP primary; stream to a warehouse/read model or use an isolated replica.

## Trade-offs

| Choice | Benefit | Cost |
|---|---|---|
| Table partitioning | Pruning, retention, smaller indexes | Planning/ops overhead; one cluster |
| Application sharding | Scales storage and writes | Cross-shard ops, complexity |

## Failure modes

- **Partition explosion:** planning/memory overhead → coarser partitions, ensure pruning.
- **Wrong partition key:** queries scan many partitions → align with retention and dominant filters.
- **Analytics overloads primary:** warehouse or isolated replica.

## Interview practice

### Q: Partition or shard?

Partition when one cluster can own the data but a big table needs pruning/retention. Shard when one primary's measured storage or write capacity isn't enough.

### Q: How do you scale PostgreSQL writes?

Short transactions, batch/COPY, drop needless indexes, reduce hot rows, partition for ops, then shard by a query-local key.
