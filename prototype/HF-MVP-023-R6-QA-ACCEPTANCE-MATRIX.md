# R6 QA acceptance matrix

Static test specification against PO-DEC-002 D1–D6 and the R6 lifecycle, catalogue, audit and physical designs. All cases use synthetic identities and isolated resources after separate authorization. All execution statuses are **NOT RUN**. No implementation or environment is approved by this matrix.

## Authorization and lifecycle

| ID / decision | Preconditions and action | Expected result and evidence |
| --- | --- | --- |
| A01 D1 | Two distinct appointed eligible authorities approve identical request for a distinct recipient | One grant, two approval references and audit committed; no grant before both approvals |
| A02 D1 | Requester or recipient attempts approval, or one authority approves twice | 403, no grant, redacted denial event |
| A03 D1 | Approvals refer to circular authority or revoked authority | 403 at issuance, no grant |
| A04 D1 | Change permission, recipient, scope or expiry after approval | Reject stale hash, no grant |
| A05 D1 | Emergency revoker attempts issuance | 403, no grant; authorized revocation succeeds |
| A06 D2 | Issue 60-minute grant and request just before and at expiry | Allowed before expiry, denied at exclusive boundary |
| A07 D2 | Request expiry beyond 60 minutes or at/before start | 422, no grant |
| A08 D2 | Renew using previous approvals or automatic extension | Denied, original expiry unchanged |
| A09 D2 | Fresh dual approval for renewal | Old grant ended and replacement created atomically, audit references both |
| A10 D2 | Race renewal against revocation and concurrent issuance | Serialized outcome, no overlapping effective grants; no replay of revoked authority |
| P01 D3 | Individually approved health scope requests aggregate health | Only approved aggregate fields returned and read audited |
| P02 D3 | Read audit without reviewer designation or request raw event/private CV | 403 or concealed 404, no private fields |
| P03 D3 | Forged role selector, wildcard, mutation or cross-tenant request | Denied at backend, no state change |
| P04 D3 | Revoke grant then repeat direct API call with old session | Denied at next authorization check |
| O01 D4 | Eligible owner transfers to active same-organisation successor | One ordered ownership event and audit, new owner only |
| O02 D4 | Transfer to another tenant or remove last eligible owner | Denied, ownership unchanged |
| O03 D4 | Suspend last owner concurrently with transfer | Account suspension succeeds, organisation suspended if no eligible owner remains |
| O04 D4 | Ownerless recovery with two eligible independent approvals and unchanged evidence | Recorded successor and audit atomically, access restored only after verification |
| O05 D4 | Missing approval, requester/successor approval, changed evidence or dispute | Denied, organisation remains suspended |
| O06 D4 | Replay recovery after approval revocation | Denied, no duplicate event; notification evidence excludes private details |
| C01 D5 | Registered account selects candidate label without onboarding | No workspace access or profile created |
| C02 D5 | Active verified account explicitly onboards concurrently | One private profile linked to authenticated ID; same owner returned |
| C03 D5 | Unverified or suspended account onboards, or another account requests profile | Denied, no foreign profile disclosure or mutation |
| C04 D5 | Existing account lacks classification evidence | Pending, no activation or implicit grants |
| C05 D5 | Suspend then reactivate account, reuse original session | Denied until fresh authentication; revoked membership/grants remain revoked |
| C06 D5 | Edit owned profile with stale revision or after historical submission | 409 on stale revision; submitted and assessed snapshots unchanged |

## Audit and operational controls

| ID / decision | Preconditions and action | Expected result and evidence |
| --- | --- | --- |
| L01 D6 | Successful grant, ownership or membership mutation | Matching minimized audit and mutation commit together with correlation |
| L02 D6 | Fail success-audit append during mutation | Mutation and receipt roll back, no success response |
| L03 D6 | Deny action after rollback | Restricted durable denial record without credentials or private payload |
| L04 D6 | Denial sink unavailable | Action denied, independent alert and reconciliation signal; record gap |
| L05 D6 | Application role attempts audit update/delete or unauthorized reader requests raw data | Denied; no alteration or private disclosure |
| L06 D6 | Revoke account/membership and inspect authorized history | Necessary references survive; revoked subject loses access |
| L07 D6 | No approved retention schedule, or active legal hold | Automated deletion disabled; held records preserved |
| L08 D6 | Restore backup containing disposed or held records | Reapply approved holds and disposal records before access; verify no resurrection |
| I01 Shared | Retry same idempotency key and payload, then change payload | Same authorized result once; changed payload 409, no duplicate |
| I02 Shared | Replay receipt after actor authority revoked | Denied before result disclosure |
| I03 Shared | Fail after each mutation, receipt and audit step | No partial committed state; retry safely with same key |
| I04 Shared | Wrong tenant resource, file or notification ID | Concealed 404, no data or mutation |
| I05 Shared | Missing CSRF on authenticated mutation | Rejected before mutation |
| I06 Shared | Delayed private response after logout or identity change | Client discards stale response and clears private state |

## Evidence and execution gates

Each case requires version, synthetic fixture references, exact request and response, database state before and after where relevant, redacted audit correlation, timestamp and independent verifier. HTTP 401 for missing authentication, 403 for forbidden action, 404 for concealed resources and 409 for conflicting idempotency or revision. No credentials or private payloads in evidence.

Static review checks policy traceability only. Unit and feature tests must cover policy and direct endpoints after authorization. Integration and PostgreSQL 18 constraint/concurrency tests require independently approved isolated environment. Browser E2E must verify sessions and persistence. Platform must independently verify isolation, least privilege, secret revocation, alert delivery, restore and cleanup. Record PASS or FAIL only after execution; use BLOCKED for unavailable prerequisites. No test was executed here.
