# HF-MVP-023-R3 findings register

21 December 2026 · Proposal v0.1 · IN REVIEW

Baseline SHA-256 E3D879B943ACB7B6B853AD54E8C65ED524BEA240AEC7134EE27F5467334A948B. All findings below concern static design evidence. No material finding is verified closed.

| ID | Reviewer / artifact v0.1 | Severity | Evidence and impact | Required action / owner | Resolution and verification | Status |
| --- | --- | --- | --- | --- | --- | --- |
| R3-T-01 | Technical Lead / technical review | High | API and mutation contracts omit replay, concurrency and transfer boundaries, permitting conflicting grants or ownership. | Specify stable lock targets, idempotency payload binding, transaction authorization and last-owner recovery / Technical Lead | v0.1 direction only, independent re-review required | OPEN |
| R3-T-02 | Technical Lead / technical review | High | Account status and onboarding eligibility lack durable enforcement, and key strategy differs from working UUID design. | Specify lifecycle and canonical key mapping / Technical Lead and Database Architect | Source inspection only | OPEN |
| R3-SEC-01 | Security / security review | High | Grantor, duration and audit authority unspecified, privilege escalation risk. | Define independent grant authority, allowlists, expiry and revocation / Security and Product Owner where policy needed | Scoped direction proposed, no verification | OPEN |
| R3-SEC-02 | Security / security review | High | Profile ownership design is proposed, enforcement unproven. | Bind ownership to authenticated account, verify eligibility and race handling / Security and Technical Lead | Design intent recorded, independent challenge rejects closure | OPEN |
| R3-SEC-03 | Security / security review | High | Tenant authority and recovery contracts incomplete. | Define scoped lifecycle and resource checks / Security and Technical Lead | No enforcement evidence | OPEN |
| R3-SEC-04 | Security / security review | High | Existing sessions lack demonstrated suspension enforcement. | Specify live status checks and invalidation / Security and Technical Lead | No runtime evidence | OPEN |
| R3-SEC-05 | Security / security review | Medium | Audit and privacy fields and retention need precision. | Define redaction, access and retention / Security | Design direction only | OPEN |
| R3-SEC-06 | Security / security review | High | Endpoint matrix omits lifecycle operations. | Complete authorization and error contracts / Technical Lead | Independent review outstanding | OPEN |
| DB-R3-01 | Database Architect / database review | High | Physical inventory lacks exact types and constraints. | Specify keys, FKs, indexes and referential actions / Database Architect | Conceptual inventory only | OPEN |
| DB-R3-02 | Database Architect / database review | High | Grant serialization lacks a stable lock target. | Specify overlap, locking and renewal/revocation races / Database Architect | No verified design | OPEN |
| DB-R3-03 | Database Architect / database review | High | Account status and onboarding entitlement storage unspecified. | Specify state and matching user key / Database Architect | No live type verification | OPEN |
| DB-R3-04 | Database Architect / database review | High | Migration specification lacks bounded preconditions and lock strategy. | Provide numbered non-executable ordering and recovery / Database Architect | No execution authorised | OPEN |
| DB-R3-05 | Database Architect / database review | High | Historical references lack exact ownership mapping. | Map immutable CV and assessment references or exclude dependent operations / Database Architect | No verification | OPEN |
| DB-R3-06 | Database Architect / database review | Medium | Idempotency and lookup indexes incomplete. | Specify keys, replay and atomic assignment / Database Architect | No verification | OPEN |
| R3-QA-01 | QA / QA review | High | Grant lifecycle endpoint oracles incomplete. | Specify renewal and revocation outcomes / Technical Lead | Cases A04–05 blocked | OPEN |
| R3-QA-02 | QA / QA review | High | Status and onboarding transitions unspecified. | Define transitions and conflict oracles / Technical Lead | Cases C01–03, C06 blocked | OPEN |
| R3-QA-03 | QA / QA review | High | Ownership transfer and suspension contracts missing. | Define contracts and test cases / Technical Lead | Cases R02–05 blocked | OPEN |
| R3-QA-04 | QA / QA review | Medium | Audit and stale-session evidence incomplete. | Define redacted event and denial oracles / Security and QA | No tests run | OPEN |
| R3-QA-05 | QA / QA review | High | Snapshot and rollback mapping insufficient. | Map immutable references and rollback oracles / Database Architect and QA | Case C05 blocked | OPEN |
| R3-OPS-01 | Platform / platform review | High | No verified isolated environment. | Define scoped configuration and independent preflight / Platform and Security | No environment provisioned | BLOCKED — SEPARATE AUTHORIZATION |
| R3-OPS-02 | Platform / platform review | High | Recovery and lock budgets lack evidence. | Specify checkpoints, abort and restore plan / Platform and Database Architect | No restore performed | OPEN |
| R3-OPS-03 | Platform / platform review | High | Operator authority and production denial unspecified. | Define environment allowlists and separate operator access / Platform and Security | No operational approval | OPEN |
| R3-OPS-04 | Platform / platform review | Medium | Audit and session monitoring incomplete. | Define retention, alerting and revocation checks / Platform and Security | No live evidence | OPEN |
| R3-OPS-05 | Platform / platform review | Medium | Secret lifecycle unspecified. | Define restricted secret source and revocation / Platform | No credentials issued | OPEN |
| R3-IND-01 | Independent / independent review | High | SEC-02 design intent was described as resolved without enforcement evidence. | Retain open and require independent verification / Security and independent reviewer | Disagreement recorded, no closure | OPEN |

