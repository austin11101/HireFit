# R12 CV, application and assessment design

**Proposed supplemental physical design.** FR-073, FR-075, FR-076, FR-109, FR-117, FR-128 and FR-139, US-049/050 and PO-PACK-01/02 govern. These objects require physical approval and implementation review. The R6 identity and membership design alone cannot preserve application evidence.

| Proposed object | Required relationships and constraints |
| --- | --- |
| candidate_cvs | bigint PK, candidate_profile_id non-null FK, name and current_version_id nullable; unique(profile_id,id). Bind current version to this CV and owner using composite FK, added after versions. |
| candidate_cv_versions | bigint PK, candidate_profile_id and cv_id non-null composite FK to candidate_cvs, positive version integer, validation state and validated_at nullable, immutable storage reference and content hash; unique(cv_id,version), unique(profile_id,id). Preserve exact content after validation. |
| vacancies | bigint PK, organisation_id FK, lifecycle status, current_version_id nullable, unique(organisation_id,id). Bind current version to same vacancy and organisation. |
| vacancy_versions | bigint PK, organisation_id and vacancy_id composite FK, positive version, immutable approved requirements snapshot and created_at; unique(vacancy_id,version), unique(organisation_id,vacancy_id,id). |
| applications | bigint PK, candidate_profile_id FK, organisation_id and vacancy_id composite FK, status, submitted_at, nullable reconsideration_of_id with same candidate/vacancy binding; unique(profile_id,vacancy_id,id). Restrict active submitted records with a partial unique index on profile/vacancy for approved active states. |
| application_drafts | Private draft PK, candidate_profile_id FK, organisation_id/vacancy_id FK, revision and updated_at, optional selected CV version bound to same profile. Distinct from submitted applications. Persistence representation is proposed pending final design review; no fixed expiry. |
| application_cv_evidence | PK, application_id and profile_id composite FK to applications, profile_id and cv_version_id composite FK to candidate_cv_versions, supplied_at. No row until supplied. Append new associations rather than replacing historical records. |
| application_events | PK, application_id FK, previous and next state, actor reference, reason where required, occurred_at and sequence unique per application. Terminal states cannot be reopened. |
| assessments | PK, application_id, profile_id, organisation_id, vacancy_id and exact CV and vacancy version references bound through composite FKs; immutable scoring configuration version, engine version, source snapshot and result. Record creation time and assessment version. No mutable latest-version lookup. |
| assessment_challenges | PK, assessment_id FK, actor reference, reason, recorded_at and outcome history. Append changes; preserve original assessment. |
| project_experiences | PK, profile_id and CV version composite FK, nullable name and description, unique(profile_id,cv_version_id,id). |
| project_evidence | PK, profile_id, cv_version_id and project_id composite FK to project_experiences, evidence reference and provenance. Multiple records per project. |

In this table, profile_id denotes candidate_profile_id. Composite references require corresponding unique target keys, including (candidate_profile_id,id) for applications and (candidate_profile_id,vacancy_id,id) for reconsideration. To bind assessments to supplied evidence, provide a unique (application_id,profile_id,cv_version_id) target on application_cv_evidence and reference it from assessments. Bind vacancy version using (organisation_id,vacancy_id,version_id). Nullable current-version references require same-owner composite keys and deferred constraint installation after the version tables.

All key types are proposed bigint except canonical user references, which match the selected users key. Timestamps use timestamptz. Required references are non-null; nullable composite references must be all absent or all present. Foreign keys restrict deletion of historical records. Index referencing keys and tenant/status lookups. Exact column sizes, state checks, partial-index predicates and composite unique targets require the consolidated physical review.

Submission without a CV is permitted and identifiable as awaiting CV evidence. Assessment requires an associated validated CV version and other prerequisites. Lock application and relevant version references, check ownership and validation, and record exact assessment source versions atomically. Later uploads do not alter previous assessments. Missing project fields remain null and do not imply absent experience.

Apply the approved SRS §5.7 transition graph. Lock the candidate/vacancy pair during submission and reapplication and recheck eligibility. Withdrawal requires confirmation, actor and time and is terminal. Cancellation requires authorised exceptional reason and previous status. Final rejection and withdrawal revoke ordinary recruiter access under their separate policies. Exceptional reconsideration creates a new linked application and preserves the rejected original. Candidate access follows its separate approved policy. No historical assessment is reused automatically.

Drafts are private to their candidate. Every application, evidence, assessment and indirect file read checks current ownership or the exact authorised organisation relationship and lifecycle permission. Database constraints alone cannot enforce current authorization. Test cross-tenant access, optional CV submission and later validation, immutable versions, concurrent submissions, terminal transitions, replay and atomic audit rollback. No execution or schema approval is implied.

## Lifecycle and evidence details

SRS §5.6 permits SUBMITTED → UNDER_REVIEW, UNDER_REVIEW → SHORTLISTED or REJECTED, SHORTLISTED → UNDER_REVIEW (record reason), OFFERED or REJECTED, and OFFERED → ACCEPTED, DECLINED, REJECTED or OFFER_EXPIRED. Confirmed withdrawal and authorised exceptional cancellation are available from the four active states only. Record actor, time, reason where required and previous state. Terminal states have no ordinary outgoing transitions.

Offer issuance and extensions need explicit deadline history. Propose application_events.event_type varchar(30), offer_deadline timestamptz nullable and previous_deadline timestamptz nullable. Validate future deadlines on issue and extension before expiry with a reason. A time-bound expiry worker locks the application and rechecks server time against acceptance or extension. There is no default duration. Deadline-only events preserve the current state.

Drafts may be saved, resumed, edited and deleted by their owner. Draft deletion has no effect on submitted records. No fixed expiry is approved. Reconsideration requires an authorised reference, reason, actor and time, recorded with the new application and linked to the original candidate/vacancy. Withdrawal reapplication requires a vacancy accepting applications. No prior assessment is reused.

Challenges preserve the original assessment, reason, reviewer, outcome and time. A changed assessment is a new version with a link to its predecessor; a challenge does not change application state. Record outcome notifications through a separately reviewed notification mechanism. Exact immutable challenge outcome and predecessor references remain technical design gates.
