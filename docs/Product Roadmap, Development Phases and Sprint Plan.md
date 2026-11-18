# HireFit
## Product Roadmap, Development Phases and Sprint Plan

| Document Information | Details |
|---|---|
| Document ID | HF-PLAN-001 |
| Version | 1.0 |
| Status | Initial Draft |
| Product | HireFit — AI-Powered CV & Job Matching Platform |
| Tagline | Find your fit. Make your move. |
| Jurisdiction | South Africa (initial market) |
| Date | 12 November 2026 |
| Product Scope | Dual-Sided MVP — Job Seekers and Recruiters |
| Document Owner | HireFit Product and Engineering |
| Review Cycle | At the end of each development phase or when scope changes materially |

---

# 1. Purpose

This document defines the product roadmap, development phases, sprint structure, delivery milestones and release strategy for HireFit.

It translates the approved product requirements, business rules, matching engine design, database design, API specification, architecture and security requirements into an actionable development plan.

The roadmap provides a structured approach to developing HireFit as a dual-sided recruitment and career-matching platform.

Both job seekers and recruiters/employers are primary users of the MVP. Their core workflows must be developed and tested together rather than treating recruiter functionality as a later enhancement.

The document will serve as the baseline for:

- Development planning and sprint execution.
- Feature prioritisation.
- Technical implementation sequencing.
- Quality assurance and security testing.
- Product demonstrations and milestone reviews.
- MVP release readiness.
- Future product expansion.

# 2. Product Vision

HireFit aims to improve the recruitment process by helping job seekers understand how their experience aligns with employment opportunities and helping recruiters evaluate applications using structured, explainable and evidence-based matching assessments.

The platform will provide a shared matching engine with two primary experiences.

### 2.1 Job Seeker Experience

Job seekers will be able to:

- Register and manage their accounts.
- Create and maintain professional profiles.
- Upload and manage CV versions.
- Extract and review information from uploaded CVs.
- Browse published vacancies.
- Submit applications using a selected CV version.
- Assess their suitability against job descriptions.
- Understand matching scores and supporting evidence.
- Identify missing or partially demonstrated requirements.
- Receive improvement recommendations.
- Track application and assessment history.
- Manage privacy, sharing and personal information.

### 2.2 Recruiter Experience

Recruiters and employer representatives will be able to:

- Register and manage their accounts.
- Create and manage employer organisations.
- Invite and manage organisation team members.
- Assign organisation-level roles and permissions.
- Create, edit, publish and close vacancies.
- Receive applications for published vacancies.
- Review authorised candidate profiles and submitted CV versions.
- Generate structured candidate-to-vacancy assessments.
- Review matching scores, evidence and identified gaps.
- Shortlist candidates and update application statuses.
- Add internal recruitment notes.
- View basic recruitment funnel metrics.

### 2.3 Product Differentiation

HireFit will distinguish itself through:

1. Evidence-based candidate-to-vacancy matching.
2. Explainable assessment results rather than unexplained numerical scores.
3. Project experience evaluation beyond employment duration alone.
4. Consistent matching logic for job seeker self-assessment and recruiter application review.
5. Candidate privacy and controlled recruiter access.
6. Human oversight of employment-related decisions.
7. A dual-sided experience connecting candidate preparation with employer recruitment workflows.

# 3. Product Development Principles

Development must follow these principles throughout the project.

| Principle | Requirement |
|---|---|
| Dual-sided delivery | Candidate and recruiter workflows are both MVP priorities. |
| Security by design | Authentication, authorisation and privacy are implemented from the beginning. |
| Privacy by design | Candidate information remains private by default. |
| API-first architecture | Frontend functionality communicates through versioned REST APIs. |
| Modular architecture | Backend modules remain logically separated within the Laravel modular monolith. |
| Evidence-based matching | Scores must be supported by identifiable candidate evidence. |
| Explainability | Matching results must explain strengths, gaps and limitations. |
| Human oversight | Matching assessments support decisions; they do not independently make final hiring decisions. |
| Test-driven quality | Critical business rules and security boundaries require automated tests. |
| Incremental delivery | Each sprint should produce demonstrable and testable functionality. |
| Documentation | Architecture, APIs, business rules and operational procedures must remain current. |

# 4. Technical Baseline

The following technologies form the planned MVP implementation baseline.

