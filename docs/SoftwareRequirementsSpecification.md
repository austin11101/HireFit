# HireFit
## Software Requirements Specification (SRS)

| Document Information | Details |
|---|---|
| Project | HireFit |
| Document | Software Requirements Specification |
| Document ID | HF-SRS-001 |
| Version | 2.1 |
| Status | Product Owner Approved Requirements Baseline — controlled PO-PACK-02 reconciliation |
| Product Owner Approval Date | 18 November 2026 |
| Product Type | Commercial SaaS Web Application |
| Primary Users | Job Seekers and Recruiters |
| Supporting Entities | Organisations and Platform Administrators |
| Development Approach | Phased MVP |
| Backend | Laravel 13 |
| Frontend | React 19 + TypeScript |
| Database | PostgreSQL 18 |
| Authentication | Laravel Sanctum |
| API Architecture | Versioned REST API |

---

# 1. Introduction

## 1.1 Purpose

This document defines the functional and non-functional requirements for HireFit, an AI-powered recruitment and career-matching platform serving both job seekers and recruiters.

It establishes the system's expected behaviour, technical capabilities, constraints, user roles, business rules and quality requirements.

The document will serve as the primary reference for:

- Software architecture and design.
- Database modelling.
- Backend API development.
- Frontend development.
- AI and matching engine implementation.
- Recruitment workflow implementation.
- Quality assurance and testing.
- Product acceptance and deployment.

## 1.2 Product Overview

HireFit is a web-based SaaS platform that connects job seekers and recruiters through evidence-based, explainable AI matching.

The platform provides two complementary experiences.

**Job seeker experience**

Job seekers can create professional profiles, upload CVs, manage their work experience and project portfolios, discover employment opportunities and understand how closely their qualifications and experience align with advertised vacancies.

**Recruiter experience**

Recruiters can create or join organisations, publish and manage vacancies, discover eligible candidates, review applications and evaluate candidates against specific job requirements.

Both experiences use a shared matching engine to assess skills, qualifications, work experience, responsibilities and project evidence.

The system generates explainable compatibility assessments, highlighting matching requirements, partial matches, evidence gaps and relevant recommendations.

HireFit is intended to support recruitment decisions rather than autonomously determine employment outcomes.

## 1.3 Business Objectives

The platform aims to:

1. Improve job seekers' understanding of employment requirements.
2. Help job seekers identify relevant opportunities.
3. Help candidates present their skills, qualifications and experience accurately.
4. Help recruiters discover and evaluate suitable candidates.
5. Reduce the time and effort required to review candidate applications.
6. Improve the quality and relevance of candidate-job matching.
7. Provide transparent, evidence-based candidate assessments.
8. Improve recruitment workflow organisation and visibility.
9. Establish a scalable commercial SaaS platform serving both sides of the employment market.

## 1.4 Intended Audience

- Job seekers.
- Recruiters and recruitment professionals.
- Employers and organisations.
- Product owners.
- Software developers.
- Software architects.
- Quality assurance engineers.
- AI and machine learning engineers.
- Platform administrators.

## 1.5 Terminology

| Term | Definition |
|---|---|
| Job Seeker | An individual looking for employment opportunities. |
| Recruiter | An individual responsible for managing vacancies and evaluating candidates. |
| Organisation | A company or employer represented on HireFit. |
| Candidate | A job seeker being considered for a vacancy. |
| Vacancy | An employment opportunity published by an organisation. |
| Job Description | The description and requirements associated with a vacancy or employment opportunity. |
| Application | A candidate's formal submission for a vacancy. |
| Shortlist | A collection of candidates selected for further consideration. |
| Assessment | A structured evaluation of a candidate against a specific job description. |
| Direct Project Match | A project supported by evidence and sufficiently similar to the required project type. |
| Related Project | A project with meaningful similarities but insufficient alignment to be classified as a direct match. |
| Transferable Project | A project demonstrating experience or capabilities that may be relevant in another context. |
| Evidence Coverage | The proportion of applicable requirements for which sufficient assessment evidence is available. |

# 2. Product Scope

## 2.1 MVP Scope

The first production release will serve both job seekers and recruiters.

The MVP must include the following capabilities.

### 2.1.1 Identity and User Management

1. User registration and authentication.
2. Email verification.
3. User profile management.
4. Role-based access control.
5. Password recovery.
6. Account security and deletion requests.

### 2.1.2 Job Seeker Functionality

1. Professional profile creation and management.
2. CV document upload and management.
3. CV text extraction and structured data processing.
4. Employment history management.
5. Skills and qualification management.
6. Project portfolio management.
7. Job discovery and filtering.
8. Job description review.
9. CV-to-job compatibility analysis.
10. Weighted suitability scoring.
11. AI-generated assessment explanations.
12. Identification of skills and experience gaps.
13. CV improvement recommendations.
14. Private persistent application drafts and job applications.
15. Application-status tracking.
16. Assessment history, candidate-facing application-assessment summaries and auditable assessment challenges.
17. Downloadable assessment reports.
18. Candidate visibility and privacy preferences.

### 2.1.3 Recruiter Functionality

1. Recruiter profile creation and management.
2. Organisation creation and management.
3. Organisation verification workflow (Deferred from MVP).
4. Recruiter membership within an organisation.
5. Vacancy creation and management.
6. Job description processing and requirement extraction.
7. Vacancy publishing and closing.
8. Candidate discovery and filtering.
9. Candidate-to-job matching.
10. Candidate evaluation reports.
11. Application review and management.
12. Candidate shortlisting and rejection.
13. Recruitment activity dashboard.
14. Vacancy and candidate management history.

### 2.1.4 Shared Platform Functionality

1. AI-powered matching engine.
2. Evidence-based assessment processing.
3. Notifications.
4. Secure document storage.
5. Assessment versioning.
6. Audit trails.
7. Privacy and data management.
8. Platform administration.
9. Background processing and monitoring.
10. Subscription-ready architecture, with monetisation implementation subject to a separate product decision.

