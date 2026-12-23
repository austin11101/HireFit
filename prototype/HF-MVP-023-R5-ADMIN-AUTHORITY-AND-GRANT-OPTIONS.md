# R5 Admin authority and grant options

**Decision update —** [PO-DEC-002](HF-MVP-023-PO-DEC-002-RECORD.md) approves dual independent approval and a 60-minute maximum. Appointments and emergency revocation authority remain outstanding. Options below are historical.

Recommendations only. PO-DEC-001 remains the policy boundary.

## A1 — Who may authorize grants?

Option A: an independently designated security/governance operator, with documented appointment and expiry, authorizes scoped grants. Option B: two independently designated operators approve each grant. A is simpler to operate but concentrates authority. B reduces single-person misuse but increases delay and needs cover. Recommend B for privileged grants where staffing supports it, otherwise defer issuance until the PO approves a viable independent arrangement.

The platform permission grantor authorizes grants. A platform administrator exercises only granted permissions. An organisation owner manages approved tenant membership. A technical operator maintains infrastructure. An independent reviewer examines evidence. None acquires another role implicitly. No self-approval, circular delegation or grant-derived authority. Emergency action may revoke access through a separately designated authority, with reason and independent review. Emergency issuance remains denied unless separately approved.

## A2 — How long may grants last?

Option A: short session-bound grants requiring frequent reauthorization. Option B: time-limited grants with a PO-defined maximum and fresh approval on renewal. A limits exposure but interrupts work. B reduces operational friction and increases the exposure window. Recommend B with the shortest workable maximum selected by the PO. No duration is approved. Expiry is exclusive at server time, revocation denies future operations immediately, and renewal creates a new independently approved grant. Emergency revocation must not require the recipient's consent.

Proposed decision wording — I designate [authority and independent reviewer], approve [single or dual approval], [maximum duration], and [emergency revocation authority]. Each renewal requires fresh authorization. No issuance is permitted until these values are recorded.

Affected components are platform grants, operator authority, authorization middleware, audit and session controls. Grant issuance and renewal remain blocked pending the decision.
