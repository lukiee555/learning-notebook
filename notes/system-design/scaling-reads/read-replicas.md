---
title: Read Replicas: Routing and Freshness
summary: Replicas multiply read capacity, not write capacity. The hard parts are lag, read-after-write, replica selection, and safe failover.
tags: Async vs sync, Replica selection, Read-after-write, Failover, Fencing
order: 3
added: 2026-10-19
updated: 2026-10-19
---

![Read replica routing, replication lag, read-after-write options, promotion, fencing, and monitoring.](images/read-replicas-routing-and-freshness.webp "Read replicas, routing, and freshness")

## Quick Revision

- Writes + correctness-sensitive reads → primary; stale-tolerant reads → replicas.
- Async = fast writes, stale reads. Sync = less data-loss risk, slower writes.
- Sync replication alone does **not** make follower reads linearizable.
- Read-after-write: primary stickiness or minimum-version token.
- Failover needs detection, promotion, **fencing**, rerouting.

## Replication modes

```
writes + correctness-sensitive reads → primary
ordinary stale-tolerant reads         → replicas
```

- **Asynchronous:** primary acks after local commit; replicas apply later. Low write latency, high read throughput, stale reads.
- **Synchronous:** primary waits for replica(s). Lower acknowledged-data-loss risk; higher write latency, less availability. Read routing still decides freshness.

## Replica selection

- Round robin or least connections.
- Lowest observed lag.
- Same-region / same-zone affinity.
- Dedicated replicas for analytics/reporting.
- Fall back to primary only when needed - an unbounded fallback turns a replica incident into a full outage.

## Read-after-write

| Strategy | Mechanism | Trade-off |
|---|---|---|
| Primary stickiness | Route the user to primary briefly after a write | Simple; more primary load |
| Minimum-version token | Write returns LSN; replica serves only once caught up | Precise; version-aware routing |
| Wait for replica | Block until lag is under threshold | Latency, timeouts |
| Quorum / versioned read | Compare copies or require a version | More network work |
| Bounded staleness | Explicit lag budget | Best throughput; not for invariants |

## Failover

1. Detect primary failure.
2. Confirm via a reliable control plane - not one ambiguous timeout.
3. Pick a sufficiently current replica (by LSN/lag).
4. Promote it.
5. **Fence** the old primary.
6. Update routing, discovery, proxies, pools.
7. Rebuild the old primary as a replica on the new timeline.
8. Verify writes, replication, backups, app health.

- Fence with an epoch or term so the old leader cannot write; afterwards check RPO and RTO.

## Trade-offs

| Choice | Benefit | Cost |
|---|---|---|
| Read replicas | Scale stale-tolerant reads, isolate analytics | Lag, routing, storage, failover |
| Async replication | Low write latency, availability | Stale reads, RPO on failover |
| Sync replication | Less acknowledged-data loss | Write latency, partition availability |
| Read from primary | Freshest | Primary capacity |
| Min-version token | Precise RAW with replicas | Client/router complexity |
| Replicas before sharding | Less app complexity | Doesn't fix write/storage ceiling |

## Failure modes

- **Replica outage overloads primary:** healthy-replica routing, primary QPS cap, shedding.
- **Stale leader accepts writes:** epoch/term fencing, consensus/lease discipline.
- **Averages hide lag:** per-replica lag metrics; drop outliers from routing.
- **Stale replica promoted:** choose by LSN; align mode with RPO.

## Interview practice

### Q: How do read replicas affect consistency?

Async replicas lag. Route writes and fresh reads to primary, or use a min-version token/stickiness. Sync commit alone doesn't make follower reads linearizable.

### Q: Make an update immediately visible?

Commit first, invalidate/update versioned caches, route the next read to primary or a replica at the returned version. TTL alone isn't enough.

### Q: Stop a replica outage from overloading the primary?

Remove the bad replica, rebalance, cap primary fallback, shed non-critical reads, replace replicas.

### Q: Combine replicas and cache?

Yes - cache removes repeats; replicas add origin capacity and availability. Decide if misses may read replicas and how lag affects correctness.

### Q: Make failover safe?

Promote a current replica, fence the old primary, switch routing atomically, rebuild replicas, check the timeline; match replication mode to RPO.
