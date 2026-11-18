# HireFit Project Baseline

**Baseline:** 1.0 · **Status:** Working product and system-design baseline · **Date:** 17 November 2026

## Product purpose and MVP users

HireFit helps candidates and recruiters make evidence-based, explainable matches between candidate experience and vacancies. Its MVP serves candidates/jobseekers, recruiters operating through organisations, organisation administrators, and platform administrators. Matching supports human recruitment decisions; it does not autonomously decide employment outcomes.

Core capabilities are identity/profile management; CV upload, versioning and extraction; candidate skills, qualifications, experience and projects; organisation membership and vacancies; job-description processing; candidate discovery subject to visibility/access policy; applications and private pre-submission drafts; versioned assessments, explanations and candidate challenge; application lifecycle and offer handling; notifications; and secure document handling.

## Governing requirements and decisions

- HF-SRS-001 v2.1 and HF-US-001 v2.2 are the current Product Owner-approved requirements baselines. They record the controlled PO-PACK-02 revision and PO-PACK-01/02 outcomes; other decisions govern only their explicitly settled policies. Phase 5C material is historical where outdated or conflicting. See the [approval record index](DOCUMENT-REGISTER.md#decision-and-approval-evidence).
- HF-SRS-001 v2.1 and HF-US-001 v2.2 were approved on 18 November 2026 for the controlled PO-PACK-02 change; their revision histories preserve prior approvals. QA review is in progress; Security/Privacy review remains pending.
- Current working specifications are HF-DB-001 v2.4, HF-DB-002 v1.5, HF-DB-003 v1.4, HF-DB-004 v1.3, HF-API-001 v2.3 and HF-ARCH-001 v2.3. HF-DB-MAP-001 v2.0 supplies entity/table/requirement traceability. The Technical Lead approved Phase 7B follow-up validation on 17 November 2026 at its recorded scope. Separate Technical Lead review is pending for subsequent alignment amendments and unresolved design choices; independent Security/Privacy review and QA also remain pending.
- Phase 6 Technical Lead review and Phase 7B follow-up validation are approved at their recorded scopes. Neither approves unresolved mechanisms, the ERD, Security/Privacy controls, implementation or migrations.
- HF-DB-002's 46-table list is a working reference inventory, not proof that all tables are final. Project evidence's relational cardinality is approved; its physical representation is unresolved. No schema change is authorized here.

## Technical constraints and design posture

Existing planning documents name Laravel 13, React 19/TypeScript, PostgreSQL 18 and versioned REST, but repository inspection found no application source, package manifest or lockfile establishing these as installed/implemented choices. Treat them as proposed stack constraints to confirm in design review. Prefer a modular monolith for MVP unless measured needs justify a separate deployable service. Preserve API, storage and background-job boundaries without presuming independent deployment.

## Deferred scope

General candidate sharing outside applications, recruiter notes, organisation verification absent an explicit MVP acceptance requirement, vacancy-specific recruiter assignment, immutable project edit history absent dispute-reconstruction need, complex enterprise ATS integrations, billing, video interviews, automated scheduling, psychometrics, and advanced recruiter hierarchies/analytics are deferred or excluded as specified in decision records. A shared JD may be used for self-assessment only when owned or explicitly authorized.

## Open gates

Technical Lead: lifecycle enforcement and legacy mapping; draft persistence/expiry; idempotency/concurrency; evidence association; assessment version/challenge/API mechanisms; physical schema and migration choices.

Security/Privacy: tenant isolation/RLS; candidate/recruiter access and revocation; assessment disclosure/challenge; retention/deletion; document storage/access; audit and sensitive-data handling. Do conceptual design in parallel while avoiding designs that presume a resolution to these gates.

## Authoritative navigation

Consult the [document register](DOCUMENT-REGISTER.md) for exact files, versions and status. Approved decision records control product decisions; current working specifications express reconciled requirements and proposed design; the system-design directory contains reviewable proposals. The [requirements register](REQUIREMENTS-REGISTER.md) and [open decisions](OPEN-DESIGN-DECISIONS.md) provide consolidated navigation and traceability.

## Current status

Requirements reconciliation Phase 7B is complete, and its Technical Lead follow-up validation was explicitly approved on 17 November 2026 at the documented scope. Subsequent requirements-alignment amendments remain subject to separate Technical Lead review, as do unresolved physical mechanisms. System design is proposed, not approved. There is no authoritative ERD, implementation, migration or deployed security control. Further engineering depends on open Product Owner decisions and applicable design-level Technical Lead, QA and independent Security/Privacy reviews.

## Documentation completion and design readiness — execution register

| Task | Status | Current outcome / dependency |
|---|---|---|
| 1. Authoritative baseline and inventory | Complete | SRS/US v2.0 authority, active document versions, 46-table working inventory and historical Phase 5C precedence are recorded in the README, Document Register, Requirements Register and Phase 7B evidence. |
| 2. Product Owner decisions | Partially resolved; open items remain | Decisions explicit in approved SRS/US are recorded as resolved in the PO decision pack; unresolved and internally conflicting requirements remain open. Do not infer approval from proposals. |
| 3. Requirements reconciliation | In Progress; decision-dependent items open | SRS/User Stories comparison and rejection-access wording aligned; remaining requirements/stories depend on PO-PACK decisions and QA review. |
| 4. Technical specifications | Reconciliation updated; review gates open | DB1–DB4, API, architecture and mapping were reconciled to SRS/US v2.0 without changing those approved sources; physical mechanisms and later wording remain subject to scoped Technical Lead review. |
| 5. QA and Security/Privacy | In Progress / Pending independent review | Documentation QA findings are being recorded in REQUIREMENTS-CONSOLIDATION-REPORT.md. Security/Privacy review package remains pending in the Phase 7B dependency register. |
| 6. Design readiness and diagram specification | Proposed; not approved | Existing Phase 8B D01–D12 are proposals. D06 is a partial ERD aid, not an authoritative ERD; unresolved decisions and technical/security validation block final ERD approval. |
| 7. Consistency and verification | In Progress; review findings recorded | Markdown link/anchor checks, duplicate-ID scan, table-count reconciliation and `git diff --check` have been run. Remaining source conflicts are listed as open PO decisions; QA/requirement-to-test evidence is incomplete. |
| 8. Cleanup/deletion | Consolidated; no deletions justified | Current navigation and cross-document traceability were consolidated; historical records and user-owned changes retained. Inventory showed no exact duplicates or disposable artifacts; see cleanup register for superseded files and reasons for retention. |
