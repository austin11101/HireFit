# R12 organisation and tenancy design

**Proposed.** PO-DEC-002 D4 and PO-DEC-003 D3 govern ownership and recovery. Organisation creation confers no ownership. Explicit authorised initial ownership is recorded separately. Membership and role labels confer only currently approved permissions.

Use `organisations`, `organisation_roles`, `permissions`, `role_permissions`, `organisation_memberships`, `organisation_ownership_events`, `recovery_cases` and `recovery_approvals` as in the R6 design. Membership has unique organisation/user and organisation/id keys. Role assignment and role-permission records use composite organisation/role foreign keys. Ownership events reference the same organisation's membership. Recovery case successor references the same organisation's membership; recovery events bind case and successor together. Event sequence is unique per organisation.

For each request resolve authenticated account, current active membership, organisation status and the exact permission for the operation. Scope every resource lookup to that organisation and check indirect file and assessment access through the same scope. Deny cross-tenant and revoked membership requests without disclosing resource existence. Ordinary recruiter access ends on final rejection and withdrawal according to their separate approved policies.

Lock involved users in key order, then organisation and relevant child rows. Recheck eligibility, membership, ownership and authority under locks before committing transfer and audit together. Transfer requires current eligible owner and eligible same-organisation successor. Prevent removal of the last eligible owner; suspension must still proceed, suspending organisation access when no eligible owner remains.

Exceptional recovery requires independently appointed distinct approvers, immutable case binding, verified evidence, successor and atomic audit. Disputes stay suspended. Evidence sources, freshness, adjudication and appeals remain unresolved. No automatic promotion or recovery. Appointment and policy gates prevent enabling recovery.

Test cross-tenant foreign keys and direct requests, concurrent suspension/transfer, last-owner loss, revoked membership, changed evidence and repeated recovery. No discovery, ranking, unrestricted CV access or unapproved messaging is granted.
