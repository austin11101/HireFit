# HireFit — System Architecture and Infrastructure Design

| Document Information | Details |
|---|---|
| Document ID | HF-ARCH-001 |
| Version | 2.3 |
| Status | Requirements-Aligned Architecture Working Draft — Phase 7B TL Follow-up Approved; Later Amendment Review, Security/Privacy and QA Pending; Not Implementation Approved |
| Authoritative Requirements | HF-SRS-001 v2.1 and HF-US-001 v2.2, Product Owner approved 18 November 2026 |
| Product | HireFit — AI-Powered CV and Job Matching Platform |
| Architecture Style | Modular Monolith with Asynchronous Processing |
| Backend | Laravel 13 / PHP 8.5 |
| Frontend | React 19 / TypeScript / Vite |
| Database | PostgreSQL 18 |
| Authentication | Laravel Sanctum |
| Infrastructure | Docker Compose |
| API | REST `/api/v1` |
| Revision Date | 18 November 2026 |

---

# 1. Purpose

This document defines the technical architecture and infrastructure baseline for HireFit.

HireFit is an AI-powered CV and job matching platform serving two primary user groups:

1. **Job seekers** — individuals who create profiles, upload CVs, assess their suitability for vacancies, receive improvement recommendations, and apply for opportunities.
2. **Recruiters and employers** — individuals and organisations that create and manage vacancies, receive applications, review candidate evidence, and use matching assessments to support recruitment decisions.

Both user groups are first-class participants in the MVP. The architecture must support their workflows without creating separate, disconnected matching systems.

This document establishes:

- Overall application architecture.
- Backend and frontend boundaries.
- Backend module organisation.
- Job-seeker and recruiter application workflows.
- Organisation and team management.
- Multi-tenant data isolation.
- Database and storage architecture.
- CV, vacancy and application version management.
- AI and matching-engine integration.
- Background job processing.
- Authentication and authorisation architecture.
- Development, testing and production environments.
- Deployment and monitoring strategy.
- Scalability and future expansion.

The architecture will use a modular monolith with separate frontend and backend applications. It must support both user groups without introducing unnecessary microservice complexity.

# 2. Architecture Objectives

The architecture must:

1. Support reliable CV, profile and vacancy processing.
2. Provide explainable and evidence-based matching results.
3. Support candidate self-assessments and recruiter applicant assessments through a shared matching engine.
4. Keep scoring calculations deterministic, reproducible and auditable.
5. Support organisation workspaces and authorised recruiter team membership.
6. Enforce organisation-level tenant isolation.
7. Protect confidential CVs, candidate information and recruitment records.
8. Restrict recruiter access to candidate information according to application relationships and documented authorisation.
9. Support vacancy creation, publication, applications and application review.
10. Allow AI providers to be replaced without rewriting business logic.
11. Support asynchronous document processing and AI operations.
12. Maintain clear separation between frontend, backend and infrastructure.
13. Support automated testing and CI/CD.
14. Provide meaningful human oversight of recruitment decisions.
15. Support privacy, security and applicable South African data-protection requirements.
16. Allow individual infrastructure components to scale as demand increases.

# 3. High-Level Architecture

HireFit will use a modular monolithic backend with a separate React frontend.

The backend remains the central authority for:

- Authentication and authorisation.
- Candidate and user profile management.
- Organisation and membership management.
- Vacancy and application management.
- CV and document processing.
- Matching and scoring.
- Assessment orchestration.
- Privacy and audit operations.
- Data persistence.

The frontend communicates with the backend through a versioned REST API.

The same matching engine serves two assessment contexts:

- `candidate_self_assessment`
- `recruiter_applicant_assessment`

The assessment context determines which resources may be accessed, which workflow is being performed and which result presentation is appropriate. It does not create separate scoring implementations.

## 3.1 Logical Architecture

```text
                         HIRE­FIT PLATFORM

                  ┌──────────────────────────────┐
                  │          USERS               │
                  │                              │
                  │ Job Seekers                  │
                  │ Recruiters                   │
                  │ Organisation Administrators  │
                  │ Platform Administrators      │
                  └──────────────┬───────────────┘
                                 |
                                 v
                  ┌──────────────────────────────┐
                  │       REACT FRONTEND         │
                  │     React 19 + TypeScript    │
                  │             Vite             │
                  │                              │
                  │ Candidate Workspace          │
                  │ Recruiter Workspace          │
                  │ Organisation Workspace       │
                  │ Public Vacancy Experience    │
                  └──────────────┬───────────────┘
                                 | HTTPS / JSON
                                 v
                  ┌──────────────────────────────┐
                  │        LARAVEL API           │
                  │        PHP 8.5               │
                  │        Laravel 13            │
                  │        /api/v1               │
                  └──────────────┬───────────────┘
                                 |
          ┌──────────────────────┼──────────────────────┐
          |                      |                      |
          v                      v                      v
 ┌─────────────────┐   ┌──────────────────┐   ┌──────────────────┐
 │ IDENTITY &      │   │ CANDIDATE &      │   │ ORGANISATION &   │
 │ PROFILES        │   │ CV MANAGEMENT    │   │ RECRUITMENT      │
 └─────────────────┘   └──────────────────┘   └──────────────────┘
          |                      |                      |
          └──────────────────────┼──────────────────────┘
                                 |
                    ┌────────────┴─────────────┐
                    |                          |
                    v                          v
          ┌──────────────────┐       ┌──────────────────┐
          │ MATCHING &       │       │ APPLICATION &    │
          │ ASSESSMENTS      │       │ VACANCY REVIEW   │
          └──────────────────┘       └──────────────────┘
                    |                          |
                    └────────────┬─────────────┘
                                 |
                    ┌────────────┴─────────────┐
                    |                          |
                    v                          v
          ┌──────────────────┐       ┌──────────────────┐
          │ POSTGRESQL 18    │       │ PRIVATE STORAGE  │
          │ Application DB   │       │ CVs / Documents  │
          │                  │       │ Generated Reports│
          └──────────────────┘       └──────────────────┘

                     ASYNCHRONOUS PROCESSING

                  ┌──────────────────────────────┐
                  │          REDIS               │
                  │       Queue / Cache          │
                  └──────────────┬───────────────┘
                                 |
                                 v
                  ┌──────────────────────────────┐
                  │      LARAVEL WORKERS         │
                  │                              │
                  │ Document Processing          │
                  │ AI Extraction                │
                  │ Matching / Scoring           │
                  │ Report Generation            │
                  │ Notifications                │
                  └──────────────┬───────────────┘
                                 |
                                 v
                  ┌──────────────────────────────┐
                  │        AI PROVIDER           │
                  │   LLM / Embedding Service    │
                  └──────────────────────────────┘
```