## 2.2 Out of Scope for MVP

The following capabilities are reserved for future releases unless separately approved:

- Organisation verification workflow (Deferred from MVP under DB2-OD-027).
- Recruiter notes (Deferred from MVP under DB2-OD-025).
- General-purpose candidate sharing outside application workflows (Deferred from MVP under DB2-OD-011).
- Advanced recruitment agency management.
- Complex enterprise applicant tracking system integrations.
- Video interviewing.
- Automated interview scheduling.
- Automated interview evaluation.
- Advanced psychometric assessments.
- Automated job applications.
- WhatsApp recruitment workflows.
- Advanced recruiter team hierarchies.
- Enterprise HR and payroll integrations.
- Advanced recruitment analytics and forecasting.
- Complex subscription billing and commission models.
- Large-scale bulk recruitment campaigns.

## 2.3 Future Product Direction

The architecture should accommodate:

- Recruitment agencies.
- Multiple recruiters within organisations.
- Advanced organisation permissions.
- Commercial recruiter subscriptions.
- Premium candidate services.
- Employer branding.
- Recruitment analytics.
- External job board integrations.
- Applicant tracking system integrations.
- Additional AI-assisted recruitment capabilities.

# 3. User Roles

## 3.1 Guest User

An unauthenticated visitor who can:

- Access public pages.
- View product information.
- Browse publicly accessible vacancies.
- Register for an account.
- Log in.
- Access public help and policy pages.

Guests cannot access private candidate information, upload CVs, submit applications or perform protected assessments.

## 3.2 Registered Job Seeker

An authenticated individual who can:

- Manage their professional profile.
- Upload and manage CVs.
- Maintain employment history.
- Manage skills and qualifications.
- Maintain a project portfolio.
- Search and browse published vacancies.
- Run CV-to-job assessments.
- View assessment results.
- Apply for vacancies.
- Track application progress.
- Manage candidate visibility preferences.
- Receive recommendations and notifications.
- Access previous reports according to applicable role, application-status, retention and account-access policies.
- Access the approved summary of their own application assessment and challenge assessment findings, subject to applicable access and retention policies.
- Manage personal data and account settings.

## 3.3 Registered Recruiter

An authenticated user who can:

- Manage their recruiter profile.
- Create an organisation or request membership in an existing organisation.
- Manage vacancies, subject to permissions.
- Review extracted job requirements.
- Discover candidates who are eligible for recruiter discovery.
- Review candidates who have applied to vacancies.
- Evaluate candidates against job requirements.
- View authorised candidate information.
- Manage applications.
- Create and manage shortlists.
- Update application statuses.
- Receive recruitment notifications.
- View recruitment activity.

A recruiter must belong to an organisation before accessing organisation-specific recruitment operations.

## 3.4 Organisation

An organisation is a business or employer represented on HireFit.

An organisation can:

- Maintain company information.
- Submit verification information (Deferred from MVP).
- Own and manage vacancies.
- Have authorised recruiter members.
- Control recruiter access to its recruitment resources.
- View organisation-specific recruitment activity.

Organisation records are separate from individual user accounts.

## 3.5 Platform Administrator

An authorised platform operator who can:

- Manage platform configuration.
- Manage user accounts where operationally necessary.
- Review organisation verification submissions (Deferred from MVP).
- Monitor application health.
- Review system errors and audit events.
- Manage AI provider configuration.
- Monitor platform usage and operational metrics.
- Investigate reported misuse.
- Manage moderation and platform-level controls.

Administrative privileges must not automatically grant unrestricted access to private CV contents or confidential candidate information.

# 4. Functional Requirements

## 4.1 Identity and Access Management

| ID | Requirement | Priority |
|---|---|---|
| FR-001 | The system shall allow visitors to create accounts using an email address and password. | Must |
| FR-002 | The system shall verify user email addresses. | Must |
| FR-003 | The system shall authenticate registered users securely. | Must |
| FR-004 | The system shall allow authenticated users to log out. | Must |
| FR-005 | The system shall provide password recovery functionality. | Must |
| FR-006 | The system shall allow users to manage their personal profiles. | Must |
| FR-007 | The system shall enforce server-side access control on protected resources. | Must |
| FR-008 | The system shall allow users to request account deletion. | Must |
| FR-059 | The system shall support job seeker and recruiter account types. | Must |
| FR-060 | The system shall associate users with authorised roles and permissions. | Must |
| FR-061 | The system shall prevent users from accessing resources outside their authorised ownership or membership scope. | Must |
| FR-062 | The system shall support users belonging to organisations through explicit membership records. | Must |
| FR-063 | The system shall support future expansion to multiple roles and organisation-specific permissions. | Should |

## 4.2 Job Seeker Profile Management

| ID | Requirement | Priority |
|---|---|---|
| FR-064 | The system shall allow job seekers to create and maintain professional profiles. | Must |
| FR-065 | The system shall allow job seekers to manage employment history. | Must |
| FR-066 | The system shall allow job seekers to manage professional skills. | Must |
| FR-067 | The system shall allow job seekers to manage education and qualifications. | Must |
| FR-068 | The system shall allow job seekers to manage professional projects. | Must |
| FR-069 | The system shall allow job seekers to describe their contribution to individual projects. | Must |
| FR-070 | The system shall allow job seekers to provide project technologies, activities and dates where available. | Must |
| FR-071 | The system shall allow job seekers to review and correct structured profile information. | Must |
| FR-072 | The system shall allow job seekers to configure their candidate visibility preferences. | Must |

## 4.3 CV Management

