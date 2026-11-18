# HireFit — Phase 9A Technical Design Review Report

> **Subsequent decision update — 18 November 2026:** This report records the design review as conducted. Since then, the Product Owner approved PO-PACK-01 and PO-PACK-02, and controlled HF-SRS-001 v2.1 / HF-US-001 v2.2 reconcile those policies. Historical passages below that describe either policy as open reflect the review date and are superseded for current requirements. The overall recommendation remains **Not Approved**; technical enforcement and independent Security/Privacy and QA reviews remain pending.

**Review date:** 17 November 2026
**Review authority:** Technical Lead review prepared for formal examination
**Status:** Review draft — no Technical Lead approval is recorded
**Recommendation:** **Not Approved** for design baseline approval in the current form

## 1. Scope and authority

This review evaluates the proposed Phase 8B system design and diagrams D00–D12 against approved HF-SRS-001 v2.0 and HF-US-001 v2.0, and current working HF-DB-001 v2.4, HF-DB-002 v1.5, HF-DB-003 v1.4, HF-DB-004 v1.3, HF-API-001 v2.3, HF-ARCH-001 v2.3 and HF-DB-MAP-001 v2.0. It also considers the detailed design documents in `docs/system-design/`.

The SRS and User Stories remain the controlling requirements. Phase 7B Technical Lead follow-up approval applies only to its recorded six-specification scope; it is not approval of Phase 8B proposals or this review. Product Owner policy decisions, Security/Privacy review and QA remain separate gates. This report does not approve an ERD, schema, infrastructure, code or implementation.

## 2. Executive assessment

The design package has a coherent direction: a single web application, a modular backend, PostgreSQL as the source of truth, private file storage, asynchronous processing, version-pinned assessments, explicit ownership boundaries, and human-controlled recruitment outcomes. Its diagrams consistently label themselves as proposals, and D06 correctly retains the 46-table working inventory without selecting a 47th table.

The package is not yet ready for Technical Lead design approval. The most material issues are:

1. HF-DB-002 §15.1 already contains an assessment discriminator and mutually exclusive context prose, but CV identity/version nullability and the no-CV recruiter branch were not explicit. The follow-up now makes those conditional on PO-PACK-02 and requires pair completeness. Composite references still need Technical Lead validation so PostgreSQL `MATCH SIMPLE` cannot bypass ownership checks.
2. The approved persistent private-draft requirement has no selected, technically validated persistence mapping in the 46-table schema. Its privacy, expiry, deletion and concurrency controls need a design decision.
3. The approved multiple-evidence-per-project relationship still has no physical representation. D06 is correctly conditional, so the physical relationship and inventory implications remain unresolved.
4. CV-requiredness/no-CV assessment behavior, post-rejection assessment access and comparison/ranking policy remain Product Owner decisions. The technical design must keep those branches conditional.
5. API behavior, idempotency, concurrency, queue failure/replay, authorization revocation, audit retention and recovery objectives are not sufficiently specified to validate production reliability and security.

The recommended disposition is **Not Approved** until the correction-required findings are resolved and the indicated Product Owner, Security/Privacy and evidence dependencies are satisfied. This recommendation is for the reviewer’s decision; it does not record or imply a formal rejection by the Technical Lead.

## 3. Review results by design area