Every material correction requires a new proposal version and checksum, affected specialist re-review and independent closure verification. Formal reviewer acceptance is absent. Product Owner policy remains approved with conditions, with separate execution gates.

## Version 0.2 verification update

Reviewed SHA-256 `7BC20B76531F94DBB636A8148B757BBE0BB035C262FFE2CA49E5B9E8EB5E05C5`. The preceding table preserves v0.1 history. No finding is VERIFIED CLOSED. The six static re-reviews and independent challenge support further design work only.

| Findings | v0.2 resolution and verification evidence | Current closure status |
| --- | --- | --- |
| R3-T-01 | Stable recipient lock, receipt hash and scoped ownership proposed. Technical review requires global lock order and read/revocation boundary. | OPEN |
| R3-T-02 | Status, unique profile and account locking proposed. Authority, classification and target key confirmation remain. | OPEN |
| R3-SEC-01 | Scoped permissions and expiry defined in principle. Independent grantor, maximum duration and audit reviewer remain undecided. | BLOCKED — PRODUCT OWNER |
| R3-SEC-02 | Owner binding and private profile specified. Independent challenge rejects closure on design intent alone. | RESOLVED — AWAITING VERIFICATION |
| R3-SEC-03 | Composite tenant references and last-owner protection proposed. Recovery authority and role catalogue remain open. | OPEN |
| R3-SEC-04 | Live status checks proposed. Status administration and concurrent revocation still require exact contracts and verification. | RESOLVED — AWAITING VERIFICATION |
| R3-SEC-05 | Redacted audit and append-only direction proposed. Retention, reviewer and durable denial logging across rollback remain open. | OPEN |
| R3-SEC-06 | Lifecycle routes expanded. Status and suspension authority and full endpoint matrix remain open. | OPEN |
| DB-R3-01 | Object inventory expanded. Specify exact nullability, ownership sequence and constraints. | OPEN |
| DB-R3-02 | Recipient lock and half-open intervals proposed. Specify common lock order and overlap predicate. | OPEN |
| DB-R3-03 | Profile and status fields proposed. Define classification, status defaults and onboarding evidence. | OPEN |
| DB-R3-04 | Additive ordering and recovery proposed. Target-specific dependencies and lock budgets missing. | OPEN |
| DB-R3-05 | Dependent operations explicitly disabled until mapping. Historical ownership and references remain unverified. | BLOCKED — SEPARATE AUTHORIZATION |
| DB-R3-06 | Receipt uniqueness and replay binding proposed. Atomicity, retention and failure tests remain open. | OPEN |
| R3-QA-01 | Grant lifecycle contracts added. Execution and independent verification remain outstanding. | RESOLVED — AWAITING VERIFICATION |
| R3-QA-02 | Account status and onboarding specified in principle. Authority and target mapping remain open. | OPEN |
| R3-QA-03 | Lifecycle routes proposed. Exact permissions and recovery authority remain open. | OPEN |
| R3-QA-04 | Audit projection and stale-response handling proposed. Retention, denial evidence and reviewer remain open. | OPEN |
| R3-QA-05 | Recovery and history separation proposed. Historical mapping and rollback oracles remain open. | OPEN |
| R3-OPS-01 | Isolation specified in principle. Exact configuration and independent preflight missing. | BLOCKED — SEPARATE AUTHORIZATION |
| R3-OPS-02 | Recovery sequence proposed. Target lock budgets and restore evidence missing. | OPEN |
| R3-OPS-03 | Separate operator and production exclusion proposed. Identity and allowlist enforcement missing. | OPEN |
| R3-OPS-04 | Audit and session controls proposed. Monitoring, retention and revocation evidence missing. | OPEN |
| R3-OPS-05 | Restricted credentials proposed. Issuance, expiry, revocation and cleanup procedure missing. | OPEN |
| R3-IND-01 | Design improvements acknowledged. Disagreement with resolved language retained until independent evidence. | OPEN |

Sources are the [technical](HF-MVP-023-R3-TECHNICAL-REVIEW.md), [security](HF-MVP-023-R3-SECURITY-PRIVACY-REVIEW.md), [database](HF-MVP-023-R3-DATABASE-REVIEW.md), [QA](HF-MVP-023-R3-QA-REVIEW.md), [platform](HF-MVP-023-R3-PLATFORM-REVIEW.md) and [independent](HF-MVP-023-R3-INDEPENDENT-REVIEW.md) reviews. Reopen affected reviews on the next version. Reviewers must independently verify material closure.