The diagram represents logical application boundaries. It does not require each module to run as a separate service.

# 4. Architecture Style

## 4.1 Modular Monolith

HireFit will initially use a modular monolithic backend.

A modular monolith means:

- One Laravel application.
- One primary API deployment unit.
- Clearly separated business modules.
- Shared database with controlled module ownership.
- Internal module interfaces.
- Background workers running the same application code.
- Centralised authentication, authorisation and security enforcement.

This approach provides simpler deployment and development than microservices while preserving the option to extract independent services later.

## 4.2 Why Not Microservices Initially?

Microservices introduce additional operational requirements:

- Distributed communication.
- Service discovery.
- More deployment pipelines.
- Distributed tracing.
- Network failure handling.
- Data consistency challenges.
- Increased infrastructure costs.

These are not justified for the initial MVP.

Potential future extraction candidates include document processing, AI orchestration and high-volume assessment processing.

## 4.3 Multi-User and Multi-Organisation Architecture

The platform must support users who participate in more than one capacity.

A user may:

- Use HireFit as a job seeker.
- Belong to one or more employer organisations.
- Hold different permissions within different organisations.
- Perform candidate and recruiter activities using the same account.

Candidate and recruiter capabilities must therefore not be implemented as mutually exclusive account types.

Organisation access must be established through active organisation membership and authorised permissions. A user's membership in one organisation must not grant access to another organisation's resources.

# 5. Technology Stack

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | React 19 | User interface |
| Language | TypeScript | Frontend type safety |
| Build tool | Vite | Frontend development and build |
| Backend | Laravel 13 | Application logic and REST API |
| Runtime | PHP 8.5 | Backend execution |
| Database | PostgreSQL 18 | Persistent application data |
| Authentication | Laravel Sanctum | Session authentication |
| Queue | Redis | Background job queues |
| Cache | Redis | Cache and temporary data |
| Document processing | PDF/DOCX parsers | Text extraction |
| AI integration | Provider abstraction | LLM and embedding access |
| Testing | Pest / Vitest | Automated testing |
| Containers | Docker | Environment consistency |
| Orchestration | Docker Compose | Local development |
| Version control | Git | Source control |
| CI/CD | GitHub Actions or GitLab CI | Automated delivery |

The final document-processing libraries and AI provider must be selected through technical evaluation before implementation.

# 6. Repository Architecture

Proposed repository:

`C:\Development\hirefit`

Recommended structure:

```text
hirefit/
│
├── backend/
│   ├── app/
│   │   ├── Modules/
│   │   │   ├── Identity/
│   │   │   ├── Profiles/
│   │   │   ├── Candidates/
│   │   │   ├── CVs/
│   │   │   ├── Organisations/
│   │   │   ├── Memberships/
│   │   │   ├── Vacancies/
│   │   │   ├── Applications/
│   │   │   ├── Jobs/
│   │   │   ├── Matching/
│   │   │   ├── Assessments/
│   │   │   ├── Recommendations/
│   │   │   ├── Reports/
│   │   │   ├── Privacy/
│   │   │   ├── Notifications/
│   │   │   └── Administration/
│   │   │
│   │   ├── Shared/
│   │   ├── Http/
│   │   ├── Models/
│   │   ├── Providers/
│   │   └── Jobs/
│   │
│   ├── bootstrap/
│   ├── config/
│   ├── database/
│   │   ├── migrations/
│   │   ├── seeders/
│   │   └── factories/
│   │
│   ├── routes/
│   ├── tests/
│   │   ├── Feature/
│   │   └── Unit/
│   │
│   └── composer.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── candidate/
│   │   │   ├── profile/
│   │   │   ├── cvs/
│   │   │   ├── vacancies/
│   │   │   ├── applications/
│   │   │   ├── assessments/
│   │   │   ├── recommendations/
│   │   │   ├── organisations/
│   │   │   ├── memberships/
│   │   │   ├── recruiter/
│   │   │   ├── reports/
│   │   │   └── privacy/
│   │   │
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── services/
│   │   ├── types/
│   │   └── utils/
│   │
│   ├── tests/
│   ├── package.json
│   └── vite.config.ts
│
├── infrastructure/
│   ├── docker/
│   ├── nginx/
│   └── scripts/
│
├── docs/
│   ├── architecture/
│   ├── api/
│   ├── database/
│   ├── requirements/
│   ├── matching-engine/
│   ├── security/
│   ├── testing/
│   └── deployment/
│
├── .github/
│   └── workflows/
│
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

This is a proposed logical structure. Laravel framework conventions should be retained where possible rather than introducing unnecessary custom framework structure.

# 7. Backend Architecture

## 7.1 Backend Responsibilities

The backend owns:

- Authentication and authorisation.
- User and candidate profile management.
- CV document management and versioning.
- CV extraction and verification.
- Organisation and membership management.
- Organisation permissions and invitations.
- Vacancy creation, management and publication.
- Job description management and versioning.
- Application submission and lifecycle management.
- Candidate application access authorisation.
- Requirement extraction and normalisation.
- Skills and experience matching.
- Project similarity analysis.
- Education matching.
- Deterministic scoring.
- AI explanation generation.
- Recommendation generation.
- Recruiter application review.
- Assessment history and reporting.
- Privacy and audit operations.

The frontend must never independently calculate or override official assessment scores.

## 7.2 Backend Module Responsibilities

| Module | Responsibilities |
|---|---|
| Identity | Registration, login, sessions, verification and account status |
| Profiles | User profile and preferences |
| Candidates | Skills, work experience, education and projects |
| CVs | Uploads, versions, extraction and authorised document access |
| Organisations | Organisation profiles and workspace management |
| Memberships | Invitations, membership lifecycle, roles and permissions |
| Vacancies | Vacancy creation, editing, publication and versioning |
| Applications | Application submission, withdrawal and status lifecycle |
| Jobs | Candidate-owned job descriptions and extracted requirements |
| Matching | Requirement matching and project comparison |
| Assessments | Assessment orchestration, context and lifecycle |
| Recommendations | Improvement recommendations |
| Reports | Assessment and application-related report generation |
| Privacy | Data export, access and deletion requests |
| Notifications | Email and application-related notifications |
| Administration | Platform configuration and authorised operations |

Each module should have clearly defined responsibilities and avoid direct dependence on unrelated module internals.

## 7.3 Application Layers

Each major backend module should separate:

1. Controllers — HTTP request handling.
2. Requests — validation.
3. Services or use cases — application workflows.
4. Domain logic — business rules and calculations.
5. Repositories or query objects — complex data access where justified.
6. Resources or DTOs — API response mapping.
7. Jobs — asynchronous work.
8. Events and listeners — decoupled internal reactions.
9. Policies and permissions — resource-level access enforcement where appropriate.

Do not introduce repository abstractions for every Eloquent model without a concrete benefit.

## 7.4 Organisation and Tenant Isolation

Organisation-owned resources must be isolated by organisation context.

The backend must:

- Resolve the organisation from an authenticated and authorised membership context.
- Verify that the membership is active.
- Verify that the member has the required role and permission.
- Scope organisation-owned queries to the authorised organisation.
- Enforce vacancy and application access restrictions.
- Prevent access to another organisation's resources through manipulated identifiers.
- Apply the same checks to background jobs and file operations.

Client-supplied `organisation_id`, `vacancy_id`, `application_id` or similar identifiers must never be treated as proof of authorisation.

Where practical, relational constraints should reinforce tenant ownership and resource relationships. Application policies must still enforce access at the backend level.

# 8. Frontend Architecture

## 8.1 Frontend Responsibilities

The React application provides two primary workspaces and shared public functionality.

**Candidate workspace:**

- Registration and login.
- Candidate onboarding.
- Candidate dashboard.
- Profile and preference management.
- CV upload and management.
- Extracted CV review and correction.
- Vacancy browsing.
- Job description submission.
- Requirement review and correction.
- Assessment creation and progress.
- Matching results and project evidence comparison.
- Improvement recommendations.
- Assessment history.
- Application submission and withdrawal.
- Application status tracking.
- Report downloads.
- Account and privacy settings.

**Recruiter and organisation workspace:**

- Recruiter registration and login.
- Organisation creation or joining.
- Organisation profile management.
- Team invitations and membership management.
- Role and permission management.
- Recruiter dashboard.
- Vacancy creation and editing.
- Vacancy publication and closure.
- Vacancy version history.
- Application listing and filtering within authorised vacancies.
- Candidate application review.
- Authorised CV and candidate evidence access.
- Applicant matching assessments.
- Assessment explanations and evidence review.
- Application status updates.
- Internal recruitment notes.
- Basic recruitment funnel metrics.

**Shared public functionality:**

- Public landing pages.
- Public vacancy browsing where enabled.
- Account registration and verification.
- Public authentication entry points.
- General platform information.

## 8.2 Frontend Design Principles

- Feature-based organisation.
- TypeScript strict mode.
- Reusable components.
- Centralised API client.
- Centralised error handling.
- Protected application routes.
- Workspace-aware navigation.
- Accessible user interface.
- Responsive layouts.
- Loading, empty, success and failure states.
- No sensitive authentication tokens in local storage.
- No frontend-only authorisation assumptions.
- No direct access to private document storage without backend authorisation.

The frontend should consume API response contracts rather than reproduce backend business logic.

## 8.3 State Management

Use React state and context for simple local and shared UI state.

Introduce a dedicated server-state library if caching, invalidation, retries and asynchronous API state become sufficiently complex.

Avoid adding state-management dependencies without a clear requirement.

## 8.4 Workspace Context

A user may have access to candidate functionality and multiple recruiter organisations.

The frontend must provide an understandable way to select or switch between authorised workspaces.

Workspace selection is a user-interface context, not an authorisation mechanism. The backend must independently verify every request.

# 9. Database Architecture

PostgreSQL 18 will serve as the primary persistent data store.

The MVP will use a shared database and shared-schema multi-tenant architecture.

## 9.1 Data Domains

The database will contain:

- Identity and account data.
- User profiles and preferences.
- Candidate profiles.
- CV documents and versions.
- Candidate skills.
- Work experience.
- Education.
- Project experience and evidence.
- Organisations.
- Organisation memberships.
- Invitations and permission assignments.
- Vacancies and vacancy versions.
- Vacancy requirements.
- Candidate-owned job descriptions and versions.
- Applications and application status history.
- Candidate document-sharing authorisations.
- Matching configurations.
- Assessments and results.
- Requirement evidence.
- Project matching results.
- Recommendations.
- AI processing metadata.
- Recruiter internal notes.
- Audit events.
- Notifications.
- Privacy requests.

## 9.2 Database Rules

- Use UUID primary keys.
- Use foreign-key constraints.
- Use database transactions for critical workflows.
- Store timestamps consistently using timezone-aware fields.
- Use JSONB only for genuinely flexible structures.
- Index frequently queried fields.
- Enforce ownership through backend policies and appropriate relational constraints.
- Preserve assessment input versions.
- Preserve submitted application references to the exact vacancy version and, when provided, the exact CV version. Under PO-PACK-02, CV is optional at submission but required, supplied and validated before recruiter assessment; exact assessment version provenance is retained. Technical enforcement remains subject to Technical Lead validation.
- Never update completed assessment results in place.
- Maintain organisation membership and resource relationships.
- Prevent cross-organisation access through query scoping and authorisation.
- Preserve relevant audit history for sensitive operations.

## 9.3 Assessment Reproducibility

Every assessment must reference:

- The exact CV version.
- The exact job description or vacancy version.
- The scoring configuration version.
- The matching-engine version.
- Relevant AI model/provider metadata.
- The assessment context.
- The relevant application and organisation references when applicable.

This allows HireFit to explain how a result was produced and investigate changes between assessment runs.

## 9.4 Application Version Integrity

When a candidate submits an application, the application must retain references to:

- The candidate.
- The target vacancy.
- The vacancy version at submission.
- The CV version submitted.
- The submission timestamp.
- The applicable sharing authorisation.
- The application status history.

Subsequent edits to a candidate's CV or an employer's vacancy must not silently change the historical application inputs.

## 9.5 Multi-Tenant Data Model

Organisation-owned resources must be associated with an organisation identifier.

Organisation membership must be represented independently of the user account so that one user can belong to multiple organisations.

The architecture must support:

- Unique organisation membership relationships.
- Active, suspended and removed membership states.
- Organisation-specific roles and permissions.
- Organisation-scoped vacancy ownership.
- Vacancy-scoped applications.
- Application-scoped candidate information access.

A user's membership in an organisation must not automatically grant access to every candidate profile or CV on the platform.

# 10. Document Storage Architecture

CVs, generated reports and other confidential documents must be stored outside public web-accessible directories.

## 10.1 Development

Use a private Docker volume or local private storage directory.

## 10.2 Production

Use private object storage compatible with S3 APIs or an equivalent managed storage service.

## 10.3 Storage Rules

- Generate server-controlled storage keys.
- Never use user filenames as storage paths.
- Validate actual file content.
- Restrict file types to approved formats.
- Apply configurable size limits.
- Scan uploads for malware where supported.
- Prevent public access.
- Authorise every download.
- Use short-lived signed download URLs where appropriate.
- Apply retention and deletion policies.
- Record sensitive document access events.
- Prevent one organisation from accessing another organisation's application documents.
- Avoid placing CV contents or private document URLs in application logs.

## 10.4 Candidate Document Access

Candidate CVs must remain private by default.

A recruiter may access candidate documents only when an authorised relationship exists, such as:

- The candidate submitted an application to a vacancy belonging to the recruiter's organisation.
- The candidate explicitly granted an appropriate, purpose-limited sharing authorisation.

The system must validate the recruiter's active organisation membership and access to the relevant vacancy or sharing grant before returning document access.

Application submission must not be interpreted as blanket permission for unrelated recruitment purposes or unrestricted future access.

Withdrawal of an application or revocation of sharing must restrict future access according to the applicable policy and legal obligations. Records that must be retained lawfully may remain stored under restricted access and documented retention rules.

# 11. AI and Matching Architecture

## 11.1 AI Integration Boundary

The AI integration must be provider-independent.

The application should communicate through internal interfaces rather than directly coupling business logic to a particular AI provider.

Proposed logical interfaces:

```text
AIProviderInterface
    ├── extractStructuredData()
    ├── analyseText()
    ├── generateExplanation()
    └── generateEmbedding()

