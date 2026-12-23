# HF-MVP-023 R6 implementation design proposal

**Design only · BLOCKED / IN REVIEW**

PO-DEC-001 and [PO-DEC-002](HF-MVP-023-PO-DEC-002-RECORD.md) govern. D1–D6 are incorporated in the [decision register](HF-MVP-023-R6-DECISION-AND-READINESS-REGISTER.md). The Product Owner retains implementation, provisioning and release authority.

## Proposed design

- [Permission catalogue](HF-MVP-023-R6-PERMISSION-CATALOGUE.md) proposes individually scoped read permissions. No exact permission is approved for activation. Administrative mutations, wildcard rights, Super Admin and private candidate data are excluded.
- [Grant lifecycle](HF-MVP-023-R6-GRANT-AUTHORITY-AND-LIFECYCLE.md) requires two independently appointed approvers bound to an immutable request, 60-minute exclusive expiry and fresh approval for renewal. Emergency responders revoke only.
- [Ownership recovery](HF-MVP-023-R6-OWNERSHIP-RECOVERY.md) distinguishes ordinary transfer and dual-approved exceptional recovery. Ownerless or disputed organisations remain suspended.
- [Account lifecycle](HF-MVP-023-R6-ACCOUNT-CLASSIFICATION-AND-LIFECYCLE.md) separates authentication from candidate ownership, membership and platform grants. Derived labels confer no rights.
- [Audit design](HF-MVP-023-R6-AUDIT-RETENTION-AND-ACCESS.md) separates event purposes, atomic success audit, durable denial handling and controlled redacted reads. No retention duration or disposal schedule is approved.
- [Physical design](HF-MVP-023-R6-DATABASE-PHYSICAL-DESIGN.md) proposes matching canonical keys, scoped references, request and approval binding, ordered locks and atomic receipts. Target schema and migrations require separate authorization. The HF-DB-002 working inventory remains unchanged.

## Integration boundary

Laravel session identity and CSRF protection precede live account, session generation, permission and ownership checks. React consumes server-derived capabilities for navigation only. Demo identities cannot establish real ownership. Onboarding resolves the authenticated user and creates or returns at most one private profile. Existing application and assessment snapshots remain immutable. Historical routes stay disabled pending verified ownership mapping.

For mutations, lock all involved accounts in canonical order, then organisations and children, recheck current authority and state, and commit mutation, receipt and success audit together. Retry only with the original idempotency key and bounded retries. Reauthorize replays. Return 401 for missing authentication, 403 for forbidden operations, 404 for concealed resources, 409 for conflicts and 422 for invalid input. Protected reads recheck current authority while materialising data. Revocation cannot recall responses already delivered.

## Proposed API contract boundaries

These are operation contracts for design review. Route names and payload schemas require target integration review. No endpoint is enabled by this proposal.

| Operation | Authorization and input | Result and failure |
| --- | --- | --- |
| Candidate onboarding | Authenticated active verified account, explicit intent, no owner ID accepted from client | Create or return own private profile under account lock. Deny inactive or unverified account. |
| Profile read or update | Resolve profile from authenticated account. Update requires expected revision and validated fields | Return own profile only. Conceal foreign IDs, reject stale revision with 409. |
| Grant request and approval | Current scoped operator authority, immutable recipient, scope, permission, reason and expiry. Approval requires distinct appointed authority | Return request reference and state. Reject requester/recipient approval, changed hash and stale authority. |
| Grant issuance or renewal | Verify both independent approvals under locks. Renewal references prior grant and requires fresh approvals | Commit grant, receipt and audit together. Reject overlapping grants and mismatched replay. |
| Grant revocation | Current independently appointed revocation authority, bound grant reference and reason | Idempotently revoke. Subsequent protected requests deny access. |
| Platform health or audit read | Current exact individually approved grant and projection. Audit also requires designated reviewer and purpose | Return allowlisted fields only. Deny expired, revoked, mismatched and private resources. |
| Membership or ownership transition | Current same-organisation authority and eligible successor where applicable. Exceptional recovery requires separate case and dual approvals | Commit transition and audit atomically. Suspend unresolved cases and reject cross-tenant references. |
| Account suspension or reactivation | Explicit authorized classifier or lifecycle operator, verified evidence and fresh authentication on reactivation | Increment session generation on suspension. Never restore revoked grants or memberships. |

All authenticated mutations require CSRF protection and validated input. Never accept client-supplied roles as authority. Return concealed 404 for foreign resources and 403 for known forbidden operations. Revalidate authorization on idempotent replay. Restrict reason and evidence references to approved opaque identifiers. Exact operator scopes and lifecycle authorities remain gated.

## Gates

The [Security review](HF-MVP-023-R6-SECURITY-PRIVACY-REVIEW.md), [QA matrix](HF-MVP-023-R6-QA-ACCEPTANCE-MATRIX.md), [Platform review](HF-MVP-023-R6-PLATFORM-OPERATIONS-REVIEW.md), [Technical Lead assessment](HF-MVP-023-R6-TECHNICAL-LEAD-ASSESSMENT.md) and [independent challenge](HF-MVP-023-R6-INDEPENDENT-REVIEW.md) record static evidence and remaining conditions. Appointments, exact read scopes, recovery evidence and dispute rules, classification procedures, retention and target-specific recovery remain outstanding. No runtime proof is available.

No executable migration, schema change, account activation, grants, provisioning, deployment or Git publication is authorized. Do not submit an implementation authorization request while material design blockers remain. Freeze a new version and re-review material revisions before any future authorization request.