| ID | Requirement | Priority |
|---|---|---|
| FR-009 | The system shall allow users to upload CV documents in PDF and DOCX formats. | Must |
| FR-010 | The system shall validate document types and file sizes. | Must |
| FR-011 | The system shall securely store uploaded documents. | Must |
| FR-012 | The system shall extract readable text from supported documents. | Must |
| FR-013 | The system shall identify candidate contact information where necessary. | Must |
| FR-014 | The system shall extract employment history. | Must |
| FR-015 | The system shall extract education and qualifications. | Must |
| FR-016 | The system shall identify technical and professional skills. | Must |
| FR-017 | The system shall allow users to view extracted CV information. | Must |
| FR-018 | The system shall allow users to correct inaccurate extracted information. | Should |
| FR-019 | The system shall allow users to replace or delete uploaded CVs. | Must |
| FR-020 | The system shall maintain CV processing status. | Must |
| FR-073 | The system shall support CV version management. | Must |
| FR-074 | The system shall associate extracted CV information with its source document and version. | Must |
| FR-075 | The system shall support structured project experience extraction, including multiple evidence records for a project, each associated with the candidate and relevant CV version. Project name and description may be absent; the system shall not fabricate missing information or treat its absence as proof of no experience. | Must |
| FR-076 | The system shall allow job seekers to select a CV version when applying for a vacancy. | Must |

## 4.4 Job Description Management

This section covers job descriptions submitted by job seekers for independent assessments and job descriptions associated with recruiter vacancies.

| ID | Requirement | Priority |
|---|---|---|
| FR-021 | The system shall allow users to paste job descriptions into a text editor. | Must |
| FR-022 | The system shall allow users to upload supported job description documents. | Should |
| FR-023 | The system shall extract job title and employer information when available. | Should |
| FR-024 | The system shall identify mandatory job requirements. | Must |
| FR-025 | The system shall identify preferred job requirements. | Must |
| FR-026 | The system shall extract required technical and professional skills. | Must |
| FR-027 | The system shall identify experience requirements. | Must |
| FR-028 | The system shall identify education and qualification requirements. | Must |
| FR-029 | The system shall allow users to review extracted job requirements. | Must |
| FR-030 | The system shall allow users to edit or correct extracted requirements. | Should |
| FR-031 | The system shall allow users to manage previously submitted job descriptions. | Must |
| FR-077 | The system shall retain the original submitted job description. | Must |
| FR-078 | The system shall maintain job description versions. | Must |
| FR-079 | The system shall extract required project types and project counts where explicitly stated. | Must |
| FR-080 | The system shall distinguish mandatory, preferred and optional requirements. | Must |
| FR-081 | The system shall support recruiter review and confirmation of extracted job requirements before publication or assessment. | Must |

## 4.5 Organisation and Recruiter Management

| ID | Requirement | Priority |
|---|---|---|
| FR-082 | The system shall allow an eligible recruiter to create an organisation profile. | Must |
| FR-083 | The system shall allow recruiters to request membership in an existing organisation. | Must |
| FR-084 | The system shall maintain organisation information separately from recruiter personal profiles. | Must |
| FR-085 | The system shall support organisation verification submissions. | Deferred from MVP |
| FR-086 | The system shall allow authorised platform administrators to review organisation verification submissions. | Deferred from MVP |
| FR-087 | The system shall maintain organisation verification status. | Deferred from MVP |
| FR-088 | The system shall allow authorised organisation members to manage permitted recruiter memberships. | Must |
| FR-089 | The system shall prevent unauthorised recruiters from accessing organisation vacancies and candidate records. | Must |
| FR-090 | The system shall maintain records of organisation membership and permission changes. | Must |
| FR-091 | The system shall support organisation ownership and administrative permissions. | Must |

## 4.6 Vacancy Management

| ID | Requirement | Priority |
|---|---|---|
| FR-092 | The system shall allow authorised recruiters to create vacancies for their organisation. | Must |
| FR-093 | The system shall allow recruiters to edit vacancy information. | Must |
| FR-094 | The system shall allow recruiters to save vacancies as drafts. | Must |
| FR-095 | The system shall allow authorised recruiters to publish vacancies that satisfy applicable publication eligibility requirements. | Must |
| FR-096 | The system shall allow recruiters to close or archive vacancies. | Must |
| FR-097 | The system shall support vacancy status management. | Must |
| FR-098 | The system shall display published vacancies to eligible job seekers. | Must |
| FR-099 | The system shall allow job seekers to search and filter published vacancies. | Must |
| FR-100 | The system shall allow recruiters to define vacancy requirements and responsibilities. | Must |
| FR-101 | The system shall associate each vacancy with its owning organisation. Access to create or manage the vacancy shall be governed by organisation membership and permissions; relevant actions shall identify the actor. This requirement does not require vacancy-level recruiter assignment. | Must |
| FR-102 | The system shall retain vacancy versions for assessment traceability. | Must |
| FR-103 | The system shall prevent vacancy publication unless the recruiter is authorised and applicable publication eligibility requirements are satisfied. Organisation verification is deferred from MVP and is not a publication prerequisite unless the approved MVP scope changes. | Must |

## 4.7 Job Discovery and Applications

| ID | Requirement | Priority |
|---|---|---|
| FR-104 | The system shall allow job seekers to browse published vacancies. | Must |
| FR-105 | The system shall allow job seekers to search vacancies using relevant filters. | Must |
| FR-106 | The system shall allow job seekers to view vacancy descriptions and requirements. | Must |
| FR-107 | The system shall allow job seekers to evaluate their CV against a vacancy before applying. | Must |
| FR-108 | The system shall allow job seekers to save, resume, edit and delete their own private persistent application drafts. Draft inactivity expiry is configurable; no duration is approved. Drafts are pre-submission records, are not visible to recruiters, do not create assessment records, and do not consume the active-application allowance. | Must |
| FR-109 | The system shall allow job seekers to submit applications to eligible vacancies with or without a CV. When a CV is supplied at submission or later through the application evidence workflow, the system shall associate the exact selected CV version with the application and preserve its provenance; an application without a supplied CV is identifiable as awaiting CV evidence and is not eligible for assessment. | Must |
| FR-110 | The system shall permit at most one active submitted application per candidate profile and vacancy. A private draft is not an active application. | Must |
| FR-111 | The system shall allow job seekers to view their application history. | Must |
| FR-112 | The system shall allow job seekers to view application status updates. | Must |
| FR-113 | The system shall notify job seekers when significant application status changes occur. | Must |
| FR-114 | The system shall allow authorised recruiters to review applications submitted to their vacancies. | Must |
| FR-115 | The system shall allow authorised recruiters to update application statuses only through permitted lifecycle transitions. Organisation cancellation is restricted to the authorised organisation administrators or recruitment managers and conditions specified in Section 5.6. | Must |
| FR-116 | The system shall maintain application status history. | Must |
| FR-117 | The system shall allow a candidate to withdraw an application in SUBMITTED, UNDER_REVIEW, SHORTLISTED or OFFERED before acceptance. Withdrawal requires candidate confirmation, is immediate and terminal, and records the initiating actor and time. | Must |

