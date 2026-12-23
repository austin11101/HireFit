# R5 concurrency and transaction review

Static technical recommendation against R4 v0.3. No database execution or implementation approval.

## Transaction protocol

Use PostgreSQL READ COMMITTED with explicit locks. Determine the complete set of affected account IDs, lock account rows in ascending canonical key order, then lock organisation rows in ascending key order, then child rows. Re-read authority, account status, membership, organisation status and resource ownership after locks. If discovery reveals an additional lower-order lock, abort and restart with the complete set. Every status, authority and membership writer must follow this protocol. Bound deadlock retries and use the original idempotency key.

Candidate onboarding locks the authenticated account, rechecks active and verified status and explicit intent, then inserts or returns the profile for that user. A unique non-null user FK prevents duplicate profiles and orphans. The application establishes actor identity and eligibility. Never resolve ownership by email.

Organisation creation locks the actor and intended owner, then creates organisation, initial membership, ownership event, receipt and audit atomically. Transfers and membership changes lock all affected accounts and the organisation, recheck current owner and authority, and append a sequenced event. Reject removal of the last eligible owner. Account suspension must still proceed and suspend the organisation if no eligible owner remains. Recovery requires independently approved authority.

Grant issue, renewal and revocation lock grantor and recipient accounts before reading authority. Bind authority to the actual grantor and purpose, check expiry and revocation, reject self-grants and overlapping effective half-open intervals. Renewal truncates the old interval and inserts the new grant atomically. Authority changes and protected operations use the same locks. Reads materialise authorised data under locks. Data already returned cannot be recalled.

## Enforcement and failure

Database constraints enforce key types, uniqueness, foreign keys, tenant-scoped references and timestamp checks. Application checks enforce actor authority, time-dependent eligibility, ownership transitions and overlap serialization. Receipt uniqueness binds actor, operation, scope and key. Compare canonical request hashes and reauthorize before replay. Commit receipt, mutation and success audit together. Denials require a separate durable restricted sink after rollback. Fail closed on audit failure.

Session revocation requires a durable generation or equivalent, checked against every protected request, including after reactivation. Specify generation increment and session invalidation under the same account lock. This remains a design requirement.

## Verification gaps

Independently test concurrent onboarding, grant issuance without existing rows, renewal versus revocation, transfer versus suspension, last-owner removal, receipt replay after revocation, transaction failure at each write, and stale sessions after reactivation. Verify lock ordering across all writers, exact isolation and retry budgets, authority FK binding and denial sink durability. No concurrency tests were executed. Product Owner authority, duration and recovery policy remain separate gates.

## R5 decision-pack cross-review

D1 and D2 are policy decisions about appointed independent authority, approval count and maximum duration. Lock ordering, interval boundaries and fresh authorization checks are technical controls that can be designed now. No selected duration or grantor is approved. Emergency revocation needs an explicitly appointed authority and must use the same serialization protocol.

D3 separates proposed identifiers from approved policy direction. Role capability selection is policy; enforce scoped membership and reject self-escalation regardless of the selected catalogue. D4 recovery evidence and independent approval are policy. Last-owner races, atomic transfer and suspension on loss of the last eligible owner are technical controls. Recovery must not bootstrap authority from an existing platform grant.

D5 derived labels are preferable for avoiding stale navigation, but server-side status and entitlements remain mandatory. Classification authority and existing-account activation require a decision. Session generation and reauthentication after reactivation are technical safeguards. D6 retention periods, holds and reviewer authority remain policy decisions. Audit atomicity, restricted denial storage and rollback behavior can be specified independently. Do not silently set retention defaults.

The options are consistent with PO-DEC-001 when treated as proposals. No policy is approved by this review. Verify exact authority binding, complete lock sets and session invalidation in the next reviewed design. No runtime tests or finding closures are claimed.
