# HireFit
## User Stories and Acceptance Criteria

| Document Information | Details |
|---|---|
| Project | HireFit |
| Document ID | HF-US-001 |
| Version | 2.2 |
| Status | Product Owner Approved Requirements Baseline — controlled PO-PACK-01/02 reconciliations |
| Product Owner Approval Date | 18 November 2026 |
| Primary Users | Job Seekers and Recruiters |
| Supporting Users | Organisations and Platform Administrators |
| Development Approach | Agile / Sprint-based |

---

# 1. Introduction

## 1.1 Purpose

This document defines the user stories and acceptance criteria for the HireFit platform.

User stories describe functionality from the perspective of intended users, while acceptance criteria establish the conditions that must be satisfied before a feature can be considered complete.

The MVP supports two primary user groups:

- Job seekers who want to manage their professional profiles, discover opportunities and understand their suitability for vacancies.
- Recruiters who want to manage vacancies, discover suitable candidates, evaluate applications and organise recruitment activities.

Organisations provide the business structure through which recruiters manage vacancies and recruitment workflows.

## 1.2 User Story Format

All user stories follow this format:

As a [user], I want [functionality], so that [business value].

Acceptance criteria use Given/When/Then scenarios or clearly testable conditions.

## 1.3 Priority Definitions

| Priority | Meaning |
|---|---|
| Must Have | Essential for the MVP |
| Should Have | Important but not essential for initial release |
| Could Have | Optional enhancement |
| Won't Have | Excluded from the current release |
| Deferred from MVP | Retained for future scope but excluded from MVP; not an MVP commitment |
| Pending Product Owner decision | Scope or priority is unresolved and must not be treated as an approved MVP commitment |

## 1.4 Primary User Roles

- Guest visitor.
- Job seeker.
- Recruiter.
- Organisation owner or authorised organisation manager.
- Platform administrator.

A user may have different authorised roles in different contexts. Organisation membership and permissions must be explicitly maintained.

# 2. Epic 1 — Registration and Authentication

**Epic ID:** EP-001

## US-001 — Create an account

As a visitor, I want to register for a HireFit account so that I can access the platform's services.

**Priority:** Must Have

Acceptance Criteria:

1. Given I am an unauthenticated visitor, when I open the registration page, then I should see the registration form.
2. Given I provide valid registration details, when I submit the form, then the system should create my account.
3. Given I provide an email address that already exists, when I register, then the system should reject the registration.
4. Given I provide an invalid email address, when I submit the form, then the system should display a validation error.
5. Given I successfully register, when the registration process completes, then I should receive an email verification request.
6. Given my email is not verified, when I attempt to access restricted functionality, then the system should enforce the configured verification policy.
7. The registration process must identify whether I am registering as a job seeker or recruiter.
8. Selecting a recruiter account must not automatically grant access to an existing organisation.

## US-002 — Log in

As a registered user, I want to log into my account so that I can access the platform according to my authorised role and permissions.

**Priority:** Must Have

Acceptance Criteria:

1. Given I have a registered account, when I submit valid credentials, then I should be authenticated.
2. Given I submit an incorrect password, then the system should reject the login.
3. Given authentication succeeds, then I should be directed to the appropriate dashboard or account context.
4. Given I am unauthenticated, when I attempt to access protected resources, then the system should deny access.
5. Given my account has multiple authorised contexts, then the system should only display contexts to which I have access.

## US-003 — Recover my password

As a registered user, I want to reset my forgotten password so that I can regain access to my account.

**Priority:** Must Have

Acceptance Criteria:

1. Given I have an account, when I request password recovery, then the system should initiate a secure recovery process.
2. Given I receive a valid recovery link, when I submit a new valid password, then my password should be updated.
3. Given a recovery token has expired or been used, then the system must reject it.
4. Password recovery must not disclose whether an arbitrary email address has an account.

## US-004 — Manage my profile

As a registered user, I want to update my personal profile so that my account information remains accurate.

**Priority:** Must Have

Acceptance Criteria:

1. I can view my profile information.
2. I can update supported personal information.
3. The system validates submitted information.
4. Changes are persisted and reflected when I revisit my profile.
5. Personal profile information must remain separate from organisation information.

# 3. Epic 2 — Job Seeker Profile and CV Management

**Epic ID:** EP-002

## US-005 — Upload my CV

As a job seeker, I want to upload my CV so that HireFit can analyse my professional qualifications and experience.

**Priority:** Must Have

Acceptance Criteria:

1. Given I am authenticated, when I access CV management, then I should see an upload option.
2. Given I select a supported PDF or DOCX document, when I upload it, then the system should validate the file.
3. Given the file passes validation, then it should be securely stored.
4. Given the file is unsupported or exceeds the configured size limit, then the system should reject it.
5. Given the upload succeeds, then the system should display its processing status.
6. The uploaded document must only be accessible to authorised users.
7. The system must associate the uploaded document with its owner.

## US-006 — Extract information from my CV

As a job seeker, I want HireFit to extract information from my CV so that I do not have to manually enter all my professional details.

**Priority:** Must Have

Acceptance Criteria:

1. Given I have uploaded a valid CV, when document processing begins, then the system should extract readable text.
2. The system should identify employment history where available.
3. The system should identify education and qualifications.
4. The system should identify technical and professional skills.
5. The system should identify relevant experience descriptions.
6. The system should identify project information where available.
7. If extraction fails, the system should notify me.
8. Extracted information must be distinguishable from verified user-provided information.

## US-007 — Review extracted CV information

As a job seeker, I want to review extracted CV information so that I can correct errors before using it in an assessment.

**Priority:** Must Have

Acceptance Criteria:

1. I can view the extracted information.
2. I can identify incomplete or incorrect information.
3. I can edit supported fields.
4. Changes are saved and reflected in subsequent assessments.
5. The original uploaded document remains distinguishable from edited structured information.
6. The system must retain appropriate source references for extracted information.

## US-008 — Manage my CV documents

As a job seeker, I want to manage my uploaded CVs so that I can maintain an up-to-date professional profile.

**Priority:** Must Have

Acceptance Criteria:

1. I can view my uploaded CVs.
2. I can upload a replacement CV.
3. I can delete a CV that is no longer needed.
4. The system must prevent unauthorised access to other users' CVs.
5. Historical assessments must retain sufficient version references to explain which CV was assessed, subject to applicable retention and deletion policies.
6. The system must identify which CV version is selected for an application.

## US-029 — Manage my professional experience

As a job seeker, I want to maintain my employment history so that recruiters can understand my professional background.

**Priority:** Must Have

Acceptance Criteria:

1. I can add, edit and remove employment history entries.
2. Each entry can include an employer, position, dates and responsibilities.
3. I can identify my contributions and achievements.
4. The system validates employment dates and prevents invalid date ranges.
5. Unknown dates must be represented as unknown rather than invented.
6. Updated information must be available to subsequent assessments, subject to versioning rules.

## US-030 — Manage my project portfolio

As a job seeker, I want to describe projects I have worked on so that HireFit can evaluate the actual work I have performed.

**Priority:** Must Have

Acceptance Criteria:

1. I can add, edit and remove project records.
2. A project can include its name, type, purpose and description.
3. I can describe the technologies and frameworks used.
4. I can describe the functionality, workflows and architecture involved.
5. I can identify my individual contribution.
6. I can provide project dates, complexity information and supporting evidence where available.
7. The system must distinguish personal projects from employment-related projects where this information is supplied.
8. The system must not automatically treat a technology appearing in a project as proof of professional expertise.
9. A project may have multiple supporting evidence records, each associated with the candidate and relevant CV version.
10. Project name and description may be absent. Missing project information must not be fabricated or treated as proof that I lack experience.
11. Eligibility for assessment when project information is incomplete depends on the applicable workflow.
12. The system preserves the current project state and evidence provenance; an immutable project edit-history requirement is not implied.

**Traceability:** SRS §5.3, FR-068–075; Business Rules §5.3 (no BR ID assigned for project-evidence cardinality); DB2-OD-019, DB2-OD-030 and DB2-OD-031.

## US-031 — Manage my skills and qualifications

As a job seeker, I want to maintain my skills and qualifications so that my professional profile accurately represents my capabilities.

**Priority:** Must Have

Acceptance Criteria:

1. I can add and update professional and technical skills.
2. I can manage qualifications and educational history.
3. I can identify supporting employment or project evidence where available.
4. The system must distinguish user-provided information from extracted information.
5. The system must not automatically claim an official qualification or certification without supporting information.

## US-032 — Control my recruiter visibility

As a job seeker, I want to control whether recruiters can discover my profile so that I can manage my participation in recruitment activities.

**Priority:** Must Have

Acceptance Criteria:

1. I can view my current recruiter visibility setting.
2. I can opt into candidate discovery.
3. I can opt out of candidate discovery.
4. My preference must be enforced by the backend, not merely hidden in the interface.
5. A recruiter must not discover my profile through the candidate search functionality when I have opted out.
6. Changes must be recorded with appropriate timestamps.
7. Changing visibility must not silently revoke or alter applications I have already submitted.
8. The system must explain what information may be visible to recruiters when discoverability is enabled.
9. Discovery does not grant access to a private CV, create application access or authorize general-purpose sharing outside an application workflow. General-purpose outside-application sharing is deferred from MVP.

**Traceability:** FR-118–126; DB2-OD-011; SRS §5.4.

# 4. Epic 3 — Job Description Management and Requirement Extraction

**Epic ID:** EP-003

## US-009 — Submit a job description

As a job seeker, I want to submit a job description so that HireFit can evaluate my suitability for the advertised position.

**Priority:** Must Have

Acceptance Criteria:

1. I can access a job description submission page.
2. I can paste a job description into a text field.
3. The system validates that sufficient job description content has been supplied.
4. The system accepts valid submissions.
5. The system stores the submitted job description for future reference.
6. The system provides appropriate feedback when the submission is invalid.
7. Candidate-initiated assessment may use only a job description the candidate owns or is explicitly authorised to use; discovering or viewing a vacancy does not itself grant access to a private job description.

**Traceability:** FR-032; DB2-OD-020; SRS §4.4.

## US-010 — Extract job requirements

As a user, I want HireFit to identify job requirements automatically so that I can understand what the employer is looking for.

**Priority:** Must Have

Acceptance Criteria:

1. Given I submit a valid job description, when processing begins, then the system should extract relevant job information.
2. The system should identify the advertised position.
3. The system should identify mandatory skills.
4. The system should identify preferred skills.
5. The system should identify experience requirements.
6. The system should identify educational requirements.
7. The system should identify relevant responsibilities.
8. The system should identify explicitly required project types and project counts where available.
9. The system should indicate when a requirement cannot be confidently extracted.

## US-011 — Review job requirements

As a job seeker or recruiter, I want to review extracted job requirements so that I can correct inaccurate interpretations.

**Priority:** Must Have

Acceptance Criteria:

1. I can view extracted job requirements.
2. Mandatory, preferred and optional requirements are clearly distinguished.
3. I can edit supported extracted information.
4. Updated requirements are used in subsequent assessments.
5. Original job description content remains available for reference.
6. A recruiter must review and confirm vacancy requirements before publication.
7. Viewing a vacancy or its published information does not itself authorise access to a private job description for candidate-initiated assessment.

**Traceability:** FR-032; DB2-OD-020; SRS §4.4.

## US-012 — Manage saved job descriptions

As a job seeker, I want to manage previously submitted job descriptions so that I can reuse them for future assessments.

**Priority:** Should Have

Acceptance Criteria:

1. I can view saved job descriptions.
2. I can open an existing job description.
3. I can delete a job description.
4. The system maintains ownership restrictions.
5. Historical assessments must retain their relevant job description version references.
6. Candidate-initiated assessment may use only a job description the candidate owns or is explicitly authorised to use.

**Traceability:** FR-032; DB2-OD-020; SRS §4.4.

# 5. Epic 4 — CV-to-Job Matching and Assessment

**Epic ID:** EP-004

## US-013 — Run a CV-to-job assessment

As a job seeker, I want to compare my CV against a specific job description so that I can understand how closely my qualifications align with the position.

**Priority:** Must Have

Acceptance Criteria:

1. Given I have a processed CV and a job description I own or am explicitly authorised to use, when I initiate an assessment, then the system should create an assessment record.
2. The system must associate the correct CV and job description versions.
3. The matching engine must evaluate available candidate information.
4. The system must evaluate mandatory and preferred requirements.
5. The system must provide processing status.
6. The system must not return a completed assessment when required processing has failed.
7. A completed assessment must be available through the user's dashboard.
8. Discovering or viewing a vacancy does not itself grant access to a private job description or the candidate's private CV.

**Traceability:** FR-032, FR-127; DB2-OD-020; SRS §4.4.

## US-014 — View my overall compatibility score

As a job seeker, I want to see an overall compatibility score so that I can quickly understand how closely my CV aligns with a job.

**Priority:** Must Have

Acceptance Criteria:

1. The system displays an overall score between 0 and 100.
2. The score reflects the configured scoring methodology.
3. The system displays the scoring category breakdown.
4. The system identifies mandatory requirements that were not matched or sufficiently evidenced.
5. The score must not be presented as a probability of getting hired.
6. The report must indicate insufficient evidence or low assessment coverage where applicable.

## US-015 — View matching skills

As a job seeker, I want to see which skills from my CV match the job description so that I can understand my strengths.

**Priority:** Must Have

Acceptance Criteria:

1. The system identifies relevant matching skills.
2. Each match must have supporting CV evidence where available.
3. The system distinguishes exact matches from semantically related matches.
4. The system displays the relevant job requirement.
5. Unsupported skills must not be presented as confirmed matches.

## US-016 — Identify missing requirements

As a job seeker, I want to see requirements that are missing or not evidenced in my CV so that I can identify areas that need attention.

**Priority:** Must Have

Acceptance Criteria:

1. The system identifies requirements without sufficient supporting evidence.
2. The system distinguishes partially matched requirements from completely unevidenced requirements.
3. The system identifies mandatory requirements separately.
4. The system does not assume that a missing CV entry proves the candidate lacks the skill.
5. The system provides an explanation for each identified gap.

## US-017 — View experience alignment

As a job seeker, I want to understand how my work experience relates to the advertised responsibilities so that I can assess my professional suitability.

**Priority:** Must Have

