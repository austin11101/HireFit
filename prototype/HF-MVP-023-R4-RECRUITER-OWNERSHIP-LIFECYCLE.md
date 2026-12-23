# R4 Recruiter ownership lifecycle

Proposal under PO-DEC-001 §3. Creation, recovery and role authority require explicit designation. No organisation is created by registration.

## State and authority

An independently authorised creation operator supplies an organisation and an active verified initial owner. Create organisation, scoped membership, ownership event, receipt and audit atomically. The creator receives no implicit membership. No candidate discovery, invitation, ranking, comparison, unrestricted CV access or messaging is enabled. PO-PACK-08/09 remain in force.

Membership states are pending, active, suspended and revoked. An authorised current organisation administrator may create a pending membership for an eligible account using only the approved scoped role. Activation requires recipient verification and explicit authorised activation. Suspend denies immediately. Reactivation requires fresh authority and eligibility checks. Revocation is terminal for that membership lifecycle; reinstatement requires a separately authorised reactivation decision recorded in history. No self-escalation. Exact role capabilities and reinstatement policy require approval before enabling.

Organisation states are active, suspended and closed. A separately authorised operator suspends or reactivates with a reason and audit. Suspended or closed organisations deny protected access. Closed is terminal pending retention policy. No implicit restoration of expired or revoked membership on reactivation.

## Ownership

Lock affected account rows in ascending canonical key order, then organisation rows in ascending key order. Recheck actor, recipient, organisation and current membership under lock. Serialize all membership and ownership mutations on the organisation row. Transfer requires an active current owner, an eligible active successor in the same organisation, explicit approval and an ordered ownership event in the same transaction. Reject removal or suspension of the last eligible owner unless the organisation is suspended in the same authorised operation. Account suspension must never be refused to preserve ownership. If it leaves no eligible owner, deny ownership operations and suspend the organisation pending recovery.

Recovery requires a separately authorised independent operator, documented evidence and explicit successor. No automatic promotion. If authority, ownership or evidence is uncertain, keep access denied and escalate. Record actor, scoped membership, prior and new owner, reason reference and correlation ID. Every resource and file access checks active account, active organisation, current membership, permission and matching organisation.