## 4.8 Candidate Discovery and Visibility

| ID | Requirement | Priority |
|---|---|---|
| FR-118 | The system shall allow job seekers to opt into or out of recruiter candidate discovery. | Must |
| FR-119 | The system shall allow authorised recruiters to search eligible discoverable candidate profiles. | Must |
| FR-120 | The system shall provide candidate discovery filters based on relevant professional information. | Must |
| FR-121 | The system shall allow recruiters to evaluate discoverable candidates against a selected vacancy. | Must |
| FR-122 | The system shall restrict candidate information displayed during discovery according to the candidate's visibility settings and access permissions. | Must |
| FR-123 | The system shall prevent recruiter discovery when a candidate has not opted into discoverability. | Must |
| FR-124 | The system shall allow candidates to change their visibility preferences. | Must |
| FR-125 | The system shall record and enforce candidate consent and visibility changes. | Must |
| FR-126 | The system shall require appropriate authorisation before revealing private CV documents or sensitive contact information. | Must |

## 4.9 CV-to-Job and Candidate-to-Vacancy Matching Engine

| ID | Requirement | Priority |
|---|---|---|
| FR-032 | The system shall associate a selected CV with a selected job description and shall allow candidate-initiated self-assessment only when the candidate owns or is explicitly authorised to use that job description. | Must |
| FR-033 | The system shall evaluate CV information against extracted job requirements. | Must |
| FR-034 | The system shall perform exact and semantic skills matching. | Must |
| FR-035 | The system shall evaluate relevant professional experience. | Must |
| FR-036 | The system shall evaluate educational and qualification alignment. | Must |
| FR-037 | The system shall evaluate alignment with advertised responsibilities. | Must |
| FR-038 | The system shall distinguish mandatory and preferred requirements. | Must |
| FR-039 | The system shall identify fully matched requirements. | Must |
| FR-040 | The system shall identify partially matched requirements. | Must |
| FR-041 | The system shall identify requirements without sufficient supporting evidence. | Must |
| FR-042 | The system shall calculate a weighted compatibility score. | Must |
| FR-043 | The system shall provide an explanation for each assessment category. | Must |
| FR-044 | The system shall retain the assessment methodology and scoring version used. | Must |
| FR-127 | The system shall support job seeker-initiated CV-to-job assessments. | Must |
| FR-128 | The system shall support recruiter-initiated candidate-to-vacancy assessment only after the application has an associated, validated CV version; all other assessment prerequisites must also be satisfied. | Must |
| FR-129 | The system shall use a consistent core matching methodology for both assessment directions. | Must |
| FR-130 | The system shall distinguish direct, related, transferable and weak project matches. | Must |
| FR-131 | The system shall compare explicitly required project counts with directly evidenced matching projects. | Must |
| FR-132 | The system shall report related and transferable projects separately from direct project matches. | Must |
| FR-133 | The system shall evaluate project similarity, complexity, candidate contribution, recency and evidence quality. | Must |
| FR-134 | The system shall prevent duplicate counting of the same project against the same requirement. | Must |
| FR-135 | The system shall identify evidence gaps and insufficient information. | Must |
| FR-136 | The system shall distinguish assessment coverage from the overall compatibility score. | Must |
| FR-137 | The system shall flag mandatory requirement gaps separately from the overall score. | Must |
| FR-138 | The system shall support candidate comparisons for a specific vacancy using consistent assessment criteria. | Must |
| FR-139 | The system shall retain the exact CV version, vacancy version, scoring configuration and matching engine version used for each assessment as immutable assessment provenance; a later CV upload shall not silently replace or alter that assessment's CV version. | Must |

## 4.10 AI Assessment and Recommendations

| ID | Requirement | Priority |
|---|---|---|
| FR-045 | The system shall generate contextual assessment explanations. | Must |
| FR-046 | The system shall identify CV strengths relevant to the job. | Must |
| FR-047 | The system shall identify skills gaps. | Must |
| FR-048 | The system shall provide recommendations for improving CV alignment. | Must |
| FR-049 | The system shall provide recommendations based on identified evidence gaps. | Must |
| FR-050 | The system shall avoid generating unsupported candidate qualifications or experience. | Must |
| FR-051 | The system shall distinguish AI-generated suggestions from verified CV information. | Must |
| FR-140 | The system shall generate recruiter-facing candidate evaluation explanations. | Must |
| FR-141 | The system shall explain why a candidate matches or does not sufficiently match a vacancy requirement. | Must |
| FR-142 | The system shall provide evidence references supporting candidate evaluation conclusions. | Must |
| FR-143 | The system shall not allow AI-generated explanations to override deterministic scoring calculations. | Must |
| FR-144 | The system shall provide consistent explanations across job seeker and recruiter assessment views. | Must |
| FR-145 | The system shall distinguish extracted facts, candidate-provided information and AI-generated interpretations. | Must |

## 4.11 Dashboard and Assessment History

