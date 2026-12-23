# R12 platform grants and audit design

**Proposed physical implementation.** PO-DEC-002 D1–D3, D6 and PO-DEC-003 D1–D4 approve policy direction and conditions. No appointments, grants, read activation or disposal are authorized.

## Representation

Use the R6 physical design and R12 physical inventory for operator_authorities, platform_permission_catalogue, grant_requests, grant_approvals, platform_grants, operation_receipts and audit_events. Authority records bind an independently appointed user, purpose, validity and external mandate reference. Approvals bind a specific immutable request hash and authority identity/purpose. Unique request/approver and request/purpose prevent duplicate approval. The grant binds the approved request and expiry. Revocation records identify actor, authority and purpose together. Receipts bind actor, operation, scope, key and payload hash.

## Enforcement

Require separate current grant authorizer and independent approver, neither requester nor recipient. Require verified appointments including revoke-only emergency responder before issuance or renewal. Neither organisation creation nor workspace role confers operator authority. Lock involved users in stable order, then authorities and request; recheck eligibility, mandate, scope, hash, time and conflicts under lock. Commit grant, receipt and success audit atomically. Renewal requires a new request and fresh dual approvals. Enforce server-time exclusive expiry and at most 60 minutes, with no automatic extension. Reject overlapping effective intervals under the same recipient/scope lock. Revoke under the same protocol; subsequent authorization checks deny.

Both read scopes remain disabled. The conditional health projection contains service name, availability and observation time. The conditional audit projection contains opaque event reference, action, time and outcome, limited to designated platform-security reviewers. Require exact purpose and scope, current verified account and session generation, current unrevoked grant and reviewer designation where applicable. Deny wildcards, raw logs, tenant events, private profiles, CVs, assessments and all administrative mutations.

## Audit and failure

Append minimized opaque references, purpose, action, outcome, server time and correlation. Preserve necessary grant, ownership and lifecycle history after revocation. Successful mutations and their audit append commit together. Roll back and deny on append failure. Record denials through a separate restricted durable sink after rollback, alert independently on sink failure and reconcile gaps. A log message alone does not establish durability.

Use purpose-specific schedules for authentication, grants, ownership, access and audit disclosure. Exclude secrets and private payloads. Restrict audit readers and monitor their access. Duration, hold/release, disposal authority, backup expiry and restoration reconciliation remain pending Privacy and qualified legal input and Product Owner decisions. Automated disposal stays disabled.

These controls require server enforcement and isolated execution tests. Database constraints alone cannot prove independence, live authorization or audit durability.