| Area | Assessment | Summary |
|---|---|---|
| System architecture | Pass with conditions | Proposed modular-monolith direction is coherent and provider-neutral. Deployment, support boundaries and operational targets need evidence and decisions. |
| Frontend/backend boundaries | Pass with conditions | Route shells and backend policy boundary are clear at conceptual level. API contracts, frontend session/token handling and error states require further specification. |
| Modules and dependencies | Pass with conditions | Domain modules are named and reasonably separated. Dependency direction, transaction ownership and cross-module event contracts are not fully documented. |
| API/service interactions | Further Evidence Required | HF-API-001 provides endpoint concepts, but request/response schemas, error catalogue, replay/idempotency contract and authorization matrix need a complete consistency check. |
| Database entities and relationships | Correction Required / Decision Required | 46-table inventory is preserved; assessment context and nullable composite-reference rules have been clarified in the follow-up; project evidence and draft persistence remain unresolved. |
| Application lifecycle | Pass with conditions | D07 reflects the approved state graph in its notes. Transition diagram is visually crowded and persisted state/history/concurrency mechanisms remain open. |
| Assessment lifecycle | Decision Required | Versioned inputs and correction lineage are represented. Context/nullability wording is clarified; challenge entity/linkage and post-rejection access remain open. |
| Authentication, authorization, tenant isolation | Further Evidence Required | Backend authorization is correctly primary and RLS is only proposed defense-in-depth. Threat analysis, role/grant matrix, trusted context and revocation proof remain outstanding. |
| CV/JD processing | Pass with conditions | Quarantine-before-processing, provenance and candidate review are appropriate. Provider, scan failure, deduplication, retries, retention and authorized JD sharing require decisions/evidence. |
| Background processing and notifications | Further Evidence Required | Queue and worker boundaries are plausible; transactional enqueue/outbox, idempotency, retry/dead-letter, expiry races and preference persistence need specification. |
| Reliability, scalability and observability | Further Evidence Required | No measurable SLO/RPO/RTO, capacity assumptions, alert ownership, restore evidence or operational runbooks are available. |
| Ownership, audit and lifecycle | Decision Required | Ownership and immutable history are emphasized. Retention, deletion, legal hold, privileged access and cross-resource cleanup are not approved or fully designed. |
| Diagram/specification consistency | Correction Required / Decision Required | Proposed diagrams are broadly aligned, but they cannot represent unresolved policies as final; D06’s relationship map is not a full ERD. Specific corrections are in the findings register. |

## 4. Diagram-by-diagram results

| Diagram | Status | Technical Lead review |
|---|---|---|
| D00 — Diagram contact sheet | Pass | Navigation-only composite. It does not add design evidence; review the full-size SVG/PNG for each diagram. |
| D01 — System context | Pass with conditions | Correctly shows user roles and external boundaries at context level. Provider names/selections must remain absent until approved; clarify whether organisation administrators and platform support are distinct actors where relevant. |
| D02 — Container architecture | Pass with conditions | Browser, API, worker, PostgreSQL, object storage, queue and external adapters align to the provider-neutral proposal. Clarify API gateway/runtime responsibilities and transaction/outbox path before approval. |
| D03 — Backend components | Pass with conditions | Domain modules are reasonable; add explicit dependency/ownership rules and identify which service owns transaction boundaries and emits lifecycle events. |
| D04 — Frontend architecture | Further Evidence Required | Candidate and recruiter route shells are clear. The design does not yet establish session storage/CSRF behavior, shared component boundaries, API client error handling or accessibility/security interaction evidence. |
| D05 — Logical domain model | Decision Required | Good separation of concepts from tables. Draft, offer, challenge, project evidence and some assessment relationships are conditional and must stay visibly non-final. |
| D06 — Proposed database relationship map | Correction Required / Decision Required | All 46 names are represented and no new table is added. It is a grouped relationship map, not a complete ERD: exact keys, cardinalities, delete actions, all FKs and optional contexts are not shown. Project evidence is unresolved. The clarified assessment context and nullable CV pair rules still require Technical Lead constraint validation before any ERD approval. |
| D07 — Application lifecycle | Pass with conditions | Notes reflect the approved transition graph and distinguish private drafts from submitted states. Diagram edges/labels are crowded; improve routing or provide a transition table as the primary precise reference. Draft persistence and transactional transition enforcement remain open. |
| D08 — CV processing sequence | Pass with conditions | Quarantine and accepted-only worker flow is directionally sound. Define upload completion authenticity, scan/parser timeout handling, retry/idempotency, object-version binding and cleanup before technical approval. |
| D09 — Matching and assessment architecture | Decision Required | Versioned input and separate candidate/recruiter projections are sound. Keep comparison/ranking and post-rejection access conditional; the diagram now distinguishes JD and vacancy requirement snapshots by context. |
| D10 — Assessment/challenge sequence | Correction Required / Decision Required | The open rejection-access condition is acknowledged. Context/nullability wording and no-CV note are clarified; validate constraints and define challenge persistence, reviewer authorization and safe notification/result projection. |
| D11 — Tenant isolation and authorization | Further Evidence Required | Properly labels RLS as optional defense-in-depth and backend checks as mandatory. It is conceptual and does not demonstrate policy coverage, trusted database context, connection-pool safety, runtime role grants or revocation behavior. |
| D12 — Deployment architecture | Further Evidence Required | Provider-neutral deployment is appropriate. Network, secrets, backup/restore, queue availability, observability, capacity, residency, recovery objectives and operational ownership need validation. |