| ID | Requirement | Priority |
|---|---|---|
| FR-052 | The system shall provide an authenticated user dashboard. | Must |
| FR-053 | The dashboard shall display CV information and recent activity. | Must |
| FR-054 | The dashboard shall display recent assessment results. | Must |
| FR-055 | The system shall maintain assessment history. | Must |
| FR-056 | The system shall allow users to view previous assessment reports according to their role and permissions. A candidate may access the approved summary of an assessment belonging to their own application and may challenge disputed assessment findings through an auditable review process. | Must |
| FR-057 | The system shall allow users to delete assessment records, subject to applicable retention and audit requirements. | Should |
| FR-058 | The system shall provide downloadable assessment reports. | Should |
| FR-146 | The system shall provide a job seeker dashboard showing profile status, CV activity, matches and applications. | Must |
| FR-147 | The system shall provide a recruiter dashboard showing vacancies, applications, candidate activity and shortlists. | Must |
| FR-148 | The system shall display vacancy-specific recruitment activity to authorised recruiters. | Must |
| FR-149 | The system shall display organisation-specific recruitment information only to authorised organisation members. | Must |
| FR-150 | The system shall provide assessment history appropriate to the user's role and permissions, including only the approved candidate-facing summary for the candidate's own application assessment. | Must |

## 4.12 Shortlisting and Recruitment Management

| ID | Requirement | Priority |
|---|---|---|
| FR-151 | The system shall allow authorised recruiters to shortlist candidates for a vacancy. | Must |
| FR-152 | The system shall allow authorised recruiters to remove candidates from a shortlist. | Must |
| FR-153 | The system shall allow recruiters to record structured recruitment notes where permitted. | Deferred from MVP |
| FR-154 | The system shall allow recruiters to review candidates within a vacancy-specific shortlist. | Must |
| FR-155 | The system shall maintain a record of shortlist changes. | Must |
| FR-156 | The system shall prevent unauthorised access to private recruitment notes. | Deferred from MVP |
| FR-157 | The system shall allow recruiters to filter and organise applications by status. | Must |

## 4.13 Notifications

| ID | Requirement | Priority |
|---|---|---|
| FR-158 | The system shall notify users about relevant account events. | Must |
| FR-159 | The system shall notify job seekers about application status changes. | Must |
| FR-160 | The system shall notify recruiters about new applications to their vacancies. | Must |
| FR-161 | The system shall notify recruiters about relevant recruitment activity. | Should |
| FR-162 | The system shall allow users to manage supported notification preferences. | Should |

## 4.14 Platform Administration

| ID | Requirement | Priority |
|---|---|---|
| FR-163 | The system shall provide authorised administrators with platform management capabilities. | Must |
| FR-164 | The system shall allow authorised administrators to review organisation verification submissions. | Deferred from MVP |
| FR-165 | The system shall allow authorised administrators to suspend accounts or organisations where justified. | Must |
| FR-166 | The system shall record significant administrative actions. | Must |
| FR-167 | The system shall provide operational monitoring information to authorised administrators. | Must |
| FR-168 | The system shall support configuration of AI providers and matching engine versions. | Must |
| FR-169 | The system shall restrict administrative access to personal information according to operational necessity and authorisation. | Must |

# 5. Business Rules

## 5.1 Assessment Scoring Model

The initial proposed overall scoring model is:

| Assessment Category | Weight |
|---|---:|
| Technical and professional skills | 30% |
| Relevant work experience | 25% |
| Qualifications and education | 15% |
| Responsibilities alignment | 20% |
| Additional job-specific criteria | 10% |
| **Total** | **100%** |

The scoring methodology must be configurable and version-controlled.

Mandatory, preferred and optional classifications determine requirement importance within the relevant assessment categories. They must not be treated as a separate scoring category that duplicates existing evidence.

Proposed requirement importance weights:

- Mandatory: 3
- Preferred: 2
- Optional: 1

A category score should be calculated using the weighted proportion of applicable requirements supported by candidate evidence.

The overall score will be calculated as:

**Overall score = Sum of (Category score × Category weight).**

If a category genuinely does not apply, the scoring engine must handle it through a documented and versioned normalisation policy rather than automatically penalising the candidate.

Mandatory requirement gaps must be reported separately so that a high overall score cannot conceal a critical shortfall.

## 5.2 Matching Classification

Each requirement must receive one of the following evidence classifications:

- Matched: Sufficient evidence supports the requirement.
- Partially matched: Some relevant evidence exists, but the requirement is not fully demonstrated.
- Not evidenced: Available information does not establish a match.
- Not assessable: There is insufficient information to evaluate the requirement reliably.

Not evidenced must not automatically be interpreted as proof that the candidate lacks the skill, qualification or experience.

## 5.3 Project Experience Evaluation

Project experience must be assessed beyond total years of employment.

Each project may have multiple evidence records. Each evidence record must remain associated with the candidate and relevant CV version. Project names and descriptions may be absent. Missing information must not be fabricated or treated as proof that the candidate lacks experience. Assessment eligibility for incomplete project information must be explicit and workflow-specific.

The matching engine must consider:

- Required project type.
- Required number of projects, where explicitly stated.
- Number of directly evidenced matching projects.
- Related and transferable projects.
- Project similarity.
- Project complexity.
- Candidate contribution.
- Project recency.
- Evidence quality.

Direct project counts must remain separate from related and transferable project counts.

The same project must not be counted multiple times against the same requirement.

Where the job description does not specify a project count, the system must not invent a required count.

Missing project information must be treated as an evidence gap rather than proof that the candidate has never completed the project.

## 5.4 Candidate Visibility and Privacy

- Candidate discovery must be opt-in.
- A candidate must be able to withdraw discoverability.
- Recruiters may only discover eligible candidate profiles.
- Candidate visibility does not automatically grant access to private CV documents.
- Applications submitted to a vacancy must be visible only to authorised recruiters associated with that vacancy.
- Organisation members may access only resources permitted by their assigned permissions.
- Candidate contact details must not be exposed without appropriate authorisation.
- Changes to candidate visibility preferences must be recorded.
- Candidate discovery is separate from application-based access and general-purpose sharing. Discovery opt-in does not by itself authorise access to private CV documents or sensitive contact information. General-purpose candidate sharing outside application workflows is deferred from MVP.
- The system must respect applicable privacy and data protection requirements.

