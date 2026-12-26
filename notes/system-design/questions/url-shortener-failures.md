---
title: URL Shortener: Failures and Operations
summary: Cache, edge, database, and analytics failure modes - and the metrics, tracing, and runbook that keep redirects correct.
tags: Stampede, Cache outage, Replica lag, Hot links, Metrics, Runbook
order: 5
added: 2026-10-18
updated: 2026-10-18
---

![Bitly failure map, dependency-specific mitigations, retry semantics, metrics, and operational runbook.](images/bitly-failure-modes-availability-and-observability.webp "Bitly failure modes, availability, and observability")

## Quick Revision

- Hidden dependency: the **origin DB during a cache outage** - cap the fallback.
- Viral link → edge cache, replicated hot entries, coalescing, rate limits.
- Never return a wrong destination - 503 is safer.
- Watch p99, 302/404/410/429/5xx, hit rates, origin fallback QPS, per-key QPS.

## Redirect, cache, and edge failures

- **Negative cache hides new code:** delete after commit; short TTL.
- **Expired link still redirects:** TTL = min(default, time left); validate at service and edge.
- **Disabled link served by CDN:** versioned keys, purge, short TTL, tombstones.
- **301 can't be revoked:** 302 by default.
- **Edge returns wrong destination:** short TTL, version/expiry checks, purge tooling, never fail open.

## Database, analytics, and ops failures

- **New code false 404:** replica lag → warm Redis, read primary, min-version routing.
- **Index bloat / growth:** vacuum, archive expired rows, size indexes.
- **Queue backlog / duplicate clicks:** lag alerts, autoscale consumers, DLQ; event IDs + idempotent aggregation.
- **Bots flood creation:** per-user/IP/device limits, quotas, WAF, blocklists.
- **"Healthy" while redirects fail:** track redirect latency, status codes, hit rate, fallback QPS.
- **Recovery causes second outage:** staged traffic return, throttled refill.

## Observability and runbook

- **Frontend:** Web Vitals, submit success/error, create latency, copy success, JS errors by release.
- **Redirect:** p50/p95/p99; 302/301/404/410/429/5xx; edge and Redis hit rates; evictions; origin fallback QPS; top-N codes; single-flight waiters.
- **Creation:** QPS, latency, validation/alias conflicts, allocator latency/errors, range exhaustion, unique collisions, idempotency replays.
- **Data:** primary CPU/IO/connections/WAL/growth, per-replica lag, backup freshness and restore tests, PK lookup latency, cleanup backlog.
- **Analytics:** queue depth/age, consumer rate/failures, duplicates/drops, warehouse freshness.
- **Tracing:** correlation ID browser → gateway → service → Redis/DB → queue; keep slow, miss, 404/410, replica fallback, edge/origin mismatch traces.

1. Locate: create, redirect, frontend, cache, DB, allocator, or analytics.
2. Protect the origin: rate limits, fallback caps, breakers, shedding.
3. Degrade safely: keep redirects correct; drop analytics/management first.
4. Fail over with fencing; verify replication.
5. Warm caches gradually; watch DB pressure.
6. Validate with synthetic known-code redirects and new-code creates.
7. Communicate, timeline, improve alerts and runbooks.

## Interview practice

### Q: How do you handle a viral short link?

Edge cache, local/replicated cache, coalesced misses, TTL jitter, autoscaled redirect tier, rate limits; watch per-key QPS.

### Q: How do you rate limit?

Per user/account/IP/device on creation; optional per-key/source abuse controls; 429 with `Retry-After`.

### Q: How do you secure destinations?

Allowed schemes, length limits, optional scanning/blocklists, takedown and purge paths.

### Q: How do you monitor correctness?

Synthetic known-code tests, status distribution, expiry tests, cache/DB consistency samples, replica lag, failover drills.
