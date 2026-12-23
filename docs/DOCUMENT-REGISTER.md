# HireFit Document Register

**Version:** 1.2 · **Purpose:** Identify current authority, working references and historical evidence. Updated 18 November 2026 after PO-PACK-02 requirements reconciliation.

## Current working specifications

| ID | Exact file | Version | Status / use |
|---|---|---:|---|
| HF-DB-001 | `docs/DatabaseDesignSpecification.md` | 2.4 | Requirements-aligned logical working design; Phase 7B follow-up validation approved 17 Nov; current post-Phase-7B amendments need separate Technical Lead review; Security/Privacy and QA pending |
| HF-DB-002 | `docs/HF-DB-002 — Physical PostgreSQL Database Schema v1.5.md` | 1.5 | Requirements-aligned physical working draft; 46-table reference inventory; Phase 7B follow-up approved, current amendments/physical choices need separate TL review; not approved ERD/schema |
| HF-DB-MAP-001 | `docs/HF-DB-001-to-HF-DB-002-Logical-Physical-Mapping.md` | 2.0 | Current requirements-to-schema traceability register; separate Technical Lead review pending |
| HF-DB-003 | `docs/Database Integrity, Constraints and Tenant Isolation Specification.md` | 1.4 | Requirements-aligned integrity working specification; Phase 7B validation approved; current amendments and detailed design need separate TL review; Security/Privacy and QA pending |
| HF-DB-004 | `docs/Database Migration and Seeding Strategy.md` | 1.3 | Migration planning draft; Phase 7B validation approved at recorded scope; later reconciliation and execution review separate; no migration execution authorized |
| HF-API-001 | `docs/REST API Specification.md` | 2.3 | Requirements-aligned API working draft; Phase 7B validation approved; current amendments and implementation details need separate TL review; Security/Privacy and QA pending |
| HF-ARCH-001 | `docs/System Architecture and Infrastructure Design.md` | 2.3 | Requirements-aligned architecture working draft; Phase 7B validation approved; current amendments and design proposals need separate TL review; Security/Privacy and QA pending |

The Product Owner confirms that the Technical Lead explicitly approved Phase 7B follow-up validation on 17 November 2026. This approval closes the Phase 7B document-level follow-up gate for the six reconciled specifications at the scope recorded in the Phase 7B reports. A separate Technical Lead review remains for later SRS-alignment amendments and unresolved technical designs; this is not a reversal or pending status of the Phase 7B approval. No open mechanism, ERD, migration, or implementation is approved by that validation.

## Product and functional requirements references

The [Match Scoring Research and Design](MATCH-SCORING-RESEARCH-AND-DESIGN.md) document maps the supplied survey to existing scoring categories. It is a proposal for review and does not approve weights or implementation.

The [Match Scoring Calibration and Validation](MATCH-SCORING-CALIBRATION-AND-VALIDATION.md) pack contains synthetic cases and a proposed calibration procedure. Independent review and production approval remain pending.

| File | Current status | How to use |
|---|---|---|
| `docs/SoftwareRequirementsSpecification.md` (HF-SRS-001 v2.1) | Product Owner Approved 18 November 2026; QA In Progress; Security/Privacy Pending | Current requirements baseline; v2.1 records PO-PACK-02 and preserves original v2.0 history |
| `docs/HireFit — Two-Sided MVP Product Scope and Operating Model.md` (HF-MVP-001 v1.0) | Initial planning draft; predates later approvals in several areas | Context only; approved decisions/register govern conflicts |
| `docs/User StoriesandAcceptanceCriteria.md` (HF-US-001 v2.2) | Product Owner Approved 18 November 2026; QA In Progress; Security/Privacy Pending | Current approved user-story baseline; v2.2 reconciles PO-PACK-02 and preserves v2.1 PO-PACK-01 history |
| `docs/BusinessRulesandMatchingEngineSpecification.md` (HF-BR-001 v2.1) | Reconciliation working draft; not separately approved; comparison priority conflicts between SRS FR-138 and US-056; recruiter notes excluded | Matching and workflow rule detail; proposed scoring/AI behavior is not an approval source |
| `docs/MatchingEngineTechnicalDesignSpecification.md` (HF-ME-001) | Technical design reference | Scoring implementation detail; do not infer approval outside its sign-off |
| `docs/Security, Privacy and POPIA Compliance Specification.md` (HF-SEC-001) | Security/privacy requirements reference; review gate pending | Requires independent Security/Privacy review; no compliance claim inferred |
| `docs/Product Roadmap, Development Phases and Sprint Plan.md` | Existing roadmap, modified before Phase 8A; historical phase sequencing may be stale | Planning history; confirm current plan against this baseline |
| `docs/RFQdocument.mD` | Procurement/request reference, authority and current applicability not established | Preserve; investigate with owner before using as binding requirements |

## Decision and approval evidence