DocumentProcessorInterface
    ├── extractPdfText()
    └── extractDocxText()

MatchingEngineInterface
    ├── matchSkills()
    ├── matchExperience()
    ├── matchProjects()
    ├── matchEducation()
    └── matchResponsibilities()
```

These are conceptual interfaces. Their exact method signatures will be established during implementation.

## 11.2 Shared Matching Engine

The same matching engine must support:

- Candidate self-assessment against a supplied job description.
- Recruiter assessment of an applicant against an authorised vacancy.

The assessment context determines the authorised inputs and output audience.

The engine must not create separate or inconsistent scoring logic for recruiters and candidates.

## 11.3 Matching Responsibilities

The matching engine will combine:

- Exact matching.
- Normalised taxonomy matching.
- Semantic similarity.
- Project classification.
- Evidence verification.
- Deterministic scoring.

The LLM may extract, interpret, classify and explain evidence.

The backend remains responsible for validating evidence and calculating the official score.

The approved scoring categories are:

| Category | Weight |
|---|---:|
| Technical skills | 30% |
| Relevant experience | 25% |
| Education | 15% |
| Responsibilities alignment | 20% |
| Additional criteria | 10% |

Project experience contributes to relevant experience. Responsibilities alignment remains focused on the responsibilities evidenced by the candidate's work.

The engine must preserve distinctions between direct and related project experience, avoid duplicate project counting and explain missing evidence without treating it as proof that the candidate lacks experience.

## 11.4 Assessment Contexts

**Candidate self-assessment**

The candidate supplies or selects their CV and job description. The system processes the authorised inputs and returns a candidate-facing assessment.

**Recruiter applicant assessment**

The recruiter selects an application within an authorised organisation and vacancy context. The backend derives the candidate, submitted CV version and vacancy version from that application.

The recruiter must not be able to substitute arbitrary candidate IDs, CV IDs or vacancy IDs to assess unrelated candidates.

## 11.5 AI Safety

The system must:

- Treat uploaded documents as untrusted data.
- Ignore instructions embedded in CVs or job descriptions.
- Avoid exposing prompts or secrets.
- Validate structured AI outputs.
- Track provider and model versions.
- Record confidence and processing metadata.
- Avoid protected-characteristic scoring.
- Avoid fabricating candidate experience.
- Support controlled retries and provider failures.
- Minimise personal information sent to AI providers.
- Avoid sending unnecessary special personal information or criminal-behaviour information to AI services.
- Separate extraction and explanation from deterministic scoring.
- Preserve sufficient metadata to investigate assessment outcomes.

## 11.6 Human Oversight

Matching scores are decision-support information, not hiring probabilities or automated hiring decisions.

The architecture must support meaningful human review of recruiter assessments and must not make final recruitment decisions solely through automated matching.

Recruiters must be able to inspect the evidence and explanations supporting an assessment before making recruitment decisions.

# 12. Asynchronous Processing Architecture

Redis will initially provide queue and cache infrastructure.

Laravel workers will process expensive operations outside normal HTTP requests.

## 12.1 Queue Categories

| Queue | Responsibility |
|---|---|
| `documents` | CV and job text extraction |
| `ai-processing` | Structured extraction and AI analysis |
| `matching` | Requirement and project matching |
| `reports` | Report generation |
| `notifications` | Email and user notifications |
| `recruitment` | Application-related asynchronous workflows |

Queue prioritisation and worker allocation will be configurable.

## 12.2 Processing Flow — CV Upload

```text
Candidate submits CV
        |
        v
