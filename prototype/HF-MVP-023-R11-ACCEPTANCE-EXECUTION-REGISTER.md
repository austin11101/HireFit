# R11 acceptance execution register

All 45 full cases remain blocked. R10 pure unit and frontend helper results provide partial component evidence only. Connection-level checks do not prove authorization, persistence or business workflows. No case is counted passed without its full expected outcome.

| Case | Preconditions | Method | Expected | R11 status |
| --- | --- | --- | --- | --- |
| A01 / D1 | Two distinct appointed eligible authorities approve identical request for a distinct recipient | Isolated authorization and transaction tests | One grant, two approval references and audit committed; no grant before both approvals | Blocked by external authority / unapproved grant and read enforcement schema |
| A02 / D1 | Requester or recipient attempts approval, or one authority approves twice | Isolated authorization and transaction tests | 403, no grant, redacted denial event | Blocked by external authority / unapproved grant and read enforcement schema |
| A03 / D1 | Approvals refer to circular authority or revoked authority | Isolated authorization and transaction tests | 403 at issuance, no grant | Blocked by external authority / unapproved grant and read enforcement schema |
| A04 / D1 | Change permission, recipient, scope or expiry after approval | Isolated authorization and transaction tests | Reject stale hash, no grant | Blocked by external authority / unapproved grant and read enforcement schema |
| A05 / D1 | Emergency revoker attempts issuance | Isolated authorization and transaction tests | 403, no grant; authorized revocation succeeds | Blocked by external authority / unapproved grant and read enforcement schema |
| A06 / D2 | Issue 60-minute grant and request just before and at expiry | Isolated authorization and transaction tests | Allowed before expiry, denied at exclusive boundary | Blocked by external authority / unapproved grant and read enforcement schema |
| A07 / D2 | Request expiry beyond 60 minutes or at/before start | Isolated authorization and transaction tests | 422, no grant | Blocked by external authority / unapproved grant and read enforcement schema |
| A08 / D2 | Renew using previous approvals or automatic extension | Isolated authorization and transaction tests | Denied, original expiry unchanged | Blocked by external authority / unapproved grant and read enforcement schema |
| A09 / D2 | Fresh dual approval for renewal | Isolated authorization and transaction tests | Old grant ended and replacement created atomically, audit references both | Blocked by external authority / unapproved grant and read enforcement schema |
| A10 / D2 | Race renewal against revocation and concurrent issuance | Isolated authorization and transaction tests | Serialized outcome, no overlapping effective grants; no replay of revoked authority | Blocked by external authority / unapproved grant and read enforcement schema |
| P01 / D3 | Individually approved health scope requests aggregate health | Direct API authorization and projection tests | Only approved aggregate fields returned and read audited | Blocked by external authority / unapproved grant and read enforcement schema |
| P02 / D3 | Read audit without reviewer designation or request raw event/private CV | Direct API authorization and projection tests | 403 or concealed 404, no private fields | Blocked by external authority / unapproved grant and read enforcement schema |
| P03 / D3 | Forged role selector, wildcard, mutation or cross-tenant request | Direct API authorization and projection tests | Denied at backend, no state change | Blocked by external authority / unapproved grant and read enforcement schema |
| P04 / D3 | Revoke grant then repeat direct API call with old session | Direct API authorization and projection tests | Denied at next authorization check | Blocked by external authority / unapproved grant and read enforcement schema |
| O01 / D4 | Eligible owner transfers to active same-organisation successor | Isolated ownership transition and audit tests | One ordered ownership event and audit, new owner only | Blocked by unresolved Product Owner decision / recovery implementation |
| O02 / D4 | Transfer to another tenant or remove last eligible owner | Isolated ownership transition and audit tests | Denied, ownership unchanged | Blocked by unresolved Product Owner decision / recovery implementation |
| O03 / D4 | Suspend last owner concurrently with transfer | Isolated ownership transition and audit tests | Account suspension succeeds, organisation suspended if no eligible owner remains | Blocked by unresolved Product Owner decision / recovery implementation |
| O04 / D4 | Ownerless recovery with two eligible independent approvals and unchanged evidence | Isolated ownership transition and audit tests | Recorded successor and audit atomically, access restored only after verification | Blocked by unresolved Product Owner decision / recovery implementation |
| O05 / D4 | Missing approval, requester/successor approval, changed evidence or dispute | Isolated ownership transition and audit tests | Denied, organisation remains suspended | Blocked by unresolved Product Owner decision / recovery implementation |
| O06 / D4 | Replay recovery after approval revocation | Isolated ownership transition and audit tests | Denied, no duplicate event; notification evidence excludes private details | Blocked by unresolved Product Owner decision / recovery implementation |
| C01 / D5 | Registered account selects candidate label without onboarding | Client navigation unit test now, server onboarding later | No workspace access or profile created | Blocked by unapproved ownership and lifecycle schema |
| C02 / D5 | Active verified account explicitly onboards concurrently | Authenticated feature and persistence tests | One private profile linked to authenticated ID; same owner returned | Blocked by unapproved ownership and lifecycle schema |
| C03 / D5 | Unverified or suspended account onboards, or another account requests profile | Authenticated feature and persistence tests | Denied, no foreign profile disclosure or mutation | Blocked by unapproved ownership and lifecycle schema |
| C04 / D5 | Existing account lacks classification evidence | Authenticated feature and persistence tests | Pending, no activation or implicit grants | Blocked by unapproved ownership and lifecycle schema |
| C05 / D5 | Suspend then reactivate account, reuse original session | Client invalidation unit test now, server lifecycle and browser later | Denied until fresh authentication; revoked membership/grants remain revoked | Blocked by unapproved ownership and lifecycle schema |
| C06 / D5 | Edit owned profile with stale revision or after historical submission | Authenticated feature and persistence tests | 409 on stale revision; submitted and assessed snapshots unchanged | Blocked by unapproved ownership and lifecycle schema |
| L01 / D6 | Successful grant, ownership or membership mutation | Audit persistence and recovery tests | Matching minimized audit and mutation commit together with correlation | Blocked by unapproved audit schema and retention policy |
| L02 / D6 | Fail success-audit append during mutation | Audit persistence and recovery tests | Mutation and receipt roll back, no success response | Blocked by unapproved audit schema and retention policy |
| L03 / D6 | Deny action after rollback | Audit persistence and recovery tests | Restricted durable denial record without credentials or private payload | Blocked by unapproved audit schema and retention policy |
| L04 / D6 | Denial sink unavailable | Audit persistence and recovery tests | Action denied, independent alert and reconciliation signal; record gap | Blocked by unapproved audit schema and retention policy |
| L05 / D6 | Application role attempts audit update/delete or unauthorized reader requests raw data | Audit persistence and recovery tests | Denied; no alteration or private disclosure | Blocked by unapproved audit schema and retention policy |
| L06 / D6 | Revoke account/membership and inspect authorized history | Audit persistence and recovery tests | Necessary references survive; revoked subject loses access | Blocked by unapproved audit schema and retention policy |
| L07 / D6 | No approved retention schedule, or active legal hold | Audit persistence and recovery tests | Automated deletion disabled; held records preserved | Blocked by unapproved audit schema and retention policy |
| L08 / D6 | Restore backup containing disposed or held records | Audit persistence and recovery tests | Reapply approved holds and disposal records before access; verify no resurrection | Blocked by unapproved audit schema and retention policy |
| I01 / Shared | Retry same idempotency key and payload, then change payload | Integration and regression tests | Same authorized result once; changed payload 409, no duplicate | Blocked by unapproved persistence or authorized integration environment |
| I02 / Shared | Replay receipt after actor authority revoked | Integration and regression tests | Denied before result disclosure | Blocked by unapproved persistence or authorized integration environment |
| I03 / Shared | Fail after each mutation, receipt and audit step | Integration and regression tests | No partial committed state; retry safely with same key | Blocked by unapproved persistence or authorized integration environment |
| I04 / Shared | Wrong tenant resource, file or notification ID | Integration and regression tests | Concealed 404, no data or mutation | Blocked by unapproved persistence or authorized integration environment |
| I05 / Shared | Missing CSRF on authenticated mutation | Client unit test now, server CSRF rejection later | Rejected before mutation | Blocked by unapproved persistence or authorized integration environment |
| I06 / Shared | Delayed private response after logout or identity change | Client unit test now, browser session transition later | Client discards stale response and clears private state | Blocked by unapproved persistence or authorized integration environment |
| R7-P01 | Current designated reviewer with exact audit grant requests platform projection | Authorized isolated tests | Only opaque event reference, action, time and outcome returned, with minimized read audit | Blocked by external authority / unapproved grant and read enforcement schema |
| R7-P02 | Request tenant event, private payload, raw log or extra field through either projection | Authorized isolated tests | Deny or omit forbidden fields as appropriate, no private disclosure | Blocked by external authority / unapproved grant and read enforcement schema |
| R7-P03 | Valid grant for another purpose or reviewer designation revoked | Authorized isolated tests | Deny at next request, record minimized denial | Blocked by external authority / unapproved grant and read enforcement schema |
| R7-P04 | Health grant requests service availability | Authorized isolated tests | Only service name, availability and observation time, no tenant metrics or identifiers | Blocked by external authority / unapproved grant and read enforcement schema |
| R7-P05 | Expire or revoke either grant while session remains active | Authorized isolated tests | Deny subsequent reads and indirect access | Blocked by external authority / unapproved grant and read enforcement schema |

