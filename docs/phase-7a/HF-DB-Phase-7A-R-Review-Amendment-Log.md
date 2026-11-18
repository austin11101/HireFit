# HireFit — Phase 7A-R Review Amendment Log

| Field | Value |
|---|---|
| Status | Review refinements incorporated; proposed change plan only |
| Scope | Phase 7A review artefacts; no source specification or implementation changes |
| Decision boundary | Does not constitute Product Owner approval or authorize Phase 7B |

## Accepted refinements

| Refinement | Affected reports / sections | Original finding or wording clarified | Resulting proposed treatment | Unresolved technical or PO question | Security/Privacy review | PO decision status |
|---|---|---|---|---|---|---|
| R-01 — `ACCEPTED` / `HIRED` | Proposed Change Plan R-01; Matrix R-01; Summary | Legacy/API `hired` and offer acceptance could be conflated. | Define `ACCEPTED` as candidate offer response; `HIRED` may be downstream recruitment/employment outcome. Explicitly map legacy values; preserve approved graph/actors. | Technical state mapping; PO only if a mapping changes business meaning. | Review access effects at terminal transitions. | No change to approved lifecycle. |
| R-02/R-14 — access lifecycle | Plan R-02/R-14; Matrix R-02/R-14; Open Issues §§2, 7 | Withdrawal row duplicated technical revocation with broad access finding. | R-02 records approved withdrawal event/consequences. R-14 is one authoritative policy referenced by R-02/R-03: new reads, issued links, caches/temp storage, queued work reauthorization, restricted retained access and audit. No periods/privileged access invented. | Technical design for link/cache/job revocation; narrow PO clarification only if cancellation outcome cannot be derived. | Independent review required for both R-02 and R-03 and R-14. | Approved outcomes preserved. |
| R-04 — uniqueness/idempotency | Plan R-04; Matrix R-04; Open Issues §2 | Existing row did not fully enumerate approved active predicate, snapshot and replay conditions. | Include one active application per candidate profile/vacancy; transactional enforcement including vacancy closure/reopening; idempotent retries, durable replay requirement, auth recheck before replay response, immutable selected CV/version and vacancy/version snapshots, duplicate profiling/remediation. No storage structure selected. | Physical enforcement, transaction boundaries, replay lifetime/semantics and data cleanup. | Review replay disclosure and key/log retention. | No change to approved one-active/reapplication policy. |
| R-07 — governance gate | Plan R-07; Matrix priority note/R-07; Open Issues §§6–7; Summary | R-07 could be read as an independent ERD entity/relationship blocker. | Classify as governance/baseline traceability and sign-off. Distinguish PO, TL, Security/Privacy, specification reconciliation, ERD and implementation statuses. | Reconcile stale document status references. | Preserve pending review separately. | All approvals remain at recorded status. |
| R-08 — MVP/access paths | Plan R-08; Matrix R-08; Open Issues §7 | “Sharing” combined notes, general sharing and application access. | Separate recruiter notes excluded (DB2-OD-025); general outside-app sharing deferred (DB2-OD-011); application-scoped recruiter access; shared-JD path (DB2-OD-020/R-12). | Document endpoint and scope treatment during later spec revision. | Review any future enablement. | Approved exclusions/deferral preserved. |
| R-12 — shared JD authorization | Plan R-12; Matrix R-12; Open Issues §7 | Proposed relation could be presumed before checking existing mechanisms. | Inspect existing JD ownership/authorization first; define recipient, scope, purpose, expiry, revocation, audit and read-time checks if needed. CV-sharing grants do not authorize JDs. Any relation/inventory effect stays conditional. | Determine whether an adequate existing authorization mechanism exists. | Independent review required. | DB2-OD-020 permission preserved; no relation approved. |
| Security/Privacy gates | Matrix; Open Issues §§3, 7; Summary | Technical Lead approval could be mistaken for Security/Privacy sign-off. | Explicit independent Security/Privacy gates for R-02, R-03, R-05, R-11, R-14, R-15, R-16 and R-21. | Review scope and evidence remain outstanding. | Pending; no approval inferred. | No PO decision changed. |
| Inventory/approval boundary | Plan; Matrix; Open Issues §§4, 7; Summary; Validation §5 | Proposals could be mistaken for approved physical structures. | Keep 46 tables. Evidence table 47 and shared-JD relation conditional. Draft/challenge/idempotency persistence unselected. No column/index/constraint/status/relation/migration approved by this plan. | Final designs and separate inventory authorization if required. | Review resulting access and retention controls. | No inventory change or implementation authorization. |

## HF-DB-003 Technical Lead status discrepancy

**Technical finding:** `docs/Database Integrity, Constraints and Tenant Isolation Specification.md` v1.1 header says “Technical Lead and Security / Privacy Review Pending.” Phase 6 Technical Validation Summary v1.2 and associated governance record Technical Lead review as completed and approved. Security/Privacy remains pending. Record correction as a recommendation for controlled specification reconciliation; HF-DB-003 was not modified in Phase 7A-R.

## Product Owner decision preservation

No underlying approved Product Owner decision was changed, weakened, expanded or downgraded. The decisions on project evidence/nullability, organization membership, provenance/history, JD ownership authorization, recruiter notes, verification, application uniqueness/reapplication/access, candidate assessment summaries/challenges, general sharing, lifecycle actors/transitions, reconsideration, offers, vacancy reopening, withdrawal after offer, cancellation and persistent drafts retain their recorded approval status. No approval ID was invented.

## Affected files

Updated: `HF-DB-Phase-7A-Proposed-Specification-Change-Plan.md`, `HF-DB-Phase-7A-Cross-Document-Reconciliation-Matrix.md`, `HF-DB-Phase-7A-Open-Issues-and-Approval-Gates.md`, `HF-DB-Phase-7A-Specification-Reconciliation-Summary.md`, `HF-DB-Phase-7A-Validation-and-Readiness-Report.md`.

Created: `HF-DB-Phase-7A-R-Review-Amendment-Log.md`.

The original independent review evidence and the other Phase 7A reports were not modified. Phase 7B was not started.
