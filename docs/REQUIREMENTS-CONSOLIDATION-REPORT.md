# HireFit Requirements Consolidation Report

**Status:** Phase 8A canonical navigation and conflict disposition; not a new Product Owner approval.

> **Subsequent decision update — 18 November 2026:** This report preserves the Phase 8A reconciliation snapshot. PO-PACK-02 has since been approved and reconciled to HF-SRS-001 v2.1 and HF-US-001 v2.2. References below to CV requiredness or assessment behavior as open are historical and superseded; technical enforcement, Security/Privacy review and QA acceptance remain pending.

## Consolidation approach

The new [Requirements Register](REQUIREMENTS-REGISTER.md) places approved Product Owner outcomes, current working specifications, review gates, open decisions and deferred scope in one navigation surface. The original decision and requirements documents remain intact as source evidence. Later explicit decision records govern prior draft recommendations; no recommendation was promoted to approval.

## Governing source order

1. HF-SRS-001 v2.0 and HF-US-001 v2.1 are the current Product Owner-approved requirements baselines. HF-US-001 v2.1 records the explicit PO-PACK-01 decision; explicit decision records govern only their stated outcomes and are reconciled to the current baselines.
2. Phase 7B DB1–DB4/API/architecture reconciliation received explicit Technical Lead follow-up approval on 17 November 2026 at the scope documented in the Phase 7B reports. That approval does not extend to later SRS-alignment amendments or unresolved technical choices, which require separate Technical Lead review. Independent Security/Privacy review remains pending.
3. Phase 5C documents and analyses are historical evidence. Where their outdated wording conflicts with current SRS/User Stories guidance, do not carry it forward as an active requirement.
4. Phase 7A and earlier reports remain historical analysis; their dated specification references are not current versions.

## Decisions carried forward

The register covers one-active application and approved lifecycle; withdrawal/revocation; candidate assessment summary/challenge; project evidence and nullable fields; organization membership; project provenance; JD authorization; drafts; offer lifecycle; and excluded/deferred notes, organization verification and general sharing. Physical designs, access enforcement, storage, retention and implementation remain distinct decisions.

## Material stale/conflicting statements to reconcile before implementation

| Source wording/theme | Current governing requirement | Trace and treatment |
|---|---|---|
| Earlier DB1 unconditional unique candidate/vacancy constraint and earlier statements that duplicate/reapplication policy was open | One active application; new ID/history for subsequent allowed submission or reconsideration | Superseded by approved DB2-OD-002/DB3-OD-007 and Phase 6 lifecycle approvals; DB1 v2.2 / DB2 v1.3 carry business rule, technical enforcement open |
| One project evidence pointer / one-evidence-per-project assumption | Multiple evidence records and candidate/CV-version provenance | Superseded by approved DB2-OD-030; relational physical association remains TL open; inventory remains 46 pending separate explicit approval for any increase |
| Project name/description required in physical rows | Both may be NULL; workflow-specific validation and explicit assessment eligibility; never fabricate or infer absent experience | Superseded by approved DB2-OD-031 in DB2 v1.3 and DB1 v2.2 |
| Stale application statuses/transitions, or treating `HIRED` as application state | Approved transition graph; `ACCEPTED` is candidate response; `HIRED` downstream by default | Phase 6A/6B approvals; current lifecycle addenda and API mapping govern; legacy record mapping still TL open |
| Recruiter notes, mandatory organization verification, vacancy assignment, general sharing or project-edit-history proposals described as included | Notes excluded; verification deferred absent explicit acceptance criterion; organization membership permissions without assignment; general sharing deferred; no history without dispute requirement | Explicit DB2-OD-025/-027/-017/-011/-019 decisions; current references listed in register |
| MVP scope and SRS planning documents state stack and features without current approval status | Treat as source/planning proposals until aligned with current baseline and decision records | SRS v2.0, MVP v1.0 and roadmap are retained; no new scope inferred |
| Technical draft makes application CV fields non-null / assumes a submitted CV | SRS FR-109 binds a CV version when provided; US-050 leaves mandatory-CV policy open | PO-PACK-02; DB1/DB2/DB3/API/migration/architecture drafts now mark nullability and no-CV behavior conditional; no physical implementation approved |
| API proposal assigns the organisation creator an owner role | SRS FR-082 allows eligible recruiter creation, while US-035 acceptance criteria and MVP-status text conflict on creation and initial permissions | PO-PACK-07; API role/response details are illustrative and blocked pending Product Owner reconciliation |

