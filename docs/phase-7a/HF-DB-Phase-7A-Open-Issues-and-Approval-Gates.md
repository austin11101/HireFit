# HireFit — Phase 7A Open Issues and Approval Gates

**Status:** No source changes authorized. No additional Product Owner decision is proposed as an open item in this report.

## 1. Product Owner decision status

All previously recorded Phase 5A, 5C, 6A and 6B decisions are treated as approved, including four Phase 6B clarifications. Do not reopen them. In particular, persistent drafts are included in MVP, reconsideration can be authorized without vacancy reopening, withdrawal from OFFERED is permitted before acceptance, and cancellation is limited to the approved four active states.

The Phase 6B decision does not explicitly state the exact ordinary-access outcome after cancellation. Apply existing least-privilege, audit and restricted-retention requirements in technical/security reconciliation. Seek a narrow Product Owner clarification only if the intended product behavior cannot be derived without changing an approved decision; do not present this as an already open PO question.

## 2. Remaining technical design questions

1. Canonical status values and exact actor/edge/history contract across DB1/DB2/DB3/DB4/API/ARCH, including legacy `interview`, `closed`, `hired` mapping.
2. Partial unique active-application enforcement predicate, active-to-terminal behavior, concurrent vacancy closure/submission, existing duplicate-data remediation and durable idempotency key/fingerprint/replay lifetime.
3. Persistent draft physical representation, immutable snapshot boundary, submit conversion, expiry worker, draft RLS and data deletion; no separate table or DRAFT status is assumed.
4. Project/evidence association shape, composite candidate/CV-version ownership, duplicate prevention/indexes, nullable field migration and explicit workflow eligibility; table addition conditional.
5. Reconsideration linkage/authorization/audit representation with original record immutability and normal vacancy/eligibility checks.
6. Offer data model, deadline/extension records, expiry job/race/idempotency/notifications; no duration specified.
7. Assessment challenge persistence, reviewer actions, candidate-safe projection, immutable prior/new version linkage and notification.
8. Explicit shared-JD authorization path consistent with DB2-OD-020.
9. Organization membership permission matrix without per-vacancy assignment.
10. RLS coverage, trusted context, runtime role grants, resource-specific read/download/worker authorization and restricted retained access.
11. Exact FK referenced keys/order, delete actions, child-index coverage, constraint tests, data backfills and migration rollback.
12. Reconcile stale “open” Product Owner decision lists and crosswalks without closing genuine technical/Security issues.

## 3. Security/Privacy gates

Security/Privacy review remains pending for candidate and recruiter access boundaries; drafts and expiry/deletion; post-withdrawal/rejection/cancellation retention; download links, caches and queued work; candidate assessment disclosures and challenge responses; shared-JD grants; deferred sharing/notes; RLS and runtime roles; audit purpose/content/retention; backups and deletion. Do not treat Phase 6 Technical Lead approval as Security/Privacy approval or as evidence of production controls.

## 4. Physical inventory approval

The 46-table physical baseline remains unchanged. DB2-OD-030's cardinality is approved, but physical form is not. If the final evidence design requires a new association table, obtain explicit separate approval to change the inventory from 46 to 47 and revise the inventory document before treating it as changed. Draft, idempotency, challenge, offer and shared-JD options also require individual inventory impact analysis; no new table is currently approved.

## 5. ERD prerequisites

- Reconcile status graph, terminal values, offered withdrawal/cancellation edges, drafts, offer deadlines and reconsideration links.
- Align DB1 and DB2 entity naming, project evidence cardinality, nullability, ownership and eligibility.
- Resolve shared-JD authorization path and organization permission route.
- Define candidate/recruiter/application ownership and lifecycle access paths, key/optional relationships, delete actions and composite keys.
- Decide any conditional table addition through proper inventory approval; show 46/47 accurately.
- Reconcile API/architecture scope (notes and outside-app sharing deferred; drafts included) and complete Security/Privacy review for access paths relevant to ERD.

## 6. Implementation blockers

R-01, R-02, R-04, R-05 and R-06 block the affected ERD design and implementation until reconciled. R-07 is a governance/baseline traceability and sign-off gate, not an independent entity/relationship blocker. P1 items block authoritative ERD or the affected high-risk feature. P2 items may remain open only when the dependent feature is excluded from the implementation being authorized. DB4 remains draft; active uniqueness/idempotency, data cleanup/backfill, FK/index/delete-action schedule, RLS/runtime role validation, access revocation, lifecycle job recovery, API error/notification contracts, security review and explicit implementation authorization remain blockers. No ERD or implementation is authorized by Phase 7A.

## 7. Phase 7A-R review refinements

- R-01 must distinguish candidate `ACCEPTED` offer response from possible downstream `HIRED` outcome and explicitly map legacy terminology.
- R-02 records withdrawal lifecycle; R-14 owns the single technical access-lifecycle policy referenced by withdrawal and cancellation. Include new requests, issued links, caches/temp data, queued work reauthorization, restricted retained access and audit. No retention periods or privileged access are approved.
- R-04 additionally requires the approved one-active predicate, transactional concurrency with vacancy close/reopen, idempotent retries/durable replay requirement, authorization recheck before replay response, immutable CV/version and vacancy/version snapshot, and duplicate profiling/remediation. Persistence mechanism remains unselected.
- R-07 is a governance/baseline sign-off gate, not an independent ERD entity/relationship blocker. Keep PO approval, TL approval, pending Security/Privacy, specification reconciliation, ERD approval and implementation authorization distinct.
- R-08 separates recruiter notes exclusion, outside-app sharing deferral, application-scoped access, and shared-JD authorization. R-12 requires inspecting existing JD ownership/authorization before proposing a relation; any relation and inventory effect remain conditional.

### HF-DB-003 reviewer-status discrepancy

**Technical finding:** `docs/Database Integrity, Constraints and Tenant Isolation Specification.md` v1.1 header currently says “Technical Lead and Security / Privacy Review Pending.” Phase 6 Technical Validation Summary v1.2 and related Phase 6 records state Technical Lead review is completed and approved; Security/Privacy remains pending. Correct the Technical Lead portion in a future controlled specification reconciliation only. Do not alter HF-DB-003 in Phase 7A-R and do not change Security/Privacy status.

### Independent Security/Privacy gates

Security/Privacy remains a separate, outstanding approval for R-02/R-03 withdrawal and cancellation consequences; R-05 drafts; R-11 candidate assessment disclosure/challenge records; R-14 technical revocation and restricted retention; R-15 candidate projection; R-16 RLS/runtime roles/tenant isolation; and R-21 retention/deletion/anonymization/legal holds. Technical Lead approval does not satisfy these gates.

The working physical inventory remains 46. A possible 47th project-evidence association table and any shared-JD authorization relation are conditional. Draft, challenge and idempotency persistence remain unselected. Nothing in Phase 7A-R approves schema elements or migrations.
