# HireFit Initial Domain Model

**Status:** Conceptual model for review; not an ERD or physical schema · **Version:** 1.0

## Main domains

| Domain | Main concepts | Ownership / key invariants |
|---|---|---|
| Identity and candidate profile | User, candidate profile, skill, qualification, work experience, project | Candidate owns profile and curated data; provenance distinguishes entered/extracted/edited values |
| CV and evidence | CV, CV version, document, extracted evidence, project evidence | Candidate/CV version lineage is retained; a project may have multiple evidence records; physical association open |
| Organisation and access | Organisation, organisation membership, permission | Recruiter acts through authorized organization membership; no separate vacancy assignment for MVP |
| Job definition | Job description, JD version, vacancy, vacancy version, requirement | Vacancy belongs to organization; assessment uses specific immutable JD/vacancy version; shared JD requires explicit authorization |
| Applications | Application, private application draft, status transition/history, offer, reconsideration link | Draft is private and pre-submission; one active per candidate profile/vacancy; resubmission/reconsideration creates a new ID and preserves old record |
| Assessment | Assessment requirement, scoring configuration/engine version, assessment, result category, explanation, evidence reference | Self-assessment binds candidate CV/version + owned/explicitly authorized JD and may lack an application; recruiter assessment binds application context; completed results are versioned |
| Challenge | Candidate challenge, review, resolution/correction | Candidate challenges own application result; reviewer-only material is separate from candidate disclosure; changed assessment links a new version |
| Sharing/authorization | Candidate visibility preference, explicit JD authorization, future sharing grant | Profile discoverability, application access and sharing are separate; general outside-application sharing deferred |
| Operations | Notification, audit event, processing job | Minimize sensitive payload; recheck authority/state at processing and delivery boundaries |

## Conceptual relationship sketch

```mermaid
erDiagram
  USER ||--o| CANDIDATE_PROFILE : owns
  USER ||--o{ ORGANISATION_MEMBERSHIP : joins
  ORGANISATION ||--o{ ORGANISATION_MEMBERSHIP : grants
  CANDIDATE_PROFILE ||--o{ CV : owns
  CV ||--|{ CV_VERSION : versions
  CANDIDATE_PROFILE ||--o{ PROJECT : maintains
  CV_VERSION ||--o{ PROJECT_EVIDENCE : supports
  PROJECT ||--o{ PROJECT_EVIDENCE : evidenced_by
  ORGANISATION ||--o{ VACANCY : owns
  VACANCY ||--|{ VACANCY_VERSION : versions
  VACANCY_VERSION ||--o{ JD_REQUIREMENT : defines
  CANDIDATE_PROFILE ||--o{ APPLICATION : submits
  VACANCY ||--o{ APPLICATION : receives
  APPLICATION ||--o{ APPLICATION_TRANSITION : records
  APPLICATION ||--o{ OFFER : may_receive
  APPLICATION ||--o{ ASSESSMENT : evaluated_by
  ASSESSMENT ||--o{ ASSESSMENT_RESULT : produces
  ASSESSMENT ||--o{ CANDIDATE_CHALLENGE : may_be_challenged
  CANDIDATE_PROFILE ||--o{ APPLICATION_DRAFT : owns_pre_submission
  VACANCY ||--o{ APPLICATION_DRAFT : target_context
  APPLICATION_DRAFT o|..o| APPLICATION : may_submit_as_new_id
  APPLICATION ||--o{ APPLICATION : reconsidered_as
```

Diagram relationships are conceptual, not cardinality or FK approval. A candidate-owned draft is linked to a target vacancy before an Application exists; successful submission creates a new Application ID. It does not depend on an Application, consume active uniqueness or become recruiter-visible. Draft persistence and the exact relationship to the created Application remain unresolved. Likewise evidence can be modeled as evidence rows or an association relation, not selected here. Offer and challenge details remain subject to design review.

## Questions for domain review

Confirm canonical user/profile identity, whether CV is a document aggregate or upload record, the JD/vacancy version boundary, organization-level permission vocabulary, candidate discovery versus application access, and whether offer is an entity or an application event. Resolve ownership and cardinality before ERD approval. Current physical baseline remains a reference only.