## Superseded requirement traceability

The [Requirements Register](REQUIREMENTS-REGISTER.md#deferred-superseded-requirements-traceability) records the original source, replacement, reason, governing decision and effective versions for identified high-impact changes. Phase 7B R-01–R-24 and its traceability reports retain the broader reconciliation details. Older Phase 7A finding statements are historical snapshots, not active requirements.

## Unresolved source governance

The SRS and User Stories v2.0 are the Product Owner-approved baselines (17 November 2026). Open questions within them remain open and are collected in the consolidated Product Owner decision pack. The approved files have not been revised by this programme. The RFQ's current binding status is unknown and must be confirmed by its owner before it is treated as a requirement source.

## Documentation QA review — 17 November 2026 (in progress)

This is a documentation review, not independent QA approval or verification of application behavior. Corrected outside the approved SRS/User Stories: recruiter notes are explicitly excluded from MVP in HF-BR-001; rejection access in working technical documents follows SRS §5.7, with post-rejection assessment access left open; Phase 5C material is classified as historical where inconsistent with the approved baseline. The approved SRS FR-138 marks comparison Must while approved US-056 retains a pending priority; this source-baseline ambiguity is flagged in PO-PACK-03. SRS FR-082 and US-035 conflict on organization creation/initial role (PO-PACK-07); CV requiredness remains open under PO-PACK-02. Neither issue was resolved by changing an approved requirements document. Remaining findings include unresolved PO policies in PO-PACK-01–17 and incomplete requirement-to-test evidence. QA remains **In Progress**; no acceptance, implementation, or test results are claimed.

## Full documentation reconciliation — 17 November 2026

### Canonical baseline and current documents

HF-SRS-001 v2.0 (`docs/SoftwareRequirementsSpecification.md`) and HF-US-001 v2.1 (`docs/User StoriesandAcceptanceCriteria.md`) are the current approved requirements baselines. SRS v2.0 remains unchanged. HF-US-001 v2.1 is the controlled Product Owner-approved reconciliation of PO-PACK-01, dated 17 November 2026. Technical/security/QA gates remain distinct. Current working artifacts are DB1 v2.4, DB2 v1.5, DB3 v1.4, DB4 v1.3, API v2.3, ARCH v2.3 and HF-DB-MAP-001 v2.0. The exact paths, statuses and history are listed in `DOCUMENT-REGISTER.md`.

DB2 v1.5 is a requirements-aligned physical working draft, not an approved schema or ERD. Its proposed inventory remains 46 tables. The traceability mapping records all 46 table correspondences and identifies unresolved entities/constraints without adding tables or implying DDL approval.

### Conflict disposition

| Topic | Reconciliation outcome | Status / evidence |
|---|---|---|
| Requirements authority | Approved SRS/US v2.0 take precedence over Phase 5C and older technical proposals. Historical approvals remain controlling only within their recorded scope. | Resolved; SRS/US headers and Document Register |
| Recruiter access after rejection | Ordinary recruiter review access ends on final rejection under SRS §5.7; post-rejection ordinary assessment access remains undecided. | Partial; PO-PACK-01; no access mechanism selected |
| CV requiredness | An application references a CV version when provided; whether submission and assessment require a CV remains open. | Open; SRS FR-109, US-050, PO-PACK-02 |
| Comparison/ranking | SRS FR-138 labels comparison Must; US-056 priority and acceptance remain pending, and ranking/permission scope is unresolved. | Open approved-source conflict; PO-PACK-03 |
| Organisation creation and initial owner | SRS FR-082 permits eligible recruiters to create an organisation; US-035 acceptance criteria conflict with its MVP status, which leaves independent creation and initial permissions unresolved. | Open approved-source conflict; PO-PACK-07 |
| Organisation membership/assignment | MVP uses organisation-level membership/permissions; separate vacancy assignment is deferred. Creator role, invite, role names and permissions are not settled by that approval. | PO-Approved DB2-OD-017; remaining policy open |
| Project evidence | Multiple evidence records per project with candidate/CV-version provenance are approved; current single pointer is insufficient. Relational implementation and indexing remain technical choices. | PO-Approved DB2-OD-030; TL validation pending |
| Nullable project fields | Project name/description may be NULL; workflow validation and assessment eligibility are explicit and must not fabricate missing data. | PO-Approved DB2-OD-031; technical rules pending |
| Drafts, application lifecycle, offer, challenge and reconsideration | Approved business outcomes are retained; physical persistence, concurrency, lineage and API enforcement are not selected by the business decision. | Business rules resolved where explicit; implementation details open to TL/Security review |
| Recruiter notes, verification, edit history, sharing | Notes excluded from MVP; verification deferred absent an acceptance requirement; general sharing deferred; no immutable project history absent a dispute need; JD self-assessment only for owned/authorized JDs. | PO-approved decisions recorded in matrix; physical grants remain open |
| Tenant isolation/RLS | Tenant authorization remains mandatory; RLS is a candidate control only and has no Security/Privacy approval. | Open; Security/Privacy review pending |
| Notification preferences | SRS FR-162 requires preference capability; no confirmed physical representation exists in the 46-table schema. | Traceability gap; PO/Technical Lead/security interpretation required before schema approval |
| Retention, deletion, audit and operations | No retention periods, deletion mechanism, backup duration or service-level values are inferred from technical proposals. | Open; PO/Operations and Security/Privacy dependencies |

### Schema alignment and gaps

HF-DB-MAP-001 v2.0 maps each current physical table to logical concepts and requirement/story evidence, and records principal ownership, versioning, integrity and decision gates. DB1 §27 references DB2 v1.5; DB1 §28.6 and DB2 §34 record the remaining source ambiguities. Reconciliation did not alter the 46-table inventory or choose a physical representation for project evidence, application drafts, idempotency, assessment challenge, shared-JD authorization, notification preferences or comparison snapshots. The application-CV and assessment-CV nullability conflict is specifically conditional on PO-PACK-02. No DDL, migration or application code was generated or changed.

### Document consolidation and disposition

Canonical navigation is README → PROJECT-BASELINE → DOCUMENT-REGISTER, REQUIREMENTS-REGISTER and OPEN-DESIGN-DECISIONS. Working technical documents retain their detail; the mapping register centralizes crosswalk evidence. Phase 5C reports and earlier Phase 2–7 materials remain historical approval/review evidence. No files were deleted, renamed, moved or archived: exact duplicates were not found, and legacy materials either preserve provenance or contain user-owned changes. `Entity Relationship diagram.md` contains integrity guidance, not entity/relationship notation; it remains an integrity reference and is not represented as an ERD.

Legacy architecture PNGs and relationship visuals remain unchanged explanatory references because their provenance/version authority is unclear. The Phase 8B D06 SVG/PNG is a partial proposed database diagram, not an authoritative ERD. Existing D00–D12 visuals remain proposals; diagram production/approval is a later gated activity. No image was replaced or promoted to authority.

### Validation and remaining approvals

The repository inventory includes 46 proposed physical tables. SRS v2.0 and User Stories v2.0 remain approved, unchanged requirements; no database schema, diagram, migration, or application source was implemented. `git diff --check` and Markdown local-link checks are recorded in the completion report after final verification. Outstanding gates include PO-PACK open/conflicting items, Technical Lead physical-design review, independent Security/Privacy review, QA traceability/acceptance, and final ERD/schema approval. ERD preparation may proceed only as a clearly labeled proposal; an authoritative ERD is not ready while key cardinalities, optionality and access policy are unsettled.
