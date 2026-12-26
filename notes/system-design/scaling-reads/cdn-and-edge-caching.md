---
title: CDN and Edge Caching
summary: Serve cacheable bytes near the user, keep the cache key and headers correct, and shield the origin from misses.
tags: CDN / edge, Cache headers, Origin shield, Observability
order: 4
added: 2026-10-19
updated: 2026-10-19
---

![Global read path, edge caching, origin shielding, query-aligned sharding, hot-key handling, and failure protection.](images/cdn-edge-sharding-and-origin-protection.webp "CDN, edge, sharding, and origin protection")

## Quick Revision

- Static, versioned assets are the safest CDN fit; dynamic needs keys, auth, TTL, purge.
- Origin shield collapses edge misses before they hit the app.
- Measure per tier, per node, per key - averages hide hotspots.

## CDN and edge caching

- **Safe:** images, video segments, JS, CSS, fonts, versioned assets, public downloads.
- **Advanced:** public HTML, public API responses, edge redirects/compute.
- **Dynamic needs:** full cache key (path, canonical query, locale, device, headers), auth/privacy, TTL budget, purge, origin fallback, analytics semantics.

```
Cache-Control: public, max-age=60, s-maxage=300, stale-while-revalidate=60
ETag: "profile-123-v42"
Vary: Accept-Encoding, Accept-Language

/app.9f3a2c1.js
Cache-Control: public, max-age=31536000, immutable
```

**Origin shield:** a regional cache between PoPs and origin so many edge misses become one.

## Origin protection and observability

- **Latency:** end-to-end p50/p95/p99 and per tier (edge, app, cache, DB).
- **DB:** CPU, memory, I/O, connections, lock waits, rows scanned vs returned, per-replica lag.
- **CDN:** hit ratio per PoP, origin egress, purge failures.

Limits, breakers and shedding that protect the source: [Cache Failures](../caching/cache-failures.md).

## Trade-offs

| Choice | Benefit | Cost |
|---|---|---|
| CDN/edge | Global latency, origin offload | Cost, privacy, variation, purge |

## Failure modes

- **Wrong locale/device variant:** canonical key, explicit `Vary`.
- **Expired/deleted content served:** versioning, short dynamic TTL, purge monitoring.
- **Origin overload in CDN outage:** multi-CDN/origin fallback, rate limits, autoscaling.

## Interview practice

### Q: Can a CDN cache API responses?

Yes, for public responses with a complete key, correct `Cache-Control`/`Vary`, TTL within freshness budget, and a purge path.
