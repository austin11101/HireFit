# HF-DB-002 v1.2 Proposed Change Plan

| Document Information | Details |
|---|---|
| Project | HireFit |
| Document ID | HF-DB-002-RECON-006 |
| Version | 1.0 |
| Status | Review Artefact — Awaiting Product Owner Review and Authorization |
| Target document | HF-DB-002 v1.1 working draft |
| Proposed target | HF-DB-002 v1.2 — Authoritative Working Draft; Pending Technical Lead and Security/Privacy Review |
| Prepared | 13 November 2026 |

## 1. Objective and guardrails

This is a proposed change set only. It does not edit HF-DB-002 v1.1, v1.0, HF-DB-001 or any other source document. Preserve the 32-section structure and all 46 physical table names. Do not represent any unresolved item as approved. The target status is a working-draft status and does not mean approved or implementation-ready.

## 2. Proposed section changes

| v1.1 section(s) | Proposed change | Reason / evidence | Approval path |
|---|---|---|---|
| Document metadata | Change status wording to “Authoritative Working Draft — Pending Technical Lead and Security/Privacy Review” only in the later authorized v1.2 edit; preserve approval rows as pending | User-directed working baseline; current v1.1 says Draft — Pending Review and Approval | Product Owner confirmation; preserve actual reviewer status |
| §5 | Keep the 46 table names/count. Add linked 35/11 classification only after evidence is found or a per-table proposal is explicitly accepted; otherwise state classification unresolved | Reconciliation report 002; DB2-OD-022 | Product Owner + Technical Lead |
| §§6–18 | Keep table definitions; reconcile names and concepts with DB-001 logical mapping, including candidate profile/CV/project/requirement/evidence structures | Mapping report 003 | Technical Lead; Product Owner where feature scope changes |
| §§6.3–6.6 | Add explicit token identity, hashed token storage, expiry, single-use and MFA policy references only after auth decisions are confirmed | v1.0 carry-forward; HF-SEC-001/API | Security/Privacy + Technical Lead; Product Owner for MFA policy |
| §§7, 9, 19.4, 25 | Restore explicit open decision for global/scoped CV deduplication; clarify candidate-entered/extracted/edited provenance and that latest edit time is not full edit history | v1.0 DB-OD-003; DB2-OD-019; HF-BR-001 | Product Owner + Technical Lead; Security/Privacy for retention |
| §§8, 13–15 | Preserve recruiter notes as excluded/deferred until approved; clarify sharing scope, recipient rule and application access distinction | v1.0 DB-OD-006; DB-001 §11; frontend diagram conflict | Product Owner + Security/Privacy |
| §§13, 15, 24 | Add cross-reference/matrix for immutable application snapshots and exact assessment source context; no new tables | HF-DB-003 §§6–7; HF-DB-004 §6 | Technical Lead |
| §§19–20 | Add FK-by-FK register or referenced appendix: target unique key, column order, nullability, delete action, index coverage and constraint name | Technical integrity report 005 | Technical Lead |
| §21 | Label coverage/policy matrix as proposed; reconcile organization-first staging, candidate policy, missing-context deny behavior, connection pooling and threat limitations | HF-DB-003 §9; HF-DB-004 §9 | Security/Privacy + Technical Lead |
| §§22, 24, 26, 28 | Separate required controls from proposed enforcement; specify controlled-function privilege model, trigger ownership, correction/break-glass route, and audit retention as unresolved where undecided | Technical integrity report 005 | Technical Lead + Security/Privacy; Product Owner for retention policy |
| §23 | Clarify transaction and concurrency requirements for application submit, version creation, assessment completion, retry/idempotency and grant revocation, without prescribing unapproved implementation | HF-ARCH-001 async flows; HF-DB-004 | Technical Lead |
| §§17, 29 | Restore v1.0 decisions missing from v1.1: file deduplication, MFA policy, recruiter notes, account closure, organisation verification; retain retention/audit retention and recovery objectives explicitly | Carry-forward register 001 | Product Owner; Security/Privacy for privacy/security items |
| §25 | Keep lifecycle values marked proposed until matched to SRS/API and approved; distinguish value CHECKs from legal state transitions | DB2-OD-021; DB-003 §11 | Product Owner + Technical Lead |
| §29 | Carry forward all unresolved v1.1 items plus v1.0 decisions not evidenced as resolved. Preserve existing IDs where possible and avoid fabricated status | Carry-forward register 001 | Product Owner and named reviewers per decision |
| §30 | Retain acceptance criteria but distinguish documentation review, design approval and implementation/test evidence | Prevent draft claims from being read as implementation proof | Technical Lead + Security/Privacy |
| §31 | Cross-check relationship summary against actual table definitions, composite constraints and mapping; label as summary, not ERD | ERD is excluded in this phase | Technical Lead |
| §32 | Preserve all approval rows/status as pending unless documented approval evidence is supplied | Approval governance | Each actual approver |

## 3. Decisions needed before preparing v1.2 text

| Decision | Required authority | Effect if unresolved |
|---|---|---|
| Evidence/source for canonical 35 and additions 11 | Product Owner + Technical Lead | Keep classification unresolved; do not classify tables. |
| Candidate sharing outside applications and recipient types | Product Owner + Security/Privacy | Keep grant schema as proposed; no broader access semantics. |
| MFA methods and recovery policy | Product Owner + Security/Privacy | Do not treat MFA tables as an approved policy. |
| Account closure and retention/deletion | Product Owner + Security/Privacy | No retention period or deletion workflow can be finalized. |
| Recruiter notes and organisation verification | Product Owner | Maintain excluded/deferred status. |
| Skills/technology/project taxonomies | Product Owner + Technical Lead | Keep reference catalogue governance open. |
| RLS coverage/context, roles, trigger functions | Technical Lead + Security/Privacy | Keep RLS/privilege proposals non-approved. |
| State values/transitions and assessment recalculation | Product Owner + Technical Lead | Do not finalize CHECK/transition behavior. |

## 4. Proposed review sequence

1. Product Owner reviews the six reconciliation artefacts and resolves scope decisions or assigns approvers.
2. Technical Lead reviews physical mappings, PK/FK/composite keys, delete behavior, indexes, lifecycle mechanisms and migration boundaries.
3. Security/Privacy reviewer assesses RLS, role privileges, sharing, audit tamper protection, token handling and retention.
4. Incorporate only authorized decisions into a proposed v1.2; keep all other items visibly open.
5. Review a full diff and cross-document consistency before seeking document approval.

## 5. Explicitly excluded actions

No source schema edits, renames, moves, deletes, archives, ERD generation, migration/DDL work, application changes, database actions, commits or pushes are part of this change plan. Those require a later explicit authorization.