## 5. Database design review

### 5.1 Inventory and justification

HF-DB-002 v1.5 explicitly lists 46 physical tables and D06 contains those 46 names. The reviewed mapping register provides a requirement/concept trace for the entities, so the inventory has a plausible requirements basis. That trace is not sufficient to establish that every table is necessary, that all table columns are justified, or that each table’s lifecycle/security controls are implementable. In particular, notification preferences are required by SRS FR-162 but are not represented by a confirmed persistence mapping; polymorphic retention targets do not receive ordinary FK enforcement; and privacy/processing activity records require purpose, access and retention definitions. No table should be added or removed as part of this review.

### 5.2 Relationship and lifecycle findings

- **Project evidence:** Product Owner-approved DB2-OD-030 requires multiple evidence records per project with candidate and CV-version provenance. HF-DB-002 §7.6 and D06 acknowledge that the current single `source_evidence_id` representation is insufficient. Keep the inventory at 46 until Technical Lead recommends a physical option and the required table-count approval is obtained if that option adds a table.
- **Private application drafts:** SRS FR-108 requires persistent, candidate-owned, editable/deletable drafts which are private, pre-submission, non-assessable and excluded from active-application uniqueness. The schema has no selected draft mapping. The approved behavior is settled; persistence design is not.
- **Submission snapshot and optional CV:** Application snapshot requirements are appropriate, and exact vacancy version must be bound. HF-DB-002 §13.1 leaves CV requiredness open. Until PO-PACK-02 is resolved, do not make submitted CV columns mandatory or infer a no-CV assessment policy. When CV is present, ownership/version integrity must hold. Paired nullable identifiers need an all-or-none constraint because ordinary composite FKs do not reject all partially-null combinations.
- **Assessment contexts:** HF-DB-002 §15.1 already had an `assessment_type` discriminator and mutually exclusive context prose. The follow-up clarifies type-specific CV pairing and that no-CV recruiter eligibility remains conditional on PO-PACK-02. Validate same-owner/version composite keys and checks; do not choose the business policy for no-CV assessments.
- **Challenge/version history:** Requirements require preserving challenge history and prior assessment versions. Existing `assessments`/`assessment_results` provide version concepts, but an explicit challenge-to-result relationship, reviewer-only data boundary and correction outcome are not established. Select a design that preserves immutable results and an auditable challenge record without assuming a new table is approved.
- **Organisation roles and permissions:** Organisation-level membership and permissions are approved; a separate vacancy-assignment entity is deferred. Verify unique role/permission mapping, same-organisation role membership, invitation lifecycle, initial owner/admin assignment and revocation atomically. Role policy/initial assignment details are not fully approved.
- **Withdrawal, rejection and cancellation:** The application graph and history requirements are clear. Every read/download/assessment/job replay must reauthorize current access. Withdrawal ends ordinary recruiter access; rejection ends ordinary review access, while assessment access after rejection is a Product Owner decision. Do not retain ordinary access through a stale snapshot or cache.
- **Audit and retention:** Audit tables are justified conceptually, but immutability, tamper protection, event payload minimization, access, legal hold and retention periods are not validated. S/P and operational/legal evidence is required before production.

