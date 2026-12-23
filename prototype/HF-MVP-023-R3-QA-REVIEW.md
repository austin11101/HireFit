# HF-MVP-023-R3 QA review

Static review · 21 December 2026 · Proposal v0.1

Reviewed [proposal v0.1](HF-MVP-023-R3-IMPLEMENTATION-PROPOSAL-v0.1.md), SHA-256 `e3d879b943acb7b6b853ad54e8c65ed524bea240aec7134ee27f5467334a948b`.

## Disposition

BLOCKED for acceptance. Proposal v0.1 provides policy and integration direction but unresolved contracts prevent complete acceptance coverage. Review covers PO-DEC-001, v0.1 and R1 plans and source. Current account policy denies workspace roles and candidate profile routes use demo identity. No database, browser or account tests were executed. QA Lead must review the frozen revision and independently reproduce results after separate authorization.

## v0.1 traceability gaps

| Finding | Proposal reference | Required action | Status |
| --- | --- | --- | --- |
| R3-QA-01 | Proposed API contract | Specify grant revocation and renewal endpoints, authority and observable outcomes before testing A04–A05. | OPEN |
| R3-QA-02 | Scope and integration, physical model | Define account status and onboarding entitlement transitions, including suspension and concurrent conflict handling for C01–C03 and C06. | OPEN |
| R3-QA-03 | Proposed API contract and physical model | Specify organisation transfer, recovery and suspension contracts and scoped permission catalogue for R02–R05. | OPEN |
| R3-QA-04 | Operational and test controls | Map audit event fields and denial evidence to tests, including forbidden private data and session invalidation. | OPEN |
| R3-QA-05 | Migration and recovery specification | Specify historical snapshot references and rollback acceptance evidence for C05 and failed onboarding; independently verify in authorized isolated environment. | OPEN |

These are design review findings. No test passes or formal QA acceptance are recorded. Add explicit invitation replay, CSRF, stale revision and transaction rollback cases after contract finalization.

## Traceable acceptance checklist

All cases use fictional identities only. Actual result for every case is Not executed. Status BLOCKED pending reviewed design, separate authorization and verified isolated environment. Collect redacted HTTP status, audit evidence and screenshots after authorization. Never retain credentials or session tokens.

| Test ID | Requirement | Preconditions and synthetic data | Action | Expected |
| --- | --- | --- | --- | --- |
| R3-A01 | PO-DEC-001 §2 | Active operator without grant | Request platform health | Denied |
| R3-A02 | §2 | Independently granted scoped admin | Read permitted health then private CV | Health allowed, CV denied |
| R3-A03 | §2 | Ordinary candidate | Attempt self-grant by API | Denied, denial audited |
| R3-A04 | §2 | Expired and revoked grants | Reuse session and direct endpoint | Denied immediately |
| R3-A05 | §2 | Scoped grant and separate authorized renewal | Renew then revoke | New grant auditable, old grant unusable |
| R3-A06 | §2 | Admin grant, no Super Admin authority | Attempt global role assignment | Denied, no escalation |
| R3-R01 | §3 | Unauthorized recruiter | Create organisation | Denied |
| R3-R02 | §3 | Authorized operator and distinct initial owner | Create organisation and assign owner | Explicit owner only, audited |
| R3-R03 | §3 | Pending membership for tenant A | Request tenant A resource | Denied until authorized activation |
| R3-R04 | §3 | Recruiter in A, resource in B | Substitute tenant and resource IDs | Denied |
| R3-R05 | §3 | Active member with open session | Suspend membership or organisation and retry | Denied immediately |
| R3-R06 | §3, PO-PACK-08/09 | Active recruiter | Request discovery, ranking or unrestricted CV | Denied |
| R3-C01 | §4 | Unverified account | Enter candidate onboarding | Denied |
| R3-C02 | §4 | Verified active account without explicit onboarding | Read candidate workspace | No profile or automatic entitlement |
| R3-C03 | §4 | Eligible verified account | Submit concurrent onboarding requests | One private owned profile, no duplicates |
| R3-C04 | §4 | Candidates A and B | A requests or edits B profile | Denied, B unchanged |
| R3-C05 | §4 | Owned profile and historic application and assessment | Edit profile, sign out and back in | Changes persist, snapshots unchanged |
| R3-C06 | §4 | Suspended account with existing session | Retry profile and workspace requests | Denied |
| R3-X01 | §2–4 | Ordinary account, forged role selector | Call protected endpoint directly | Server denies, selector grants nothing |
| R3-X02 | §2–4 | Two sessions and delayed private response | Logout, switch identity and deliver old response | Old private state cleared and stale response ignored |

## Evidence and limitations

## Revision 0.2 re-review

Reviewed [v0.2](HF-MVP-023-R3-IMPLEMENTATION-PROPOSAL-v0.2.md), SHA-256 `7bc20b76531f94dbb636a8148b757bbe0bb035c262ffe2ca49e5b9e8eb5e05c5`. This supersedes the v0.1 design assessment for current review. All execution remains blocked.

| Finding | v0.2 evidence | Disposition |
| --- | --- | --- |
| R3-QA-01 | Proposed API includes grant renewal and revocation; permission and half-open expiry rules explicit. | Resolved — awaiting independent verification |
| R3-QA-02 | Account status, account lock and private unique profile specified. Account status authority and target mapping remain open. | Resolved — awaiting verification of authority and implementation |
| R3-QA-03 | Activation, suspension, revocation, transfer and recovery routes specified. Exact role capabilities and recovery authority remain open. | OPEN |
| R3-QA-04 | Audit projection, event fields and stale response handling specified. Audit retention and reviewer remain open. | OPEN |
| R3-QA-05 | Recovery sequence and historical separation specified. Runtime CV/application/assessment mapping explicitly deferred. | OPEN |

Add execution cases for exact expiry boundary, concurrent grants and onboarding, idempotency receipt mismatch and replay after revocation, last-owner removal, concurrent ownership transfer, CSRF rejection, and rollback of mutation plus audit. Validate all against the final approved authority and schema mapping. No tests executed or QA acceptance granted.

R1 browser cases and persistence plan provide prior test design only. No current endpoint-to-permission contract, exact physical mapping, grant lifecycle or account suspension implementation has been verified. Validate invitation replay, CSRF, audit minimisation, duplicate conflict rollback and snapshot persistence against the final design. Link each actual result to version, timestamp, environment identity and defect reference. PASS requires execution evidence, FAIL requires discrepancy evidence, and NOT RUN denotes cases not scheduled for execution. Browser and persistence evidence remain separate gates.