Acceptance Criteria:

1. The system compares relevant employment history with advertised responsibilities.
2. The system identifies relevant experience evidence.
3. The system identifies areas where experience alignment is incomplete.
4. The system provides explanations for its conclusions.
5. The system does not invent responsibilities or achievements.

## US-018 — View qualification alignment

As a job seeker, I want to see how my qualifications compare with the job's education requirements so that I can understand whether I meet the stated criteria.

**Priority:** Must Have

Acceptance Criteria:

1. The system compares extracted qualifications with advertised requirements.
2. It distinguishes exact and potentially equivalent qualifications.
3. It identifies missing qualification evidence.
4. It avoids making unsupported equivalency claims.
5. It explains the assessment.

## US-033 — Understand project experience alignment

As a job seeker, I want to see how my projects compare with the types of projects required by a job so that I can understand whether my practical experience is relevant.

**Priority:** Must Have

Acceptance Criteria:

1. The system identifies project types explicitly required by the job description.
2. The system identifies the number of projects required where explicitly stated.
3. The system calculates the number of directly evidenced matching projects.
4. Related and transferable projects are displayed separately.
5. The system does not count related projects as direct matches.
6. The system evaluates project similarity, complexity and my contribution.
7. The system considers recency and evidence quality.
8. The system prevents duplicate project counting against the same requirement.
9. If no project count is specified, the system must not invent one.
10. The report explains the classification of each relevant project.
11. Project evidence contributes to the approved 25% relevant-experience category; it does not create a new weight or scoring dimension.
12. Responsibilities alignment is the approved 20% category and assesses responsibilities actually performed, not project evidence as a substitute for demonstrated responsibilities.
13. The approved category weights and scoring formula remain unchanged.

**Traceability:** SRS §§5.1–5.3, FR-130–135; DB2-OD-019, DB2-OD-030 and DB2-OD-031.

## US-034 — Review assessment evidence

As a job seeker, I want to inspect the evidence used in my assessment so that I can identify incorrect interpretations.

**Priority:** Must Have

Acceptance Criteria:

1. I can view the CV or profile evidence associated with an assessment finding.
2. Evidence must identify its source where available.
3. The system distinguishes extracted facts from AI-generated interpretations.
4. The system identifies when evidence is incomplete or ambiguous.
5. I can correct supported profile information.
6. Corrected information must not silently alter completed historical assessments.

# 6. Epic 5 — AI Assessment and Recommendations

**Epic ID:** EP-005

## US-019 — Receive an assessment explanation

As a job seeker, I want to understand how HireFit calculated my compatibility score so that I can trust and interpret the assessment.

**Priority:** Must Have

Acceptance Criteria:

1. The report explains the assessment categories.
2. The report displays the weight assigned to each category.
3. The report provides supporting evidence for individual findings.
4. The report identifies limitations and insufficient evidence.
5. The explanation is understandable to non-technical users.

## US-020 — Receive CV improvement recommendations

As a job seeker, I want to receive recommendations for improving my CV so that I can better communicate my qualifications and experience.

**Priority:** Must Have

Acceptance Criteria:

1. The system identifies areas where relevant experience is insufficiently described.
2. It recommends improvements based on actual assessment findings.
3. It identifies skills or experience that could benefit from further development.
4. It provides practical and relevant suggestions.
5. It does not fabricate qualifications, employment history or achievements.
6. It distinguishes CV presentation improvements from genuine qualification gaps.

## US-021 — Understand my professional strengths

As a job seeker, I want HireFit to identify my strongest areas of alignment so that I can better understand what makes me suitable for a position.

**Priority:** Should Have

Acceptance Criteria:

1. The system identifies the strongest matching categories.
2. It provides evidence supporting each strength.
3. It highlights relevant experience and skills.
4. It presents findings in a clear report.

# 7. Epic 6 — Organisation and Recruiter Management

**Epic ID:** EP-009

## US-035 — Create an organisation profile

As a recruiter, I want to create an organisation profile so that I can represent my employer on HireFit and manage its vacancies.

**Priority:** Pending Product Owner decision

**MVP status:** Whether recruiters may create organisations independently, and the applicable creation, ownership and initial-permission conditions, remain unresolved. Do not assume the creator becomes an owner or administrator. DB2-OD-017 establishes organisation-level membership and permissions; it does not resolve creation or ownership. DB2-OD-027 defers verification.

The draft creation criteria below are retained for history only. They are not approved MVP acceptance criteria and must not be used to infer a creation or ownership policy.

Historical draft criteria (not approved for MVP):

1. Given I am an authenticated recruiter, when I access organisation management, then I should be able to create an organisation profile.
2. The system should collect required organisation information.
3. The system must validate mandatory organisation fields.
4. The organisation must be associated with its creator through an explicit membership record.
5. The creator must receive the initial organisation-owner or administrator permissions.
6. The organisation must have a verification status.
7. Creating an organisation must not automatically mark it as verified.

**Traceability:** FR-082, FR-091; DB2-OD-017, DB2-OD-027; SRS §11.

## US-036 — Manage organisation information

As an authorised organisation member, I want to manage organisation details so that recruiters and job seekers can see accurate company information.

**Priority:** Must Have

Acceptance Criteria:

1. I can view organisation information where my permissions allow.
2. I can update permitted organisation details.
3. The system validates organisation changes.
4. Changes are persisted.
5. Significant changes must be recorded in an audit trail.
6. Only authorised members may modify organisation information.

## US-037 — Request membership in an organisation

As a recruiter, I want to request membership in an existing organisation so that I can work with its vacancies and recruitment activities.

**Priority:** Must Have

**MVP status:** Recruiter registration/invitation and detailed membership-request conditions remain subject to Product Owner decision. Do not infer them from DB2-OD-017. The criteria below are draft workflow criteria and do not resolve those policies.

Acceptance Criteria:

1. I can search for or identify an existing organisation.
2. I can submit a membership request.
3. The organisation's authorised manager can review the request.
4. A pending request must not grant organisation access.
5. An approved request creates an authorised membership.
6. A rejected request must not grant access.
7. Membership decisions must be recorded.

**Traceability:** FR-083, FR-088–090; DB2-OD-017; recruiter registration/invitation and membership details remain open.

## US-038 — Manage recruiter membership

As an organisation owner or authorised manager, I want to manage recruiter memberships so that only approved people can access organisation recruitment resources.

**Priority:** Must Have

**MVP status:** Organisation-level membership and permissions are approved for MVP under DB2-OD-017. Detailed role names, capabilities and initial ownership/administration conditions remain subject to Product Owner decision; the criteria below do not settle those policies.

Acceptance Criteria:

1. I can view organisation membership records.
2. I can approve or reject eligible membership requests.
3. I can revoke a recruiter's membership.
4. I can assign supported organisation permissions.
5. A revoked member must lose access to protected organisation resources.
6. Membership changes must be auditable.
7. The system must prevent unauthorised users from changing their own organisation permissions.

**Traceability:** FR-088–091; DB2-OD-017; detailed role and permission policy remains open.

## US-039 — Verify an organisation

As a platform administrator, I want to review organisation verification submissions so that the platform can reduce fraudulent employer activity.

**Priority:** Deferred from MVP (previously Must Have)

