# HF-MVP-023-R3 independent challenge

21 December 2026 · Static review · Codex independent reviewer

**BLOCKED — IN REVIEW.** Proposal v0.1 is not ready for Product Owner implementation authorization. No material finding is verified closed. No database, provisioning, runtime or browser evidence is claimed.

## Baseline and method

Reviewed [proposal v0.1](HF-MVP-023-R3-IMPLEMENTATION-PROPOSAL-v0.1.md), SHA-256 E3D879B943ACB7B6B853AD54E8C65ED524BEA240AEC7134EE27F5467334A948B, against [PO-DEC-001](HF-MVP-023-PO-DEC-001-RECORD.md), its review plan, the existing identity mapping draft, account policy/controller and users migration sources, HF-DB-002 v1.5 and the five R3 specialist reports. I did not author the proposal or perform the primary reviews. The proposal hash was checked locally. This is a source inspection, with no runtime access.

## Independent challenge

| Evidence | Assessment and disagreement |
|---|---|
| Technical review | Agree that server-derived capabilities and distinct ownership are appropriate. The proposal does not specify the durable account status/onboarding entitlement or exact transaction and replay contracts. Its operator routes remain undefined. A general architecture direction cannot support implementation approval. |
| Security R3-SEC-02 | The review calls this resolved awaiting verification. The proposed owner binding addresses design intent only. Without durable eligibility, exact enforcement and reviewed schema, retain the material finding open until evidence verifies the boundary. |
| Security R3-SEC-01/03/04/05/06 | Agree open. Grantor authority, duration, renewal and revocation, ownership recovery and live session revocation are unresolved. A selector or an existing session cannot authorize access. Require endpoint-level denial and redaction allowlists, including direct file access and privileged audit. |
| Database DB-R3-01–06 | Agree open. The proposal is a conceptual inventory, not exact column/FK/index definitions. Source users id() suggests bigint while working HF-DB-002 uses UUID; neither proves deployed type. Require explicit key strategy and scoped FKs, stable locking of grant targets even with no existing grant, and historical ownership mapping. |
| QA | The planned cases are useful but blocked. Add per-case actual status/evidence, concrete payloads and HTTP results for lifecycle mutations, concurrent grant renewal/revocation, ownership transfer and stale writes. A test plan does not prove persistence or browser behavior. |
| Platform R3-OPS-01–05 | Agree open. No exact isolated configuration, operator access mechanism, secret lifecycle or restore evidence exists. Do not allow startup, login or deployment to provision. Require separately approved environment identity and fail-closed checks before any execution. |
| PO scope | Three policy outcomes are conditional. None approves platform grantor identity, organisation creator or recovery authority, automatic role assignment, an exact permission catalogue, or physical changes. Escalate unresolved policy rather than choosing defaults. |

## Material disagreements and disposition

The security report's resolved wording for R3-SEC-02 overstates closure. The design is improved, and the remaining enforcement requires independent verification. The database review's initial missing-proposal assessment is historical; its v0.1 follow-up controls. QA's checklist predates full proposal review and must be reconciled to the frozen next version. These gaps prevent readiness.

Require a new version with exact objects, lifecycle and permission contracts, failure and concurrency semantics, recovery steps, and traceable test oracles. Recalculate its checksum and reopen all affected specialist reviews. Confirm the same hash across all six reviews. Record independent verification before any material closure. Keep implementation and account provisioning authorizations separate.

## Limitations

No live schema, data, identity, migration, security control, environment or browser was verified. No database access, provisioning, code execution, Git mutation or deployment was performed. This report grants no authority to implement or provision.

## Version 0.2 independent re-review

Reviewed [v0.2](HF-MVP-023-R3-IMPLEMENTATION-PROPOSAL-v0.2.md), SHA-256 7BC20B76531F94DBB636A8148B757BBE0BB035C262FFE2CA49E5B9E8EB5E05C5, checked locally. Disposition remains BLOCKED — IN REVIEW.

The technical and database follow-ups improve serialization, scoped ownership and receipts. Common lock order and the effective revocation boundary still need precise contracts. The physical inventory needs exact nullability, ownership sequence constraints, target key confirmation, migration preconditions and historical mapping.

Security's R3-SEC-02/04 are design improvements awaiting verification. I disagree with treating them as resolved for approval. Grantor authority and duration, account status authority and audit retention remain open. Denial audit must survive rollback without disclosing private data. Conditional acceptance of other security findings cannot authorize routes.

QA's v0.2 follow-up provides planned tests, not execution evidence. Require complete per-case oracles for concurrent renewal/revocation, last-owner transfer, CSRF, rollback, stale sessions and replay after revocation. The available Platform report references v0.1. Reconcile R3-OPS-01–05 to the v0.2 checksum before readiness, including operator isolation, secret lifecycle, bounded locks and recovery prerequisites.

No specialist review authorizes implementation. Require affected reviews on any materially revised version, with matching hashes. Separate database and account provisioning authorizations remain necessary. No live database, provisioning, runtime tests or Git mutations were performed.

### Platform follow-up challenge

The appended Platform review identifies v0.2 with the matching SHA-256 above. R3-OPS-01–05 remain open. Its assessment of proposed isolation, additive ordering, operator restrictions and audit controls is consistent with the design direction. No disagreement on the open disposition remains.

The review does not demonstrate environment isolation, production deny controls, secret revocation or recoverability. Exact operational identities, allowlists, lock budgets, monitoring and retention ownership remain required. A plan for these controls cannot establish their execution. QA and Security conditions remain outstanding independently of Platform's follow-up.

**Final independent disposition — BLOCKED / IN REVIEW.** No implementation, database or provisioning authorization is recommended at this stage. Reopen affected reviews for material changes and retain the matching checksum for the next review.
