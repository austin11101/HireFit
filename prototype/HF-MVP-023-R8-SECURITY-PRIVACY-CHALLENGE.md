# R8 Security and Privacy challenge

**IN REVIEW.** Static challenge only. PO-DEC-003 approves requirements and conditional directions with outstanding gates.

| Control | Challenge | Evidence required |
| --- | --- | --- |
| Appointments | No named authorities or independently verified mandates. Distinct IDs cannot prove independence or prevent collusion. | PO appointments, conflict checks and independent verification |
| Grant lifecycle | Enforce 60-minute maximum, exclusive server expiry, fresh dual approval and revocation on subsequent checks. Emergency revoker cannot issue. | Authorized concurrency, replay, expiry and stale-session tests |
| Read projections | Both remain disabled. Aggregate health and redacted audit need exact purpose, server allowlists, current grant and designated audit reader. | Direct route, wrong-purpose, raw, tenant, private and revoked access denials, independent read audit |
| Ownership | Evidence hash binds content, not its truth. Require independently verified provenance and suspend disputes. | Approved evidence sources and freshness, independent authorities and adversarial recovery tests |
| Identity | Demo ID and email cannot establish authenticated ownership. | Unique matching user FK, session generation, concurrent onboarding and foreign access denial |
| Retention | Purpose framework approved, durations and disposal not approved. | Privacy and qualified legal input, hold and restore evidence, accountable disposal authority |
| Audit durability | Application append-only permissions and independent denial sink need failure testing. | Restricted-role mutation denial, rollback and sink outage tests, alert receipt |

The [permission report](HF-MVP-023-R8-PLATFORM-PERMISSION-ENFORCEMENT-REPORT.md), [recovery review](HF-MVP-023-R8-OWNERSHIP-RECOVERY-TECHNICAL-REVIEW.md) and [retention review](HF-MVP-023-R8-AUDIT-RETENTION-TECHNICAL-REVIEW.md) record design evidence and limits. No live control or legal compliance is certified. No finding closure follows from this static challenge.