| Layer | Technology | Responsibility |
|---|---|---|
| Backend | Laravel 13 / PHP 8.5 | Business logic, APIs, authentication and application services |
| Frontend | React 19 / TypeScript | Candidate and recruiter interfaces |
| Build tooling | Vite | Frontend development and production builds |
| Database | PostgreSQL 18 | Application, organisation, recruitment and assessment data |
| Authentication | Laravel Sanctum | Stateful browser authentication and CSRF protection |
| API | REST `/api/v1` | Communication between frontend and backend |
| File storage | Private object storage | CVs, supporting documents and generated reports |
| Background processing | Laravel queues | CV processing, assessments and asynchronous tasks |
| AI integration | Provider-independent integration layer | CV extraction and controlled assessment explanations |
| Testing | PHPUnit/Pest, frontend testing tools and API testing | Automated quality assurance |
| Version control | Git | Source control and release history |
| Deployment | Containerised environments | Consistent development, staging and production deployment |

Technology versions and dependencies must be reviewed before production release. Changes to the approved architecture require documented technical justification.

# 5. MVP Scope

## 5.1 Included in the MVP

| Capability | Job Seeker | Recruiter |
|---|---|---|
| Account registration and login | Yes | Yes |
| Profile management | Yes | Limited professional/user profile |
| CV upload and management | Yes | No |
| CV extraction and review | Yes | Review authorised submitted CV |
| Vacancy browsing | Yes | Yes |
| Vacancy creation and management | No | Yes |
| Job description assessment | Yes | Yes, against applications |
| Matching score and explanations | Yes | Yes |
| Project experience evaluation | Yes | Yes |
| Application submission | Yes | Receive applications |
| Application withdrawal | Yes | View permitted status |
| Application review | View own applications | Yes |
| Shortlisting and status updates | View own status | Yes |
| Organisation and team management | No | Yes |
| Internal recruitment notes | No | Yes |
| Basic recruitment metrics | No | Yes |
| Privacy and account management | Yes | Yes |

## 5.2 Explicitly Excluded from the MVP

The following capabilities are not part of the initial release unless formally approved through scope change control:

- Full applicant tracking system (ATS) functionality.
- Interview scheduling and calendar integrations.
- Automated recruitment email campaigns.
- Payroll and HR administration.
- Job board syndication.
- Third-party recruitment system integrations.
- Automated hiring or rejection decisions.
- Automated candidate ranking across a public candidate marketplace.
- Recruiter global browsing of private candidate CVs.
- Public candidate directories.
- Complex recruitment pipeline configuration.
- Subscription billing and advanced payment processing.
- Native Android and iOS applications.
- Enterprise analytics and advanced reporting.
- Advanced psychometric or personality assessments.

These capabilities may be considered in future product phases.

# 6. Development Methodology

HireFit will use an iterative Agile development approach.

Development will be organised into manageable sprints with defined objectives, deliverables, dependencies and acceptance criteria.

## 6.1 Proposed Sprint Structure

| Activity | Proposed Timing | Description |
|---|---|---|
| Sprint Planning | Start of sprint | Confirm objectives, scope and tasks |
| Development | Throughout sprint | Implement approved features |
| Continuous Testing | Throughout sprint | Run automated and manual tests |
| Sprint Review | End of sprint | Demonstrate completed functionality |
| Sprint Retrospective | End of sprint | Review delivery performance and improvements |
| Backlog Refinement | During sprint | Prepare upcoming work |

**Planning assumption:** Two-week sprints are proposed for initial planning. Actual duration must be confirmed based on team capacity and delivery requirements.

## 6.2 Sprint Governance

Each sprint must have:

- A sprint objective.
- Prioritised backlog items.
- Defined deliverables.
- Acceptance criteria.
- Identified dependencies.
- Assigned responsibilities.
- Testing requirements.
- Documented completion status.

Work must not be marked complete solely because code has been written. It must satisfy the agreed acceptance criteria and quality requirements.

# 7. Product Roadmap

The roadmap is divided into five major development phases.

| Phase | Name | Primary Outcome |
|---|---|---|
| Phase 1 | Platform Foundation | Secure, deployable technical foundation |
| Phase 2 | Identity and User Workspaces | Candidate and recruiter account capabilities |
| Phase 3 | Recruitment and Candidate Workflows | CV management, vacancies and applications |
| Phase 4 | Matching and Assessment Engine | Shared matching and explainable assessments |
| Phase 5 | MVP Hardening and Release | Tested, secure and production-ready MVP |

