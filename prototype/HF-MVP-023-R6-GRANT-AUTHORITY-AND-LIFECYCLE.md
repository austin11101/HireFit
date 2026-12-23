# R6 grant authority and lifecycle

Design proposal implementing PO-DEC-002 D1–D3. No appointment or grant is authorized by this specification.

## Authority and scope

An independently appointed grant-authorizing authority and a distinct independent approver must approve every issuance and renewal. The requester and recipient cannot approve. Neither platform grants nor organisation roles confer approval authority. The Product Owner must appoint and verify both authorities and the emergency revoker. The revoker can revoke only. Until appointments are verified, deny issuance and renewal.

Bind approval to the exact request, recipient, individually approved read permission, purpose, scope, start and expiry. No wildcard, administrative mutation, private candidate access or Super Admin permission. Approval evidence must identify each distinct current authority and its purpose. Verify authority and independence at approval and again at issuance. Reject circular approval chains and changed request payloads.

## Lifecycle

Create a pending request with an immutable canonical payload hash and idempotency key. Each authority approves that hash independently. Under ordered locks on affected accounts, authority records and request, recheck both approvals, requester and recipient separation, current eligibility, scope and server time. Consume the request once and append audit atomically. Reject duplicates with different payloads and conflicting active intervals.

Expiry is exclusive at server time. Require expiry after start and no later than 60 minutes after start. Do not extend an existing grant. Renewal creates a new request with fresh dual approvals and atomically ends the old grant before issuing the replacement. Reject expired approvals or revoked authorities. No automatic renewal.

Revocation is idempotent and requires an independently authorized revoker or grant authority. Subsequent authorization checks deny immediately. Check live account, grant, permission and scope on every protected operation, including direct API access. Do not encode durable privileges in sessions or tokens. Revalidate after locks before mutation or protected response materialization. Already delivered data cannot be recalled.

## Audit and failure

Record request, approval, rejection, issuance, renewal, expiry, revocation and privileged reads using opaque references, correlation ID, server timestamp and outcome. Successful mutations and audit commit together. Deny on audit failure. Record denials through a separate restricted durable sink after rollback and alert on failure. Never log credentials or private payloads.

## Verification

Test requester/recipient approval rejection, distinct approvers, circular authority, stale or expired authority, hash mismatch, simultaneous approval and renewal, expiry boundary, revocation races and replay after revocation. Static specification supplies no runtime proof. Exact read scopes require separate explicit approval before activation.
