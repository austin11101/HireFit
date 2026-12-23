# R6 ownership and recovery

PO-DEC-002 D4 requires dual independent approval for exceptional recovery. No appointments or recovery execution are authorized.

## Ordinary transfer and last owner

Require current eligible owner and eligible active verified successor in the same organisation. Lock affected accounts in canonical order, then organisation, re-read membership and ownership. Append the next ownership event and audit atomically. Reject self-transfer, cross-tenant successor and removal of the last eligible owner. Account suspension proceeds even if it removes the last owner. Suspend organisation access in the same transaction when no eligible owner remains.

## Exceptional recovery

Keep ownerless or disputed organisations suspended. Require a case reference, organisation identity, evidence of entitlement and successor identity, reason, conflict checks and two distinct independently appointed recovery approvers. Neither requester nor successor may approve. Record immutable evidence references, approval identities and times, decision, successor, correlation and audit. Recheck authority, evidence version and current owner under the same locks before committing. Changed evidence invalidates approvals. Reject missing, conflicting or expired approvals. Exact evidence acceptance criteria and appointments require PO-approved procedures before activation.

Notify affected parties through approved channels without exposing private evidence. Record disputes and appeal references for independent review. No creator promotion or automatic resolution. Reopen only after verified decision and active successor assignment. No notifications or appeals are implemented by this design.

## Evidence evaluation

For review, require a case bound to the organisation and proposed successor, requester identity, reason and independently verifiable evidence reference. Verify the successor is an active verified same-organisation member. Reject missing, inconsistent, stale or disputed evidence. Bind both current independent approvers to the same immutable case hash and reject requester or successor approval. Recheck the case, authority and membership under the organisation lock before recording recovery. A changed case requires fresh approvals.

Record a redacted decision and provide a route to independent appeal through an approved channel. Specific acceptable evidence, authority appointments, response timelines and dispute adjudication remain subject to approval. Until those procedures exist, deny exceptional recovery and keep access suspended. QA can test missing evidence, mismatched tenant or successor, changed hash, revoked authority and conflicting decisions against these rules.