Future product expansion follows the initial MVP release.

# 8. Phase 1 — Platform Foundation

**Objective:** Establish the technical infrastructure and core application architecture.

### 8.1 Deliverables

- Backend Laravel application.
- React frontend application.
- PostgreSQL database integration.
- Containerised development environment.
- Environment configuration and secrets management.
- REST API foundation.
- API versioning.
- Health-check endpoints.
- Logging and error-handling foundation.
- Automated backend and frontend test infrastructure.
- Initial CI pipeline.
- Development and staging deployment preparation.

### 8.2 Proposed Sprints

| Sprint | Focus | Deliverables |
|---|---|---|
| Sprint 1 | Repository and infrastructure | Repository structure, Docker configuration, PostgreSQL and environment setup |
| Sprint 2 | Backend foundation | Laravel structure, API conventions, health endpoints and backend testing |
| Sprint 3 | Frontend foundation | React application, routing, API client, shared layouts and frontend testing |
| Sprint 4 | Core platform services | Logging, error handling, queues, private storage abstraction and CI improvements |

### 8.3 Acceptance Criteria

- Backend and frontend applications start successfully.
- PostgreSQL connection is operational.
- API health endpoints return the expected responses.
- Environment-specific configuration is supported.
- Automated tests run consistently.
- No secrets are committed to source control.
- CI executes the required build and test checks.
- Development setup is documented.

**Milestone M1:** Technical foundation completed.

# 9. Phase 2 — Identity and User Workspaces

**Objective:** Establish secure user accounts and the separate candidate and recruiter experiences.

### 9.1 Deliverables

- Registration and login.
- Email verification.
- Password reset and account recovery.
- Secure stateful authentication using Sanctum.
- CSRF protection.
- Session management and logout.
- User profile management.
- Candidate profile.
- Organisation registration and management.
- Organisation membership.
- Organisation invitations.
- Organisation roles and permissions.
- Account security controls.
- Privacy notice presentation.
- Authorisation policies and tenant isolation.

### 9.2 Account and Organisation Model

A user may operate as both a job seeker and a recruiter.

Candidate and recruiter capabilities must therefore not be implemented as mutually exclusive account types.

Organisation roles:

- Owner.
- Administrator.
- Recruiter.
- Reviewer.

A user may belong to multiple organisations. Access to organisation resources must require an active membership and the appropriate permissions.

### 9.3 Proposed Sprints

| Sprint | Focus | Deliverables |
|---|---|---|
| Sprint 5 | Authentication | Registration, login, email verification, password recovery and logout |
| Sprint 6 | User profiles | Candidate profile and general user account management |
| Sprint 7 | Organisations | Organisation creation, membership and invitation workflows |
| Sprint 8 | Permissions and security | Organisation roles, policies, tenant isolation and access-control testing |

### 9.4 Acceptance Criteria

- Users can register and authenticate securely.
- Email verification is enforced where required.
- Password recovery uses secure, time-limited workflows.
- Browser authentication uses secure session cookies and CSRF protection.
- Candidate and recruiter capabilities can coexist on one user account.
- Organisation membership is checked server-side.
- Suspended or revoked memberships cannot access organisation resources.
- Users cannot access another organisation's protected resources by changing identifiers.
- Unauthorised access is denied by default.

**Milestone M2:** Secure identity and user workspaces completed.

# 10. Phase 3 — Recruitment and Candidate Workflows

**Objective:** Implement the core recruitment activities connecting candidates and employers.

### 10.1 Candidate Capabilities

- Upload CVs.
- Maintain multiple CV versions.
- View and manage uploaded documents.
- Review extracted CV information.
- Correct extraction errors.
- Browse published vacancies.
- View vacancy details.
- Submit applications.
- View submitted applications.
- Withdraw applications.
- Review application statuses.
- Manage sharing and privacy preferences.

### 10.2 Recruiter Capabilities

- Create vacancies.
- Edit vacancy details.
- Save draft vacancies.
- Publish vacancies.
- Close or archive vacancies.
- View applications for authorised vacancies.
- Review submitted CV versions.
- Access authorised candidate information.
- Update application statuses.
- Shortlist candidates.
- Add internal recruitment notes.
- View basic application statistics.

### 10.3 Application Integrity

Application submission must preserve:

