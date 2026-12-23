# HF-MVP-023 R4 Technical Lead review

21 December 2026 · Codex static architecture review

Reviewed [v0.3](HF-MVP-023-R4-IMPLEMENTATION-PROPOSAL-v0.3.md), SHA-256 `55BD134D47AB5A484DA5C6205F277F16BD141F8A89A0423AD933B398579C7AE6` (provided baseline). Disposition **BLOCKED / IN REVIEW**. No formal implementation approval.

## Findings

| R3 reference | Assessment | Required verification or correction |
| --- | --- | --- |
| R3-T-01 | Design improved | Stable account-before-organisation locking, actor-bound receipts and ownership sequencing address core races. Specify transaction isolation, retry bounds and how all writers acquire the same complete lock set before reading authority. Validate revoked receipt replay and concurrent transfer/suspension. |
| R3-T-02 | Design improved | Explicit onboarding, canonical key preservation and unique ownership align with PO-DEC-001. Confirm actual target key and account classification under separate authority. No automatic demo conversion. |
| R3-SEC-01 | Open | Independent trust root is explicitly required. Authority designation, duration and catalogue need PO decision. Prove no grant-derived or circular authority. |
| R3-SEC-02/04 | Awaiting verification | Live status checks and owner binding are specified. Prove session invalidation, concurrent revocation, cross-account denial and stale response handling. |
| R3-SEC-03/06 | Open | Scoped membership and last-owner rules improve isolation. Exact role capabilities, recovery authority and status-administration contracts remain gated. |
| R3-SEC-05 | Open | Separate durable denial sink is proposed. Define delivery failure, retention, access and redaction verification. |
| DB-R3-01–06 | Open | Expanded keys, references, receipts and dependency ordering support design review. Verify target types, nullability, timestamp invariants, ownership sequence and atomic audit/receipt writes. Historical operations remain disabled pending mapping. Establish lock budgets and restore evidence. |
| R3-QA-01–05 | Awaiting execution | Lifecycle and acceptance plans improve traceability. Run concurrent grant, membership, onboarding, rollback, direct endpoint and browser tests only after separate authorization. |
| R3-OPS-01–05 | Open | Isolation and recovery gates are specified. Exact environment, secret lifecycle, monitoring and restore evidence need independent verification. |
| R3-IND-01 | Awaiting independent verification | Design intent alone cannot close security findings. Require independent evidence before closure. |

## Scope and authority

Reviewed the linked R4 lifecycle and physical design against the R3 findings register and PO decision. The proposed API uses Laravel authentication, server-side authorization and React navigation without granting authority through the UI. No live schema or runtime behavior was verified. Do not enable operator or historical workflow paths until policy and physical mapping gates are satisfied. No database connections, migrations, provisioning or Git mutations were performed.