**MVP status:** Verification submission, review, status management, administration and related notifications are explicitly deferred from MVP under DB2-OD-027. The following criteria are retained as future-scope traceability, not MVP acceptance criteria.

Acceptance Criteria:

1. I can view pending organisation verification submissions.
2. I can review the submitted organisation information and supporting material.
3. I can approve or reject a submission.
4. The system must record the verification decision and its timestamp.
5. The organisation's verification status must be updated.
6. The system must notify the relevant organisation owner about the decision.
7. Verification status must be visible to authorised platform users.
8. Administrative decisions must be auditable.

**Traceability:** FR-085–087 and FR-164; DB2-OD-027; SRS §11.5.

# 8. Epic 7 — Vacancy Management

**Epic ID:** EP-010

## US-040 — Create a vacancy

As an authorised recruiter, I want to create a vacancy for my organisation so that job seekers can discover employment opportunities.

**Priority:** Must Have

Acceptance Criteria:

1. I can create a vacancy when I have the required organisation permissions.
2. The vacancy must be associated with an organisation.
3. I can provide the job title, description and relevant vacancy information.
4. I can provide responsibilities and requirements.
5. The system validates mandatory vacancy fields.
6. A new vacancy is initially saved as a draft.
7. Unauthorised recruiters cannot create vacancies for another organisation.

## US-041 — Edit a vacancy

As an authorised recruiter, I want to edit a vacancy so that I can maintain accurate job information.

**Priority:** Must Have

Acceptance Criteria:

1. I can access vacancies that I am authorised to manage.
2. I can update supported vacancy information.
3. The system validates updates.
4. Changes are persisted.
5. Changes to requirements create an appropriate new vacancy version.
6. Historical assessments retain references to the vacancy version used.

## US-042 — Process and review vacancy requirements

As a recruiter, I want HireFit to extract job requirements from my vacancy description so that I can structure the criteria used to evaluate candidates.

**Priority:** Must Have

Acceptance Criteria:

1. Given I submit a vacancy description, when processing begins, then the system should extract job requirements.
2. The system identifies skills, qualifications, experience and responsibilities.
3. The system identifies mandatory, preferred and optional requirements.
4. The system identifies required project types and counts where explicitly stated.
5. The system identifies ambiguous or low-confidence requirements.
6. I can review and correct extracted requirements.
7. The system retains the original vacancy description.
8. Unreviewed extracted requirements must not silently become confirmed recruitment criteria.

## US-043 — Publish a vacancy

As an authorised recruiter, I want to publish a completed vacancy so that eligible job seekers can discover and apply for it.

**Priority:** Must Have

Acceptance Criteria:

1. I can publish a vacancy when all required fields are complete.
2. The vacancy must have reviewed and confirmed requirements.
3. The system must satisfy applicable publication eligibility requirements and authorisation; organisation verification is deferred from MVP and is not a publication prerequisite.
4. The system changes the vacancy status to published.
5. Published vacancies become available through job discovery.
6. Unauthorised recruiters cannot publish vacancies.
7. The system records the publication event.

**Traceability:** FR-095, FR-103; Business Rules BR-072–074 and §5.5; DB2-OD-027.

## US-044 — Close or archive a vacancy

As an authorised recruiter, I want to close or archive a vacancy so that applications are no longer accepted when recruitment ends.

**Priority:** Must Have

Acceptance Criteria:

1. I can close an active vacancy if I have permission.
2. Closed vacancies must no longer accept new applications.
3. Existing applications remain accessible according to their permissions and retention policies.
4. The system records the closure event.
5. I can view archived vacancies where authorised.
6. An authorised organisation administrator or recruitment manager can reopen a vacancy; reopening permits new eligible applications but does not reactivate terminal applications.
7. Closing a vacancy alone does not revoke ordinary recruiter access to applications still under active review.

**Traceability:** FR-096–103; SRS §5.6; Phase 6A vacancy-reopening approval (no separate decision ID).

## US-045 — Manage my organisation's vacancies

As a recruiter, I want to view and manage my organisation's vacancies so that I can oversee recruitment activity.

**Priority:** Must Have

Acceptance Criteria:

1. I can view vacancies within my authorised organisation context.
2. I can filter vacancies by status.
3. I can access vacancy details.
4. I can view relevant application counts.
5. I can only modify vacancies permitted by my organisation permissions.
6. The system must prevent cross-organisation access.

# 9. Epic 8 — Job Discovery and Applications

**Epic ID:** EP-011

## US-046 — Discover vacancies

As a job seeker, I want to browse available vacancies so that I can find relevant employment opportunities.

**Priority:** Must Have

Acceptance Criteria:

1. I can browse published vacancies.
2. Draft, closed and archived vacancies must not appear as open opportunities.
3. Each vacancy displays relevant information, including job title and organisation.
4. I can open a vacancy to view its full description.
5. The system provides appropriate pagination.

## US-047 — Search and filter vacancies

As a job seeker, I want to search and filter vacancies so that I can find opportunities relevant to my interests and qualifications.

**Priority:** Must Have

Acceptance Criteria:

1. I can search vacancies using supported search criteria.
2. I can filter by relevant attributes such as location, job type and experience level where available.
3. I can combine supported filters.
4. Search results must contain only eligible published vacancies.
5. Results must support pagination.
6. The system must not expose private recruiter or organisation information.

## US-048 — Evaluate my CV against a vacancy

As a job seeker, I want to assess my CV against a published vacancy before applying so that I can understand my suitability.

**Priority:** Must Have

Acceptance Criteria:

1. I can initiate an assessment from a vacancy.
2. I can select an eligible CV version.
3. The assessment uses the selected CV and the current applicable vacancy version.
4. The assessment provides a score and evidence breakdown.
5. The assessment identifies mandatory requirement gaps.
6. The assessment does not automatically submit an application.
7. I can access the completed assessment from my account.
8. Candidate-initiated assessment may use only a job description the candidate owns or is explicitly authorised to use. Discovering or viewing a vacancy does not itself grant access to a private job description or the candidate's private CV.

**Traceability:** FR-032, FR-107; DB2-OD-020; SRS §4.4.

## US-049 — Apply for a vacancy

As a job seeker, I want to submit an application for a vacancy so that the recruiter can consider me for the position.

**Priority:** Must Have

Acceptance Criteria:

1. I can apply to an eligible published vacancy.
2. If I provide a CV, I can select the eligible CV version to submit; this story does not make CV provision mandatory.
3. The system validates application requirements.
4. The application is associated with my account and the selected vacancy.
5. The submitted application preserves its candidate, vacancy, applicable vacancy version and submission time. If a CV is supplied at submission, its exact version is recorded. If CV evidence is supplied later, the system associates it through an explicit, auditable evidence action without changing the original candidate/vacancy submission context.
6. The system confirms successful submission.
7. I cannot submit more than one active submitted application for the same candidate profile and vacancy; `SUBMITTED`, `UNDER_REVIEW`, `SHORTLISTED` and `OFFERED` while awaiting response are active.
8. The application becomes visible to appropriately authorised recruiters.
9. The system records the submission date and initial status.
10. I can save, resume, edit and delete my own private application draft.
11. A draft is not a submitted application, is not visible to recruiters, does not create an assessment record and does not consume the active-application allowance.
12. Submitting a draft triggers the applicable eligibility and application validation and creates the normal submitted-application snapshot.
13. Inactivity expiry for drafts is configurable; no fixed duration is assumed.
14. A draft remains distinct from the submitted application status lifecycle; `DRAFT` is not thereby added as a submitted status.
15. CV submission is optional. I can submit an otherwise eligible application without a CV.
16. If I submit without a CV, the application is identifiable as awaiting CV evidence and is not eligible for assessment.
17. Once I provide a CV and it is validated, the application may become eligible for assessment if all other prerequisites are met.
18. The exact CV version used for an assessment is recorded as provenance. A later CV upload does not silently replace or alter the version used by an existing assessment.
19. If CV evidence is added after submission, the application CV association is made through an explicit, auditable action; the original submission context remains unchanged.