- The candidate identity.
- The relevant organisation.
- The vacancy identity.
- The exact vacancy version.
- The exact CV version submitted.
- The submission timestamp.
- The applicable access authorisation.
- The relevant application status history.

Recruiters may only access application information within their organisation, vacancy and permission scope.

Candidate withdrawal must restrict future access according to the approved withdrawal policy, subject to applicable lawful retention obligations.

### 10.4 Proposed Sprints

| Sprint | Focus | Deliverables |
|---|---|---|
| Sprint 9 | CV management | Secure upload, private storage, versioning and file validation |
| Sprint 10 | CV extraction | Background processing, extraction results and candidate correction |
| Sprint 11 | Vacancy management | Recruiter vacancy creation, editing, publishing and closing |
| Sprint 12 | Vacancy discovery | Candidate vacancy browsing, search and vacancy detail views |
| Sprint 13 | Application workflows | Application submission, version snapshots, withdrawal and status tracking |
| Sprint 14 | Recruiter application workspace | Application review, authorised CV access, shortlisting and internal notes |

### 10.5 Acceptance Criteria

- Only supported file types and permitted file sizes are accepted.
- Uploaded CVs are stored privately.
- File content is validated and scanned before processing.
- Extracted CV information can be reviewed and corrected.
- Recruiters can manage vacancies only within authorised organisations.
- Candidates can browse published vacancies.
- Applications preserve the submitted CV and vacancy versions.
- Recruiters cannot access unrelated candidate CVs.
- Application access is restricted to authorised organisation members.
- Withdrawal and access restrictions are enforced.
- Application status changes are recorded.
- Internal notes are visible only to authorised organisation users.

**Milestone M3:** Core recruitment and candidate workflows completed.

# 11. Phase 4 — Matching and Assessment Engine

**Objective:** Implement the shared matching engine and its candidate-facing and recruiter-facing assessment experiences.

### 11.1 Assessment Contexts

HireFit will support two primary assessment contexts.

**Candidate self-assessment**

A job seeker evaluates their CV against a job description to understand suitability, strengths and improvement opportunities.

**Recruiter applicant assessment**

A recruiter evaluates an authorised application against its associated vacancy using the submitted CV version and vacancy version.

Both contexts must use the same approved matching rules and scoring methodology.

### 11.2 Matching Categories and Weights

| Category | Weight |
|---|---:|
| Technical Skills | 30% |
| Relevant Experience | 25% |
| Education | 15% |
| Responsibilities Alignment | 20% |
| Additional Criteria | 10% |
| **Total** | **100%** |

Relevant experience must evaluate project evidence as well as employment history.

Project evaluation must consider:

- Similarity to required project types.
- Number of directly evidenced projects.
- Related or transferable projects.
- Project complexity.
- Candidate contribution.
- Recency.
- Evidence quality.

Direct and related projects must be reported separately and must not be double-counted. Missing evidence must not automatically be interpreted as proof that experience does not exist.

Responsibilities alignment must focus on responsibilities the candidate has actually performed rather than duplicating the project experience assessment.

### 11.3 Assessment Outputs

Candidate-facing results:

- Overall matching score.
- Category-level scores.
- Matching strengths.
- Missing or partially evidenced requirements.
- Project experience analysis.
- Improvement recommendations.
- Assessment history.

Recruiter-facing results:

- Applicant-to-vacancy matching score.
- Category-level evidence.
- Requirement coverage.
- Supporting CV evidence.
- Project experience analysis.
- Identified gaps and limitations.
- Assessment history and version information.

Matching scores are decision-support indicators, not probabilities of employment or guarantees of candidate suitability.

### 11.4 AI Responsibilities

AI integration may support:

- CV information extraction.
- Job description requirement extraction.
- Evidence identification.
- Structured explanations.
- Candidate improvement recommendations.

Deterministic backend logic must calculate the approved scoring methodology.

AI must not invent qualifications, projects, responsibilities or employment history.

Assessment results must preserve their scoring methodology version and evidence provenance.

Recruiters must retain meaningful human oversight. The platform must not automatically make final hiring, rejection or selection decisions based solely on a score.

### 11.5 Proposed Sprints

