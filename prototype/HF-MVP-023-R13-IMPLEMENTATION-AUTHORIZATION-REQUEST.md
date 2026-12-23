# R13 consolidated implementation authorization request

**Blocked — technical design.** This is a draft for scope review. No migration execution is requested until the blockers below are resolved and independently reviewed.

## Target and scope

The sole proposed target is `hirefit_r11_dev` on PostgreSQL 18.6, container `hirefit-r11-postgres` ID `e177fd5011add4043b91ab2e358012a808eca7904a95eb10fe1bc874160933c0`, image `sha256:bd5dfa494a5a259704365813dbfa5fa6b3e69be7348d43b547f540c730478583`, volume `hirefit-r11-pgdata`. Reconfirm live identity, ownership and object inventory immediately before any approved execution. R12 found no visible business relations.

The [migration manifest](HF-MVP-023-R13-MIGRATION-ARTIFACTS-AND-MANIFEST.md) and [checksums](HF-MVP-023-R13-MIGRATION-CHECKSUMS.txt) identify eight draft files under `prototype/verification/r13-migrations`. They propose additive identity, membership, authority, grant, audit, CV, vacancy and application/assessment structures. They do not represent an approved complete 46-table schema. The [inventory reconciliation](HF-MVP-023-R13-46-TABLE-INVENTORY-RECONCILIATION.md) identifies omitted or differently represented baseline concepts.

## Required before approval

Database Architect and Technical Lead must settle the complete inventory, canonical key strategy, context and challenge linkage, precise constraints, indexes, lifecycle and application privileges. Review the [constraint protocol](HF-MVP-023-R13-CONSTRAINT-AND-CONCURRENCY-REVIEW.md) and [assessment linkage](HF-MVP-023-R13-ASSESSMENT-VERSION-LINKAGE.md). Bind the final reviewed file hashes to the decision. No user, candidate, grant or membership data should be seeded or backfilled.

Security and Platform must independently verify live isolation, secrets, access privileges and recovery evidence. Review the [security](HF-MVP-023-R13-LIVE-SECURITY-VERIFICATION.md) and [restore](HF-MVP-023-R13-BACKUP-RESTORE-VERIFICATION.md) reports. QA must execute synthetic constraint, concurrency and authorization tests on a separately authorized disposable target. The [QA report](HF-MVP-023-R13-QA-ACCEPTANCE-REPORT.md) describes current evidence.

Use a dedicated migration owner with target-specific privileges, never the restricted application role. Set approved lock and statement budgets. Abort on identity, inventory or checksum drift. Use transactional rollback where possible; stop affected routes and preserve history on partial failure. Forward correction or isolated restore requires reviewed authorization. No destructive down migration is approved.

PO-DEC-002/003 remain in force. [Outstanding decisions](HF-MVP-023-R13-OUTSTANDING-PO-DECISIONS.md) gate grant issuance, recovery, account classification and disposal. Both platform read scopes remain disabled. No production access, account provisioning, grant issuance, ownership recovery, data migration, deletion or deployment is included.

## Decision requested after gates

Product Owner authorization reference, date, exact approved manifest, target, independent reviewer sign-offs and operational window remain pending. Approval would permit only the reviewed additive migration set on the named local target. Application activation and synthetic write testing require separate scope.