| Exact file/location | Authority / status |
|---|---|
| `docs/HF-DB-Phase-4-Approval-and-Decision-Matrix.md` | Compact approval matrix; Product Owner decisions and distinct review gates |
| `docs/HF-DB-Phase-4-Product-Owner-Decision-Brief.md` | Decision context/recommendations plus approved decisions |
| `docs/HF-DB-Phase-5A-Remaining-Product-Owner-Decisions.md` | Remaining PO decision register with later approval status cross-references |
| `docs/system-design/PHASE-9A-PO-PACK-01-DECISION-RECORD.md` | Explicit Product Owner decision record for final-rejection assessment access; enforcement/security/QA reviews pending; implementation not authorized |
| `docs/system-design/PHASE-9A-PO-PACK-02-DECISION-RECORD.md` | Explicit Product Owner decision record for optional application CV and mandatory validated CV before assessment; technical/security/QA reviews pending; implementation not authorized |
| `docs/HF-DB-Phase-5C-Product-Owner-Decision-Form.md` and related Phase 5C analyses | Historical decision evidence; outdated wording is not current guidance where it conflicts with approved HF-SRS-001 v2.1 / HF-US-001 v2.2 |
| `docs/HF-DB-Phase-6A-Product-Owner-Decision-Recording-Report.md` | Explicit decision evidence; current applicability is cross-referenced in the Phase 4 matrix and Requirements Register |
| `docs/HF-DB-Phase-6B-Final-Product-Owner-Decision-Recording-Report.md` | Lifecycle/drafts PO approval evidence dated 16 Nov 2026 |
| `docs/phase-7a/` | Eleven Phase 7A analysis/reconciliation reports; historical findings and approval handoff |
| `docs/phase-7b/` | Seven Phase 7B reports; current reconciliation outcomes and remaining gates |
| `docs/HF-DB-Phase-4-Technical-Lead-Review-Checklist.md`, `docs/HF-DB-Phase-6-Technical-Validation-Summary.md` | Technical review evidence, scoped; later changes need follow-up validation |
| `docs/HF-DB-Phase-4-Security-Privacy-Review-Checklist.md`, `docs/HF-DB-Phase-5C-Security-Privacy-Review.md`, `docs/phase-7b/HF-DB-Phase-7B-Security-Privacy-Dependencies.md` | Security/Privacy review materials/dependencies; approval remains pending |

## Architecture and diagram references

| File | Classification |
|---|---|
| `docs/system-design/` | Phase 8A conceptual design proposals; new entry point, not approved technical architecture |
| `docs/High-Level System Architecture Diagram.md` + `.png` | Legacy explanatory architecture; diagram hard-codes Laravel/React/PostgreSQL versions that are not verified as implemented and omits current unresolved boundaries. Outdated as a current architecture; retain for historical context only |
| `docs/Backend Component Architecture.md` + `.png` | Explanatory component reference; not implementation evidence or current approved module architecture |
| `docs/Frontend Component Architecture.md` + `.png` | Explanatory UI/component reference; file modified before Phase 8A; preserve and treat as nonauthoritative until reconciled against current user/story baseline |
| `docs/Core Assessment Interaction Diagram.md` + `.png` | Explanatory assessment flow; incomplete for current candidate/recruiter access, challenge and authorization requirements; not current complete system context |
| `docs/Entity Relationship diagram.md` | Database integrity/constraints narrative, not a genuine ERD; preserve as integrity reference pending owner-approved replacement |
| `docs/high-level relationship structure.png` | Legacy partial relationship view with older entity cardinalities; no reliable version/provenance; historical only, not schema authority |
| `docs/mermaid-diagram (4).png` | Legacy partial physical ERD with incomplete/old entity fields and relationships; historical only, superseded by DB2 v1.5 mapping and proposed D06; not valid as current schema |
| `docs/system-design/diagrams/rendered/D00`–`D12` (SVG/PNG) and matching sources | Current proposed design set. D00 is regenerated contact sheet; D01–D05/D07–D12 are explanatory architecture, workflow, assessment and security proposals. D06 maps all 46 HF-DB-002 v1.5 tables and principal relationships, with unresolved physical alternatives explicit; not an approved ERD. Formal Product Owner/Technical Lead/Security/Privacy/QA review remains as applicable |

## Historical, superseded, and duplicate material

Root-level `HF-DB-Phase-2*`, `HF-DB-Phase-3*`, `HF-DB-Phase-4*`, `HF-DB-Phase-5A*`, `HF-DB-Phase-5C*`, `HF-DB-Phase-6*`, `HF-DB-Phase-6A*`, and `HF-DB-Phase-6B*` files are decision/review history. Retain each; later records govern current status. DB2 v1.0 (separate legacy filename), v1.1 (unversioned HF-DB-002 title), v1.3 and v1.4 are superseded working versions preserved as version lineage; v1.5 is current. `Physical PostgreSQL Database Schema.md` is DB2 v1.0 and is not a second current schema. Phase 1 mapping and reconciliation files are historical evidence; HF-DB-MAP-001 v2.0 is the current mapping. No byte-identical Markdown or PNG copies were found, and semantic overlap alone did not establish a safe deletion because the older files record distinct source states and decisions.

Phase 7B reports are dated snapshots. Their 16 November statements that follow-up validation was pending are superseded by the 17 November approval amendment in the same reports and the approval traceability record. Current post-Phase-7B changes are separately identified as requiring review where applicable.

Supporting DB2 review artifacts remain available: `HF-DB-002-46-Table-Inventory-Reconciliation.md` (46-name and 35/11 classification audit), `HF-DB-002-Cross-Document-Consistency-Report.md`, `HF-DB-002-Technical-Integrity-and-Security-Review.md`, `HF-DB-002-v1.0-v1.1-Decision-Carry-Forward-Register.md`, and `HF-DB-002-v1.2-Proposed-Change-Plan.md`. These are dated analysis, not current specifications. Phase 2–6 decision records and Phase 7A/7B reports likewise preserve governance evidence. Current open decisions are consolidated in `OPEN-DESIGN-DECISIONS.md` and PO-PACK; historical detailed analyses are not silently replaced.

## Repository entry points

`README.md` → this register → [baseline](PROJECT-BASELINE.md), [requirements](REQUIREMENTS-REGISTER.md), [open decisions](OPEN-DESIGN-DECISIONS.md), [system design](system-design/README.md).