| Sprint | Focus | Deliverables |
|---|---|---|
| Sprint 15 | Requirement extraction | Job description parsing and structured requirement confirmation |
| Sprint 16 | Evidence extraction | CV evidence mapping and project experience identification |
| Sprint 17 | Scoring engine | Deterministic weighted scoring and requirement coverage |
| Sprint 18 | Assessment explanations | Evidence-based explanations, strengths and gaps |
| Sprint 19 | Candidate assessment | Self-assessment interface, history and recommendations |
| Sprint 20 | Recruiter assessment | Application-based assessments and recruiter review interface |
| Sprint 21 | Matching validation | Accuracy testing, edge cases, fairness checks and scoring calibration |

### 11.6 Acceptance Criteria

- Both assessment contexts use the same approved scoring methodology.
- Category weights total 100%.
- Requirement importance is applied consistently.
- Fully matched, partially matched, not evidenced and not assessable outcomes are handled correctly.
- Not-assessable requirements are excluded from the relevant scoring calculation according to the approved matching rules.
- Requirement coverage is reported separately from the overall score.
- Project counts distinguish direct and related evidence.
- Evidence is traceable to its source.
- Assessment results identify the scoring version.
- Recruiter assessments use authorised application data.
- Clients cannot substitute arbitrary candidate, CV, vacancy or application identifiers to assess another person's information.
- AI-generated explanations cannot introduce unsupported facts.
- Sensitive personal information and protected characteristics are excluded from scoring.
- Recruiters retain meaningful human decision-making responsibility.

**Milestone M4:** Shared matching and assessment engine completed.

# 12. Phase 5 — MVP Hardening and Release

**Objective:** Stabilise the platform, validate security and privacy controls, and prepare the MVP for controlled production release.

### 12.1 Deliverables

- Full end-to-end testing.
- API integration testing.
- Frontend integration testing.
- Security testing.
- Organisation isolation testing.
- Privacy and data-rights workflow testing.
- File upload and malware handling validation.
- AI integration security testing.
- Performance testing.
- Accessibility and responsive UI testing.
- Backup and recovery procedures.
- Production monitoring.
- Incident response procedures.
- Deployment documentation.
- User guides.
- Production release checklist.

### 12.2 Proposed Sprints

| Sprint | Focus | Deliverables |
|---|---|---|
| Sprint 22 | Functional regression | End-to-end candidate and recruiter workflow validation |
| Sprint 23 | Security and privacy | Access-control, tenant isolation, file security and privacy testing |
| Sprint 24 | Performance and reliability | Load testing, queue reliability, database optimisation and recovery testing |
| Sprint 25 | Release preparation | Production configuration, monitoring, documentation and release candidate |
| Sprint 26 | MVP launch | Controlled production release, smoke testing and launch monitoring |

### 12.3 Acceptance Criteria

- All critical candidate and recruiter workflows pass end-to-end tests.
- No unresolved critical or high-severity security findings remain without formally approved remediation or risk acceptance.
- Organisation and application access boundaries are verified.
- Privacy and data-subject request workflows are operational.
- Backup and recovery procedures have been tested.
- Production secrets and configuration are secured.
- Monitoring and incident escalation are operational.
- User documentation is available.
- Release approval has been obtained.
- Post-release monitoring is active.

**Milestone M5:** HireFit MVP ready for controlled production launch.

# 13. Consolidated Sprint Plan

The following table provides the proposed high-level delivery sequence.

| Sprint | Primary Deliverable | Phase |
|---|---|---|
| 1 | Repository and infrastructure | Foundation |
| 2 | Backend foundation | Foundation |
| 3 | Frontend foundation | Foundation |
| 4 | Core platform services | Foundation |
| 5 | Authentication | Identity |
| 6 | User and candidate profiles | Identity |
| 7 | Organisations and memberships | Identity |
| 8 | Permissions and security | Identity |
| 9 | CV management | Workflows |
| 10 | CV extraction | Workflows |
| 11 | Vacancy management | Workflows |
| 12 | Vacancy discovery | Workflows |
| 13 | Applications | Workflows |
| 14 | Recruiter application workspace | Workflows |
| 15 | Job requirement extraction | Matching |
| 16 | CV evidence extraction | Matching |
| 17 | Deterministic scoring | Matching |
| 18 | Explanations and recommendations | Matching |
| 19 | Candidate assessments | Matching |
| 20 | Recruiter assessments | Matching |
| 21 | Matching validation | Matching |
| 22 | Functional regression | Release |
| 23 | Security and privacy validation | Release |
| 24 | Performance and reliability | Release |
| 25 | Release preparation | Release |
| 26 | Controlled MVP launch | Release |