API validates upload and ownership
        |
        v
Private storage
        |
        v
Document processing job
        |
        v
Text extraction
        |
        v
AI structured extraction
        |
        v
Evidence validation
        |
        v
Save extracted information
        |
        v
Notify candidate of completion
```

## 12.3 Processing Flow — Candidate Self-Assessment

```text
Candidate selects CV and job description
        |
        v
API verifies candidate ownership
        |
        v
Assessment record created
        |
        v
Queue matching workflow
        |
        v
Extract and normalise requirements
        |
        v
Match candidate evidence
        |
        v
Calculate deterministic score
        |
        v
Generate explanations and recommendations
        |
        v
Persist assessment result
        |
        v
Notify candidate
```

## 12.4 Processing Flow — Recruiter Applicant Assessment

```text
Recruiter selects application
        |
        v
API verifies organisation membership
and vacancy/application permissions
        |
        v
Backend derives candidate, CV version
and vacancy version from application
        |
        v
Create recruiter assessment
        |
        v
Queue matching workflow
        |
        v
Match authorised candidate evidence
against the preserved vacancy version
        |
        v
Calculate deterministic score
        |
        v
Generate evidence explanations
        |
        v
Persist assessment result
        |
        v
Make result available to authorised
recruiter workspace users
```

## 12.5 Reliability

The system must support:

- Retry policies.
- Backoff strategies.
- Job timeouts.
- Failed-job tracking.
- Duplicate processing protection.
- Idempotent operations.
- Safe recovery from partial failures.
- Organisation and application authorisation checks in background jobs.
- Version integrity during asynchronous processing.
- Prevention of duplicate application submissions and assessment creation where idempotency is required.

# 13. Initial Docker Infrastructure

The development environment should use Docker Compose.

Proposed services:

| Service | Purpose |
|---|---|
| `backend` | Laravel API |
| `frontend` | React development server |
| `postgres` | PostgreSQL database |
| `redis` | Cache and queue broker |
| `worker` | Laravel background worker |
| `scheduler` | Laravel scheduled tasks |
| `nginx` | Optional local reverse proxy |

The final service definitions and port mappings will be established in the infrastructure implementation.

Persistent volumes must protect database and development data across container restarts.

Secrets must be provided through environment configuration and never committed to Git.

The MVP does not require separate application deployments for candidates and recruiters. Both workspaces will use the same backend and frontend applications, with access determined by authenticated identity, organisation membership and permissions.

# 14. Development Environment

The initial development baseline:

- Windows 11.
- Docker Desktop.
- Docker Compose.
- Git.
- Visual Studio Code or another compatible IDE.
- Laravel 13 / PHP 8.5 container.
- Node.js LTS container or compatible local runtime.
- PostgreSQL 18.
- Redis.

The project should not require developers to install PHP, Composer or PostgreSQL globally if Docker provides the required development environment.

All developers should be able to clone the repository and follow documented commands to initialise the environment.

# 15. Testing Architecture

## 15.1 Backend

Use Pest for:

- Unit tests.
- Feature tests.
- API tests.
- Authentication tests.
- Authorisation tests.
- Organisation isolation tests.
- Membership and permission tests.
- Vacancy management tests.
- Application lifecycle tests.
- Candidate document access tests.
- Matching-engine tests.
- Scoring tests.
- Database integration tests.
- Privacy and audit tests.

## 15.2 Frontend

Use Vitest and an appropriate React testing library for:

- Component tests.
- Form validation.
- API integration behaviour.
- Authentication states.
- Candidate workspace navigation.
- Recruiter workspace navigation.
- Organisation switching.
- Vacancy management screens.
- Application review screens.
- Assessment result rendering.
- Error and loading states.

## 15.3 Integration and End-to-End Testing

Introduce browser-based end-to-end testing for critical user journeys.

Initial candidate journeys:

1. Register and verify an account.
2. Create a candidate profile.
3. Upload a CV.
4. Review extracted information.
5. Browse a vacancy.
6. Submit an application.
7. Track application status.
8. Create a self-assessment.
9. View matching results.
10. Download an authorised report.

Initial recruiter journeys:

1. Register or sign in.
2. Join an organisation through an approved creation, invitation or membership-request path. Independent creation and initial ownership remain open under PO-PACK-07; this journey does not assume that the creator becomes owner.
3. Verify organisation membership and permissions.
4. Create a vacancy.
5. Review and publish the vacancy.
6. View applications for an authorised vacancy.
7. Open an application.
8. When the application includes a CV, access it through the authorised application relationship.
9. Run a recruiter applicant assessment.
10. Review matching evidence and explanations.
11. Update application status.
12. Add an authorised internal note.

## 15.4 Isolation and Security Testing

Tests must verify that:

- A user cannot access another user's private CV.
- A recruiter cannot browse all candidate CVs by default.
- An organisation member cannot access another organisation's vacancies or applications.
- Removing or suspending membership restricts access.
- A recruiter cannot access applications for vacancies outside their permissions.
- A client cannot substitute another candidate's CV or application identifier.
- Application withdrawal and sharing revocation restrict future access according to policy.
- Background jobs enforce the same access and ownership rules as HTTP requests.
- Audit events are generated for sensitive access and changes.

## 15.5 AI Evaluation

AI outputs must be tested against a controlled evaluation dataset.

Test cases should cover:

- Correct extraction.
- Incorrect extraction.
- Missing information.
- Ambiguous requirements.
- Direct and transferable projects.
- Duplicate projects.
- Incorrect dates.
- Prompt injection.
- Low-confidence evidence.
- Provider failures.
- Sensitive information in documents.
- Recruiter assessment evidence boundaries.

AI output quality must be measured separately from deterministic scoring correctness.

# 16. Security Architecture

Security must be applied across all layers.

## 16.1 Authentication

- Laravel Sanctum.
- Secure session cookies.
- CSRF protection.
- Email verification.
- Password reset.
- Account status checks.
- Session lifecycle and revocation.
- Appropriate protection against brute-force and credential attacks.

Browser authentication must use the approved Sanctum stateful session approach. Long-lived authentication tokens must not be stored in browser local storage.

## 16.2 Authorisation

- Policy-based access control.
- Resource ownership verification.
- Organisation membership validation.
- Organisation-specific roles and permissions.
- Vacancy and application access checks.
- Candidate document-sharing authorisation.
- Administrative permission checks.
- Deny-by-default behaviour.
- Backend enforcement independent of frontend route visibility.

The architecture must not rely on account-level role labels alone. Access must consider the resource, organisation, membership state, assigned permission and relevant application or sharing relationship.

## 16.3 Organisation Security

Organisation-owned operations must be scoped to the authenticated organisation context.

The backend must enforce:

- Active membership.
- Permission to perform the requested operation.
- Access to the relevant vacancy or application.
- Separation between organisations.
- Revocation of access when membership is suspended or removed.
- Audit records for membership and permission changes.

## 16.4 Candidate Privacy

Candidate profiles and CVs must be private by default.

Recruiters must not have unrestricted candidate search or CV browsing capabilities in the MVP.

Candidate information must be exposed only for an authorised recruitment purpose, such as a submitted application or an explicit, purpose-limited sharing arrangement.

## 16.5 Data Protection

- HTTPS in production.
- Private document storage.
- Encryption at rest where supported.
- Secure secrets management.
- Database backups.
- Audit logging.
- Controlled retention and deletion.
- Data minimisation.
- Restricted access to sensitive personal information.
- Secure transfer of data to external AI providers.

The architecture must support appropriate POPIA controls, including access management, data-subject requests, retention controls and safeguards for international transfers where applicable.

The responsible-party and operator roles must be determined according to the actual processing activity, contractual arrangements and purposes of processing. They must not be assumed to be identical across all platform and recruitment activities.

## 16.6 Application Security

- Input validation.
- Output escaping.
- SQL injection protection.
- XSS protection.
- CSRF protection.
- Rate limiting.
- Secure file handling.
- Dependency vulnerability monitoring.
- Prompt-injection resistance.
- Secure error handling.
- Protection against insecure direct object references.

## 16.7 Audit and Sensitive Operations

Audit records should cover, where applicable:

- Recruiter viewing or downloading a candidate CV.
- Candidate sharing authorisation creation and revocation.
- Application submission and withdrawal.
- Application status changes.
- Assessment creation and access.
- Organisation membership changes.
- Role and permission changes.
- Administrative access to sensitive resources.
- Approved support break-glass access.

Audit logs must not unnecessarily store CV contents, passwords, authentication tokens or other sensitive document contents.

Platform support access to private candidate information must be restricted, approved, time-limited and logged. Routine unrestricted support access is not permitted.

# 17. CI/CD Architecture

The project should use an automated pipeline.

Proposed pipeline:

```text
Developer creates commit
        |
        v
