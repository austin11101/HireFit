# Application Workflow Design

**Status:** Proposed workflow design following approved Product Owner graph · **Version:** 1.0

## Draft, submit and review

Candidate creates or resumes a persistent private draft owned by that candidate and linked to the target vacancy/JD context, before any submitted `Application` exists. The owner can edit or delete the draft. Inactivity expiry is configurable, with no period selected. Drafts are not recruiter-visible or assessable, are not application states, and do not consume the one-active-application allowance. Persistence mechanism remains open; no table or application status is selected. On submit, validate ownership, required completeness for the workflow, vacancy accepting state, exact JD/vacancy versions and eligibility; bind an exact CV version when provided. Under PO-PACK-02, CV is optional at submission; a no-CV application is identifiable as awaiting evidence and cannot enter recruiter assessment until a CV is supplied and validated. Each assessment pins its exact CV version. Atomically create a new application ID and immutable core submission snapshot, initial status/history and idempotent command outcome. If CV evidence is supplied after submission, associate it through an explicit, authorized and auditable action without silently changing the original context or any existing assessment provenance. Reauthorize a retry before returning prior response.

## Approved state graph

Ordinary organization-controlled edges: `SUBMITTED → UNDER_REVIEW`; `UNDER_REVIEW → SHORTLISTED | REJECTED`; `SHORTLISTED → UNDER_REVIEW` (reason required), `OFFERED` or `REJECTED`; `OFFERED → REJECTED`. The candidate may move `OFFERED → ACCEPTED | DECLINED` before the response deadline. At the deadline, the system moves an unanswered offer to distinct terminal `OFFER_EXPIRED`. Candidate may confirm withdrawal from each of `SUBMITTED`, `UNDER_REVIEW`, `SHORTLISTED` or `OFFERED` before acceptance. An authorized organization administrator/recruitment manager may exceptionally cancel from each of those same four states for legitimate exceptional administrative circumstances; a reason, actor, timestamp and prior state are recorded. Cancellation is not rejection. `ACCEPTED`, `DECLINED`, `REJECTED`, `WITHDRAWN`, `CANCELLED` and `OFFER_EXPIRED` are terminal. `HIRED` is a downstream employment status, not an application outcome.

Offer carries an explicit recruiter-set response deadline; extension by an authorized recruiter occurs before expiry and requires a recorded reason. No default duration is fixed. Expiry is a distinct terminal state and must race safely with acceptance/extension. Withdrawal after acceptance is outside this lifecycle. Exceptional reconsideration of a rejected record creates a new linked ID; original stays terminal and unchanged and normal eligibility checks apply. Reopening a vacancy does not reactivate historical records; closure alone does not revoke active review access.

Visualization: [D07 lifecycle state diagram](diagrams/rendered/D07-application-lifecycle.svg).

## Design gates

Persisted state representation, transition transaction/history, one-active uniqueness, concurrency, idempotent retry store, draft model/expiry, offer representation/jobs and legacy migration require Technical Lead validation. Withdrawal/rejection/cancellation access, draft privacy, notification content and retention need Security/Privacy review. No migration or API endpoint is implemented here.
