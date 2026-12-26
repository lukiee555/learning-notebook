---
title: Hashing
summary: Deterministically map a large input space to a smaller one - for buckets, shards, nodes, dedup, and checksums.
tags: Collisions, Partition keys, Hot keys, Password hashing
order: 6
added: 2026-10-08
updated: 2026-10-08
---

## Cheat sheet

![Hashing cheat sheet: hash functions, hash tables, collision handling, consistent hashing, distributed-system use cases, and trade-offs.](images/hashing-cheat-sheet.webp "Hash functions, hash tables, collisions, consistent hashing, and use cases.")

## Quick Revision

- A good routing hash is deterministic, fast, uniform, and low-collision.
- Collisions are always possible: handle with chaining or open addressing.
- Hashing is not encryption.
- Routing: fast non-cryptographic hashes. Passwords: Argon2id, scrypt, bcrypt, PBKDF2 - never raw MD5/SHA-1/SHA-256.
- `hash(key) % N` remaps most keys when N changes → see [consistent hashing](../consistent-hashing/consistent-hashing.md).

## Design checklist

- **Requirements:** speed, distribution, adversarial resistance, collision tolerance.
- **Estimation:** bucket count, load factor, expected key skew.
- **High-level design:** `hash(key) → bucket / shard / node`.
- **Deep dives:** collision handling, partition-key choice, hot keys, modulo rehashing, dedup, checksums, security.
