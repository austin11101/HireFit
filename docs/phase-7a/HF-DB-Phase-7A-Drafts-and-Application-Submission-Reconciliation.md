# HireFit — Phase 7A Drafts and Application Submission Reconciliation

## 1. Approved draft requirements

Persistent application drafts are included in the MVP by the 16 November 2026 Product Owner approval. Drafts are private to the candidate, owned and editable/deletable by that candidate, resumable, incomplete without being submitted, and subject to configurable inactivity expiry (no duration selected). A draft does not create recruiter access or assessment records, does not block submission for the vacancy and does not consume active-application uniqueness. Explicit submission runs ordinary validation and eligibility checks and creates the immutable submitted-application snapshot. `DRAFT` is a pre-submission concept and is not automatically a submitted-application status.

## 2. Current coverage

| Area | Current state across specifications |
|---|---|
| Ownership / privacy | No draft resource or ownership key is specified in DB1/DB2/DB3. API/architecture have no draft operation or candidate-only draft authorization. General candidate privacy is present, but draft-specific policy is absent. |
| Persistence / edit / delete | No draft table, column, storage envelope or endpoint in any of the six. DB1 §11.1 and DB2 §13.1 describe submitted rows; both make submission context central. |
| Submission | DB1 §19.4 and API §11.3 describe immediate submission after candidate review; no draft-to-submit workflow or draft conflict/idempotency rules. |
| Validation / eligibility | APIs validate submit-time vacancy/CV ownership, but no draft-time versus submit-time distinction. Project completeness/eligibility under DB2-OD-031 is also not codified. |
| Uniqueness | DB1's unconditional application unique key is inconsistent with withdrawal resubmission and says nothing about drafts. DB2 has no active unique index and no draft exclusion predicate. |
| Expiry / retention | DB1/API/ARCH state general retention but do not define configurable draft inactivity expiry, deletion job or backup treatment. DB4 has no draft migration/cleanup path. |
| Security | No candidate-owned draft RLS or runtime authorization path; no recruiter visibility exclusion is expressed for drafts. |

The current physical design does **not** support persistent drafts as a documented feature. That conclusion does not prove that a new table is required.

## 3. Physical design alternatives for later review

These are options for controlled design analysis, not decisions:

1. **Separate candidate-owned draft resource/table.** Clear separation from submitted `applications`, supports own lifecycle and deletion. Could add one table, changing 46 to 47 if selected; requires explicit inventory authorization. Need versioning/JSON-vs-relational content decisions, expiry and RLS.
2. **Draft fields on `applications` without treating DRAFT as a submitted status.** Could preserve one table, but requires changing required `submitted_at`, snapshot fields and unique-active policy; risks mixing draft and submitted semantics. Must be separately designed, with constraints preventing drafts from entering recruiter lists, assessments or active uniqueness.
3. **Persisted draft payload in an existing candidate-owned record/store.** May avoid a table only if a suitable existing structure, schema, ownership, concurrency, size, query, expiry and audit behavior are demonstrated. No such structure is identified in current HF-DB-002; unstructured profile JSON should not be assumed suitable.
4. **Client/browser-only storage.** Does not satisfy the approved persistent, continue-later product requirement across devices/sessions; not a conforming implementation by itself.

The review does not select among these. It does not assume that drafts need their own table, nor that 46 must change.

## 4. Submission lifecycle requirements to reconcile

- Draft save/update/delete requires authenticated candidate ownership and must not be reachable by recruiter membership or guessed IDs.
- Draft content may remain incomplete. Required fields, active-vacancy checks, CV ownership/version and candidate eligibility are validated at explicit submission; no automatic submit or fabricated project data.
- Submit converts or references a single draft in an atomic operation, creates the approved immutable snapshot and initial history, and is idempotent under retries.
- Concurrent submit attempts for the same candidate/vacancy must be arbitrated by the approved one-active-application rule; a draft never reserves that slot.
- Reapplication after withdrawal creates an independent new submitted application; reconsideration after rejection creates a linked new application. Neither is a draft reactivation.
- Draft inactivity expiry must be configurable. The approved decision does not choose a number, legal retention duration, hard-delete/soft-delete policy, or data export behavior.
- Candidate draft data requires access, audit and deletion/expiry treatment in database, API, architecture, workers and migration plans.

## 5. Dependencies and security review

The physical option depends on candidate/profile ownership keys, snapshot semantics, idempotency, active uniqueness, candidate RLS, draft payload classification, expiry scheduling and retention policy. Security/Privacy review is pending for private draft content, draft access logging, retention/expiry, backups, exports and support access. ERD review must show drafts as a separate pre-submission concept even if a later approved physical design reuses a table. Do not add `DRAFT` to the submitted status CHECK/enum by inference.
