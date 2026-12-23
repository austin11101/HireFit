# HF-MVP-023-R1 browser QA plan

Version 1.0 · 21 December 2026

All cases are BLOCKED pending approved identity mappings, authorised synthetic accounts and independently verified isolated infrastructure. No walkthrough was executed in this phase. Use the actual HireFit URL supplied by the approved environment operator. Record browser/version, timestamp, URL, redacted API status and screenshot reference per execution. Never capture credentials, cookies or tokens.

Environment and URL — approved isolated MVP environment and URL pending Platform verification. Browser/version — record at execution. Capture direct API denials, including CSRF failures and revoked sessions, in addition to the browser cases. Test concurrent candidate onboarding separately in the authorised integration environment.

| ID | Persona / preconditions | Actions | Expected | Actual / result / evidence / defect |
| --- | --- | --- | --- | --- |
| R1-B01 | Admin with approved scoped grant | Sign in, open platform workspace, inspect health, attempt private CV access | Scoped health only; private CV denied | Not run / BLOCKED / none / admin grant |
| R1-B02 | Admin with revoked grant | Revoke through authorised operator, refresh and retry direct route | Access denied, private state cleared | Not run / BLOCKED / none / admin grant |
| R1-B03 | Recruiter with active approved membership | Sign in, view organisation and vacancies, open permitted application | Only authorised tenant data and actions | Not run / BLOCKED / none / membership |
| R1-B04 | Recruiter with second tenant and revoked membership | Change resource ID, request another tenant, revoke and refresh | Denied on backend; no private candidate disclosure | Not run / BLOCKED / none / membership |
| R1-B05 | Candidate with approved profile | Sign in, edit own profile, save, refresh, sign out and sign in | Same owned profile persists | Not run / BLOCKED / none / identity mapping |
| R1-B06 | Two synthetic candidates | Change profile, CV, assessment and application IDs | Other candidate resources denied | Not run / BLOCKED / none / identity mapping |
| R1-B07 | Each persona in separate tabs | Switch through logout, expire session, revisit protected URL, delay old responses | No previous private state; unauthorised routes denied | Not run / BLOCKED / none / session evidence |
| R1-B08 | Unauthenticated and disabled environment | Select unauthorised role, send forged role and open protected route | Backend denies; selector cannot grant access | Not run / BLOCKED / none / environment gate |

For each execution attach actual result, PASS/FAIL, redacted response evidence, screenshot or equivalent and defect ID. Keep failed cases open until independently retested.
