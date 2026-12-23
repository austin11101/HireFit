# R20 independent technical and database design review

Reviewer /root/r20technical, 23 December 2026. Assignment covers static Technical Lead and Database Architect challenge in the shared workspace. I did not implement the signing verifier, administer a verification host or request migration release. I authored the operational design in this package. Its acceptance requires a separate custodian and review of the implemented mechanism.

| Area | Finding and disposition |
|---|---|
| Migration artifact integrity | Accepted for static hash and inventory verification. Eight ordered files verified. Runtime compatibility and baseline equivalence remain open. |
| Target binding | Conditional on live authenticated deployment, DB and schema identity, roles and image digest. Clone or restore can preserve catalog identifiers. |
| Authority | Withheld. The migration approver and custodian key must be tied to their formal appointments and scope. A local key or asserted signer name cannot establish authority. |
| Replay | Withheld for live operation. Claim a unique authorization atomically before privilege release, with durable audit and crash recovery. Deny expired records and ambiguous outcomes. |
| Privilege lifetime | Withheld pending verification of scoped CREATE and CONNECT, controlled transient ownership, independent deadline enforcement and forced session termination. R19 denied CREATE for its separate verification principal. |
| Scope | Static comparison accepted as 33 proposed relations against a 46-relation baseline. Product Owner scope acceptance remains outstanding. |

I independently ran the pinned offline migration preflight and inventory comparison. No runner privilege, execution, recovery, database access or trust-boundary tests were performed in this review. Release recommendation withheld. [Authorization design](HF-MVP-023-R20-MIGRATION-AUTHORIZATION-DESIGN.md), [migration integrity](HF-MVP-023-R20-MIGRATION-INTEGRITY-REPORT.md) and [scope](HF-MVP-023-R20-46-TABLE-RECONCILIATION.md)

## Offline verifier code challenge

Reviewed the [R20 offline verifier](verification/r20/verify.py). Distinct signature namespaces, duplicate JSON key rejection, explicit migration digest and ordered inventory checks, bounded validity and caller/target equality are appropriate for an offline synthetic prototype. The observed target and authenticated requester are inputs. The function performs no session discovery or identity attestation. Its target shape currently lacks complete deployment, namespace OID and session identity binding required by the operational design. The caller-provided used-ID set demonstrates the rejection predicate only.

The authorized launcher must source the signer file, pin, executable and policy from independently protected storage. The current verifier hashes the signer file and then invokes the signature tool by path. Integrity depends on prevention of replacement between those accesses. Artifact reads also assume protected custody avoids replacement between inspection, byte verification and future execution. Require a strict signed field schema before consuming authorization operationally. No disposable test would establish permanent control of these paths without separate administration.

Independently ran the three signed fixture tests with python -B prototype/verification/r20/test_verify.py. All passed in 0.593 seconds. These test keys and context values are generated for the fixture. This does not exercise the authorized runtime, durable replay claim or privilege cleanup.
