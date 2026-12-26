---
title: Common Patterns for Scaling Systems
summary: Eight recurring problems and their go-to patterns - pick based on requirements, constraints, data size, consistency, latency, and cost.
tags: Realtime updates, Long-running tasks, Contention, Scaling reads, Scaling writes, Large blobs, Multi-step processes, Proximity
order: 3
added: 2026-10-18
updated: 2026-10-18
---

![Common patterns for scaling systems: realtime updates, long-running tasks, contention, scaling reads, scaling writes, large blobs, multi-step processes, and proximity-based services, each with approaches, use cases, pros, and trade-offs.](images/common-patterns-for-scaling-systems.webp "Common Patterns for Scaling Systems - Quick Revision")

![Pattern selection guide infographic for choosing the right scaling pattern.](images/pattern-selection-guide.webp "Pattern Selection Guide")

## Quick Revision

- **Realtime updates** → WebSockets, SSE, pub/sub. Trade-off: stateful connections, backpressure.
- **Long-running tasks** (> 30-60 s) → queue + workers + result store; retries, DLQ, idempotency, status polling/webhook.
- **Contention** → atomic/conditional writes, pessimistic or optimistic locking, distributed locks, queue serialization per key.
- **Scaling reads** → read replicas, caching, CDN/edge. Trade-off: staleness, invalidation. See [Scaling Reads](../scaling-reads/scaling-reads.md).
- **Scaling writes** → sharding, batching/aggregation, queues for bursts. Trade-off: partitioning, rebalancing. See [Sharding](../sharding/sharding.md).
- **Large blobs** → object storage + presigned URLs, multipart, CDN; DB stores metadata only.
- **Multi-step processes** → orchestration, choreography, sagas with compensation.
- **Proximity** → geospatial indexes (PostGIS, geohash, S2, R-tree), k-nearest, edge/regional deployment. See [Geospatial Indexes](../indexing/geospatial-indexes.md).
