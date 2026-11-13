# HireFit
## User Stories and Acceptance Criteria

| Document Information | Details |
|---|---|
| Project | HireFit |
| Document ID | HF-US-001 |
| Version | 2.0 |
| Status | Initial Two-Sided MVP Draft |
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

## US-012 — Manage saved job descriptions

As a job seeker, I want to manage previously submitted job descriptions so that I can reuse them for future assessments.

**Priority:** Should Have

Acceptance Criteria:

1. I can view saved job descriptions.
2. I can open an existing job description.
3. I can delete a job description.
4. The system maintains ownership restrictions.
5. Historical assessments must retain their relevant job description version references.

# 5. Epic 4 — CV-to-Job Matching and Assessment

**Epic ID:** EP-004

## US-013 — Run a CV-to-job assessment

As a job seeker, I want to compare my CV against a specific job description so that I can understand how closely my qualifications align with the position.

**Priority:** Must Have

Acceptance Criteria:

1. Given I have a processed CV and a valid job description, when I initiate an assessment, then the system should create an assessment record.
2. The system must associate the correct CV and job description versions.
3. The matching engine must evaluate available candidate information.
4. The system must evaluate mandatory and preferred requirements.
5. The system must provide processing status.
6. The system must not return a completed assessment when required processing has failed.
7. A completed assessment must be available through the user's dashboard.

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

**Priority:** Must Have

Acceptance Criteria:

1. Given I am an authenticated recruiter, when I access organisation management, then I should be able to create an organisation profile.
2. The system should collect required organisation information.
3. The system must validate mandatory organisation fields.
4. The organisation must be associated with its creator through an explicit membership record.
5. The creator must receive the initial organisation-owner or administrator permissions.
6. The organisation must have a verification status.
7. Creating an organisation must not automatically mark it as verified.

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

Acceptance Criteria:

1. I can search for or identify an existing organisation.
2. I can submit a membership request.
3. The organisation's authorised manager can review the request.
4. A pending request must not grant organisation access.
5. An approved request creates an authorised membership.
6. A rejected request must not grant access.
7. Membership decisions must be recorded.

## US-038 — Manage recruiter membership

As an organisation owner or authorised manager, I want to manage recruiter memberships so that only approved people can access organisation recruitment resources.

**Priority:** Must Have

Acceptance Criteria:

1. I can view organisation membership records.
2. I can approve or reject eligible membership requests.
3. I can revoke a recruiter's membership.
4. I can assign supported organisation permissions.
5. A revoked member must lose access to protected organisation resources.
6. Membership changes must be auditable.
7. The system must prevent unauthorised users from changing their own organisation permissions.

## US-039 — Verify an organisation

As a platform administrator, I want to review organisation verification submissions so that the platform can reduce fraudulent employer activity.

**Priority:** Must Have

Acceptance Criteria:

1. I can view pending organisation verification submissions.
2. I can review the submitted organisation information and supporting material.
3. I can approve or reject a submission.
4. The system must record the verification decision and its timestamp.
5. The organisation's verification status must be updated.
6. The system must notify the relevant organisation owner about the decision.
7. Verification status must be visible to authorised platform users.
8. Administrative decisions must be auditable.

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
3. The organisation must satisfy the configured publication verification policy.
4. The system changes the vacancy status to published.
5. Published vacancies become available through job discovery.
6. Unauthorised recruiters cannot publish vacancies.
7. The system records the publication event.

## US-044 — Close or archive a vacancy

As an authorised recruiter, I want to close or archive a vacancy so that applications are no longer accepted when recruitment ends.

**Priority:** Must Have

Acceptance Criteria:

1. I can close an active vacancy if I have permission.
2. Closed vacancies must no longer accept new applications.
3. Existing applications remain accessible according to their permissions and retention policies.
4. The system records the closure event.
5. I can view archived vacancies where authorised.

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

## US-049 — Apply for a vacancy

As a job seeker, I want to submit an application for a vacancy so that the recruiter can consider me for the position.

**Priority:** Must Have

Acceptance Criteria:

