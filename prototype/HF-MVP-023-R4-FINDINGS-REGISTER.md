# HF-MVP-023 R4 findings register

21 December 2026 · v0.3 SHA-256 `55BD134D47AB5A484DA5C6205F277F16BD141F8A89A0423AD933B398579C7AE6`

**BLOCKED / IN REVIEW. No findings verified closed.** The [baseline](HF-MVP-023-R4-BASELINE-AND-FINDINGS.md) preserves original severity, ownership, closure criteria and evidence requirements. The [R3 register](HF-MVP-023-R3-FINDINGS-REGISTER.md) preserves original history. Status below reflects static reviews only. Conditional design progress requires independent verification and grants no authority.

| R3 ID | Severity | R4 correction and remaining dependency | Status |
| --- | --- | --- | --- |
| R3-T-01 | High | Ordered locks and bound receipts proposed. Specify complete lock set, isolation and retry bounds for revocation and transfer. Technical Lead, independent verification. | IN PROGRESS |
| R3-T-02 | High | Matching canonical key and explicit onboarding proposed. Target inventory and account classification need separate authorization. Database Architect and QA verify. | BLOCKED — SEPARATE AUTHORIZATION |
| R3-SEC-01 | High | Scoped read permissions and no self-grant proposed. Independent trust root, duration and catalogue require PO decision. Security verifies non-circular authority. | BLOCKED — PRODUCT OWNER |
| R3-SEC-02 | High | Unique authenticated owner and onboarding checks specified. QA and Security must verify cross-account denial and concurrent creation. | RESOLVED — AWAITING VERIFICATION |
| R3-SEC-03 | High | Tenant FK and ownership lifecycle proposed. Role capabilities, recovery authority and resource checks remain. Technical Lead and Security verify. | IN PROGRESS |
| R3-SEC-04 | High | Live status and session checks proposed. Status authority and effective concurrent revocation need verification. QA verifies stale sessions. | RESOLVED — AWAITING VERIFICATION |
| R3-SEC-05 | Medium | Atomic success audit and separate denial sink proposed. Retention, reviewer and failure-channel durability need approval and tests. Independent Security verifies. | IN PROGRESS |
| R3-SEC-06 | High | Lifecycle authority rules proposed. Complete endpoint, file, notification and status administration contracts. QA verifies direct denials. | IN PROGRESS |
| DB-R3-01 | High | Scoped FKs and sequence proposed. Database Architect must specify all status/timestamp invariants and authority binding; Technical Lead verifies. | IN PROGRESS |
| DB-R3-02 | High | Stable account locks and half-open grants proposed. Bind authority to grantor and purpose, define overlap after renewal and authority revocation. Security verifies. | IN PROGRESS |
| DB-R3-03 | High | Unique matching user FK and onboarding time proposed. Clarify transitional nulls, final pending default and classification evidence. QA verifies. | IN PROGRESS |
| DB-R3-04 | High | Additive recovery sequence proposed. Platform must verify exact target dependencies, lock budgets and restore under separate authority. | BLOCKED — SEPARATE AUTHORIZATION |
| DB-R3-05 | High | Historical routes disabled until owner/version mapping is verified. Database Architect and Technical Lead review before enablement. | BLOCKED — SEPARATE AUTHORIZATION |
| DB-R3-06 | Medium | Actor-bound receipt and hash proposed. Define result reference retention, atomic rollback and replay after revocation. QA verifies. | IN PROGRESS |
| R3-QA-01 | High | Grant boundary and race tests planned. Security and QA must verify after authorization. | RESOLVED — AWAITING VERIFICATION |
| R3-QA-02 | High | Eligibility and duplicate tests planned. Status authority and target mapping remain open. Technical Lead verifies design, QA executes later. | IN PROGRESS |
| R3-QA-03 | High | Transfer, last-owner and tenant tests planned. Exact permission and recovery contracts remain open. Security verifies. | IN PROGRESS |
| R3-QA-04 | Medium | Audit and stale session oracles proposed. Retention and denial durability need evidence. Security verifies. | IN PROGRESS |
| R3-QA-05 | High | Rollback and snapshot tests planned. Historical mapping remains disabled pending Database Architect review. | BLOCKED — SEPARATE AUTHORIZATION |
| R3-OPS-01 | High | Isolation preflight specified. Exact live environment and independent verification remain unavailable. Security verifies. | BLOCKED — SEPARATE AUTHORIZATION |
| R3-OPS-02 | High | Recovery sequence proposed. Target budgets and restore proof missing. Database Architect verifies. | IN PROGRESS |
| R3-OPS-03 | High | Production denial and operator separation specified. Platform and Security must verify actual allowlists and identity. | IN PROGRESS |
| R3-OPS-04 | Medium | Monitoring and revocation controls proposed. Retention owner and alert delivery evidence required. Security verifies. | IN PROGRESS |
| R3-OPS-05 | Medium | Temporary secret lifecycle proposed. Platform must specify issuer, rotation, expiry and revocation; Security verifies. | IN PROGRESS |
| R3-IND-01 | High | Independent challenge retains security and QA design improvements as unverified. Independent reviewer must verify all material closure evidence. | OPEN |

## Evidence

See the [technical](HF-MVP-023-R4-TECHNICAL-REVIEW.md), [security](HF-MVP-023-R4-SECURITY-PRIVACY-REVIEW.md), [database](HF-MVP-023-R4-DATABASE-REVIEW.md), [QA](HF-MVP-023-R4-QA-REVIEW.md), [platform](HF-MVP-023-R4-PLATFORM-REVIEW.md) and [independent](HF-MVP-023-R4-INDEPENDENT-REVIEW.md) reviews. Material corrections require a new version, checksum and fresh affected review. No implementation or test authorization is implied.