## 5.5 Organisation and Vacancy Ownership

- Every vacancy must belong to one organisation.
- Vacancy actions must be attributable to authorised organisation members; identifying an actor does not imply vacancy-level recruiter assignment.
- Recruiters must have appropriate organisation membership and permissions before managing vacancies.
- Organisation membership must be explicitly granted.
- A recruiter must not access another organisation's confidential recruitment data.
- Vacancy publication must satisfy applicable publication eligibility requirements. Organisation verification is deferred from MVP and is not a publication prerequisite unless the approved MVP scope changes.
- Changes to vacancy requirements must create a new version where previous assessments depend on the original requirements.

## 5.6 Application Lifecycle

The submitted-application lifecycle has the following permitted transitions:

- `SUBMITTED` → `UNDER_REVIEW`.
- `UNDER_REVIEW` → `SHORTLISTED` or `REJECTED`.
- `SHORTLISTED` → `UNDER_REVIEW`, `OFFERED` or `REJECTED`. Returning to `UNDER_REVIEW` requires a recorded reason.
- `OFFERED` → `ACCEPTED`, `DECLINED`, `REJECTED` or `OFFER_EXPIRED`.

Candidate withdrawal is permitted from `SUBMITTED`, `UNDER_REVIEW`, `SHORTLISTED` and `OFFERED` before acceptance. It requires candidate confirmation and is immediate and terminal.

Organisation cancellation is permitted only from `SUBMITTED`, `UNDER_REVIEW`, `SHORTLISTED` or `OFFERED`, by an authorised organisation administrator or recruitment manager for a legitimate exceptional administrative circumstance. A reason is required and the actor, time and previous status must be recorded. The candidate must be notified where appropriate. Cancellation is not a substitute for rejection. Cancellation is prohibited from `ACCEPTED`, `DECLINED`, `REJECTED`, `WITHDRAWN` and `OFFER_EXPIRED`.

`WITHDRAWN`, `CANCELLED`, `ACCEPTED`, `DECLINED`, `REJECTED` and `OFFER_EXPIRED` are terminal. No ordinary transition out of a terminal state is permitted.

At most one active submitted application is permitted per candidate profile and vacancy. `SUBMITTED`, `UNDER_REVIEW`, `SHORTLISTED` and `OFFERED` while awaiting the candidate's response are active. A private application draft is not a submitted status and does not consume this allowance.

The recruiter issuing an offer must set an explicit candidate response deadline; the issue and expiry times must be recorded. The candidate may accept or decline before expiry. An authorised recruiter may extend the deadline before expiry and must record a reason. If the candidate has not responded by expiry, the application moves to terminal `OFFER_EXPIRED`, distinct from decline or rejection. No hardcoded or assumed default response duration is approved or specified.

A rejected application remains terminal. Ordinary reapplication after rejection is permitted only under the approved vacancy reopening or organisation-authorised reconsideration conditions. Exceptional reconsideration may be authorised without reopening the vacancy, subject to normal vacancy and eligibility checks. Reconsideration creates a new linked application with a new ID; it does not reactivate or alter the rejected application. The original reference, reason, authorising person and time must be recorded.

After withdrawal, a candidate may reapply only while the vacancy is accepting applications. Reapplication creates a new application ID, snapshot, status history and assessment history. The previous withdrawn application remains unchanged and is not reactivated. Reapplication does not restore recruiter access to the withdrawn application.

Reopening a vacancy permits new applications when it is accepting applications but does not reactivate terminal applications. Vacancy closure alone does not revoke ordinary recruiter access to applications still under active review.

Application status changes must be recorded and made available to authorised users.

## 5.7 Assessment Integrity

- Every assessment must be traceable to the CV and job description versions used.
- Recruiter-initiated and job seeker-initiated assessments must use the same core matching methodology.
- Assessment results must include the scoring methodology version.
- AI-generated conclusions must be supported by available evidence.
- Users must be able to inspect the underlying assessment breakdown.
- The system must not guarantee employment outcomes.
- Historical assessments must remain reproducible using their recorded versions and configurations.
- Assessment records must not be silently altered after completion.
- A candidate-facing summary for the candidate's own application assessment may expose only approved fields: completion date, approved overall and category scores, evidence coverage, relevant evidence-based explanations, missing or uncertain evidence, assessment version and source context.
- A candidate may challenge a disputed score, explanation or evidence in the assessment belonging to their own application. An authorised reviewer may uphold the assessment, correct factual information or request a new assessment. The challenge history must be preserved. Any changed assessment must use a new version, and previous assessment versions must be preserved. The candidate must receive an appropriate outcome notification. A challenge does not automatically change application status.
- Candidate-facing assessment summaries and challenge outcomes must not expose confidential recruiter deliberations, confidential organisation information, other candidates' information, or confidential security, fraud-investigation or moderation information.
- Withdrawal immediately revokes ordinary recruiter viewing, downloading, new assessment access and recruitment use. Rejection ends ordinary recruiter review access; any effect of rejection on assessment access requires an approved decision. Ordinary access and retention of records are separate: retained records remain subject to authorised roles, legitimate purposes, applicable retention rules and audit controls. Retained records must not be reused for another recruitment assessment.
- Vacancy closure alone does not revoke ordinary access to applications still under active review.
- Candidate access to assessment summaries after withdrawal remains subject to the applicable retention and account-access policies. The requirements must not guarantee continued access until those policies have been resolved and reviewed.

## 5.8 Fairness and Decision Support

