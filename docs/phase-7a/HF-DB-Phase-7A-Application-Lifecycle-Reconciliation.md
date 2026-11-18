# HireFit — Phase 7A Application Lifecycle Reconciliation

## 1. Approved lifecycle rules

Product Owner-approved rules are drawn from the Phase 4 matrix and Phase 6A/6B reports. Do not reopen them. Phase 6 Technical Lead review is complete and approved, but source specifications are not reconciled. The table below consolidates business-approved transitions; where an actor/condition is not fully selected by the approval, it is identified rather than invented.

| From | To | Actor / condition | Terminal? | Reconciliation note |
|---|---|---|---|---|
| SUBMITTED | UNDER_REVIEW | Authorized organization member with required permission | No | Phase 6A approved edge |
| UNDER_REVIEW | SHORTLISTED | Authorized organization member | No | Phase 6A approved edge |
| UNDER_REVIEW | REJECTED | Authorized organization member | Yes | Final rejection ends ordinary recruiter access under DB2-OD-009 |
| SHORTLISTED | UNDER_REVIEW | Authorized organization member; reason required | No | Phase 6A approved edge |
| SHORTLISTED | OFFERED | Authorized organization member | No; active pending response | Offer deadline required |
| SHORTLISTED | REJECTED | Authorized organization member | Yes | Phase 6A approved edge |
| OFFERED | ACCEPTED | Candidate responds before deadline | Yes | Employment/contract withdrawal after acceptance is outside application lifecycle |
| OFFERED | DECLINED | Candidate responds before deadline | Yes | Distinct from expiry |
| OFFERED | REJECTED | Authorized organization action under permitted transition | Yes | Offer handling/reason details need technical reconciliation; do not imply rejection automatically on expiry |
| OFFERED | OFFER_EXPIRED | System expiry process after deadline with no response | Yes | Distinct terminal status; no automatic rejection |
| SUBMITTED, UNDER_REVIEW, SHORTLISTED, OFFERED | WITHDRAWN | Candidate confirms withdrawal; OFFERED only before acceptance | Yes | Phase 6B; record actor/time, notify organization, revoke ordinary access immediately |
| SUBMITTED, UNDER_REVIEW, SHORTLISTED, OFFERED | CANCELLED | Authorized organization admin or recruitment manager; exceptional legitimate administrative reason | Yes | Phase 6B; reason mandatory; record actor/time/prior status; notify where appropriate; not a substitute for rejection |
| ACCEPTED, DECLINED, REJECTED, WITHDRAWN, OFFER_EXPIRED | Any ordinary transition | None | Already terminal | No transition/reactivation |
| REJECTED | New linked application (not transition) | Authorized exceptional reconsideration or ordinary candidate reapplication under its own rules | Original remains terminal | Reconsideration may occur without vacancy reopening; new ID, normal vacancy/eligibility checks, link/reason/authorizer/time; no restored original access |
| WITHDRAWN | New independent application (not transition) | Candidate, only while vacancy accepts applications | Original remains terminal | New ID, independent snapshot/status/assessment history; distinct from reconsideration |
| Vacancy closed | Vacancy reopened | Authorized organization admin/recruitment manager | N/A | Reopening allows new applications while accepting; never reactivates historical application; active-review cases remain accessible |

No ordinary transition is permitted out of a terminal state. At most one active application exists per candidate profile/vacancy; active set is SUBMITTED, UNDER_REVIEW, SHORTLISTED and OFFERED while awaiting response. A prior rejected record remains terminal even if a new linked reconsideration application is created.

## 2. Six-specification inconsistencies

- **HF-DB-001 v2.1 §11.1:** status list contains `submitted`, `under_review`, `shortlisted`, `interview`, `offered`, `rejected`, `withdrawn`, `closed`; omits `accepted`, `declined`, `cancelled`, `offer_expired`; its unconditional `UNIQUE(vacancy_id,candidate_user_id)` blocks approved reapplication. §§17.5/19.4 state only generic status/history behavior.
- **HF-DB-002 v1.2 §§13.1, 13.2, 25.1, 29:** application status values are proposed and limited to submitted/under_review/shortlisted/rejected/offered/withdrawn; DB2 says no duplicate policy was approved; only `withdrawn_at` models withdrawal. No offer deadline, cancellation, acceptance/decline/expiry, reconsideration link or draft lifecycle is present. §29 lists resolved PO decisions as open.
- **HF-DB-003 v1.1 §§6.5, 11, 14, 19:** duplicate/resubmission rules are explicitly unapproved/open; status check is generic; transactions/concurrency are generic. Its row-level access revocation controls are not a lifecycle transition contract.
- **HF-DB-004 v1.1 §§5–6, 8, 15:** migration sequence covers applications/history but has no approved status seed/check set, active-state partial unique index, idempotency persistence, offer/reconsideration/draft structures or updated remediation.
- **HF-API-001 v2.0 §§11.1–11.6, 22, 28:** status list omits accepted/declined/cancelled/offer_expired and includes hired; withdrawal endpoint has no state/confirmation rules and defers access result to policy; no cancel, reconsideration, reopen, offer/expiry or draft endpoints. Duplicate/idempotency requirements exist but policy and storage are unresolved; old lifecycle questions remain open.
- **HF-ARCH-001 v2.0 §§7, 9, 12, 16, 22:** lifecycle is described generically, not as approved state/actor graph; reopen/offer/reconsideration/draft workflows absent; uses generic `recruitment` queue and says authorization must be checked, but no expiry/withdrawal race behavior.

## 3. Corrective reconciliation requirements

1. Adopt one canonical application status vocabulary and enumerate every allowed edge, actor, reason requirement, terminal state and side effect in each relevant spec. Explicitly map or remove legacy `interview`, `closed`, `hired` rather than treating them as equivalent by assumption.
2. Reflect the Phase 6B withdrawal and cancellation state sets exactly; distinguish candidate withdrawal, organization cancellation, rejection, offer decline and offer expiry.
3. Keep reconsideration as a new linked application and withdrawal reapplication as an independent new application. State vacancy reopening permits new applications but never reactivates historical records.
4. Preserve approved uniqueness and retries: partial unique active-state enforcement is the Technical Lead validated approach to carry forward; serialize vacancy accepting-state checks and application create/transition. Define durable idempotency key scope, payload mismatch, replay response and retention before implementation. No SQL is produced here.
5. Design offer issue/deadline/extension/expiry events and notifications without choosing a default duration.
6. Align API operations/errors and architecture worker flows to the business graph; update DB3/DB4 lifecycle constraints and migrations only after controlled authorization.

## 4. Cross-cutting dependencies

Active uniqueness predicate depends on the final canonical status values and cannot be migrated before duplicate-data profiling/remediation. Status history currently permits nullable actor/reason in DB2; system expiry and mandatory cancellation audit need explicit attribution. Access revocation must be atomic with state transition or guaranteed before subsequent reads/jobs. Offer expiry and candidate acceptance can race; define one transactional winner and idempotent notification behavior. Security/Privacy review remains pending for access, retention, notifications, audit and candidate-facing outcomes.
