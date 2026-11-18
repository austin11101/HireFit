# HireFit Database Documentation — Phase 2 Remaining Open Decisions

| Document Information | Details |
|---|---|
| Project | HireFit |
| Document ID | HF-DB-RECON-008 |
| Version | 1.0 |
| Status | Open-Decision Register — Pending Review |
| Prepared | 13 November 2026 |
| Primary source | HF-DB-002 v1.2 §29 |

## 1. Purpose

This index consolidates unresolved product, technical, privacy/security and operational decisions discovered during Phase 2. The detailed database decisions and carry-forward statuses remain in HF-DB-002 v1.2 §29. This report does not resolve them. “Required approver” identifies the review role; it does not imply approval has occurred.

## 2. Product Owner decisions

| Decision | Topic | Why it matters | Required approver(s) | Current status |
|---|---|---|---|---|
| DB2-OD-002 | Duplicate applications, withdrawal and reapplication | Determines uniqueness constraints and access after withdrawal | Product Owner; Technical Lead for enforcement | Open |
| DB2-OD-011 | Sharing outside applications, recipients and scope | Defines candidate consent/access model and grant policy | Product Owner, Security/Privacy | Open |
| DB2-OD-014 | Assessment score categories/fields | Must agree with approved matching model | Product Owner, Technical Lead | Open |
| DB2-OD-023 | CV file deduplication scope | Affects uniqueness, privacy and file-sharing behavior | Product Owner, Technical Lead, Security/Privacy | Open |
| DB2-OD-024 | MFA policy | Table definitions do not approve methods or required users | Product Owner, Security/Privacy | Open |
| DB2-OD-025 | Recruiter notes | HF-DB-001 includes notes while physical inventory omits them and v1.0 deferred them | Product Owner | Open; excluded from physical inventory unless approved |
| DB2-OD-026 | Account closure and data disposition | `closed` status does not define deletion, anonymisation, legal holds or retained records | Product Owner, Security/Privacy | Open |
| DB2-OD-027 | Organisation verification | Determines MVP scope and whether verification data/workflow is needed | Product Owner | Open |
| DB2-OD-009 | Candidate/recruiter access after withdrawal | Affects privacy and tenant/application access policies | Product Owner, Security/Privacy | Open |
| DB2-OD-010 | Candidate visibility of recruiter assessments | Affects disclosure, API and access-control design | Product Owner, Security/Privacy | Open |
| DB2-OD-019 | Full candidate-project edit history | Latest provenance timestamp is not a full historical record | Product Owner, Security/Privacy | Open |
| DB2-OD-020 | Self-assessment against owned/imported/shared job descriptions | Affects ownership relationships and access model | Product Owner, Technical Lead | Open |
| DB2-OD-030 | Project evidence cardinality | DB-001 models one-to-many evidence; v1.2 stores at most one primary source reference | Product Owner, Technical Lead | Open |
| DB2-OD-031 | Candidate project field requiredness | DB-001 allows missing name/description; v1.2 currently requires both | Product Owner, Technical Lead | Open |

## 3. Security, privacy and Technical Lead decisions

| Decision | Topic | Required approver(s) | Current status |
|---|---|---|---|
| DB2-OD-005/006 | RLS coverage, policy expressions, tenant-context security and connection pooling | Technical Lead, Security/Privacy | Open; policy matrix is proposed only |
| DB2-OD-007/028 | Audit tamper resistance and retention | Technical Lead, Security/Privacy, Product Owner for retention | Open |
| DB2-OD-008 | Retention/deletion periods and legal/privacy rules | Product Owner, Security/Privacy | Open |
| DB2-OD-016 | Backup frequency, recovery point/time objectives | Product Owner, Technical Lead | Open |
| DB2-OD-018 | Typed relational alternatives to polymorphic retention references | Technical Lead, Security/Privacy | Open |
| DB2-OD-021 | Lifecycle values and state transition contracts | Product Owner, Technical Lead | Open; values in §25.1 remain proposed |
| DB004-OD-001–010 | UUID generation, RLS/tenant context, role provisioning, audit protection, recovery, reference data, index strategy, retention, release process | Technical Lead; Security/Privacy; Product Owner by topic | Open in HF-DB-004 v1.1 |
| DB3-OD-001–007 | RLS coverage/threat model/candidate access; audit tamper resistance; partitioning/search; resubmission | Technical Lead, Security/Privacy, Product Owner by topic | Open in HF-DB-003 v1.1 |

## 4. Other v1.1 decisions still open

The following remain in HF-DB-002 §29 and must not be treated as resolved: DB2-OD-001 UUID generation; 003 technology catalogue governance; 004 project taxonomy governance; 012 candidate experience editing policy; 013 skill catalogue; 015 search/semantic matching; 017 recruiter-to-vacancy assignment; and 022 35/11 table classification. DB2-OD-022 remains unverified until the historical classification source is found or a new classification is expressly approved.

## 5. Review order

Resolve product scope decisions before finalizing physical constraints. The Technical Lead should then review the composite-key, FK action/index, transaction and lifecycle enforcement matrix. Security/Privacy should review access, RLS, role grants, audit, tokens, sharing and retention. Until then, HF-DB-002 v1.2 remains a working draft and not implementation-ready.