**Planning note:** This is an initial 26-sprint planning baseline, not a fixed delivery commitment. Sprint scope, sequencing and duration may change after technical spikes, capacity assessment, risk reviews and backlog refinement. Security, testing and documentation are continuous activities, not work reserved exclusively for the final phase.

# 14. Cross-Cutting Engineering Workstreams

The following workstreams operate throughout all phases.

## 14.1 Security

- Authentication and session security.
- Authorisation and permission enforcement.
- Organisation and application isolation.
- Input validation and output encoding.
- Secure file processing.
- Rate limiting.
- Audit logging.
- Secret management.
- Dependency and vulnerability management.

## 14.2 Privacy and POPIA

- Privacy notices.
- Purpose limitation.
- Personal information minimisation.
- Candidate sharing controls.
- Retention and deletion workflows.
- Data-subject rights.
- Third-party processing governance.
- Cross-border transfer assessments.
- Incident notification procedures.

## 14.3 Quality Assurance

- Unit tests.
- Integration tests.
- API contract tests.
- Frontend component tests.
- End-to-end tests.
- Security tests.
- Regression tests.
- Matching-engine validation.
- Manual usability testing.

## 14.4 Documentation

- API documentation.
- Database documentation.
- Architecture decisions.
- Deployment procedures.
- Security procedures.
- User guides.
- Technical support documentation.
- Sprint reports and release notes.

# 15. Testing Strategy

Testing must be performed continuously throughout development.

| Test Type | Purpose |
|---|---|
| Unit Testing | Validate individual methods, services and business rules |
| Integration Testing | Validate interactions between application modules and external services |
| API Testing | Validate endpoints, responses, validation and authorisation |
| Frontend Testing | Validate components, forms, navigation and state |
| End-to-End Testing | Validate complete candidate and recruiter workflows |
| Security Testing | Identify authentication, authorisation and application vulnerabilities |
| Privacy Testing | Validate data access, sharing, retention and rights workflows |
| Matching Testing | Validate scoring accuracy, evidence mapping and repeatability |
| Performance Testing | Validate responsiveness and system behaviour under load |
| Regression Testing | Ensure new changes do not break approved functionality |
| User Acceptance Testing | Confirm that the platform satisfies business and user requirements |

## 15.1 Critical Security Test Scenarios

The following scenarios require explicit test coverage:

- Candidate attempting to access another candidate's CV.
- Recruiter attempting to access an unrelated application.
- Recruiter accessing an application belonging to another organisation.
- User switching between multiple organisations.
- Suspended organisation membership attempting access.
- Revoked sharing grant attempting access.
- Candidate withdrawing an application.
- Recruiter accessing an outdated or unauthorised document link.
- Forged organisation, vacancy, application or candidate identifiers.
- Unauthorised assessment creation.
- Replayed or duplicated application submissions.
- Malicious or malformed uploaded files.
- Prompt injection embedded in CVs or job descriptions.
- Exposure of sensitive information in logs or AI requests.
- Unauthorised access to internal recruiter notes.

# 16. MVP Release Strategy

HireFit will use a controlled release approach.

## 16.1 Environments

| Environment | Purpose |
|---|---|
| Development | Local feature development and initial testing |
| Testing/CI | Automated builds, tests and integration validation |
| Staging | Production-like validation and user acceptance testing |
| Production | Live platform used by authorised users |

Production data must not be copied into development or staging without an approved, privacy-protective process.

## 16.2 Deployment Requirements

Before production deployment:

- Environment configuration must be validated.
- Secrets must be stored securely.
- Database migrations must be reviewed.
- Backup procedures must be operational.
- HTTPS must be enforced.
- Secure cookie settings must be configured.
- Private file storage must be configured.
- Queue workers must be operational.
- Monitoring and error reporting must be enabled.
- Health checks must be available.
- Deployment and rollback procedures must be documented.

## 16.3 Release Approach

The initial release should be controlled rather than immediately scaled to a broad public audience.

Recommended sequence:

1. Internal technical validation.
2. Controlled user acceptance testing.
3. Limited pilot with selected job seekers and employer representatives.
4. Feedback collection and prioritised corrections.
5. MVP production launch.
6. Post-launch monitoring and improvement.