**Traceability:** FR-108–110; Business Rules BR-093–096 and BR-104; DB2-OD-002 / DB3-OD-007; Phase 6B persistent-draft approval; SRS §5.6.

## US-050 — Track my applications

As a job seeker, I want to track my submitted applications so that I know the progress of my job search.

**Priority:** Must Have

Acceptance Criteria:

1. I can view my application history.
2. Each application displays its vacancy and organisation.
3. Each application displays its current status.
4. I can view relevant status updates.
5. I can access the application details.
6. I cannot view another job seeker's applications.
7. The system must maintain application history.
8. For an offer, I can view the response deadline and accept or decline before it expires.
9. I am informed of the resulting offer status; expiry is shown as `OFFER_EXPIRED`, distinct from decline.
10. For my own application assessment, I can view only the approved candidate-facing summary: completion date, approved overall and category scores, evidence coverage, relevant evidence explanations, missing or uncertain evidence, assessment version and source context.
11. I can formally challenge a disputed score, explanation or evidence in my own application assessment. An authorised reviewer may uphold it, correct factual information or request a new assessment.
12. The challenge outcome and explanation are recorded, previous assessment versions remain available under applicable controls, I receive an outcome notification, and a challenge does not automatically change my application status.
13. Access to an assessment summary after withdrawal is subject to applicable retention and account-access policies; continued access is not guaranteed by this story.
14. Candidate summaries exclude recruiter deliberations, confidential organisation information, other candidates' data, fraud/security signals, moderation/abuse data and internal security metadata.
15. If an application has no supplied CV, its details identify it as awaiting CV evidence; this indication is not an additional application lifecycle status.

**Traceability:** FR-055–056, FR-111–113, FR-150; Business Rules BR-097 and BR-100–104; DB2-OD-002 / DB3-OD-007, DB2-OD-010; Phase 6A assessment-challenge approval. No challenge-specific BR ID or verification evidence ID is assigned.

## US-051 — Withdraw an application

As a job seeker, I want to withdraw an application where permitted so that I can control my participation in a recruitment process.

**Priority:** Must Have

Acceptance Criteria:

1. I can withdraw an application in `SUBMITTED`, `UNDER_REVIEW`, `SHORTLISTED` or `OFFERED` before acceptance, after confirming the withdrawal.
2. Withdrawal is immediate and terminal for that application.
3. The system records the initiating actor and time and notifies the organisation.
4. Withdrawal immediately revokes ordinary recruiter viewing, downloading, new assessment access and recruitment use of that application.
5. Withdrawal does not silently erase retained application, assessment or status-history records. Retained records remain subject to applicable authorization, legitimate purpose, retention and audit controls and must not be reused for another recruitment assessment.
6. After acceptance, employment or contract termination is outside this application-withdrawal story.
7. Reapplication after withdrawal is permitted only while the vacancy accepts applications and creates a new application ID; it does not reactivate the withdrawn application or restore recruiter access to it.

Rejection remains distinct from withdrawal. On final rejection, ordinary recruiter review access to the application assessment and supporting assessment evidence ends; recruiters cannot view or download this material through ordinary recruitment workflows. Any exceptional audit or legal access must be independently authorised and is not ordinary recruiter access. This does not establish retention, deletion or legal-hold periods. Candidate access to their own permitted assessment summary follows the separately approved candidate-access policy. Withdrawal retains its separate approved access-revocation rules. See the PO-PACK-01 decision record.

**Traceability:** FR-110–117; Business Rules BR-097 and BR-100–104, §5.6; DB2-OD-002 / DB3-OD-007, DB2-OD-009; Phase 6B withdrawal clarification; SRS §5.7.

# 10. Epic 9 — Candidate Discovery and Matching

**Epic ID:** EP-012

## US-052 — Discover eligible candidates

As a recruiter, I want to discover candidates who have opted into recruiter visibility so that I can identify potential applicants for my vacancies.

**Priority:** Must Have

Acceptance Criteria:

1. I can access candidate discovery if I have the required organisation permissions.
2. The system returns only candidates who have opted into recruiter discovery.
3. Candidates who have opted out must not appear in discovery results.
4. Search results must respect candidate visibility preferences.
5. Candidate discovery must not expose private CV documents automatically.
6. The system must record relevant access and discovery activity.
7. Candidate results must be restricted to legitimate recruitment use.

**MVP policy boundary:** Discovery access, application access, visibility after application or withdrawal, and general-purpose sharing outside application workflows are separate. The unresolved visibility rules are listed in Section 20; discovery must not imply private CV access or outside-application sharing.

**Traceability:** FR-118–126; DB2-OD-011; SRS §5.4. Visibility after application/withdrawal remains a Product Owner decision.

## US-053 — Search and filter candidates

As a recruiter, I want to search and filter discoverable candidates so that I can identify individuals with relevant professional experience.

**Priority:** Must Have

Acceptance Criteria:

1. I can search eligible candidate profiles.
2. I can filter by supported professional criteria such as skills, qualifications and experience.
3. I can filter candidates using relevant project experience where evidence is available.
4. I can combine supported filters.
5. Results must support pagination.
6. Filters must not rely on protected characteristics.
7. Search results must respect candidate visibility settings and organisation permissions.

## US-054 — Match candidates against a vacancy

As a recruiter, I want to evaluate eligible candidates against a specific vacancy so that I can identify relevant candidates.

**Priority:** Must Have

Acceptance Criteria:

1. I can initiate a candidate assessment from a vacancy.
2. The system evaluates eligible candidate information against confirmed vacancy requirements.
3. The matching engine uses the same core scoring methodology as job seeker assessments.
4. The assessment identifies matching and partially matching requirements.
5. The assessment identifies requirements without sufficient evidence.
6. The system provides an overall score and assessment coverage.
7. The system identifies mandatory requirement gaps.
8. The system records the candidate, vacancy and version references.
9. The system must not assess a candidate against a vacancy using information the recruiter is not authorised to access.

## US-055 — View candidate evaluation reports

As a recruiter, I want to view a candidate evaluation report so that I can understand the evidence supporting the candidate's suitability.

**Priority:** Must Have

Acceptance Criteria:

1. I can view an authorised candidate's completed assessment.
2. The report displays the overall compatibility score.
3. The report displays category-level scores.
4. The report displays matching and partially matching requirements.
5. The report identifies mandatory requirement gaps.
6. The report identifies direct, related and transferable project experience separately.
7. The report provides supporting evidence for relevant conclusions.
8. The report distinguishes missing evidence from confirmed lack of experience.
9. The report does not present the score as a probability of hiring success.
10. The report does not automatically make an employment decision.