## 6. Proposed corrections not requiring new Product Owner decisions

The following are technical clarifications/corrections within the already-approved requirements; they do not authorize changes to canonical specifications or schema in this review:

1. HF-DB-002 §15.1 clarifies type-specific source context: self-assessment binds an authorized JD; recruiter assessment binds application/vacancy context. Keep recruiter no-CV eligibility conditional pending PO-PACK-02; validate composite keys and checks.
2. HF-DB-002 §13.1 requires all-or-none submitted CV ID/version pairing if optional CV submission is approved. Review nullable composite FKs for PostgreSQL null semantics and ensure alternate paths cannot bypass ownership/tenant checks.
3. Produce a constraint matrix for every cross-tenant and versioned relationship: FK columns, matching unique key, null behavior, `ON DELETE` action, supporting index, and application authorization check.
4. Add a database/API transaction design for state transition + append-only history + durable notification/job intent, with concurrency control and idempotent retry authorization. Keep the exact persistence mechanism open until evaluated.
5. Specify job identity, retry/backoff bounds, dead-letter/operator handling, reauthorization, duplicate suppression and offer-expiry race handling for background work.
6. Complete the API contract matrix: endpoint, principal, organization/resource scope, request/response schema, validation, status/error codes, pagination, idempotency, rate limits and audit event for sensitive operations.
7. Add explicit audit event ownership, append-only permissions, redaction policy, correlation IDs and access/retention gates, without selecting a retention duration.
8. Improve D07 routing or add a transition table referenced by the diagram so every permitted and prohibited edge is unambiguous at normal viewing size.
9. Keep D06 labeled a relationship map until all keys, cardinalities, conditional fields and unresolved relationships are decided and technically validated.

## 7. Outstanding decisions and approval dependencies

| Dependency | Required before | Current handling |
|---|---|---|
| PO-PACK-01: assessment access after rejection | Final recruiter/candidate assessment access rules and approval of D09/D10 authorization detail | Keep access conditional; ordinary recruiter review access ends on rejection. |
| PO-PACK-02: CV requiredness and no-CV behavior | Final application column nullability, composite constraints, recruiter assessment eligibility and D06 physical ERD | Keep submitted CV references and no-CV path conditional. |
| PO-PACK-03: candidate comparison/ranking policy | Final D09 comparison output/access behavior and API authorization | Do not imply universal recruiter ranking access. |
| DB2-OD-030 physical association | Final project/evidence FKs and ERD; inventory change if a new table is recommended | Preserve approved cardinality; physical representation and any 47th table remain unselected. |
| Draft persistence choice | Database/API design approval and implementation planning | FR-108 behavior is approved; table/entity mechanism and lifecycle controls remain technical design work. |
| Assessment challenge lineage | Final schema/API and candidate/reviewer projection | Preserve prior versions; exact challenge storage/linkage remains open. |
| Security/Privacy review | Authorization, RLS, sharing, files, external processing, audit, retention and deployment controls | Pending; no security approval is claimed. |
| QA evidence | Workflow, integrity, concurrency, authorization and recovery claims | Pending; no test or QA approval is claimed. |
| Product/operations decisions and evidence | Hosting, provider, service levels, cost, RPO/RTO, support and alert ownership | No provider or measurable operational target is approved. |

## 8. Approval recommendation

**Technical Lead approval recommendation: Not Approved at this review.** This is a recommendation for the formal reviewer to examine, not a recorded Technical Lead decision. The package may return for approval after correction-required findings are closed, decision-dependent branches remain accurately conditional, and further evidence is supplied for security, API contracts and operational reliability. Security/Privacy and QA remain separate approvals. The ERD and physical schema remain unapproved.

## 9. Companion register

The individual finding IDs, references, impacts, recommendations, owners and dependencies are in [Phase 9A Technical Design Findings Register](PHASE-9A-TECHNICAL-DESIGN-FINDINGS-REGISTER.md).
