---
title: PostgreSQL Replication, Backups and Pools
summary: The PostgreSQL side of replication: WAL streaming, LSN, slots, point-in-time recovery and PgBouncer.
tags: WAL streaming, remote_apply, LSN, Slots, PITR, PgBouncer
order: 4
added: 2026-10-19
updated: 2026-10-19
---

![WAL streaming, async and sync replication, lag, read-after-write, failover fencing, PITR, pools, and metrics.](images/postgresql-replication-failover-and-read-scaling.webp "PostgreSQL replication, failover, and read scaling")

## Quick Revision

- Streaming is async by default; sync needs `synchronous_standby_names`.
- Inactive replication slot can fill the primary's disk.
- Replicas aren't backups - base backup + WAL archive + restore drills.
- Read-after-write in PostgreSQL: return the commit LSN and use a replica that has replayed it.
- PgBouncer keeps connection counts sane; transaction pooling breaks session features.

## Reading your own write

1. Return commit LSN; pick a replica that replayed it.
2. Sync replication with `remote_apply`.

- `remote_apply`: the commit waits until the standby has replayed it and can serve it. The longest wait.

`synchronous_commit = on` (default) = local WAL flush. Without synchronous standbys, replication stays async.

Which reads go where, lag and failover in general: [Read Replicas](../scaling-reads/read-replicas.md).

## Slots, backups, and pools

- **Replication slots:** keep WAL until the consumer reads it; a stopped consumer fills the disk. Monitor activity, retained bytes, lag, disk, abandoned slots.
- **Backups:** replicas copy deletions and corruption. Use base backups, continuous WAL archiving, tested PITR, retention matching RPO/compliance, restore drills. RPO = max data loss; RTO = max recovery time.
- **Connections:** each costs memory. PgBouncer, bounded pool per node, separate primary/replica pools, size from DB concurrency, monitor waits. Transaction pooling breaks session state, temp tables, prepared statements, advisory locks.

## Trade-offs

| Choice | Benefit | Cost |
|---|---|---|
| PgBouncer transaction pooling | Stops connection explosions | Session features need care |

## Failure modes

- **Connection storm:** bounded pools, PgBouncer, admission control.
- **Slot fills disk:** alert on retained bytes; remove abandoned slots safely.
- **Replica query vs WAL replay conflict:** workload limits, dedicated analytics replica.
- **Backup won't restore:** automated drills, RPO/RTO checks.

## Interview practice

### Q: Why back up if you have replicas?

Replicas mirror mistakes. Backups + WAL archive give history and DR.

### Q: Danger of replication slots?

A stopped consumer makes the primary retain WAL until the disk fills.
