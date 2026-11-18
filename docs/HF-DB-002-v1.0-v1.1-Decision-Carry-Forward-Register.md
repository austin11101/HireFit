# HF-DB-002 v1.0 to v1.1 Decision Carry-Forward Register

| Document Information | Details |
|---|---|
| Project | HireFit |
| Document ID | HF-DB-002-RECON-001 |
| Version | 1.0 |
| Status | Review Artefact — Proposed Reconciliation |
| Sources | HF-DB-002 v1.0 and v1.1; related specifications cited below |
| Prepared | 13 November 2026 |

## 1. Purpose and limits

This register checks each explicit open database decision in v1.0 against v1.1 and records the disposition that can be supported by repository evidence. It also records material requirements from v1.0 that must not be lost. An item absent from v1.1 is not treated as resolved. This report does not alter either source schema or approve a product/technical decision.

The source files remain at `docs/Physical PostgreSQL Database Schema.md` (v1.0, user-modified) and `docs/HF-DB-002 — Physical PostgreSQL Database Schema.md` (v1.1, untracked user-created draft).

## 2. v1.0 decision carry-forward

| Original v1.0 decision / requirement | v1.0 section | v1.1 equivalent | Current disposition | Evidence | Required action | Approval required |
|---|---|---|---|---|---|---|
| PostgreSQL RLS recommended as defence in depth; policy design pending | §20 DB-OD-001; §16.2 | §§21.1–21.5; DB2-OD-005/006 | Preserved and elaborated; still open | HF-DB-003 §§9.1–9.5 and DB3-OD-001–003 | Retain as unresolved; align staged coverage and candidate policies | Yes — Technical Lead, Security/Privacy |
| Duplicate active applications / reapplication after withdrawal | §20 DB-OD-002 | DB2-OD-002; §24.3 | Preserved and expanded | HF-DB-003 §6.5 and DB3-OD-007 | Specify allowed repeat/withdrawal lifecycle before uniqueness constraints | Yes — Product Owner |
| Global CV file-hash uniqueness not assumed | §20 DB-OD-003; §15.2 | No explicit equivalent; file hash appears in CV version model | Missing as a decision | HF-DB-002 v1.1 §9.2; HF-DB-003 §§5.1–5.4 | Restore decision: global or scoped deduplication, privacy implications, and uniqueness policy | Yes — Product Owner, Technical Lead, Security/Privacy |
| MFA supporting tables proposed; final MFA policy pending | §20 DB-OD-004 | Tables in §6.5–6.6; no explicit MFA policy open decision | Partly represented; decision missing | HF-SEC-001 authentication sections; HF-API-001 authentication sections | Restore policy decision covering enabled methods, recovery and enforcement; schema tables do not settle policy | Yes — Product Owner, Security/Privacy |
| Sharing recipient/purpose rules pending | §20 DB-OD-005; §10.1 | §14; DB2-OD-011 | Preserved, but v1.1 adds ownership/recipient details | HF-DB-003 §8; HF-SEC-001 sharing/access sections | Keep scope and recipient eligibility open; verify exactly-one-recipient constraint | Yes — Product Owner, Security/Privacy |
| Recruiter notes excluded until requirements confirm | §20 DB-OD-006 | Not in v1.1 register; no table in 46 inventory | Missing as decision; exclusion may be weakened by frontend PNG | HF-DB-001 §11.6 has `application_notes`; HF-DB-002 v1.0 says deferred; Frontend Component Architecture.png shows internal recruitment notes | Preserve exclusion until approved requirement; reconcile HF-DB-001 and diagram | Yes — Product Owner |
| Immutable assessment records recommended; assessment history policy pending | §20 DB-OD-007 | §§24.4, 24.6; DB2-OD-014 | Preserved and elaborated; recalculation lifecycle remains open | HF-DB-003 §7.6; HF-ME-001 reproducibility/versioning sections | Define corrections, reruns and supersession without mutating completed assessment evidence | Yes — Product Owner, Technical Lead |
| Retention periods require legal/product policy | §20 DB-OD-008; §§12.3, 17 | §17.3; DB2-OD-008/018 | Preserved and elaborated | HF-SEC-001 retention sections; HF-DB-004 DB004-OD-009 | Define record classes, triggers, legal holds, deletion and backup treatment; no period is approved | Yes — Product Owner, Security/Privacy |
| Account closure deletion/anonymisation workflow pending | §20 DB-OD-009 | `users.account_status` includes `closed`; no matching workflow decision | Partly represented as a status only; workflow decision missing | HF-SRS-001 account lifecycle and privacy requirements; HF-SEC-001 data subject rights | Restore decision for closure, anonymisation, retention exceptions and dependent data | Yes — Product Owner, Security/Privacy |
| Organisation verification fields/workflow pending | §20 DB-OD-010 | `organisations` definition; no verification decision | Missing as decision | HF-MVP-001 organisation scope; HF-SRS-001 recruiter/org requirements | Restore if verification is in scope; otherwise explicitly defer and avoid implying verified organisations | Yes — Product Owner |
| Skill catalogue vs versioned normalization data pending | §20 DB-OD-011 | DB2-OD-013; `technologies` table | Partly represented; technology catalogue differs from skills catalogue | HF-DB-001 §§8.3, 9.3; HF-BR-001 skill normalization rules | Keep skills and technologies separate unless approved conceptually; decide ownership, curation and retirement | Yes — Product Owner, Technical Lead |
| Search initially PostgreSQL full-text; external search not assumed | §20 DB-OD-012 | DB2-OD-015 | Preserved with vector/semantic option | HF-ARCH-001 search/scalability sections; HF-ME-001 semantic matching sections | Clarify first-release search capability and any extension approval gate | Yes — Product Owner, Technical Lead |
| CV versions and submitted application snapshots retain exact historical context | §§6.2, 9.1, 14 | §§19.4–19.6, 24.1–24.3 | Preserved and strengthened | HF-DB-003 §§5–6; HF-DB-004 §6 | Verify exact composite relationships and immutable snapshot columns against DDL-level spec | Yes — Technical Lead |
| Extracted evidence must preserve source and provenance | §§6.3–6.4, 14 | §§9.3–9.4, 19.4 | Preserved and elaborated | HF-DB-003 §§5.2–5.4; HF-BR-001 provenance rules | Verify candidate-entered, extracted and candidate-edited provenance and source retention | Yes — Technical Lead; Product Owner for edit history |
| Project evaluations distinguish direct/related evidence and avoid double-counting | §11.4; §14 | §§15.3–15.4, 19.6 | Preserved and elaborated | HF-DC-001 §§4–6; HF-BR-001 project rules; HF-ME-001 | Verify composite source project linkage and per-assessment uniqueness | Yes — Technical Lead |
| Assessment context is self-assessment or recruiter applicant assessment with versioned inputs | §§11.1–11.3 | §§15.1–15.4, 19.6 | Preserved; source-context constraints need validation | HF-DB-003 §§7.1–7.4; HF-ME-001 contexts | Verify mutually exclusive source references and exact application/CV/vacancy snapshot links | Yes — Technical Lead |
| Explicit FK deletion behavior and index coverage | §§14–15 (general) | §§19–20 | Expanded, but no evidence every FK has explicit action/index | HF-DB-003 §§3–8; HF-DB-004 §§5–8 | Complete FK-by-FK matrix; document `ON DELETE` semantics and referencing index evidence | Yes — Technical Lead |
| Audit events protected from unauthorized modification and retained under policy | §§13.3, 17, 19 | §§18.3, 22, 28, DB2-OD-007 | Preserved and strengthened; retention unresolved | HF-DB-003 audit controls and DB3-OD-004; HF-DB-004 DB004-OD-005 | Define append-only enforcement, privileged correction, export/retention and access model | Yes — Technical Lead, Security/Privacy |
| Testing of schema, composite integrity, tenant isolation and RLS | §19 | §§30 and related sections; explicit testing section was reorganized | Moved/reduced in visibility; verify completeness | HF-DB-003 §§20–21; HF-DB-004 §13 | Retain a traceable test requirement matrix; do not claim tests executed | Yes — Technical Lead, Security/Privacy |
| Database backup/recovery needs defined | §19.3 | DB2-OD-016 | Preserved and expanded | HF-DB-004 §7.4 and DB004-OD-006 | Approve RPO/RTO, frequency and recovery validation | Yes — Product Owner, Technical Lead |

## 3. Other material v1.1 decisions to retain as open

The following v1.1 items are valid unresolved matters, not approvals: UUID generation; technology and project-type governance; tenant-context security; application access after withdrawal; recruiter result visibility; sharing outside applications; candidate experience editing and full edit history; score categories; application assignment; polymorphic retention references; self-assessment source ownership; lifecycle value approval; 35/11 inventory classification. Keep their IDs stable unless a controlled decision-register change is approved.

## 4. Reconciliation outcome

The v1.0 decision list cannot be considered fully carried forward until the missing items above are restored or supported by explicit resolution evidence. No source documents were changed. Recommended action: incorporate the missing decisions in a proposed v1.2 change set, preserving unresolved status and assigning approvers.
