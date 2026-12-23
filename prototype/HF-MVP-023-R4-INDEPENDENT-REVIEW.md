# HF-MVP-023 R4 independent challenge

21 December 2026 · Codex independent static reviewer · **BLOCKED / IN REVIEW**

Reviewed [v0.3](HF-MVP-023-R4-IMPLEMENTATION-PROPOSAL-v0.3.md), SHA-256 `55BD134D47AB5A484DA5C6205F277F16BD141F8A89A0423AD933B398579C7AE6`, checked locally. I did not author the proposal or primary specialist reports. Compared the [R3 findings](HF-MVP-023-R3-FINDINGS-REGISTER.md), PO-DEC-001, linked R4 designs and all five R4 specialist reports. This is static review only.

## Challenge results

| Specialist | Independent assessment |
| --- | --- |
| Technical | Agree that ordered locks and bound receipts improve the design. Prove a complete lock set, isolation level, retry bounds and effective revocation boundary for every writer and protected read. Authority changes must follow the same protocol. |
| Security/Privacy | Agree on private ownership and explicit onboarding. R3-SEC-02/04 remain awaiting verification. Operator trust root, scope catalogue, duration and status administration require explicit decisions. Grant authority must bind to the actual actor and current purpose. No circular bootstrap. |
| Database | Agree with conditional progress for DB-R3-01–03 and 06. An authority FK alone cannot establish grantor identity or purpose. Specify enforceable matching and expiry checks, status/timestamp invariants and retention. DB-R3-04/05 remain open for target recovery and historical mapping. |
| QA | All 32 planned cases are NOT RUN. Add exact response/persistence oracles, concurrent revoke/transfer, receipt replay after revocation, status reactivation with old sessions, and audit failure after each mutation boundary. Static coverage cannot establish acceptance. |
| Platform | R3-OPS-01–05 remain open. Require exact isolated identity, network denial, credential issuance and revocation, operator allowlist, bounded lock budgets and independently verified restore and cleanup. No live evidence was provided. |

## Disagreements and closure

The design addresses direction for R3-T-01/02, SEC-02/04, DB-R3-01–03/06 and QA-01/02. Design progress is insufficient to mark these verified closed. In particular, a private FK does not establish active onboarding and a status check does not prove session invalidation after reactivation. Require a session generation or equivalent revocation contract and independent tests.

For R3-SEC-05, a separate denial sink needs failure-mode proof and tamper-resistant access controls. An alert alone does not demonstrate durable denial evidence. For R3-IND-01, retain open until independent evidence supports material closure. Historical workflow exclusion is an appropriate boundary if enforced; it does not close historical mapping.

No contradiction with the approved product policy was identified. Unresolved authority, duration, role capabilities, recovery, retention and classification decisions cannot be supplied by a technical reviewer. Require explicit Product Owner decisions and fresh affected reviews of a new version and checksum. No material finding is verified closed.

## Authorization disposition

Both database implementation and account provisioning requests remain blocked. A reviewed exact physical specification, operational target and recovery plan are required for the former. The latter also requires separately approved identities, grants, authority and verified application controls. No implementation, database operations, provisioning, deployment or Git mutation was performed.
