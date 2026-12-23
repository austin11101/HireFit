# R8 acceptance execution register

Classification numbers follow the R7 brief. 1 means executable now without database access, 2 existing authorized application test infrastructure, 3 approved disposable database fixture, 4 browser E2E, 5 external reviewer or appointment, 6 unresolved policy, 7 separate implementation authorization. Categories identify dependencies, not authorization. Existing application tests requiring databases were not run. A partial client unit test does not pass an entire case.

R8 ran `npm test` from `prototype/web`: 25 passed, 0 failed. The focused client helper cases remain partial evidence only. All 40 full historical acceptance cases and five additional cases remain NOT RUN. PO-DEC-003 conditionally approved the exact read scopes, which remain disabled. No database or backend tests ran.

| Case / decision | Preconditions / action | Categories | Execution method | Expected outcome | Status / evidence or dependency |
| --- | --- | --- | --- | --- | --- |
| A01 / D1 | Two distinct appointed eligible authorities approve identical request for a distinct recipient | 3,5,7 | Isolated authorization and transaction tests | One grant, two approval references and audit committed; no grant before both approvals | NOT RUN / Grant transaction fixture and appointed authorities |
| A02 / D1 | Requester or recipient attempts approval, or one authority approves twice | 3,5,7 | Isolated authorization and transaction tests | 403, no grant, redacted denial event | NOT RUN / Grant transaction fixture and appointed authorities |
| A03 / D1 | Approvals refer to circular authority or revoked authority | 3,5,7 | Isolated authorization and transaction tests | 403 at issuance, no grant | NOT RUN / Grant transaction fixture and appointed authorities |
| A04 / D1 | Change permission, recipient, scope or expiry after approval | 3,5,7 | Isolated authorization and transaction tests | Reject stale hash, no grant | NOT RUN / Grant transaction fixture and appointed authorities |
| A05 / D1 | Emergency revoker attempts issuance | 3,5,7 | Isolated authorization and transaction tests | 403, no grant; authorized revocation succeeds | NOT RUN / Grant transaction fixture and appointed authorities |
| A06 / D2 | Issue 60-minute grant and request just before and at expiry | 3,5,7 | Isolated authorization and transaction tests | Allowed before expiry, denied at exclusive boundary | NOT RUN / Grant transaction fixture and appointed authorities |
| A07 / D2 | Request expiry beyond 60 minutes or at/before start | 3,5,7 | Isolated authorization and transaction tests | 422, no grant | NOT RUN / Grant transaction fixture and appointed authorities |
| A08 / D2 | Renew using previous approvals or automatic extension | 3,5,7 | Isolated authorization and transaction tests | Denied, original expiry unchanged | NOT RUN / Grant transaction fixture and appointed authorities |
| A09 / D2 | Fresh dual approval for renewal | 3,5,7 | Isolated authorization and transaction tests | Old grant ended and replacement created atomically, audit references both | NOT RUN / Grant transaction fixture and appointed authorities |
| A10 / D2 | Race renewal against revocation and concurrent issuance | 3,5,7 | Isolated authorization and transaction tests | Serialized outcome, no overlapping effective grants; no replay of revoked authority | NOT RUN / Grant transaction fixture and appointed authorities |
| P01 / D3 | Individually approved health scope requests aggregate health | 2,5,6,7 | Direct API authorization and projection tests | Only approved aggregate fields returned and read audited | NOT RUN / Approved scope and implemented server authorization |
| P02 / D3 | Read audit without reviewer designation or request raw event/private CV | 2,5,6,7 | Direct API authorization and projection tests | 403 or concealed 404, no private fields | NOT RUN / Approved scope and implemented server authorization |
| P03 / D3 | Forged role selector, wildcard, mutation or cross-tenant request | 2,5,6,7 | Direct API authorization and projection tests | Denied at backend, no state change | NOT RUN / Approved scope and implemented server authorization |
| P04 / D3 | Revoke grant then repeat direct API call with old session | 2,5,6,7 | Direct API authorization and projection tests | Denied at next authorization check | NOT RUN / Approved scope and implemented server authorization |
| O01 / D4 | Eligible owner transfers to active same-organisation successor | 3,5,6,7 | Isolated ownership transition and audit tests | One ordered ownership event and audit, new owner only | NOT RUN / Recovery authority, evidence policy and isolated transaction tests |
| O02 / D4 | Transfer to another tenant or remove last eligible owner | 3,5,6,7 | Isolated ownership transition and audit tests | Denied, ownership unchanged | NOT RUN / Recovery authority, evidence policy and isolated transaction tests |
| O03 / D4 | Suspend last owner concurrently with transfer | 3,5,6,7 | Isolated ownership transition and audit tests | Account suspension succeeds, organisation suspended if no eligible owner remains | NOT RUN / Recovery authority, evidence policy and isolated transaction tests |
| O04 / D4 | Ownerless recovery with two eligible independent approvals and unchanged evidence | 3,5,6,7 | Isolated ownership transition and audit tests | Recorded successor and audit atomically, access restored only after verification | NOT RUN / Recovery authority, evidence policy and isolated transaction tests |
| O05 / D4 | Missing approval, requester/successor approval, changed evidence or dispute | 3,5,6,7 | Isolated ownership transition and audit tests | Denied, organisation remains suspended | NOT RUN / Recovery authority, evidence policy and isolated transaction tests |
| O06 / D4 | Replay recovery after approval revocation | 3,5,6,7 | Isolated ownership transition and audit tests | Denied, no duplicate event; notification evidence excludes private details | NOT RUN / Recovery authority, evidence policy and isolated transaction tests |
| C01 / D5 | Registered account selects candidate label without onboarding | 1,2,7 | Client navigation unit test now, server onboarding later | No workspace access or profile created | PARTIAL STATIC/UNIT / mvp-access.test.mjs and auth.test.mjs cover navigation labels only |
| C02 / D5 | Active verified account explicitly onboards concurrently | 2,3,5,7 | Authenticated feature and persistence tests | One private profile linked to authenticated ID; same owner returned | NOT RUN / Authenticated ownership and lifecycle enforcement |
| C03 / D5 | Unverified or suspended account onboards, or another account requests profile | 2,3,5,7 | Authenticated feature and persistence tests | Denied, no foreign profile disclosure or mutation | NOT RUN / Authenticated ownership and lifecycle enforcement |
| C04 / D5 | Existing account lacks classification evidence | 2,3,5,7 | Authenticated feature and persistence tests | Pending, no activation or implicit grants | NOT RUN / Authenticated ownership and lifecycle enforcement |
| C05 / D5 | Suspend then reactivate account, reuse original session | 1,2,4,7 | Client invalidation unit test now, server lifecycle and browser later | Denied until fresh authentication; revoked membership/grants remain revoked | PARTIAL STATIC/UNIT / requestGeneration.test.mjs covers client invalidation only |
| C06 / D5 | Edit owned profile with stale revision or after historical submission | 2,3,5,7 | Authenticated feature and persistence tests | 409 on stale revision; submitted and assessed snapshots unchanged | NOT RUN / Authenticated ownership and lifecycle enforcement |
| L01 / D6 | Successful grant, ownership or membership mutation | 3,5,6,7 | Audit persistence and recovery tests | Matching minimized audit and mutation commit together with correlation | NOT RUN / Audit persistence, sink and approved retention procedures |
| L02 / D6 | Fail success-audit append during mutation | 3,5,6,7 | Audit persistence and recovery tests | Mutation and receipt roll back, no success response | NOT RUN / Audit persistence, sink and approved retention procedures |
| L03 / D6 | Deny action after rollback | 3,5,6,7 | Audit persistence and recovery tests | Restricted durable denial record without credentials or private payload | NOT RUN / Audit persistence, sink and approved retention procedures |
| L04 / D6 | Denial sink unavailable | 3,5,6,7 | Audit persistence and recovery tests | Action denied, independent alert and reconciliation signal; record gap | NOT RUN / Audit persistence, sink and approved retention procedures |
| L05 / D6 | Application role attempts audit update/delete or unauthorized reader requests raw data | 3,5,6,7 | Audit persistence and recovery tests | Denied; no alteration or private disclosure | NOT RUN / Audit persistence, sink and approved retention procedures |
| L06 / D6 | Revoke account/membership and inspect authorized history | 3,5,6,7 | Audit persistence and recovery tests | Necessary references survive; revoked subject loses access | NOT RUN / Audit persistence, sink and approved retention procedures |
| L07 / D6 | No approved retention schedule, or active legal hold | 3,5,6,7 | Audit persistence and recovery tests | Automated deletion disabled; held records preserved | NOT RUN / Audit persistence, sink and approved retention procedures |
| L08 / D6 | Restore backup containing disposed or held records | 3,5,6,7 | Audit persistence and recovery tests | Reapply approved holds and disposal records before access; verify no resurrection | NOT RUN / Audit persistence, sink and approved retention procedures |
| I01 / Shared | Retry same idempotency key and payload, then change payload | 2,3,4,5,7 | Integration and regression tests | Same authorized result once; changed payload 409, no duplicate | NOT RUN / Application integration, isolated persistence or browser as applicable |
| I02 / Shared | Replay receipt after actor authority revoked | 2,3,4,5,7 | Integration and regression tests | Denied before result disclosure | NOT RUN / Application integration, isolated persistence or browser as applicable |
| I03 / Shared | Fail after each mutation, receipt and audit step | 2,3,4,5,7 | Integration and regression tests | No partial committed state; retry safely with same key | NOT RUN / Application integration, isolated persistence or browser as applicable |
| I04 / Shared | Wrong tenant resource, file or notification ID | 2,3,4,5,7 | Integration and regression tests | Concealed 404, no data or mutation | NOT RUN / Application integration, isolated persistence or browser as applicable |
| I05 / Shared | Missing CSRF on authenticated mutation | 1,2,7 | Client unit test now, server CSRF rejection later | Rejected before mutation | PARTIAL STATIC/UNIT / auth.test.mjs covers client CSRF token acquisition only |
| I06 / Shared | Delayed private response after logout or identity change | 1,4 | Client unit test now, browser session transition later | Client discards stale response and clears private state | PARTIAL STATIC/UNIT / requestGeneration.test.mjs covers client stale-response guard only |

All database, privileged API, audit durability, operational, and browser evidence remains subject to separate authorization and independent verification. No test result establishes a production control.

## Additional permission acceptance specifications

These supplement the 40 historical cases and are NOT RUN. They require individually approved scopes, implementation and an authorized isolated environment.

| ID | Preconditions and action | Expected result |
| --- | --- | --- |
| R7-P01 | Current designated reviewer with exact audit grant requests platform projection | Only opaque event reference, action, time and outcome returned, with minimized read audit |
| R7-P02 | Request tenant event, private payload, raw log or extra field through either projection | Deny or omit forbidden fields as appropriate, no private disclosure |
| R7-P03 | Valid grant for another purpose or reviewer designation revoked | Deny at next request, record minimized denial |
| R7-P04 | Health grant requests service availability | Only service name, availability and observation time, no tenant metrics or identifiers |
| R7-P05 | Expire or revoke either grant while session remains active | Deny subsequent reads and indirect access |

Each case requires independent QA evidence and Security review of the projection. Target enforcement remains unverified.



