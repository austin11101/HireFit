# R12 independent design challenge

**IN REVIEW.** Static challenge of the proposed physical design, ERD, domain and control designs, migration plan and R11 baseline evidence. No database connection, SQL execution or migration was performed for this review.

## Findings

| Issue | Disposition and required evidence |
| --- | --- |
| Empty R11 target | No deployed users key exists in the recorded baseline. Initial users creation and canonical bigint choice require explicit migration design and collision checks. Never infer an observed key from migration source. |
| Composite key integrity | Verify each referenced column tuple has a matching unique key and matching types, including CV/current version, assessment/application/owner/CV, vacancy/organisation/version, membership/role and recovery/successor. Specify all-or-none checks for nullable composite references because MATCH SIMPLE otherwise skips matching. Final exact mapping requires review. |
| Application lifecycle | Partial unique index must use precisely SUBMITTED, UNDER_REVIEW, SHORTLISTED and OFFERED. Terminal states stay terminal. Reconsideration creates a new linked record. Confirm draft persistence and project-evidence mapping against the approved 46-table working inventory before adding objects. |
| Concurrency | Lock ordering must cover all writers, including suspension and authority revocation. Test competing onboarding, submission, transfer, grant renewal and revocation with distinct connections. Unique keys alone cannot establish current eligibility or independence. |
| Audit and privileges | Separate migration ownership from application access. Success append must be atomic; denial sink must survive rollback and have independent failure alerts. Append-only privilege and redaction need executed evidence. |
| Operational isolation | R11 bridge may permit egress and Docker metadata may expose provisioning secrets. Independent live controls, backup/restore and privilege evidence remain outstanding. |
| Policy gates | No appointed grant authorities, recovery evidence thresholds, retention periods or disposal authority are established. Both platform read scopes remain disabled. |

## Recommendation

Keep implementation authorization pending exact migration inventory, fully specified composite constraints, target-specific collision review and independent technical, security, QA and operational sign-off. The [QA plan](HF-MVP-023-R12-QA-AND-ACCEPTANCE-PLAN.md) defines required tests. A design review cannot establish physical enforcement, live isolation or recovery. No historical finding is independently verified closed.
