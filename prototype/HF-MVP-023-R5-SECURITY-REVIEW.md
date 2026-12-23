# R5 security and privacy review

Static assessment of R4 v0.3 and PO-DEC-001. No live security checks, database access or legal certification.

## Challenge and disposition

| Reference | Technical control | Remaining decision or evidence |
| --- | --- | --- |
| R3-SEC-01 | Separate operator authority from platform grants. Bind authority to actual actor and purpose, check status and expiry under lock, reject self and circular issuance. | Product Owner designates independent authority, permission catalogue, maximum duration and audit reviewer. No issuance until verified. |
| R3-SEC-02 | Resolve profile owner solely from authenticated account. Require active verified status and explicit onboarding, unique matching FK and no email linkage. | Test cross-account requests and concurrent onboarding. Design alone cannot close finding. |
| R3-SEC-03 | Check current organisation, membership and exact resource permission on each API, file and notification request. Serialize transfer and suspension. | Product Owner designates recovery authority and approves role capabilities. Test last-owner race and unauthorized recovery. |
| R3-SEC-04 | Recheck live account state and privileges after locks. Invalidate session generation on suspension and logout; old sessions remain invalid after reactivation. | Specify and verify generation persistence and revocation protocol before implementation. No data already returned can be recalled. |
| R3-SEC-05 | Atomic success audit, separate denial sink and append-only application role. | Retention and audit authority pending. Verify failure and redaction with independent evidence. |
| R3-SEC-06 | Deny by default; CSRF on mutations, private no-store responses and ownership checks at every endpoint. Return 401 unauthenticated, 403 forbidden, 404 for concealed resources, 409 conflict. | Complete endpoint and indirect access matrix including status administration and audit reads. Test direct API, forged selectors and stale sessions. |

Platform read permissions never imply Super Admin, grant management, organisation business data or private candidate access. Operator trust roots must be independently established outside routine grant management. Authority records alone cannot establish independence. If unavailable, deny.

These are proposed design controls. No finding is verified closed. Separate authorization and independently verified isolated tests are required before enabling protected paths.

## Cross-review of R5 decision options

D1/D2 distinguish grantors from administrators and leave duration unapproved. Dual approval is a recommendation conditional on staffing, not a substitute for independently appointed trust roots. Record distinct approvers and prevent circular delegation. Emergency revocation may deny access immediately through a separately designated responder; no emergency issuance by default.

D3's identifiers are proposals. Enforce exact scoped permissions and live ownership, never a persona label. D4's dual recovery recommendation is appropriate for disputed ownership. Require independent evidence and keep access suspended while unresolved. Ordinary transfer must not bypass last-owner protection.

D5's derived labels avoid stale privilege claims. Authentication, account status, membership and grants remain separate. Session generation or equivalent invalidation must prevent old sessions becoming valid after reactivation. D6's purpose-based retention is preferable only with approved schedules, hold controls, access restrictions and tested deletion/restore procedures. No duration or legal compliance is approved.

No material disagreement with the proposed options. The matrix's combined operator identifiers must remain separate purposes with distinct authority checks. A redacted audit permission must not expose raw records or confer permission to review all tenants. All decisions remain pending.
