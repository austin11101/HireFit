# R12 physical schema implementation authorization request

**IN REVIEW. No implementation authorized.** This request is scoped exclusively to `hirefit_r11_dev` on PostgreSQL 18.6, container `hirefit-r11-postgres` (ID `e177fd5011add4043b91ab2e358012a808eca7904a95eb10fe1bc874160933c0`), volume `hirefit-r11-pgdata`. No other database is included.

## Baseline and proposed version

The [read-only baseline](HF-MVP-023-R12-DATABASE-BASELINE-VERIFICATION.md) found public and no visible non-system relations. The initial users key is proposed bigint. Confirm identity, complete object visibility and collision-free inventory before execution. The application role is restricted and cannot create objects.

The proposed design is [R12 physical schema v1.0](HF-MVP-023-R12-PHYSICAL-SCHEMA-DESIGN.md), SHA-256 `8692762083A85B0F64A09F3BF9DFE0AAC7EAF72CB8931E5B36B1799E5CF76C72`. This hash covers that file only. The domain and control documents and [migration plan](HF-MVP-023-R12-MIGRATION-IMPLEMENTATION-PLAN.md) are additional required review inputs. Final approval must bind all design and executable artifact hashes. No executable migration exists in R12.

## Proposed scope

The eight proposed filenames and dependency order are listed in the migration plan. They cover users and lifecycle fields, candidate profiles, authorities and catalogues, organisations and memberships, recovery and ownership events, grants and approvals, receipts and audit, CV and vacancy versions, projects and evidence, drafts and applications, events, assessment versions and challenges. The physical design enumerates proposed columns, types, checks, unique and foreign keys and indexes.

The exact challenge/version linkage, conditional draft and project-evidence representation, inventory reconciliation with HF-DB-002 v1.5 and target collision check remain technical gates. Proposed domain objects do not amend the approved 46-table working inventory. Resolve these before authorizing any migration set. No automatic import of existing demo structures or records.

## Impact and safeguards

Expected impact is additive empty structures on the named target. No accounts, business records, grants, permissions or synthetic seed data are to be inserted. Application access stays restricted. A separately approved migration owner needs only the target-specific privileges required to create and manage the reviewed objects. Separate application grants require explicit least-privilege review.

Before execution, verify target identity, object inventory, artifact checksums, dedicated role, lock and statement budgets, tested backup/restore and rollback checkpoints. Abort on drift. Roll back failed transactions where possible. Disable affected routes and preserve history after partial deployment. Use reviewed forward recovery or separately authorized restore for populated objects. No automatic destructive rollback.

## Review and acceptance

Database Architect and Technical Lead must approve the exact keys, constraints, ordering and lock protocol. Security/Privacy must verify live isolation, secrets, authorization and audit controls. Platform must verify recovery, monitoring and privileges. QA must run synthetic isolated constraint, ownership, tenant, grant, lifecycle, rollback, replay and history tests as described in the [QA plan](HF-MVP-023-R12-QA-AND-ACCEPTANCE-PLAN.md). Independent review must challenge the final evidence. These reviews remain pending where live evidence is required.

PO-DEC-002/003 policy remains in force. Authority appointments, recovery evidence and appeals, account classification, retention periods and disposal remain separately gated. Both platform read permissions remain disabled. No production access, seeding, account provisioning, backfill, grant issuance, ownership recovery, automatic disposal or deployment is included.

## Decision

Product Owner decision, date, authorization reference and exact artifact manifest remain pending. Request approval only after the technical and operational gates above are resolved. Approval of design direction grants no execution authority.