Authorized implementation, target constraints, independent appointments, policy and isolated runtime evidence are required as applicable. Both platform permissions remain disabled.

## Implementation and execution mapping

| Cases | Current component or missing path | Executed evidence and remaining gap |
| --- | --- | --- |
| A01–A10 | AccountWorkspacePolicy; grant issuance and approval persistence remain gated | AccountWorkspacePolicyTest passed as part of the pure suite. Full grant transactions, races and authority appointments remain unverified. |
| P01–P04, R7-P01–P05 | AccountWorkspacePolicy and proposed platform read projections | Pure policy checks only. Both permissions remain disabled; direct endpoint and audit tests require separate authorization. |
| O01–O06 | ApplicationAccess and proposed ownership recovery controls | ApplicationAccessTest passed; no ownership transfer, recovery or dispute execution was authorized. |
| C01, C05 | mvpAccess, authClient and requestGeneration | Frontend helper tests passed. Server onboarding and suspension/session checks remain blocked. |
| C02–C04, C06 | CandidateProfileController, CandidateProfileStore, SessionAuthController | Source inspected; authenticated ownership and persisted lifecycle paths remain gated. |
| L01–L08 | Proposed durable audit and retention controls | No durability, disposal or restore tests executed. Policy periods and authority remain pending. |
| I01–I04 | Proposed receipt/transaction protocol and ApplicationAccess | Pure access checks passed; persistence, replay and cross-tenant API tests remain blocked. |
| I05–I06 | authClient, AccountProfile, requestGeneration | Client helper tests passed. Server CSRF and actual browser session transitions remain unverified. |

These component references describe inspection targets and partial evidence. The per-case expectations above still require execution in the authorized environment.