1. I can apply to an eligible published vacancy.
2. I can select the CV version to submit.
3. The system validates application requirements.
4. The application is associated with my account and the selected vacancy.
5. The application records the submitted CV version.
6. The system confirms successful submission.
7. I cannot submit duplicate active applications for the same vacancy unless explicitly permitted.
8. The application becomes visible to appropriately authorised recruiters.
9. The system records the submission date and initial status.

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

## US-051 — Withdraw an application

As a job seeker, I want to withdraw an application where permitted so that I can control my participation in a recruitment process.

**Priority:** Should Have

Acceptance Criteria:

1. I can request withdrawal of an eligible application.
2. The system validates whether withdrawal is permitted under the application lifecycle.
3. A successful withdrawal updates the application status.
4. The system records the withdrawal.
5. The recruiter is notified where appropriate.
6. Historical application records are not silently erased.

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

**Priority:** Must Have

Acceptance Criteria:

1. I can select multiple eligible candidates for comparison.
2. All candidates must be assessed against the same vacancy version and scoring configuration for a valid comparison.
3. The system displays consistent assessment categories.
4. The system displays project experience and evidence coverage separately.
5. The system highlights meaningful differences in evidence.
6. The system must not imply that a higher score guarantees better job performance.
7. Missing evidence and insufficient coverage must be visible.
8. Comparisons must respect candidate privacy and access permissions.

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

## US-061 — Record recruitment notes

As a recruiter, I want to record internal recruitment notes so that authorised team members can maintain relevant evaluation context.

**Priority:** Should Have

Acceptance Criteria:

1. I can create notes for an authorised candidate or application.
2. Notes are associated with the relevant organisation and recruitment context.
3. Only authorised organisation members can view the notes.
4. Notes must not be exposed to job seekers.
5. Note creation and significant changes must be auditable.
6. Notes must comply with the platform's privacy and retention policies.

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

**Priority:** Should Have

Acceptance Criteria:

1. The system identifies relevant differences in skills, experience and project evidence.
2. The system uses consistent assessment criteria.
3. The system identifies differences in evidence coverage.
4. The system avoids unsupported claims about candidate quality.
5. The system does not make an autonomous hiring or rejection decision.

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
3. I can review organisation verification status.
4. Significant administrative actions are recorded.
5. Account suspension must revoke applicable access.
6. Administrative access to private candidate information must remain restricted by operational necessity and permissions.

# 17. MVP Prioritisation

| Epic | User stories | MVP priority |
|---|---|---|
| Registration and Authentication | US-001 to US-004 | Must |
| Job Seeker Profile and CV | US-005 to US-008, US-029 to US-032 | Must |
| Job Description Processing | US-009 to US-012 | Must / Should |
| Matching and Assessment | US-013 to US-018, US-033 to US-034 | Must |
| AI Explanations | US-019 to US-021, US-062 to US-064 | Must / Should |
| Organisation Management | US-035 to US-039 | Must |
| Vacancy Management | US-040 to US-045 | Must |
| Job Discovery and Applications | US-046 to US-051 | Must / Should |
| Candidate Discovery | US-052 to US-057 | Must |
| Shortlisting and Recruitment | US-058 to US-061 | Must / Should |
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

# 19. Future User Stories

The following remain outside the MVP unless separately approved:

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

The following decisions require resolution before the affected workflows are implemented:

1. Exact information visible to recruiters during candidate discovery.
2. Whether original CV downloads are permitted during discovery or only after an application.
3. Whether organisation verification is mandatory before vacancy publication.
4. Whether recruiters can create organisations without manual verification.
5. Initial organisation permission roles and their capabilities.
6. Whether multiple recruiters can manage the same vacancy.
7. Application withdrawal rules.
8. Whether candidates can hide their profiles from specific organisations.
9. Whether recruiter comparison is available to all organisation members or only authorised roles.
10. Which notification channels are included in the initial release.
11. Whether internal recruiter notes are included in the first production release.
12. Whether assessment reports can be shared outside HireFit.

These decisions must be documented and approved before implementation.

# 21. Document Approval

| Role | Approval |
|---|---|
| Product Owner | Pending |
| Technical Lead | Pending |
| QA Representative | Pending |

**Document End**