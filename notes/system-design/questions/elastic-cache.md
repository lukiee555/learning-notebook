---
title: Elastic Cache on a Hash Ring
summary: Designing a 1B-key product cache that scales 10 → 50 nodes on a weighted vnode ring - requirements, numbers, components.
tags: Requirements, Movement math, Ring metadata, Routing SDK
order: 9
added: 2026-10-17
updated: 2026-10-17
---

## Quick Revision

- Canonical product key → client SDK → versioned weighted vnode ring.
- Primary + cross-zone replicas; single-flight DB fallback.
- Controlled join/drain; redirect on stale epoch.
- 10 → 11 nodes moves ~91 GB, not ~909 GB.
- Hot keys monitored and mitigated separately.

## Requirements → decisions

| Ask | Answer | Decision |
|---|---|---|
| Authoritative? | No, DB is truth | Lost entries refill; protect origin |
| Why not modulo? | Autoscaling, failures | Ring or logical slots |
| Node count? | 10 now, 10-50 in 2 years | Versioned metadata, automatic join/removal |
| Data? | 1B keys, ~1 KB | Measure movement in bytes |
| Change frequency? | Weekly planned, rare failures | Safe controlled moves |
| Identical nodes? | Some 2× memory | Weighted ownership |
| Traffic? | Flash sale 100K QPS | Near cache, replicas, single-flight, limits |
| Availability? | Survive node/AZ loss | RF ≥ 2, ideally 3 across AZs |
| Consistency? | Brief staleness OK | Replica reads allowed |
| Router? | Internal SDK | Client-side ring + binary search |
| Stale metadata? | Possible | Epoch + redirect + bounded retry |
| Multi-key? | Some product subkeys | Shared routing key / hash tag |
| Temporary failure? | Prefer replica fallback | Suspicion window, anti-flap |

## Estimation

```
1B keys × 1 KB ≈ 1 TB logical; RF 3 ≈ 3 TB physical
10 → 11 nodes: modulo ≈ 909 GB moved · ring ≈ 91 GB moved
removing a node: ≈ total / N reassigned
weighted: expected_bytes_i = logical × weight_i / Σ weights
metadata: 50 nodes × 256 vnodes × 128 B ≈ 1.64 MB
migration: 180 GB / 100 MB/s ≈ 30 min (+ catch-up, validation, rollback)
hot key: 100K QPS / 20K per node → 5 copies
```

## Components and metadata

- **Clients:** issue reads/writes.
- **Routing SDK:** canonicalize, hash, search tokens, choose primary/replicas, cache membership.
- **Membership service:** node IDs, tokens, weights, state, zones, epoch.
- **Cache nodes:** own token ranges.
- **Failure detector:** reports health; doesn't delete ownership on its own.
- **Rebalance controller:** plans moves, throttles, validates, publishes epochs.
- **Origin DB:** source of truth. **Metrics/audit:** ownership, traffic, redirects, movement.

```
{ "clusterId": "product-cache-prod", "epoch": 42,
  "hashAlgorithm": "murmur3-64-v1", "replicationFactor": 3,
  "nodes": [{ "nodeId": "cache-a17", "state": "ACTIVE", "weight": 2.0,
              "zone": "az-1", "tokens": [1132, 8842, 19422] }] }

SDK: getSnapshot() · locate(key) · locateAtEpoch(key, epoch) · refreshAfterRedirect(epoch)
OwnerSet = { primary, replicas[], ringEpoch, tokenRange }
```

## Interview practice

### Q: When pick fixed slots over a ring?

When enumerable migration units and simple operational control matter more than continuous token distribution.

### Q: What metrics prove the ring is healthy?

Per-node keys, bytes, QPS, p99, resources; hot-key concentration; replica placement; redirects; epochs; bytes moved; lag; validation errors; origin fallback QPS.

### Q: Strongest senior-level takeaway?

Consistent hashing is only the placement primitive; the full design adds membership consensus, versioning, topology-aware replication, failure policy, migration, validation, rollback, hot-key handling, and observability.