- Protected characteristics must not be used as matching criteria.
- Names and photographs must not influence compatibility scores.
- Employment gaps must not automatically reduce scores.
- Missing information must not automatically be treated as negative evidence.
- AI recommendations must be explainable and contestable.
- Recruiters must remain responsible for employment decisions.
- The platform must not automatically reject candidates solely on the basis of an AI-generated score.

# 6. Non-Functional Requirements

## 6.1 Security

| ID | Requirement | Priority |
|---|---|---|
| NFR-001 | The system shall enforce authentication for protected operations. | Must |
| NFR-002 | The system shall enforce server-side authorisation and ownership checks. | Must |
| NFR-003 | The system shall use HTTPS in production. | Must |
| NFR-004 | Passwords shall be stored using an approved secure password hashing algorithm. | Must |
| NFR-005 | Uploaded documents shall be validated and protected against malicious files. | Must |
| NFR-006 | API credentials and secrets shall not be exposed to frontend clients. | Must |
| NFR-007 | Sensitive information shall be protected at rest and in transit. | Must |
| NFR-008 | Security-relevant events shall be logged appropriately. | Must |
| NFR-013 | The system shall enforce organisation-level resource isolation. | Must |
| NFR-014 | The system shall prevent unauthorised access to candidate profiles, CVs, applications and recruitment records. | Must |
| NFR-015 | The system shall enforce least-privilege access for recruiters and administrators. | Must |
| NFR-016 | The system shall protect against cross-organisation data access. | Must |
| NFR-017 | The system shall protect uploaded documents and extracted content against malicious input and prompt injection attacks. | Must |

## 6.2 Performance

| ID | Requirement | Priority |
|---|---|---|
| NFR-009 | Standard API requests should complete within 2 seconds at the 95th percentile under agreed baseline load, excluding long-running processing. | Should |
| NFR-010 | CV extraction and AI assessments shall support asynchronous processing. | Must |
| NFR-011 | The frontend shall communicate processing status to users. | Must |
| NFR-012 | Long-running tasks shall support failure handling and retry policies. | Must |
| NFR-018 | Candidate and vacancy searches shall support pagination and appropriate filtering. | Must |
| NFR-019 | Candidate comparison operations shall use consistent matching configurations. | Must |

## 6.3 Reliability and Availability

- The platform shall provide consistent error handling.
- Processing failures shall not silently produce incomplete reports.
- Failed jobs shall be identifiable and recoverable where appropriate.
- Database backups and restoration procedures shall be established.
- Critical system operations shall be monitored.
- Recruitment workflow changes shall be persisted reliably.
- Assessment and application records shall maintain data integrity.
- Notifications shall support appropriate retry and failure handling.

## 6.4 Scalability

- The backend shall support horizontal scaling where appropriate.
- Background processing shall be separated from interactive API requests.
- AI integrations shall be abstracted behind provider-independent interfaces.
- The architecture shall support growing candidate and vacancy volumes.
- The system shall support multiple organisations and their respective recruitment activities.
- The architecture shall accommodate future recruiter team permissions and commercial subscription plans.

## 6.5 Usability and Compatibility

- The application shall provide a responsive interface.
- The application shall support modern desktop and mobile browsers.
- The job seeker and recruiter experiences shall provide role-appropriate navigation.
- Error messages shall be understandable.
- Upload and assessment progress shall be visible.
- Assessment results shall be understandable to non-technical users.
- Recruitment workflows shall provide clear application and vacancy statuses.
- Accessibility shall be considered throughout interface design.

## 6.6 Maintainability and Testability

- Backend modules shall have clearly defined responsibilities.
- Business rules shall be separated from presentation and infrastructure concerns.
- Matching calculations shall be deterministic and independently testable.
- AI integrations shall be replaceable without redesigning the entire application.
- Critical business workflows shall have automated tests.
- API contracts shall be documented and version-controlled.

# 7. Privacy and Compliance

HireFit shall consider applicable data protection requirements, particularly South Africa's Protection of Personal Information Act (POPIA).

The system must implement:

- Appropriate privacy notices and lawful processing controls.
- Data minimisation.
- Purpose limitation.
- Access restrictions.
- Data retention and deletion policies.
- Secure document handling.
- Candidate visibility preferences and consent records.
- Appropriate third-party AI data processing controls.
- Procedures for responding to data subject requests.
- Appropriate access logging and security monitoring.
- Controls for cross-border processing where applicable.

Candidate CV information must not be used to train external AI models without an appropriate legal basis and explicit product-level safeguards.

Recruiters must only receive candidate information necessary for legitimate recruitment activities and permitted by the candidate's visibility and application permissions.

Organisation membership must not grant unrestricted access to all candidate information on the platform.

# 8. Technical Constraints

The preferred implementation stack is:

- Laravel 13 backend.
- React 19 and TypeScript frontend.
- PostgreSQL 18 database.
- Laravel Sanctum authentication.
- REST API using versioned endpoints.
- Docker-based local development.
- Redis for background processing and caching.
- Git-based source control.
- Automated backend and frontend testing.

The architecture shall use a modular monolith backend with a separately developed frontend.

The system shall support organisation-scoped access and a shared matching engine serving both primary user groups.

Technology versions must be verified for compatibility before implementation.

# 9. Assumptions and Dependencies

1. Job seekers will provide legitimate CV documents and professional information.
2. Recruiters will provide legitimate organisation and vacancy information.
3. Organisation verification is deferred from MVP. Any future verification workflow requires approved scope.
4. Job seekers will control whether their profiles are discoverable by recruiters.
5. Applications submitted to vacancies will be available to appropriately authorised recruiters, subject to lifecycle-based access revocation and applicable retention requirements.
6. External AI services may be used for semantic analysis and contextual explanations.
7. AI API usage may introduce variable operational costs.
8. Supported document formats will initially be PDF and DOCX.
9. AI processing quality will depend on the readability and completeness of submitted documents.
10. Recruiters will be responsible for employment decisions.
11. Subscription billing and payment integrations require a separate commercial specification.
12. Candidate matching quality and scoring thresholds must be validated using representative test data.

