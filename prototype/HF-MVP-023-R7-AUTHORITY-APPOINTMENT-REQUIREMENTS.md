# R7 authority appointments

PO-DEC-002 D1/D2 is approved. All actual appointments remain unassigned. No grant may be issued or renewed.

## PO-DEC-003 update

[D1](HF-MVP-023-PO-DEC-003-RECORD.md) approves these requirements. All three actual appointments remain pending. Independently verify identity, mandate, eligibility and separation before any issuance or renewal. The emergency revoker is revoke-only. No grant action is authorized.

| Role | Eligibility | Separation |
| --- | --- | --- |
| Grant-authorizing authority | Explicit PO appointment, verified identity, active account, documented mandate and scope | Cannot be requester or recipient or independent approver for the same grant |
| Independent approver | Separate explicit PO appointment, verified identity, active account, independent reporting and no conflict for the request | Cannot be requester, recipient or authorizer for the same grant |
| Emergency revoker | Explicit PO appointment, verified identity and active account, revoke-only mandate | Cannot issue or renew by virtue of revocation authority |

No role, platform grant or organisation membership confers appointment. Reject circular authority chains and self-approval. Check actual actor identities, current mandates, scope and independence at approval and issuance. Conflict or missing evidence denies issuance. Technical account status alone does not establish independence.

## Appointment record for Product Owner

| Required field | Grant authorizer | Independent approver | Emergency revoker |
| --- | --- | --- | --- |
| Verified person and account reference | Pending | Pending | Pending |
| Scope and purpose | Pending | Pending | Revoke only |
| Effective start and end | Pending | Pending | Pending |
| PO decision reference and date | Pending | Pending | Pending |
| Identity and eligibility evidence | Pending | Pending | Pending |
| Conflict and independence assessment | Pending | Pending | Pending |
| Independent verifier and verification date | Pending | Pending | Pending |

PO appoints and records mandate and expiry. Security verifies identity, conflict declarations and independence against evidence from the appointing authority. Record verification and separately controlled appointment evidence before enabling any path. Revalidate on role change, expiry or conflict. Revocation records actor, authority, reason and server time, invalidates subsequent authorization checks and retains history. Emergency responder may revoke only against the bound grant after live authority verification. Failed checks deny and alert the designated incident channel. No appointments, grants or revocations have been performed.

## Verification and emergency procedure

1. Match the appointment to the PO decision reference and verified account identity. Record the mandate, scope, validity interval, independent verifier and conflicts assessment in a restricted record.
2. Check that the two approval roles are held by distinct eligible people with no circular delegation. Exclude requester and recipient from both approvals. An emergency revoker cannot issue or renew by virtue of that appointment.
3. Before each approval and issuance, verify current mandate, scope, identity, independence and request hash. Deny if evidence is absent, stale or contradictory.
4. For emergency revocation, verify the responder's current revoke-only mandate and exact grant reference. Record the reason, actor, authority and server time. Make revocation effective on subsequent checks and preserve history.
5. On expiry, conflict or withdrawal of a mandate, disable the appointment and recheck affected access. Escalate suspected compromise through the incident channel. Revoking an appointment does not erase previous approval records.

The PO must supply the three appointment decisions. Security must independently verify the evidence. All fields remain pending.
