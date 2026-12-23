# R19 migration approval review • 23 December 2026

**BLOCKED — SECURITY**

[Independent QA](HF-MVP-023-R19-QA.md) verified 12 live negative cases. [Security](HF-MVP-023-R19-SECURITY.md) verified six live observations. Direct HTTP timed out and the temporary listener expired. Reviewers issued separate nonce requests through the [local channel](verification/r19/local_review.py) invoking only [fixed probes](verification/r19/broker.py). Retained qa.request, qa.result, security.request and security.result alongside those scripts. Evidence remains writable by the host account. Do not use this channel to authorize execution.

Docker 29.8.2 used PostgreSQL 18.6 digest sha256:bd5dfa494a5a259704365813dbfa5fa6b3e69be7348d43b547f540c730478583. The isolated r19_verify cluster 7722384179965214750 used peer authentication, dedicated OS user r19runner, socket directory 0750 and socket 0770. The runner had CONNECT, evidence schema USAGE and SELECT on the synthetic probe. PostgreSQL shut down cleanly. Container, named volume and network were removed and filtered inventories returned empty.

The [Laravel verifier](r11/verify-connection.php) now rejects DB, PG and application configuration overrides and pins port 61398. PHP lint and PGHOST refusal passed. Laravel 12.77.0 read the private file and reached hirefit_r11_dev as hirefit_r11_app through an exclusive one-use loopback relay into the pinned R17 replacement. PostgreSQL 18.6 confirmed CONNECT and denied database CREATE, TEMP, public CREATE and all tested elevated flags. Read-only transaction rolled back. R17 stopped with exit 0. The relay does not authenticate local callers. Backend source remains writable by a broader group.

## Decision requested after clearance

Consider one synthetic rehearsal only after Security verifies a separately authenticated reviewer identity, write-protected launcher and evidence, and the reviewed target-bound executor. Platform must supply an independent protected execution boundary. A writable shared host and raw Docker privileges cannot provide that separation. Require signed scope, cluster, schema, principal, runner build, expiration and manifest binding, a single transaction, ownership handoff, recovery proof and independent QA. Stop on any mismatch.

The [preflight](verification/r17/preflight.py) verified all eight [manifest entries](HF-MVP-023-R16-MIGRATION-CHECKSUMS.txt) offline and rejected inherited PGHOST. It has no execution path. The reduced [33-table scope](HF-MVP-023-R18-46-TABLE-RECONCILIATION.md) remains pending. No business migrations, application grants or production release. Decision and date pending.
