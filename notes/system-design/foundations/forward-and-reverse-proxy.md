---
title: Forward Proxy and Reverse Proxy
summary: A forward proxy acts for clients going out; a reverse proxy acts for servers taking traffic in.
tags: Egress vs ingress, TLS termination, Routing, X-Forwarded-For
order: 4
added: 2026-10-08
updated: 2026-10-08
---

## Cheat sheet

![Forward proxy versus reverse proxy cheat sheet: client-side forward proxies versus server-side reverse proxies, including routing, security, caching, and examples.](images/forward-proxy-vs-reverse-proxy-cheat-sheet.webp "Client-side forward proxy vs server-side reverse proxy.")

## Quick Revision

- **Forward proxy** represents clients: controls egress, hides clients, enforces outbound policy.
- **Reverse proxy** represents backends: hides servers, gives a stable ingress endpoint.
- Reverse proxy jobs: routing, TLS termination, caching, authentication, compression, load balancing.
- A reverse proxy may load-balance, but not every reverse proxy distributes traffic.

## Design checklist

- **Requirements:** protocol, TLS, routing, caching, authentication, client-IP visibility.
- **Estimation:** concurrent connections, RPS, bandwidth, TLS handshakes, memory per connection.
- **High-level design:** clients → reverse proxy / load balancer → services; internal clients → forward proxy → internet.
- **Deep dives:** keep-alive, streaming, buffering, retries, timeouts, forwarding headers, proxy redundancy.

## Failure modes

- **Client spoofs `X-Forwarded-For`:** the trusted edge proxy strips incoming forwarding headers and writes authoritative values.