## US-056 — Compare candidates for a vacancy

As a recruiter, I want to compare eligible candidates against the same vacancy so that I can review their relative suitability consistently.

**Priority:** Pending Product Owner decision

**MVP status:** Candidate comparison and ranking policy remain unresolved. The following draft criteria are retained for history only and are not approved MVP acceptance criteria.

Existing draft criteria (not approved for MVP):

1. I can select multiple eligible candidates for comparison.
2. All candidates must be assessed against the same vacancy version and scoring configuration for a valid comparison.
3. The system displays consistent assessment categories.
4. The system displays project experience and evidence coverage separately.
5. The system highlights meaningful differences in evidence.
6. The system must not imply that a higher score guarantees better job performance.
7. Missing evidence and insufficient coverage must be visible.
8. Comparisons must respect candidate privacy and access permissions.

**Traceability:** FR-138; Product Owner decision required; detailed access and ranking policy remains open.

## US-057 — Review candidate evidence

As a recruiter, I want to inspect evidence supporting candidate assessments so that I can make informed recruitment decisions.

**Priority:** Must Have

Acceptance Criteria:

1. I can inspect the evidence supporting authorised assessment findings.
2. Evidence references identify the relevant CV or profile source where permitted.
3. I can distinguish extracted information from candidate-confirmed information.
4. I can identify uncertain or incomplete evidence.
5. The system must not allow me to modify a candidate's original information.
6. Access to original CV documents and contact details must follow the applicable permissions and privacy rules.
7. Relevant access events must be auditable.

# 11. Epic 10 — Shortlisting and Recruitment Management

**Epic ID:** EP-013

## US-058 — Shortlist a candidate

As a recruiter, I want to shortlist a candidate for a vacancy so that I can organise candidates selected for further consideration.

**Priority:** Must Have

Acceptance Criteria:

1. I can shortlist an eligible candidate for a vacancy.
2. The shortlist entry must be associated with the organisation, vacancy and candidate.
3. The system must prevent duplicate active shortlist entries for the same candidate and vacancy.
4. I can view shortlisted candidates.
5. The system records the recruiter responsible for the action.
6. Shortlisting must not automatically change the candidate's application status unless explicitly configured.

## US-059 — Remove a candidate from a shortlist

As a recruiter, I want to remove a candidate from a shortlist so that I can maintain an accurate selection list.

**Priority:** Must Have

Acceptance Criteria:

1. I can remove a candidate from a shortlist if authorised.
2. The system records the change.
3. The candidate's application record must remain intact.
4. Removal must not automatically delete the candidate's profile or CV.
5. Unauthorised recruiters cannot modify the shortlist.

## US-060 — Manage application statuses

As a recruiter, I want to update application statuses so that candidates and other authorised recruiters can follow the recruitment process.

**Priority:** Must Have

Acceptance Criteria:

1. I can view applications submitted to vacancies I am authorised to manage.
2. I can update application statuses according to permitted transitions.
3. The system validates each status change.
4. The system records the previous and new status.
5. The system records the responsible recruiter and timestamp.
6. Relevant candidates receive status notifications.
7. Unauthorised recruiters cannot modify application records.
8. Permitted transitions are `SUBMITTED` to `UNDER_REVIEW`; `UNDER_REVIEW` to `SHORTLISTED` or `REJECTED`; `SHORTLISTED` to `UNDER_REVIEW`, `OFFERED` or `REJECTED`; and `OFFERED` to `ACCEPTED`, `DECLINED`, `REJECTED` or `OFFER_EXPIRED`. Returning from `SHORTLISTED` to `UNDER_REVIEW` requires a reason.
9. An authorised recruiter issuing an offer makes an explicit offer decision and sets a candidate response deadline. An authorised extension is made before expiry and includes a reason. No fixed default duration is assumed.
10. The candidate can accept or decline before the response deadline. If no response is received by expiry, the outcome is `OFFER_EXPIRED`, distinct from decline or rejection.
11. Organisation cancellation is permitted only from `SUBMITTED`, `UNDER_REVIEW`, `SHORTLISTED` or `OFFERED`, and only in exceptional circumstances when approved by an authorised organisation administrator or recruitment manager. On approval, the application status changes to `CANCELLED`, which is terminal. A reason is mandatory; the reason, approving actor, timestamp and previous status are recorded. The candidate is notified where appropriate. Cancellation is not a substitute for rejection.
12. Reconsideration is exceptional and distinct from ordinary reapplication. An authorised organisation administrator or recruitment manager may approve reconsideration without reopening the vacancy, subject to normal vacancy and candidate eligibility checks. Reconsideration creates a new application ID linked to the rejected application; the original remains terminal and unchanged. The reason, authorising person and time are recorded. The new application does not restore ordinary recruiter access to the original rejected application.
13. `WITHDRAWN`, `CANCELLED`, `ACCEPTED`, `DECLINED`, `REJECTED` and `OFFER_EXPIRED` are terminal. No ordinary transition out of a terminal state is permitted.

**Traceability:** FR-111–117; Business Rules BR-097 and BR-100–104, §5.6; DB2-OD-002 / DB3-OD-007, DB2-OD-009; Phase 6A and Phase 6B lifecycle decisions.

## US-061 — Record recruitment notes

As a recruiter, I want to record internal recruitment notes so that authorised team members can maintain relevant evaluation context.

**Priority:** Deferred from MVP (previously Should Have)

**MVP status:** Recruiter notes are explicitly deferred from MVP under DB2-OD-025 until scope, visibility and retention are defined. The existing criteria are retained as future-scope history and are not MVP acceptance criteria.

Acceptance Criteria:

1. I can create notes for an authorised candidate or application.
2. Notes are associated with the relevant organisation and recruitment context.
3. Only authorised organisation members can view the notes.
4. Notes must not be exposed to job seekers.
5. Note creation and significant changes must be auditable.
6. Notes must comply with the platform's privacy and retention policies.

**Traceability:** FR-153, FR-156; DB2-OD-025; Deferred from MVP.

# 12. Epic 11 — AI Explanations and Recommendations

**Epic ID:** EP-014

## US-062 — Generate recruiter-facing evaluation explanations

As a recruiter, I want HireFit to explain candidate matching results so that I can understand why a candidate aligns with a vacancy.

**Priority:** Must Have

Acceptance Criteria:

1. The report explains the candidate's matching strengths.
2. The report explains partial matches and evidence gaps.
3. Each material finding must have supporting evidence where available.
4. The system distinguishes AI-generated interpretation from verified candidate information.
5. AI-generated explanations must not override deterministic scoring calculations.
6. The system must not invent candidate experience or qualifications.
7. The explanation must be understandable to non-technical recruiters.

## US-063 — Receive candidate comparison insights

As a recruiter, I want HireFit to highlight relevant differences between candidates so that I can focus on meaningful evidence when reviewing applications.

**Priority:** Pending Product Owner decision (score ordering only)

**MVP status:** Candidate comparison and ranking policy remain unresolved. The following draft criteria are retained for history only and are not approved MVP acceptance criteria.

Existing draft criteria (not approved for MVP):