# 10. Requirements Traceability

Every functional requirement must be traceable to:

- One or more user stories.
- Acceptance criteria.
- An implementation task.
- One or more verification tests.

Every critical business rule must have corresponding automated or documented verification tests.

Requirements must not be marked complete without supporting evidence.

The traceability process must cover both job seeker and recruiter journeys.

The following matrix records confirmed mappings for the requirements reconciled in this version. “Gap” means that no corresponding story or business-rule reference was identified in the current documents; it is not an approval to invent an identifier. This matrix is not complete traceability for every functional requirement.

| SRS requirements | Verified user story references | Verified business-rule references | Governing decision / traceability status |
|---|---|---|---|
| FR-085–087, FR-164 (organisation verification) | US-039 | Gap: no verification-specific BR ID identified | DB2-OD-027; Deferred from MVP |
| FR-095, FR-103 (vacancy publication) | US-043 | BR-072–074 | DB2-OD-027 removes only verification as a publication prerequisite; ordinary eligibility and authorisation remain |
| FR-101 (vacancy ownership/access boundary) | US-038, US-040, US-045 | BR-071, BR-107, BR-110 | DB2-OD-017; organisation-level membership/permissions, no vacancy-level assignment |
| FR-108–110 (drafts, submission and active uniqueness) | US-049; draft detail remains incomplete | BR-093–096, BR-104; Gap: no draft-specific BR ID identified | DB2-OD-002 / DB3-OD-007; Phase 6B draft approval; application CV optionality and assessment gate: PO-PACK-02 |
| FR-111–117 (application history, status, withdrawal) | US-050, US-051, US-060; US-060 does not specify linked reconsideration | BR-097, BR-100–104 | DB2-OD-002 / DB3-OD-007; DB2-OD-009; linked-reconsideration story criteria remain a gap |
| FR-115–116 (offer, cancellation and status history) | US-060 does not currently specify offer deadlines/extensions, expiry or cancellation criteria | BR-100–102; Gap: no offer-deadline-specific or cancellation-specific BR ID identified | DB2-OD-002 / DB3-OD-007; offer and cancellation approvals; story/business-rule detail remains a gap |
| FR-032 (candidate JD self-assessment authorisation) | US-013 covers CV-to-job assessment but not JD ownership/authorisation; US-009, US-011 and US-012 also do not state this rule | Gap: no JD-authorisation BR ID identified | DB2-OD-020; story and business-rule traceability remains incomplete |
| FR-118–126 (candidate discovery and visibility) | US-032, US-052 | BR-098–099 | DB2-OD-011; discovery is distinct from general-purpose outside-application sharing |
| FR-055–056, FR-150 (assessment history/summary/challenge) | US-034, US-050, US-057 do not specify the approved challenge workflow; Gap: no matching challenge story identified | Gap: no assessment-challenge BR ID identified | DB2-OD-010; candidate summary/challenge rules approved, detailed story/rule trace remains incomplete |
| FR-068–075, FR-130–135 (project evidence and assessment) | US-030 and US-033 do not specify multiple evidence records tied to candidate/CV version | BR §5.3 covers assessment principles but not project-evidence cardinality; no BR identifier is assigned in the document | DB2-OD-030 and DB2-OD-031; story/business-rule traceability gap |
| FR-153, FR-156 (recruiter notes) | US-061 | BR-113 | DB2-OD-025; Deferred from MVP |

No implementation-task or verification-test identifiers were found in the cited requirements/stories/business-rule documents. Those trace links remain to be established through the project’s existing delivery and test records. The remaining functional requirements also require a complete traceability review.

This requirements reconciliation does not constitute Technical Lead validation or Security & Privacy review. Those are separate review gates; neither is implied by the Product Owner decisions or this traceability mapping.

# 11. Outstanding Product Decisions

The following decisions must be resolved before the relevant implementation work is finalised:

1. Which candidate information is visible during discovery; opt-in discovery is supported, but this list does not settle the exact information boundary.
2. Whether and how candidate discoverability changes after an application is submitted or withdrawn.
3. Whether recruiters may register independently or require an organisation invitation.
4. Whether organisations can invite additional recruiters during MVP.
5. Whether recruiters may create organisations independently and what organisation creation and ownership conditions apply. DB2-OD-027 defers organisation verification, and DB2-OD-017 addresses organisation-level membership; neither resolves this policy.
6. Which organisation permissions are required for the initial release.
7. Whether additional supporting documents beyond the CV are supported. PO-PACK-02 resolves that CV submission is optional at application submission and mandatory, supplied and validated, before recruiter application assessment.
8. Which notification channels will be included in the first release.
9. Whether candidate comparison and ranking will be available to all recruiters or subject to additional permissions.
10. Whether monetisation will be introduced at initial launch or after market validation.

Unresolved decisions must be documented and approved before they affect production behaviour.

# 12. Document Approval

| Role | Name | Approval |
|---|---|---|
| Product Owner | Not separately recorded | Approved — 18 November 2026 (v2.1 controlled PO-PACK-02 change; v2.0 approval dated 17 November 2026) |
| Technical Lead | To be assigned | Pending |
| Security & Privacy Reviewer | To be assigned | Pending |
| QA Representative | To be assigned | In Progress |

## 12.1 Controlled revision history

| Version | Date | Change | Authority/status |
|---|---|---|---|
| 2.1 | 18 November 2026 | Recorded PO-PACK-02: CV optional at application submission; an application without CV awaits CV evidence and is not assessment-eligible; recruiter assessment requires a supplied, validated CV version; assessment provenance is version-pinned. | Product Owner decision received 18 November 2026. Technical Lead validation, Security/Privacy review and QA acceptance remain pending. |

HF-SRS-001 v2.1 supersedes v2.0 for the controlled PO-PACK-02 requirements change. It does not approve technical enforcement, schema/ERD, security controls, QA acceptance or implementation.

**Document End**