Pilot participation, user selection and any handling of real candidate information must follow approved privacy and security requirements.

# 17. Definition of Done

A feature or sprint deliverable may only be considered complete when the applicable conditions below are satisfied.

| Area | Completion Requirement |
|---|---|
| Requirements | Approved requirement and acceptance criteria are satisfied |
| Implementation | Code follows the approved architecture and conventions |
| Validation | Input validation and error handling are implemented |
| Security | Authentication and authorisation requirements are enforced |
| Privacy | Personal information is handled according to approved privacy requirements |
| Testing | Relevant automated tests pass |
| Code Quality | Code review and required quality checks are completed |
| Documentation | Relevant technical and user documentation is updated |
| Integration | Feature works with dependent modules |
| Demonstration | Completed functionality can be demonstrated |
| Version Control | Changes are committed and traceable |
| Approval | Product or technical acceptance is recorded where required |

Critical security and privacy requirements cannot be waived merely to complete a sprint.

# 18. Risk Management

| Risk ID | Risk | Impact | Mitigation |
|---|---|---|---|
| HF-RSK-001 | Unauthorised candidate information access | High | Private-by-default design, scoped authorisation and security testing |
| HF-RSK-002 | Incorrect matching results | High | Deterministic scoring, evidence validation and test datasets |
| HF-RSK-003 | AI-generated unsupported evidence | High | Evidence provenance, structured output validation and human review |
| HF-RSK-004 | POPIA non-compliance | High | Privacy governance, lawful-basis assessment and documented processing |
| HF-RSK-005 | Cross-organisation data leakage | High | Tenant isolation, server-side policies and penetration testing |
| HF-RSK-006 | Malicious uploaded documents | High | File validation, malware scanning and parser isolation |
| HF-RSK-007 | Third-party AI provider exposure | High | Provider due diligence, contractual safeguards and data minimisation |
| HF-RSK-008 | Scope expansion | Medium | MVP boundaries, backlog prioritisation and change control |
| HF-RSK-009 | Integration complexity | Medium | Modular architecture and early integration testing |
| HF-RSK-010 | Insufficient testing | High | Continuous testing and release gates |
| HF-RSK-011 | Poor user adoption | Medium | Usability testing, pilot feedback and iterative improvements |
| HF-RSK-012 | Infrastructure or service failure | High | Monitoring, backups, recovery procedures and deployment controls |
| HF-RSK-013 | Unclear legal responsibilities between HireFit and employers | High | Processing-activity mapping, agreements and privacy governance |
| HF-RSK-014 | Biased or misleading assessment outcomes | High | Exclusion of protected characteristics, fairness testing and human oversight |

Risk ratings must be reviewed as the product develops. Mitigations must have owners and tracked actions in the project risk register.

# 19. Project Governance and Change Control

Changes affecting approved requirements, architecture, security, privacy or matching rules must be reviewed before implementation.

## 19.1 Change Categories

| Category | Examples | Required Review |
|---|---|---|
| Minor | UI improvements, wording changes and non-breaking refinements | Product/technical review |
| Functional | New features or changed workflows | Product review and requirements impact assessment |
| Architectural | Database, infrastructure or integration changes | Technical architecture review |
| Security/Privacy | Access model, data processing or retention changes | Security and privacy review |
| Matching | Scoring weights, evidence rules or assessment logic | Product and matching-engine review |

## 19.2 Change Approval

A material change must document:

- Reason for the change.
- Affected requirements.
- Technical impact.
- Security and privacy impact.
- Database/API impact.
- Testing implications.
- Delivery and schedule impact.
- Approval decision.

Approved changes must be reflected in the relevant specifications and project backlog.

# 20. Success Metrics

The following metrics are proposed for measuring MVP delivery and early product performance.

| Category | Metric | Measurement Objective |
|---|---|---|
| Platform | Service availability | Measure platform uptime |
| Platform | API error rate | Monitor reliability |
| Performance | API response time | Evaluate responsiveness |
| Candidate | Profile completion rate | Measure candidate onboarding |
| Candidate | CV processing success rate | Evaluate extraction reliability |
| Candidate | Assessment completion rate | Measure use of self-assessment |
| Recruiter | Organisation onboarding completion | Measure employer activation |
| Recruiter | Published vacancy count | Measure recruiter adoption |
| Recruiter | Applications received | Measure recruitment activity |
| Recruiter | Application review activity | Measure use of recruiter workspace |
| Matching | Evidence extraction accuracy | Evaluate extraction quality |
| Matching | Scoring consistency | Validate repeatable scoring |
| Matching | Human correction rate | Identify assessment quality issues |
| Security | Unauthorised access incidents | Monitor access-control effectiveness |
| Privacy | Data-subject request completion | Monitor privacy operations |