1. The system identifies relevant differences in skills, experience and project evidence.
2. The system uses consistent assessment criteria.
3. The system identifies differences in evidence coverage.
4. The system avoids unsupported claims about candidate quality.
5. The system does not make an autonomous hiring or rejection decision.

**Traceability:** FR-138; Product Owner decision required; comparison and ranking policy remains open.

## US-064 — Receive assessment limitations

As a recruiter, I want to see limitations in an assessment so that I understand where further human review is necessary.

**Priority:** Must Have

Acceptance Criteria:

1. The system identifies low-confidence extracted information.
2. The system identifies incomplete candidate information.
3. The system identifies requirements that could not be assessed.
4. The system identifies low evidence coverage.
5. The report communicates that the assessment is decision support rather than a definitive employment decision.

# 13. Epic 12 — Dashboards and Assessment History

**Epic ID:** EP-015

## US-022 — View my job seeker dashboard

As a job seeker, I want a central dashboard so that I can manage my CVs and job search activities.

**Priority:** Must Have

Acceptance Criteria:

1. I can view my recent assessments.
2. I can view the status of ongoing assessments.
3. I can access CV management.
4. I can access job discovery and applications.
5. I can navigate to previous assessment reports.
6. The dashboard displays only information belonging to my account.

## US-023 — View my job seeker assessment history

As a job seeker, I want to access previous assessments so that I can track my job matching activities.

**Priority:** Must Have

Acceptance Criteria:

1. I can view previous assessments.
2. Each assessment displays its job title where available.
3. Each assessment displays its compatibility score.
4. Each assessment displays its completion date and status.
5. I can open a previous completed assessment.
6. Historical assessments retain their original scoring methodology and document references.

## US-024 — Download an assessment report

As a job seeker, I want to download an assessment report so that I can keep a copy of my results.

**Priority:** Should Have

Acceptance Criteria:

1. I can request a report for a completed assessment.
2. The report contains the overall score.
3. The report includes the assessment breakdown.
4. The report includes strengths and gaps.
5. The report includes recommendations.
6. The report is generated in a readable PDF format.
7. Only authorised users can download their reports.
8. Downloading my own report does not determine whether I may share it outside HireFit; that policy remains separate from general-purpose candidate sharing, which is deferred from MVP.

**Traceability:** FR-058; DB2-OD-011 applies to general-purpose sharing, not this in-platform download; external report-sharing policy remains open.

## US-065 — View the recruiter dashboard

As a recruiter, I want a central dashboard so that I can monitor vacancies and recruitment activity.

**Priority:** Must Have

Acceptance Criteria:

1. I can view vacancies associated with my authorised organisation.
2. I can view vacancy statuses.
3. I can view relevant application counts.
4. I can access candidate applications.
5. I can access shortlists.
6. I can view relevant recruitment activity.
7. The dashboard displays only information I am authorised to access.
8. The dashboard supports organisation context where I belong to multiple organisations.

## US-066 — View vacancy recruitment activity

As a recruiter, I want to view recruitment activity for an individual vacancy so that I can monitor its progress.

**Priority:** Must Have

Acceptance Criteria:

1. I can view the applications associated with the vacancy.
2. I can view application statuses.
3. I can view shortlisted candidates.
4. I can access authorised candidate assessments.
5. I can filter applications by supported statuses.
6. The system must prevent access to other organisations' recruitment activity.

## US-067 — View recruiter assessment history

As a recruiter, I want to access previous candidate assessments so that I can review earlier evaluation results.

**Priority:** Must Have

Acceptance Criteria:

1. I can view assessments associated with vacancies I am authorised to manage.
2. Each assessment identifies the candidate and vacancy according to access permissions.
3. Each assessment displays its status and completion date.
4. I can open authorised completed assessment reports.
5. Historical results retain their original CV and vacancy version references.
6. Access to historical assessments remains subject to current permissions and retention rules.

# 14. Epic 13 — Notifications

**Epic ID:** EP-016

## US-068 — Receive account notifications

As a user, I want to receive relevant account notifications so that I remain informed about important platform activity.

**Priority:** Must Have

Acceptance Criteria:

1. The system generates notifications for supported account events.
2. Notifications are associated with the correct user.
3. Users can view their notifications.
4. Users cannot access another user's notifications.
5. Notification failures must not silently corrupt the underlying business operation.

## US-069 — Receive application notifications

As a job seeker, I want to receive notifications when my application status changes so that I remain informed about recruitment progress.

**Priority:** Must Have

Acceptance Criteria:

1. The system generates a notification after a qualifying application status change.
2. The notification identifies the relevant vacancy.
3. The notification communicates the updated status.
4. Notifications must not expose confidential recruiter notes.
5. Duplicate notifications must be controlled.
6. Offer acceptance, decline or expiry is communicated to the candidate through the supported application-status notification behavior. Notification channels and delivery guarantees remain open.

**Traceability:** FR-113; SRS §5.6; notification channel and delivery guarantees remain a Product Owner decision.

## US-070 — Receive new application notifications

As a recruiter, I want to receive notifications when candidates apply to my vacancies so that I can review applications promptly.

**Priority:** Must Have

Acceptance Criteria:

1. The system notifies authorised recruiters about new applications.
2. Notifications identify the relevant vacancy.
3. The notification provides a link to the authorised application view.
4. Unauthorised organisation members must not receive confidential application information.
5. Notification preferences must be respected where applicable.

# 15. Epic 14 — Privacy and Account Management

**Epic ID:** EP-007

## US-025 — Manage my personal data

As a user, I want to manage my personal information so that I can control the information stored by HireFit.

**Priority:** Must Have

Acceptance Criteria:

1. I can review the personal information associated with my account.
2. I can update supported information.
3. I can request deletion of my account.
4. The system processes data deletion according to its documented retention policy.
5. The system handles associated CV documents and personal data appropriately.
6. The system handles organisation membership and application records according to applicable legal and retention requirements.

## US-026 — Understand how my information is processed

As a user, I want to understand how my information is used so that I can make informed decisions about using HireFit.

**Priority:** Must Have

Acceptance Criteria:

1. The system provides an appropriate privacy notice.
2. The system explains the purpose of document processing.
3. The system identifies relevant external AI processing where applicable.
4. The system communicates applicable retention practices.
5. The system obtains any required consent or other appropriate lawful authorisation.
6. The system explains candidate discovery and visibility controls.
7. The system explains how application information is shared with authorised recruiters.

## US-071 — Manage my privacy preferences

As a job seeker, I want to manage my candidate visibility and privacy preferences so that I can control how my professional information is shared.

**Priority:** Must Have

Acceptance Criteria:

1. I can view my current privacy preferences.
2. I can update supported visibility settings.
3. The system applies changes to future discovery requests.
4. The system does not automatically remove previously submitted applications.
5. The system records relevant preference changes.
6. The system explains the effect of each supported preference.

# 16. Epic 15 — Platform Administration

**Epic ID:** EP-008

## US-027 — Monitor platform health

As a platform administrator, I want to monitor system health so that I can identify operational problems.

**Priority:** Should Have

Acceptance Criteria:

1. The system exposes appropriate health information.
2. The system records relevant application errors.
3. Background processing failures can be identified.
4. Sensitive CV contents and secrets are excluded from operational logs.
5. Administrative monitoring is restricted to authorised users.

