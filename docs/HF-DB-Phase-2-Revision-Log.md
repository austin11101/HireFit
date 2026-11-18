# HireFit Database Documentation — Phase 2 Revision Log

| Document Information | Details |
|---|---|
| Project | HireFit |
| Document ID | HF-DB-RECON-007 |
| Version | 1.0 |
| Status | Phase 2 Change Record — Review Pending |
| Prepared | 13 November 2026 |

## 1. Scope

This log records the Phase 2 documentation changes. It does not claim stakeholder approval or implementation readiness. Original HF-DB-002 v1.0 and v1.1 files were preserved in place. No application code, migrations, SQL DDL or database was changed.

## 2. Documents created or revised

| Path | Before | After | Change and reason |
|---|---|---|---|
| `docs/HF-DB-002 — Physical PostgreSQL Database Schema v1.2.md` | New file copied from v1.1; not yet present | v1.2, Revised Authoritative Working Draft — pending Product Owner, Technical Lead, and Security/Privacy review | Carries all 46 tables forward; records 35/11 split as unverified; adds v1.0 decision crosswalk and restores missing decisions; clarifies FK actions/index coverage and proposed-vs-approved security controls. No table added, removed or renamed. |
| `docs/DatabaseDesignSpecification.md` | HF-DB-001 v2.0, Revised Design Draft | v2.1, Revised Logical Design Draft — Pending Reconciliation Review | Adds a logical-to-physical mapping while retaining conceptual names and marking unmapped/deferred concepts. Records project evidence cardinality and candidate-project requiredness conflicts rather than silently resolving them. |
| `docs/Database Integrity, Constraints and Tenant Isolation Specification.md` | HF-DB-003 v1.0; Product Owner approved, Technical Lead and Security/Privacy pending | v1.1; same approval state | Adds a cross-reference to v1.2 and states that its presence does not approve constraints or RLS policies. Product Owner name, approval date and decision were preserved. |
| `docs/Database Migration and Seeding Strategy.md` | HF-DB-004 v1.0, Draft — Pending Approval | v1.1, Draft — Pending Approval | Replaces incomplete execution batches with a proposed dependency order covering all 46 tables and labels sequencing/RLS as unapproved and migration creation as out of scope. |
| `docs/HF-DB-Phase-2-Revision-Log.md` | New | v1.0 | This change record. |
| `docs/HF-DB-Phase-2-Remaining-Open-Decisions.md` | New | v1.0 | Consolidated open-decision index and approver routing. |
| `docs/HF-DB-Phase-2-Cross-Document-Validation.md` | New | v1.0 | Cross-document checks and remaining inconsistencies. |

The six Phase 1 reconciliation artefacts remain unchanged as review evidence.

## 3. Decisions deliberately not made

- No evidence was found to classify the 46 tables into 35 canonical and 11 additions; the split remains unverified.
- MFA policy, CV deduplication, recruiter notes, account closure, organisation verification, retention periods, audit retention, sharing scope, recovery objectives and application reapplication remain open.
- No final lifecycle values or state transitions were approved.
- RLS coverage, policy expressions, production roles, function privileges and trigger implementation remain proposed.
- The logical one-to-many project-evidence model conflicts with the physical single `source_evidence_id` field. The project name/description nullability also differs. Both are recorded for review.

## 4. Change protection and validation

- Branch remains `main`.
- Pre-existing modified roadmap/diagram/physical-schema files and untracked v1.1/PNG files were preserved.
- HF-DB-002 v1.0 and v1.1 source files remain present and were not modified.
- HF-DB-003 approval status remains Product Owner approved; Technical Lead and Security/Privacy reviews remain pending.
- HF-DB-004 remains draft pending approval.
- No commit or push was made.
