# HireFit — Two-Sided MVP Product Scope and Operating Model

**Document ID:** HF-MVP-001  
**Version:** 1.0  
**Status:** Initial planning draft  
**Product:** HireFit  
**Product Type:** AI-powered recruitment and career-matching SaaS platform

## 1. Product Vision

HireFit is a two-sided recruitment and career-matching platform designed to connect job seekers with recruiters through explainable, evidence-based AI matching.

The platform must create value for both sides of the recruitment process:

- Job seekers can understand their suitability for opportunities, improve their professional profiles and discover relevant employment opportunities.
- Recruiters can identify, evaluate and shortlist candidates based on job requirements, demonstrated experience, skills and project evidence.

## 2. Primary User Groups

### 2.1 Job Seekers

Individuals looking for employment opportunities who want to present their professional experience accurately and discover suitable vacancies.

### 2.2 Recruiters

Recruitment professionals and employers who want to publish vacancies, identify suitable candidates and manage recruitment workflows.

### 2.3 Organisations

Companies or employers represented on HireFit. Organisations own vacancies and control authorised recruiter access to their recruitment activities.

### 2.4 Platform Administrators

Authorised platform personnel responsible for platform configuration, user support, moderation, verification and operational oversight.

## 3. MVP Functional Scope

### 3.1 Job Seeker Module

- Registration and authentication.
- Profile and professional information management.
- CV upload, parsing and versioning.
- Skills, qualifications and work experience management.
- Project portfolio management.
- Job discovery and filtering.
- Job-to-CV compatibility assessments.
- Explainable matching results.
- CV improvement recommendations.
- Job applications and application tracking.
- Assessment history.

### 3.2 Recruiter Module

- Recruiter registration and authentication.
- Recruiter profile management.
- Organisation creation and profile management.
- Organisation verification workflow.
- Vacancy creation, editing, publishing and closing.
- Job description parsing and requirement extraction.
- Candidate discovery and filtering.
- Candidate-to-vacancy matching.
- Explainable candidate evaluation.
- Candidate CV and evidence review, subject to access permissions.
- Application management.
- Candidate shortlisting and rejection.
- Recruitment dashboard and vacancy activity overview.

### 3.3 Shared Platform Services

- Role-based access control.
- Organisation membership and ownership.
- Notification services.
- Secure document storage.
- AI processing and matching orchestration.
- Assessment history and audit trails.
- Privacy and data management.
- Platform administration.

## 4. Core Recruitment Workflow

1. Recruiter creates an organisation profile.
2. Organisation completes the required verification process.
3. Recruiter creates a vacancy.
4. HireFit extracts and structures job requirements.
5. Recruiter reviews and confirms the requirements.
6. Job seeker discovers the vacancy or receives a relevant match.
7. Job seeker submits an application.
8. HireFit evaluates the candidate against the vacancy.
9. Recruiter reviews the match report and supporting evidence.
10. Recruiter shortlists, rejects or progresses the application.
11. Job seeker receives an application-status notification.

## 5. Candidate Discovery Workflow

Recruiters should also be able to discover candidates who have opted into recruiter visibility.

Candidate discovery must respect privacy preferences, consent and access permissions. A recruiter's ability to discover a profile must not automatically grant unrestricted access to the candidate's original CV or private information.

## 6. Matching Engine

The same core matching engine will serve both user groups.

The engine must:

- Extract and structure job requirements.
- Evaluate skills and qualifications.
- Evaluate relevant work experience.
- Compare project types and required project counts.
- Distinguish directly matching projects from related and transferable projects.
- Evaluate project complexity and candidate contribution.
- Assess evidence quality and recency.
- Produce explainable scores and matching reports.
- Identify gaps without treating missing evidence as proof of missing ability.

The system must maintain consistent assessment logic regardless of whether the assessment is initiated by a job seeker or recruiter.

## 7. MVP Exclusions

The following are outside the initial MVP:

- Advanced subscription and billing management.
- Video interviewing.
- Automated interview scheduling.
- Advanced psychometric assessments.
- Complex enterprise ATS integrations.
- Advanced recruiter team hierarchies.
- Sophisticated recruitment analytics.
- Automated WhatsApp recruitment workflows.

## 8. Architecture Implications

The architecture must support:

- Individual user accounts and distinct platform roles.
- Organisation records and recruiter memberships.
- Organisation-owned vacancies.
- Candidate profiles and privacy preferences.
- Applications and application lifecycle management.
- Candidate shortlists.
- Matching assessments linked to immutable CV and vacancy versions.
- Secure, organisation-scoped access.
- Future multi-seat recruiter accounts and commercial subscription plans.

## 9. Product Success Measures

Proposed MVP measures include:

- Successful job seeker registration and CV processing.
- Successful recruiter and organisation onboarding.
- Number of active vacancies.
- Number of completed candidate assessments.
- Number of applications submitted and reviewed.
- Recruiter engagement with candidate match reports.
- Job seeker engagement with matching recommendations.
- User feedback on match relevance and explanation quality.

Metrics and targets must be established using pilot data rather than arbitrary accuracy guarantees.

## 10. Outstanding Product Decisions

The following require explicit decisions before finalising the relevant specifications:

- Whether recruiters may discover candidates before they apply.
- The visibility and consent model for candidate profiles.
- Whether recruiters can register independently or require an organisation invitation.
- Whether organisations require manual verification before publishing vacancies.
- Whether job applications are managed entirely within HireFit.
- Whether recruiters can invite other recruiters into their organisation during MVP.
- Whether monetisation is introduced at launch or after initial validation.

## 11. Planning Principle

HireFit must be developed as one integrated platform with two equally important user experiences. Recruiter functionality must not be treated as an optional future extension of a job-seeker-only product.