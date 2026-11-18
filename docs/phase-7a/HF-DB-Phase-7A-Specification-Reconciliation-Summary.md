# HireFit — Phase 7A Specification Reconciliation Summary

| Field | Value |
|---|---|
| Date | 16 November 2026 |
| Status | Read-only analysis; proposed changes await Product Owner review and explicit authorization |
| Scope | HF-DB-001/002/003/004, HF-API-001, HF-ARCH-001 and approved decision/review records |
| Physical inventory | 46 tables remains the baseline |

## Executive summary

The current specification set is **not a consistent implementation-ready baseline and is not ready for authoritative ERD approval**. The latest working physical draft (HF-DB-002 v1.2) and related logical, integrity, migration, API and architecture documents predate or fail to carry forward several approved Product Owner decisions from Phases 5A, 5C, 6A and 6B. Phase 6's Technical Lead review is recorded as completed and approved; that review does not make the conflicting source text reconciled or the technical controls implemented. Security/Privacy review remains pending where applicable.

The highest-risk conflicts are: stale application status sets and missing transitions; no implemented design for one-active-application enforcement or durable submission idempotency; the physical one-evidence-per-project limit and NOT NULL project fields contradicting DB2-OD-030/031; persistent drafts are entirely absent; DB2 still labels already approved decisions as open; and API/architecture documents include recruiter notes and general-purpose sharing that are excluded/deferred from MVP. Access revocation, assessment result projection/corrections, offers, reconsideration links, shared-JD authorization and migration controls also need controlled reconciliation.

**Findings:** 6 P0, 12 P1, 6 P2 and 0 P3 (24 total; priorities are urgency classifications, not approvals). The cross-document matrix uses only `Consistent`, `Inconsistent`, `Missing`, `Not Applicable` or `Requires Confirmation` for each source cell.

## Governance and baseline selection

| Document | Working baseline selected for this analysis | Governance state |
|---|---|---|
| HF-DB-001 | `docs/DatabaseDesignSpecification.md`, v2.1 | Logical design draft pending reconciliation |
| HF-DB-002 | `docs/HF-DB-002 — Physical PostgreSQL Database Schema v1.2.md`, v1.2 | Latest physical working draft; not approved as final; 46-table inventory stated |
| HF-DB-003 | `docs/Database Integrity, Constraints and Tenant Isolation Specification.md`, v1.1 | Product Owner approved; Technical Lead review completed per Phase 6 context; Security/Privacy pending |
| HF-DB-004 | `docs/Database Migration and Seeding Strategy.md`, v1.1 | Draft pending approval |
| HF-API-001 | `docs/REST API Specification.md`, v2.0 | Revised draft |
| HF-ARCH-001 | `docs/System Architecture and Infrastructure Design.md`, v2.0 | Revised draft |

The v1.1 and v1.0 HF-DB-002 files are retained as historical/superseded drafts, not peer authorities. The v1.2 filename explicitly identifies it as the revised working draft and it cross-references current v2.1 logical design. The older v1.1 change/mapping artefacts are useful evidence but must not override newer decisions. The older `Physical PostgreSQL Database Schema.md` is v1.0. The Phase 6 and Phase 4 governance documents are the decision-status sources; the Phase 6 technical review artefacts are validated review inputs, not implementation evidence.

## Readiness assessment

- **Specification baseline:** blocked by P0 lifecycle, uniqueness, drafts and project-model conflicts; R-07 remains a governance/sign-off gate and is not independently a physical ERD blocker.
- **ERD:** not ready. State graph, draft boundary, evidence cardinality, nullability, cross-document mappings, authorization, and conditional physical inventory implications are unresolved in the source set.
- **Implementation/migrations:** not ready. Active uniqueness/idempotency, lifecycle and access enforcement, migration/backfill ordering, and Security/Privacy dependencies remain.
- **46-table baseline:** remains unchanged and feasible as the current approved baseline. Multiple project evidence can potentially be represented by adding a composite FK from evidence to project or by an association relation; if a new table proves necessary, separately authorize and record 46→47 before altering inventory. Persistent draft and challenge designs also need inventory impact analysis; this report does not assume they require tables.

## Product Owner clarification position

The Phase 6B approvals close the four recorded Product Owner questions. No additional Product Owner decision is proposed by this analysis. A narrow access consequence for organisation-cancelled applications is not expressly stated in the approvals; apply existing least-privilege and revocation requirements in the technical/security design and return to the Product Owner only if the intended product behavior cannot be derived without changing an approved outcome. Security/Privacy review remains necessary for drafts, retained records, candidate-facing assessment data, downloads, jobs, audit and RLS.

## Report set

1. [Cross-Document Reconciliation Matrix](HF-DB-Phase-7A-Cross-Document-Reconciliation-Matrix.md)
2. [Application Lifecycle Reconciliation](HF-DB-Phase-7A-Application-Lifecycle-Reconciliation.md)
3. [Drafts and Application Submission Reconciliation](HF-DB-Phase-7A-Drafts-and-Application-Submission-Reconciliation.md)
4. [Assessment and Offer Reconciliation](HF-DB-Phase-7A-Assessment-and-Offer-Reconciliation.md)
5. [Authorization and Security Reconciliation](HF-DB-Phase-7A-Authorization-and-Security-Reconciliation.md)
6. [Project Evidence and Profile Reconciliation](HF-DB-Phase-7A-Project-Evidence-and-Profile-Reconciliation.md)
7. [Database and Migration Impact](HF-DB-Phase-7A-Database-and-Migration-Impact.md)
8. [Proposed Specification Change Plan](HF-DB-Phase-7A-Proposed-Specification-Change-Plan.md)
9. [Open Issues and Approval Gates](HF-DB-Phase-7A-Open-Issues-and-Approval-Gates.md)
10. [Validation and Readiness Report](HF-DB-Phase-7A-Validation-and-Readiness-Report.md)

## Recommended next step

Product Owner review and explicit authorization of the proposed change plan. Resolve R-01/R-02/R-04/R-05/R-06 design conflicts and complete R-07 baseline sign-off. After authorization, reconcile specifications under the applicable Technical Lead and independent Security/Privacy gates. Do not generate an authoritative ERD or begin implementation from the current inconsistent text.

## Phase 7A-R review amendment status

The independent review refinements are incorporated into the proposed plan and companion matrix/gates: `ACCEPTED` versus `HIRED`; one R-14 access policy referenced by R-02/R-03; expanded R-04 uniqueness, retry, snapshot and duplicate-remediation requirements; R-07 as governance/sign-off rather than an entity blocker; separate R-08 authorization/scope paths; and conditional investigation of JD authorization under R-12. The 24 IDs and six P0 labels remain unchanged. These refinements do not alter or downgrade any approved Product Owner decision.

The HF-DB-003 v1.1 header's Technical Lead status is stale: Phase 6 records review complete/approved, while Security/Privacy remains pending. Recommend correcting only through a future controlled reconciliation; HF-DB-003 was not modified here.

The 46-table inventory remains unchanged. The possible 47th evidence association and any shared-JD relation remain conditional; draft, challenge and idempotency persistence are unselected. No schema, ERD or migration authorization is implied. See `HF-DB-Phase-7A-R-Review-Amendment-Log.md` for the change-by-change record.
