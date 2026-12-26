---
title: Scale From Zero to Millions of Users
summary: How a system grows from a single server into a resilient, multi-region architecture - one bottleneck, and one deliberate trade-off, at a time.
tags: Iterative scaling, Replication vs sharding, Stateless web tier, Cache, CDN, queues
order: 1
added: 2026-09-24
updated: 2026-09-24
---

## Final architecture

The end state, reached by fixing one bottleneck at a time - not a day-one design.

![Final scalable system: global users reach GeoDNS, which routes to the nearest healthy region. Each region has a CDN, load balancer, stateless web servers, a distributed cache, a sharded database with primary and read replicas, and a message queue feeding workers. Two regions replicate with failover.](images/final-scalable-system.webp "End-state architecture. Queues, workers, multi-region routing, and supporting services are practical production extensions, not day-one requirements.")

**Paths:** static → CDN edge · read-hit → cache · read-miss → replica/shard then fill cache · write → primary then replicate + invalidate cache · async → queue → worker · region failure → GeoDNS reroutes to a healthy region.

## Quick Revision

**Core idea:** start simple, find the next bottleneck, add the one component that fixes it, and name the trade-off it introduces.

- Single server → split web and data tiers so each scales alone.
- Load balancer + stateless web servers → horizontal scale and failover; sessions move to a shared store.
- Read replicas → read scale and failover, but lag and a primary write bottleneck remain.
- Cache + CDN → fast hot reads and static assets; plan TTL, invalidation, and fallback.
- Multi-DC + GeoDNS → regional failover and lower latency, at the cost of data sync.
- Queue + workers → move slow work off the request path.
- Sharding → split data when one DB can't hold or serve it; pick a key that spreads data and traffic.

**Remember:** replication copies data (read scale + redundancy); sharding splits data (dataset + traffic scale). A replica is not a backup.

## Key ideas

The essentials behind each step.

- **Vertical vs horizontal:** scale up is simple but capped and still one failure point; scale out adds redundancy but needs traffic distribution and coordination.
- **Stateless web tier:** keep no session in local memory, so any healthy server serves any request and autoscaling and rolling deploys work.
- **Replication:** writes to primary, reads from replicas; watch lag (stale reads) and remember the primary is still the write bottleneck.
- **Cache:** hit returns fast; miss hits the DB then fills the cache. The key must include every input; plan TTL, eviction (LRU/LFU), invalidation, and an outage fallback.
- **CDN:** serve static assets from the edge; use versioned filenames and an origin fallback.
- **Queue + workers:** enqueue slow work, ack the user, process async; handle retries, duplicates, and backlog.
- **Sharding:** `shard = hash(key) % N`; a good key avoids hotspots and scatter-gather. Challenges: resharding, cross-shard joins and transactions.
- **SQL vs NoSQL:** relational for transactions, joins, and a stable schema; NoSQL for simple, huge-scale, flexible access. Often both (polyglot).

## Active recall

### Q: Why start with a single server?

Cheap, simple, and fast to build; distributed complexity isn't justified until requirements demand it.

### Q: Why does a bigger server add capacity but not availability?

It is still one machine with no redundancy, so still a single point of failure.

### Q: Replication vs sharding?

Replication copies the same data for read scale and redundancy; sharding splits different data for dataset and traffic scale.

### Q: What causes a stale read after a write?

Reading a lagging replica, or a stale cache entry that was not invalidated.

## Trade-offs

Every component improves one thing and costs another.

| Choice | Benefit | Cost / risk |
|---|---|---|
| Separate tiers | Independent scaling | More moving parts |
| Horizontal scaling | Capacity + redundancy | Coordination and ops |
| Load balancer | Healthy traffic distribution | Another critical tier |
| Read replicas | Read throughput + failover | Lag; primary write bottleneck |
| Cache | Low latency, fewer DB reads | Invalidation, staleness, outage |
| CDN | Fast assets, origin offload | Cost, expiry, invalidation |
| Stateless tier | Free routing + autoscaling | Needs shared state store |
| Multi-DC | Regional resilience, latency | Data sync + deploy complexity |
| Queue + workers | Decoupling, async scale | Backlog, retries, duplicates |
| Sharding | Dataset + traffic scale | Resharding, hotspots, joins |

## Failure modes

Each capability adds new ways to fail.

- **Queue backlog:** producers outpace workers; scale consumers and alert on queue age and depth.

Deeper: [load balancer](load-balancer.md), [read replicas](../scaling-reads/read-replicas.md), [cache failures](../caching/cache-failures.md), [CDN](../scaling-reads/cdn-and-edge-caching.md), [hotspots](../sharding/resharding-and-hotspots.md).

## Interview practice

### Q: 100 users - smallest architecture?

A single server (web + app + DB). Distributed complexity isn't justified yet.

### Q: Web CPU saturated, DB healthy - what first?

Add stateless web servers behind a load balancer; leave the DB alone.

### Q: Where do sessions live behind a load balancer?

A shared store (session cache/DB), never only local memory.

### Q: 95% reads - how do replicas help and not help?

They scale reads and enable failover; they don't scale writes or guarantee freshness.

### Q: Why process images behind a queue?

Keep the request fast; ack the user and let workers do heavy work async.

### Q: Strip the final diagram for a small startup.

Keep single server or web+DB; drop CDN, multi-region, queues, and sharding until a real bottleneck demands them.

**Tip:** narrate the evolution - "the bottleneck is X, so I add Y, which improves Z but costs W."