## US-028 — Manage platform configuration

As an authorised platform administrator, I want to manage supported platform configuration so that I can maintain the application's operation.

**Priority:** Should Have

Acceptance Criteria:

1. Administrative functions require appropriate authorisation.
2. Changes to critical configuration are auditable.
3. AI provider credentials are protected.
4. Configuration changes cannot expose user information.
5. Scoring configurations and matching engine versions must be version-controlled.

## US-072 — Manage platform users and organisations

As a platform administrator, I want to manage user and organisation account states so that I can respond to abuse, fraud and operational issues.

**Priority:** Must Have

Acceptance Criteria:

1. I can review relevant user and organisation account information.
2. I can suspend or reactivate accounts where authorised.
3. Organisation verification status review is deferred from MVP under DB2-OD-027 and is not an MVP acceptance criterion.
4. Significant administrative actions are recorded.
5. Account suspension must revoke applicable access.
6. Administrative access to private candidate information must remain restricted by operational necessity and permissions.

**Traceability:** FR-164; DB2-OD-027; organisation verification administration is deferred from MVP.

# 17. MVP Prioritisation

| Epic | User stories | MVP priority |
|---|---|---|
| Registration and Authentication | US-001 to US-004 | Must |
| Job Seeker Profile and CV | US-005 to US-008, US-029 to US-032 | Must |
| Job Description Processing | US-009 to US-012 | Must / Should |
| Matching and Assessment | US-013 to US-018, US-033 to US-034 | Must |
| AI Explanations | US-019 to US-021, US-062 to US-064 | Must / Should / Pending decision |
| Organisation Management | US-035 to US-039 | Must / Deferred / Pending decision |
| Vacancy Management | US-040 to US-045 | Must |
| Job Discovery and Applications | US-046 to US-051 | Must |
| Candidate Discovery | US-052 to US-057 | Must / Pending decision |
| Shortlisting and Recruitment | US-058 to US-061 | Must / Deferred |
| Dashboards and History | US-022 to US-024, US-065 to US-067 | Must / Should |
| Notifications | US-068 to US-070 | Must / Should |
| Privacy | US-025, US-026, US-071 | Must |
| Administration | US-027, US-028, US-072 | Must / Should |

# 18. Definition of Done

A user story may only be marked complete when:

1. The implementation meets its acceptance criteria.
2. Backend validation and authorisation are implemented where applicable.
3. Frontend functionality is integrated with the backend.
4. Relevant automated tests pass.
5. Security and data ownership requirements are satisfied.
6. Organisation isolation is tested for organisation-scoped operations.
7. Candidate visibility and privacy requirements are tested where applicable.
8. Error handling is implemented.
9. Documentation is updated.
10. Changes have been reviewed.
11. The relevant sprint increment is committed to Git.

For matching-engine stories, completion also requires:

- Deterministic scoring tests.
- Evidence traceability tests.
- Direct versus related project classification tests.
- Duplicate project counting tests.
- Missing evidence and low-coverage tests.
- Consistent assessment methodology tests for both user groups.

### Requirements traceability

Corrected stories identify applicable existing FRs, Business Rules and Product Owner decision records. The Requirements Register remains the canonical cross-document register. Where a Business Rule identifier or verification evidence does not exist, record that gap in the appropriate existing governance process rather than inventing an identifier or claiming verification.

# 19. Future User Stories

The following remain outside the MVP unless separately approved:

The following existing story capabilities are explicitly deferred from MVP and retained for future scope: organisation verification (US-039 and the verification-status criterion in US-072) under DB2-OD-027; recruiter notes (US-061) under DB2-OD-025; and general-purpose candidate sharing outside application workflows under DB2-OD-011. Their existing story identifiers and history are retained. Deferred functionality is not an MVP commitment.

- Advanced recruitment agency management.
- Bulk candidate CV uploads.
- Advanced recruiter team hierarchies.
- Complex organisation permission templates.
- Video interviewing.
- Automated interview scheduling.
- Automated interview assessments.
- Advanced psychometric assessments.
- Job board integrations.
- Enterprise ATS integrations.
- Advanced recruitment analytics.
- Subscription billing and payment management.
- Premium candidate services.
- Automated WhatsApp recruitment workflows.

# 20. Outstanding Product Decisions

The following Product Owner questions remain open and must not be resolved by these draft stories or their historical criteria:

1. What recruiter registration and invitation routes are permitted?
2. May recruiters create organisations independently, and what organisation creation, ownership and initial permission conditions apply? DB2-OD-017 and DB2-OD-027 do not resolve this.
3. What detailed organisation roles, capabilities, membership-request and multi-recruiter vacancy-management rules apply?
4. Are additional supporting documents beyond the CV supported?
5. What discovery and visibility rules apply after application and withdrawal, separately from application access and general-purpose sharing?
6. Under what retention and account-access policies may a candidate access an assessment summary after withdrawal?
7. What retained access, actors and purposes apply after organisation cancellation?
8. Which notification channels and delivery guarantees are required?
9. What candidate comparison and ranking policy is permitted, and which recruiter roles may use it?
10. What monetisation model applies?
11. What, if any, assessment-report sharing outside HireFit is permitted? This is separate from general-purpose candidate sharing, which is deferred from MVP under DB2-OD-011.

Organisation verification is deferred from MVP under DB2-OD-027 and is not a vacancy-publication prerequisite; this is not an open policy question. Withdrawal eligibility, confirmation, terminality and its access consequences are approved under FR-117, DB2-OD-009 withdrawal conditions and Phase 6B; recruiter notes are deferred under DB2-OD-025. These settled/deferred matters must not remain stated as unresolved decisions.

Any remaining business policy must be documented and approved before the affected workflow is treated as settled for implementation.

# 21. Document Approval

| Role | Approval |
|---|---|
| Product Owner | Approved — 18 November 2026 (v2.2 controlled PO-PACK-02 change; v2.1 approval dated 17 November 2026) |
| Technical Lead | Pending |
| Security/Privacy Reviewer | Pending |
| QA Representative | In Progress |

## 21.1 Controlled revision history

| Version | Date | Change | Authority/status |
|---|---|---|---|
| 2.1 | 17 November 2026 | Reconciled US-050 and the outstanding-decision list to the explicit PO-PACK-01 outcome: final rejection ends ordinary recruiter assessment/evidence view and download; exceptional audit/legal access is separately authorised; retention and candidate-owned summary access remain separate. | Product Owner decision received 17 November 2026. Technical Lead validation, Security/Privacy review and QA acceptance remain pending. |
| 2.2 | 18 November 2026 | Reconciled US-049/US-050 to PO-PACK-02: CV optional at submission; no-CV applications await CV evidence and cannot be assessed; a supplied/validated CV is required before assessment; assessment provenance retains the exact CV version. | Product Owner decision received 18 November 2026. Technical Lead validation, Security/Privacy review and QA acceptance remain pending. |

HF-US-001 v2.2 supersedes v2.1 for the controlled PO-PACK-02 reconciliation and v2.0 for the earlier PO-PACK-01 correction. HF-SRS-001 v2.1 is the corresponding controlled requirements baseline. These revisions do not authorize implementation.

**Document End**