Push to Git repository
        |
        v
CI pipeline starts
        |
        v
Backend static checks
        |
        v
Backend tests
        |
        v
Frontend lint and type checks
        |
        v
Frontend tests and build
        |
        v
Security and dependency checks
        |
        v
Build container images
        |
        v
Deployment approval
        |
        v
Deploy to target environment
        |
        v
Health checks
```

Production deployment must not occur if mandatory tests or security checks fail.

Database migrations must be reviewed for compatibility and data-loss risks.

The pipeline should include tests for organisation isolation and candidate document authorisation before production deployment.

# 18. Environments

HireFit should use separate environments.

| Environment | Purpose |
|---|---|
| Local | Developer machines |
| Testing | Automated tests |
| Development | Shared development deployment |
| Staging | Production-like validation |
| Production | Live platform |

Each environment must have separate configuration, credentials, database and storage resources.

Production personal information must not be copied into development or testing environments without appropriate safeguards and authorisation.

# 19. Monitoring and Observability

The platform should capture:

- Application errors.
- API response times.
- Queue processing times.
- Failed background jobs.
- AI provider failures.
- Document-processing failures.
- Database health.
- Storage usage.
- Assessment processing duration.
- Authentication and security events.
- Organisation authorisation failures.
- Application workflow failures.
- Sensitive document access events.
- Membership and permission changes.

Use structured logs with correlation/request IDs.

Logs must not unnecessarily contain CV contents, passwords, authentication tokens, personal information or AI provider secrets.

Production monitoring should include alerting for service outages, suspicious access patterns and sustained queue backlogs.

# 20. Scalability Strategy

Initial architecture should prioritise simplicity while supporting both candidate and recruiter workflows.

## Stage 1 — Dual-Sided MVP

- Single Laravel API deployment.
- Separate React frontend application.
- Candidate workspace.
- Recruiter and organisation workspace.
- Organisation membership and permission controls.
- Vacancy and application management.
- Shared matching engine.
- Separate worker process.
- PostgreSQL.
- Redis.
- Private file storage.

## Stage 2 — Growing Usage

- Multiple API instances.
- Multiple queue workers.
- Database connection management.
- Improved caching.
- Object storage.
- CDN for public static assets.
- Improved assessment throughput.
- More advanced monitoring.

## Stage 3 — High-Volume Processing

- Dedicated AI processing workers.
- Dedicated document-processing workers.
- More advanced queue prioritisation.
- Database read replicas where justified.
- Separate matching service if operationally beneficial.
- Dedicated analytics infrastructure where justified.

## Stage 4 — Platform Expansion

Potential future capabilities include:

- Subscription and billing services.
- Advanced recruitment analytics.
- Recruitment workflow automation.
- External HR and ATS integrations.
- Job board syndication.
- Advanced candidate discovery, subject to explicit product, privacy and legal approval.
- Additional organisation administration features.

These capabilities must not be treated as mandatory MVP components.

# 21. Architectural Decisions

| ID | Decision | Status |
|---|---|---|
| ADR-001 | Modular monolith backend | Proposed |
| ADR-002 | Separate React frontend | Proposed |
| ADR-003 | PostgreSQL primary database | Proposed |
| ADR-004 | Laravel Sanctum authentication | Proposed |
| ADR-005 | REST API with versioning | Proposed |
| ADR-006 | Redis background queues | Proposed |
| ADR-007 | Private document storage | Proposed |
| ADR-008 | Provider-independent AI integration | Proposed |
| ADR-009 | Deterministic backend scoring | Proposed |
| ADR-010 | Docker-based development | Proposed |
| ADR-011 | Automated CI/CD | Proposed |
| ADR-012 | Dual-sided MVP for candidates and recruiters | Proposed |
| ADR-013 | Shared matching engine for both assessment contexts | Proposed |
| ADR-014 | Shared-schema, organisation-scoped multi-tenancy | Proposed |
| ADR-015 | Organisation membership and permission-based access | Product Owner Approved for MVP (DB2-OD-017); technical/security validation pending |
| ADR-016 | Candidate CVs private by default | Proposed |
| ADR-017 | Application-scoped recruiter access to candidate documents | Proposed |
| ADR-018 | Immutable application references to submitted CV and vacancy versions | Proposed |
| ADR-019 | Meaningful human review of recruitment assessments | Proposed |

Other architecture decisions remain proposed until their relevant product and technical approvals are completed. ADR-015 records the approved MVP organization-membership model; its technical/security validation remains pending.

# 22. Outstanding Technical Decisions

The following must be resolved before production implementation:

1. AI provider selection and cost strategy.
2. Embedding model and semantic search approach.
3. Whether PostgreSQL pgvector is required for the MVP.
4. PDF and DOCX extraction libraries.
5. Malware scanning approach.
6. Production hosting provider.
7. Object storage provider.
8. Redis hosting and queue configuration.
9. Email delivery provider.
10. Monitoring and error-tracking solution.
11. Backup and disaster recovery requirements.
12. Subscription and billing provider for future commercial launch.
13. Final organisation role permissions and invitation rules.
14. Technical enforcement of approved withdrawal/rejection/cancellation access and retained-record rules; Security/Privacy review pending.
15. General-purpose outside-application sharing is deferred from MVP; future grant rules require separate approval/review.
16. Vacancy publication and public browsing rules.
17. Implement the approved candidate assessment summary/challenge; projection allowlist and access validation remain open.
18. Final retention periods and deletion rules based on applicable legal and operational requirements.
19. Whether candidate discovery or recruiter-initiated candidate search will be considered in a later phase.

Remaining technical and Security/Privacy decisions must be resolved before the affected functionality is implemented. Existing Product Owner approvals are authoritative and must not be reopened or silently changed by developers.

# 23. Architecture Acceptance Criteria

## 23.1 General Architecture

- [ ] Frontend and backend responsibilities are separated.
- [ ] Backend modules have defined boundaries.
- [ ] API integration uses versioned REST endpoints.
- [ ] Authentication and authorisation are centralised.
- [ ] Database and storage responsibilities are defined.
- [ ] CV and job processing use background workers.
- [ ] Matching and scoring are separate concerns.
- [ ] AI providers are accessed through abstractions.
- [ ] Scoring is deterministic and reproducible.
- [ ] Uploaded documents remain private.
- [ ] Development infrastructure is reproducible using Docker.
- [ ] Testing and CI/CD responsibilities are established.
- [ ] Production security and monitoring requirements are documented.

## 23.2 Dual-Sided MVP

- [ ] Candidate and recruiter functionality are both included in the MVP architecture.
- [ ] Users can participate in candidate and recruiter workflows without mutually exclusive account types.
- [ ] Recruiter functionality is scoped to organisation workspaces.
- [ ] Organisation memberships support multiple organisations per user.
- [ ] Organisation roles and permissions are enforced by the backend.
- [ ] Recruiters can manage vacancies and review authorised applications.
- [ ] Candidates can submit and track applications.
- [ ] Recruiter assessments use the shared matching engine.
- [ ] Candidate self-assessments and recruiter assessments retain distinct contexts.

## 23.3 Privacy and Isolation

- [ ] Candidate CVs are private by default.
- [ ] Recruiters cannot browse all private candidate CVs by default.
- [ ] Application-based document access is authorised and auditable.
- [ ] Organisation-owned resources are isolated.
- [ ] Vacancy and application access is permission-checked.
- [ ] Client-supplied identifiers cannot bypass resource authorisation.
- [ ] Application records preserve submitted CV and vacancy versions.
- [ ] Withdrawal and sharing revocation restrict future access according to policy.
- [ ] Sensitive operations generate appropriate audit records.
- [ ] Recruitment matching supports meaningful human review.

# 24. Approval

| Role | Responsibility | Status |
|---|---|---|
| Product Owner | Confirm dual-sided product alignment | Pending |
| Technical Lead | Approve architecture | Pending |
| Backend Developer | Review backend architecture | Pending |
| Frontend Developer | Review frontend architecture | Pending |
| Infrastructure Engineer | Review deployment architecture | Pending |
| Security / Privacy Reviewer | Review privacy, isolation and security controls | Pending |

---

**End of Document — HF-ARCH-001**

## 25. Phase 7B controlled reconciliation addendum

**Revision:** v2.1, 16 November 2026. This addendum reconciles architecture requirements with approved Phase 5A/5C/6A/6B decisions and Phase 7A-R. It governs conflicts with earlier workflow/scope wording; it does not approve infrastructure changes, API implementation, database structures or Security/Privacy controls. Technical Lead validation and Security/Privacy review remain separate gates.

### 25.1 Application lifecycle, submission and drafts

The application lifecycle follows the approved state graph and actors in HF-DB-001/002 and HF-API-001: `SUBMITTED → UNDER_REVIEW`; `UNDER_REVIEW → SHORTLISTED` or `REJECTED`; `SHORTLISTED → UNDER_REVIEW` (reason recorded), `OFFERED` or `REJECTED`; and `OFFERED → ACCEPTED`, `DECLINED`, `REJECTED` or `OFFER_EXPIRED`. Candidate withdrawal and authorized organization cancellation are separate terminal actions from the four active states under approved conditions. `ACCEPTED` means candidate offer response; `HIRED` is not automatically an application status. No additional transitions are implied. Active applications are `SUBMITTED`, `UNDER_REVIEW`, `SHORTLISTED` and `OFFERED` awaiting response, with at most one active application per candidate profile/vacancy. Submission is transactional with vacancy accepting-state checks and preserves the selected CV/version when provided, vacancy/version and organisation context. CV is optional at submission; an application without CV evidence is identified as awaiting evidence and is not assessment-eligible. Recruiter application assessment requires a supplied and validated CV; each assessment pins its exact CV version (PO-PACK-02). Retries are idempotent and reauthorize before replay. Exact persistence/concurrency mechanism remains a Technical Lead design choice. Historical duplicates require profiling/remediation before uniqueness enforcement.

Withdrawal is candidate-confirmed and terminal from the four active states, including OFFERED before acceptance. Reapplication after withdrawal creates a new independent application. Rejected rows remain terminal; exceptional reconsideration creates a new linked application with authorized person, reason and timestamp and normal vacancy/eligibility checks. Vacancy reopening does not reactivate historical applications. Organization cancellation is restricted to the approved four active source states and authorized organization actors, with reason/audit. `ACCEPTED` is offer response; `HIRED`, if used, is a downstream outcome and not interchangeable. `OFFER_EXPIRED` is distinct from decline/rejection. Pending offers have recorded deadlines and controlled pre-expiry extensions; duration remains configurable and unset.

Persistent drafts are candidate-private, editable/deletable, inaccessible to recruiters, and separate from submitted applications. They create no assessments/access, do not consume active uniqueness or block submission. Submission validates eligibility and creates the immutable snapshot. Expiry is configurable, with no duration approved. Draft persistence and worker mechanisms remain unselected.

### 25.2 Assessment and candidate transparency

Candidate and recruiter assessment views are separate authorization/projection paths. Candidates may see only the controlled summary for their own application assessment, including approved score/category, evidence coverage/explanation, missing/uncertain evidence and source/version context. Confidential deliberations, other candidates' data and internal security/investigation signals are excluded. A version-bound candidate challenge is reviewed by an authorized human who may uphold, correct facts or request a new assessment. Preserve prior completed results, record outcome/explanation, notify the candidate and do not automatically change application status. Exact projection and challenge mechanisms require TL and Security/Privacy review.

### 25.3 Application access lifecycle and organisation authorization

One application access-lifecycle policy governs withdrawal, final rejection, cancellation and retained records. Withdrawal immediately revokes ordinary recruiter access. On final rejection, ordinary recruiter review and access to the application assessment/supporting evidence ends, including view/download through ordinary recruitment workflows (PO-PACK-01; HF-US-001 v2.1 US-050). Exceptional audit/legal access requires separate authorization and is not ordinary recruiter access. Candidate access to their own permitted summary follows the separate approved policy. Vacancy closure alone does not revoke access to active-review applications. Rejection does not set retention, deletion or legal-hold periods. Retained records cannot be reused for another recruitment assessment; exceptional access must be purpose-bound and audited. Re-evaluate new reads, issued links, caches/temporary storage and queued work. Retention and exceptional-access review remains with Security/Privacy; Technical Lead enforcement validation and QA evidence remain pending.

MVP recruiter access uses active organization membership, permission and the application/vacancy's organization ownership; organization membership alone does not grant unrestricted access to candidate data. Vacancy-assignment relationships are deferred. General-purpose outside-application sharing is deferred and recruiter notes are excluded from MVP. Application-scoped access remains separate from candidate sharing grants. Candidate self-assessment supports owned or explicitly authorized shared JDs; the existing JD authorization mechanism must be inspected before any additional relation is proposed. CV-sharing grants do not imply JD authorization.

### 25.4 Project evidence and governance boundary

Project name and description are nullable; workflow-specific validation and explicit completeness/evidence rules govern assessment eligibility. Missing data is not fabricated or interpreted as proof of absent experience. A project may relate to multiple evidence records while preserving candidate/CV-version provenance. The physical representation is unresolved and the 46-table inventory remains unchanged; a 47th association table or shared-JD relation is conditional on technical design and separate inventory approval.

Product Owner decisions supersede stale PO “open” references. Technical Lead review, Security/Privacy review, specification reconciliation, ERD approval and implementation authorization remain distinct. No application, database, infrastructure or RLS implementation is authorized by this architecture revision.

**End of inherited HF-ARCH-001 v2.0 source body; controlled addenda follow.**

## 26. Approved requirements alignment — v2.3

The governing requirements are HF-SRS-001 v2.1 and HF-US-001 v2.2. CV submission is optional; recruiter assessment requires a supplied and validated CV, and exact assessment version provenance is retained (PO-PACK-02). SRS FR-082 and US-035 conflict about independent organisation creation and the creator's initial role; any owner/admin onboarding flow remains a proposal pending PO-PACK-07. Candidate comparison is a Must in FR-138 while US-056 has pending priority/unapproved criteria (PO-PACK-03); ranking and access permissions are not approved. PO-PACK-01 resolves that ordinary recruiter access to assessment/evidence view/download ends after final rejection; enforcement and exceptional audit/legal access remain subject to TL/Security/Privacy/QA review.

Current technical references are HF-DB-001 v2.4, HF-DB-002 v1.5, HF-DB-003 v1.4, HF-DB-004 v1.3 and HF-API-001 v2.3. System-design documents and rendered D00–D12 visuals remain proposals. This architecture does not approve the ERD, physical schema, RLS deployment, infrastructure selection or implementation. Technical Lead follow-up, independent Security/Privacy review and QA remain pending.

**Revision:** v2.3, 17 November 2026. Updated baseline references and documented open requirement conflicts/conditional architecture choices. No diagrams, infrastructure, database or application implementation were changed.

**End of Document — HF-ARCH-001 v2.3**