Metrics must be defined with clear calculation methods and reporting periods before being used as formal performance targets.

Matching scores must not be treated as ground-truth hiring outcomes. Product success must not be measured by encouraging automated rejection or selection.

# 21. Future Product Roadmap

The following features are potential future enhancements and are not commitments for the MVP.

## Phase 6 — Product Expansion

Potential capabilities:

- Advanced recruiter analytics.
- More detailed recruitment funnel reporting.
- Additional organisation permissions.
- Enhanced candidate development recommendations.
- Advanced CV and portfolio management.
- Additional assessment formats.
- Improved vacancy recommendations.
- Candidate and recruiter notification preferences.

## Phase 7 — Integrations and Automation

Potential capabilities:

- Interview scheduling.
- Calendar integration.
- Recruitment communication automation.
- External job board integrations.
- HR and ATS integrations.
- Additional AI providers.
- Organisation-level workflow automation.

## Phase 8 — Platform Growth

Potential capabilities:

- Subscription plans and billing.
- Enterprise organisation features.
- Advanced reporting and benchmarking.
- Native mobile applications.
- Expanded geographic markets.
- Additional languages.
- Carefully governed candidate discoverability features.

Any future candidate marketplace or recruiter search functionality must undergo a separate privacy, security, product and legal assessment before approval.

# 22. Dependencies and Prerequisites

The roadmap depends on the following specifications and project decisions.

| Reference | Document | Dependency |
|---|---|---|
| HF-SRS-001 | Software Requirements Specification | Functional and non-functional requirements |
| HF-US-001 | User Stories and Acceptance Criteria | User workflows and acceptance tests |
| HF-BR-001 | Business Rules and Matching Engine Specification | Business logic and matching rules |
| HF-DB-001 | Database Design Specification | Data model and relationships |
| HF-ME-001 | Matching Engine Technical Design Specification | Assessment implementation |
| HF-API-001 | REST API Specification | API contracts and endpoint behaviour |
| HF-ARCH-001 | Architecture Specification | System structure and technical decisions |
| HF-SEC-001 | Security, Privacy and POPIA Compliance Specification | Security and privacy controls |

A change to one approved specification may affect other documents and must trigger an impact assessment.

# 23. Outstanding Planning Decisions

The following items require confirmation before the roadmap becomes a committed delivery baseline.

| ID | Decision | Current Position |
|---|---|---|
| HF-PLN-001 | Development team size and roles | Pending |
| HF-PLN-002 | Actual sprint duration | Two weeks proposed |
| HF-PLN-003 | Target MVP launch date | Pending |
| HF-PLN-004 | Development budget and hosting budget | Pending |
| HF-PLN-005 | Production cloud provider | Pending |
| HF-PLN-006 | AI provider and commercial arrangement | Pending |
| HF-PLN-007 | AI processing cost limits | Pending |
| HF-PLN-008 | Pilot employer organisations | Pending |
| HF-PLN-009 | Pilot job seeker participants | Pending |
| HF-PLN-010 | Production monitoring and error reporting provider | Pending |
| HF-PLN-011 | Final MVP file storage provider | Pending |
| HF-PLN-012 | Formal release approval authority | Pending |
| HF-PLN-013 | Final MVP success targets | Pending |
| HF-PLN-014 | Support and incident response ownership | Pending |

These decisions must not be assumed to have been approved merely because they appear in the proposed roadmap.

# 24. Approval and Sign-Off

This document establishes the initial proposed product roadmap and development plan for HireFit.

Approval confirms acceptance of the proposed planning baseline, not a guaranteed launch date or fixed delivery commitment.

| Role | Name | Approval Status | Date |
|---|---|---|---|
| Product Owner | Pending | Pending | Pending |
| Technical Lead | Pending | Pending | Pending |
| Security/Privacy Reviewer | Pending | Pending | Pending |
| Project Sponsor | Pending | Pending | Pending |

**Document Status:** Initial Draft — Awaiting Review and Approval.

**End of Document**