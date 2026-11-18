# HireFit — REST API Specification

| Document Information | Details |
|---|---|
| Document ID | HF-API-001 |
| Version | 2.3 |
| Status | Requirements-Aligned API Working Draft — Phase 7B TL Follow-up Approved; Later Amendment Review, Security/Privacy and QA Pending; Not Implementation Approved |
| Authoritative Requirements | HF-SRS-001 v2.1 and HF-US-001 v2.2, Product Owner approved 18 November 2026 |
| Product | HireFit — AI-Powered CV & Job Matching Platform |
| Backend | Laravel 13 / PHP 8.5 |
| Frontend | React 19 / TypeScript / Vite |
| Database | PostgreSQL 18 |
| Authentication | Laravel Sanctum |
| API Style | REST / JSON |
| Base Path | `/api/v1` |
| Previous Version | 2.0 — Revised Draft — Dual-Sided MVP |

---

## 1. Purpose

This document defines the API contract between the HireFit frontend and backend.

HireFit's MVP serves two primary user groups:

1. **Job seekers** — individuals who upload CVs, maintain professional profiles, assess their suitability for opportunities, apply for vacancies and receive evidence-based recommendations.
2. **Recruiters and employers** — individuals who create employer organisations, manage vacancies, review applicants, assess candidate suitability and manage basic application outcomes.

The API must support both user journeys through a shared backend and matching engine.

It specifies:

- Authentication, account management and authorisation.
- Candidate profile and CV management.
- Employer organisation and team management.
- Job description and vacancy management.
- Vacancy publication and application submission.
- Candidate-data sharing and access permissions.
- CV and job requirement extraction.
- Candidate-side and recruiter-side assessments.
- Matching results, explanations and evidence.
- Application status and shortlist management.
- Reports, privacy requests and auditability.
- Validation, errors, pagination and rate limiting.
- Asynchronous document processing and matching.

The API must be designed for commercial SaaS operation, with strict user ownership, organisation isolation, privacy controls and extensibility.

## 2. API Design Principles

1. Use RESTful, resource-oriented endpoints.
2. Use JSON for standard requests and responses.
3. Use multipart form data for document uploads.
4. Version all public endpoints under `/api/v1`.
5. Keep internal database structures separate from public API response models.
6. Never trust client-supplied ownership or tenant identifiers.
7. Enforce candidate ownership and organisation membership on every protected operation.
8. Support users who act as both job seekers and recruiters.
9. Do not use one mutually exclusive account role to distinguish candidates from recruiters.
10. Restrict recruiter access to candidate information through an application or explicit, authorised sharing arrangement.
11. Use the same versioned matching engine for candidate-side and recruiter-side assessments.
12. Keep matching calculations and scoring configurations under backend control.
13. Use asynchronous processing for expensive AI and document-processing operations.
14. Maintain immutable assessment inputs and auditable results.
15. Treat AI-generated assessments as decision-support information, not final employment decisions.
16. Minimise personal information exposed through API responses.
17. Apply organisation-level access controls to all employer-owned resources.
18. Separate candidate-facing information from confidential recruiter notes and internal evaluation data.
19. Preserve the source versions used when an application or assessment is created.
20. Make state-changing operations auditable and resistant to duplicate requests.

## 3. API Conventions

### 3.1 Base URL

Development:

`http://localhost:8000/api/v1`

Production:

`https://api.hirefit.example/api/v1`

The production domain is illustrative and must be replaced before deployment.

### 3.2 HTTP Methods

| Method | Purpose |
|---|---|
| GET | Retrieve resources |
| POST | Create resources or initiate actions |
| PUT | Replace a resource |
| PATCH | Partially update a resource |
| DELETE | Delete a resource or initiate a controlled deletion operation |

### 3.3 Resource Identifiers

Public resource identifiers should use UUIDs.

The API must not expose sequential database identifiers where doing so could reveal internal record volumes or facilitate enumeration.

Every identifier received from a client must be validated against the authenticated user's ownership, permissions and applicable organisation or application scope.

UUIDs do not replace authorisation checks.

### 3.4 Standard Response Format

Successful responses should use a consistent envelope where appropriate.

Example:

```json
{
  "data": {
    "id": "uuid",
    "status": "completed"
  },
  "meta": {},
  "message": "Operation completed successfully."
}
```

Collection response:

```json
{
  "data": [],
  "meta": {
    "current_page": 1,
    "per_page": 15,
    "total": 42,
    "last_page": 3
  },
  "links": {
    "first": "/api/v1/cvs?page=1",
    "last": "/api/v1/cvs?page=3",
    "next": "/api/v1/cvs?page=2",
    "prev": null
  }
}
```

The `meta` and `links` fields may be omitted when not applicable.

Responses must expose only fields that the requesting user is authorised to access. Internal database fields, storage paths, provider credentials and internal processing details must not be returned.

### 3.5 Standard Error Format

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The submitted information is invalid.",
    "details": {
      "email": [
        "The email field must be a valid email address."
      ]
    },
    "request_id": "correlation-id"
  }
}
```

All API errors must use a consistent structure. Internal exceptions, stack traces, provider responses and sensitive processing details must never be returned to clients.

### 3.6 HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 202 | Request accepted for asynchronous processing |
| 204 | Successful operation with no response body |
| 400 | Invalid request |
| 401 | Unauthenticated |
| 403 | Authenticated but not authorised |
| 404 | Resource not found or intentionally concealed |
| 409 | Resource state conflict |
| 413 | Request or file too large |
| 415 | Unsupported media type |
| 422 | Validation failure |
| 429 | Rate limit exceeded |
| 500 | Internal server error |
| 503 | Temporarily unavailable |

The API must use `404` or `403` according to a consistent resource-disclosure policy. Where revealing a resource's existence would expose private information, the API should return `404`.

### 3.7 Date and Time Format

All API timestamps must use ISO 8601 with timezone information, preferably UTC.

Example:

`2026-11-09T08:30:00Z`

Dates without a time component must use `YYYY-MM-DD`.

### 3.8 Request Correlation

The API should support a request correlation identifier for tracing requests across application services and background processing.

The backend must generate a correlation identifier when one is not supplied and must not blindly trust client-provided values.

The identifier should be included in applicable error responses and operational logs.

## 4. Authentication and Account Endpoints

Authentication will use Laravel Sanctum with secure, session-based authentication for the first-party React application.

The implementation must use appropriate CSRF protection, secure cookies and session configuration. Long-lived authentication tokens must not be stored in browser local storage.

### 4.1 Authentication Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/sanctum/csrf-cookie` | Initialise CSRF protection |
| POST | `/auth/register` | Register a user account |
| POST | `/auth/login` | Authenticate a user |
| POST | `/auth/logout` | End the authenticated session |
| GET | `/auth/user` | Retrieve the current user |
| POST | `/auth/email/verification-notification` | Resend verification email |
| GET | `/auth/email/verify/{id}/{hash}` | Verify email address |
| POST | `/auth/forgot-password` | Request password reset |
| POST | `/auth/reset-password` | Reset password |
| POST | `/auth/confirm-password` | Confirm current password |

### 4.2 Registration

`POST /auth/register`

Request:

```json
{
  "first_name": "Example",
  "last_name": "User",
  "email": "user@example.com",
  "password": "StrongPassword123!",
  "password_confirmation": "StrongPassword123!"
}
```

Response: `201 Created`

```json
{
  "data": {
    "id": "user-uuid",
    "first_name": "Example",
    "last_name": "User",
    "email": "user@example.com",
    "email_verified": false,
    "account_status": "active"
  },
  "message": "Account created. Please verify your email address."
}
```

The backend must:

- Validate registration fields.
- Enforce unique email addresses.
- Apply the approved password policy and secure password hashing.
- Create the account using server-controlled defaults.
- Create the appropriate user profile.
- Send an email verification notification.
- Prevent unverified accounts from accessing restricted functionality.
- Avoid assigning an exclusive candidate or recruiter account type.
- Avoid accepting organisation ownership, membership roles or permissions from the registration payload.

A user may later create or join an employer organisation without creating a second HireFit account.

### 4.3 Login

`POST /auth/login`

Request:

```json
{
  "email": "user@example.com",
  "password": "StrongPassword123!"
}
```

The backend must authenticate credentials, establish the session and enforce account status.

The backend must not expose whether an email address exists through unnecessarily detailed authentication error messages.

Authentication attempts must be rate-limited.

### 4.4 Current User

`GET /auth/user`

Example:

```json
{
  "data": {
    "id": "user-uuid",
    "first_name": "Example",
    "last_name": "User",
    "email": "user@example.com",
    "email_verified": true,
    "profile_completed": true,
    "capabilities": {
      "candidate": true,
      "recruiter": true
    },
    "organisations": [
      {
        "id": "organisation-uuid",
        "name": "Example Company",
        "membership_role": "admin",
        "membership_status": "active"
      }
    ]
  }
}
```

Capabilities must be derived from actual account data and permissions. The response must not be treated as the authority for access control; the backend must independently enforce permissions on every request.

### 4.5 Account Context

A user may operate in candidate or recruiter contexts.

The frontend may request or select a working context, but the selected context does not grant additional permissions.

Organisation access must always be verified through active organisation membership and server-side authorisation.

A user may have candidate capabilities and memberships in multiple employer organisations at the same time.

## 5. User and Candidate Profile Endpoints

### 5.1 Profile Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/profile` | Retrieve the authenticated user's profile |
| PATCH | `/profile` | Update personal profile information |
| DELETE | `/profile` | Request account deletion |
| GET | `/candidate/profile` | Retrieve candidate profile |
| PATCH | `/candidate/profile` | Update candidate profile |
| GET | `/candidate/profile/completion` | Retrieve profile completion status |

### 5.2 Update Profile

`PATCH /profile`

Request:

```json
{
  "first_name": "Example",
  "last_name": "User",
  "phone": "+27123456789",
  "location": "Pretoria, South Africa"
}
```

Profile updates must only affect the authenticated user's profile.

The backend must validate all submitted fields and prevent mass assignment of account status, ownership, permissions or other server-controlled attributes.

### 5.3 Candidate Profile

`PATCH /candidate/profile`

Example:

```json
{
  "professional_headline": "Full-Stack Software Developer",
  "professional_summary": "Software developer with experience building web applications and APIs.",
  "preferred_job_titles": [
    "Full-Stack Developer",
    "Backend Developer"
  ],
  "preferred_locations": [
    "Pretoria",
    "Johannesburg"
  ],
  "work_arrangement_preferences": [
    "remote",
    "hybrid"
  ]
}
```

Candidate profile fields must be validated and updated independently from recruiter organisation information.

Candidate profiles must be private by default. Global recruiter discovery of candidate profiles is not part of the MVP unless a separate discoverability feature and its privacy rules are approved.

## 6. CV Management Endpoints

### 6.1 CV Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/cvs` | List the authenticated user's CVs |
| POST | `/cvs` | Upload a CV |
| GET | `/cvs/{cvId}` | Retrieve CV details |
| PATCH | `/cvs/{cvId}` | Update CV metadata |
| DELETE | `/cvs/{cvId}` | Delete a CV |
| GET | `/cvs/{cvId}/versions` | List CV versions |
| GET | `/cvs/{cvId}/versions/{versionId}` | Retrieve a CV version |
| GET | `/cvs/{cvId}/processing-status` | Check processing status |
| GET | `/cvs/{cvId}/extracted-data` | Retrieve extracted information |
| PATCH | `/cvs/{cvId}/extracted-data` | Correct extracted information |
| POST | `/cvs/{cvId}/reprocess` | Request reprocessing |
| GET | `/cvs/{cvId}/download` | Request authorised download |

### 6.2 CV Upload

`POST /cvs`

Content-Type: `multipart/form-data`

Fields:

- `file`: PDF or DOCX document.
- `title`: Optional user-defined CV title.

Response: `202 Accepted`

```json
{
  "data": {
    "id": "cv-uuid",
    "title": "Software Developer CV",
    "status": "queued",
    "uploaded_at": "2026-11-09T06:00:00Z"
  },
  "message": "CV uploaded and queued for processing."
}
```

Processing statuses:

- `uploaded`
- `queued`
- `processing`
- `review_required`
- `completed`
- `failed`

The API must not claim that extraction has completed before the processing job finishes.

### 6.3 Extracted CV Information

`GET /cvs/{cvId}/extracted-data`

Example:

```json
{
  "data": {
    "personal_information": {},
    "skills": [],
    "work_experience": [],
    "education": [],
    "projects": [],
    "certifications": [],
    "extraction_confidence": 0.91,
    "review_required": true
  }
}
```

The response must:

- Preserve source references.
- Distinguish extracted, inferred and user-confirmed information.
- Expose confidence where available.
- Allow the candidate to correct inaccurate extracted information.
- Preserve the version of the CV and extracted information used in previous assessments.
- Avoid presenting unverified AI extraction as confirmed candidate information.

### 6.4 Project Experience

Project records must support:

- Project name and description.
- Project type and business domain.
- Technologies and frameworks.
- Candidate contribution and responsibilities.
- Complexity indicators.
- Project start and end dates.
- Evidence source and confidence.

Direct project matches must remain separate from related and transferable project matches.

The API must not allow an unverified AI-generated project classification to be represented as user-confirmed experience.

A project must not be counted more than once for the same requirement. Corrections to project evidence or classifications must preserve an auditable record of the change.

## 7. Employer Organisation and Team Management Endpoints

Recruiters must operate through an employer organisation.

An organisation is a tenant boundary. Users can belong to multiple organisations, and each organisation must have its own membership and permissions.

### 7.1 Organisation Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/organisations` | List organisations accessible to the user |
| POST | `/organisations` | Create an organisation |
| GET | `/organisations/{organisationId}` | Retrieve organisation details |
| PATCH | `/organisations/{organisationId}` | Update organisation details |
| GET | `/organisations/{organisationId}/members` | List organisation members |
| POST | `/organisations/{organisationId}/invitations` | Invite a team member |
| GET | `/organisations/{organisationId}/invitations` | List invitations |
| DELETE | `/organisations/{organisationId}/invitations/{invitationId}` | Revoke an invitation |
| PATCH | `/organisations/{organisationId}/members/{memberId}` | Update member role or status |
| DELETE | `/organisations/{organisationId}/members/{memberId}` | Remove a member |
| POST | `/organisations/{organisationId}/leave` | Leave an organisation |

### 7.2 Create Organisation

`POST /organisations`

Request:

```json
{
  "name": "Example Company",
  "industry": "Information Technology",
  "website": "https://example.com",
  "location": "Pretoria, South Africa"
}
```

Response: `201 Created`

```json
{
  "data": {
    "id": "organisation-uuid",
    "name": "Example Company",
    "status": "active"
  }
}
```

> **Unresolved requirement dependency — PO-PACK-07:** Although SRS FR-082 permits an eligible recruiter to create an organisation profile, approved User Story US-035 conflicts internally: its acceptance criteria permit creation and require initial owner/administrator permissions, while its MVP-status text leaves independent creation and initial permissions unresolved and says not to assume creator ownership. This endpoint is a proposed draft only, not an approved API contract. Do not implement or rely on this response shape until the Product Owner reconciles the approved sources.

The following endpoint behavior is illustrative draft content only; PO-PACK-07 remains unresolved:

- Validate organisation details.
- Create an organisation and establish its initial membership transactionally, if independent creation is approved.
- Assign an initial owner or administrator only according to the policy the Product Owner approves; this draft does not choose the creator's role.
- Prevent client-supplied ownership or membership identifiers from overriding server-controlled values.
- Record the organisation creation event.

### 7.3 Organisation Membership Roles

> **Unresolved requirement dependency — PO-PACK-08:** The following role names and capabilities are proposed examples only. Approved requirements establish organisation-level membership and permissions but do not approve this role set or its detailed capabilities.

Illustrative role set only; no role name or capability below is approved:

| Role | Permissions |
|---|---|
| Owner | Full organisation control and ownership management |
| Admin | Organisation settings, invitations and team management |
| Recruiter | Vacancy and applicant management |
| Reviewer | Restricted applicant review and assessment access |

The backend must verify the user's active membership and specific permissions before allowing access to organisation resources.

Role changes, invitations and membership removals must be audited.

Permissions must be enforced at the action and resource level. A role name returned to the frontend is not sufficient authorisation.

### 7.4 Invite Organisation Member

`POST /organisations/{organisationId}/invitations`

Request:

```json
{
  "email": "recruiter@example.com",
  "role": "recruiter"
}
```

The backend must:

- Verify that the requesting user can invite members.
- Validate the requested role against the organisation's assignable roles.
- Generate a secure invitation token.
- Store only a protected representation of the token.
- Set an expiry date.
- Prevent duplicate active invitations for the same organisation and email.
- Notify the invited person.
- Audit invitation creation and revocation.

### 7.5 Invitation Acceptance

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/invitations/{token}` | Retrieve invitation details |
| POST | `/invitations/{token}/accept` | Accept invitation |
| POST | `/invitations/{token}/decline` | Decline invitation |

An invitation must be bound to its intended email address and organisation. Acceptance must not allow the user to assign themselves a different role.

The backend must validate the invitation's token, expiry, status and intended email address before creating membership.

## 8. Candidate Sharing and Authorised Access

Candidate information must not become available to recruiters merely because a candidate has uploaded a CV to HireFit.

Recruiter access must be based on a valid application or another explicitly authorised and documented sharing arrangement.

### 8.1 Candidate Sharing Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/candidate/sharing` | List active and historical sharing grants |
| GET | `/candidate/sharing/{grantId}` | Retrieve a sharing grant |
| POST | `/candidate/sharing` | Create an explicit sharing grant |
| POST | `/candidate/sharing/{grantId}/revoke` | Revoke a sharing grant |
| GET | `/candidate/sharing/access-history` | Retrieve candidate-data access history |

### 8.2 Create Explicit Sharing Grant

`POST /candidate/sharing`

Request:

```json
{
  "organisation_id": "organisation-uuid",
  "vacancy_id": "vacancy-uuid",
  "cv_version_id": "cv-version-uuid",
  "purpose": "Recruitment assessment",
  "authorisation_method": "explicit_share"
}
```

Response:

```json
{
  "data": {
    "id": "grant-uuid",
    "organisation_id": "organisation-uuid",
    "vacancy_id": "vacancy-uuid",
    "status": "active",
    "granted_at": "2026-11-09T08:30:00Z"
  }
}
```

The backend must:

- Verify candidate ownership of the CV version.
- Verify the organisation and vacancy.
- Validate the intended purpose and applicable legal basis.
- Record the authorisation method and timestamp.
- Apply any expiry or scope restrictions.
- Prevent access outside the authorised scope.
- Record the relevant sharing event for audit purposes.

The API must not treat a client-side checkbox or unverified request parameter as sufficient proof of authorisation.

An application-based access authorisation must remain distinguishable from an explicit sharing grant.

The existence of a sharing record must not be treated as conclusive evidence that every processing activity has an appropriate legal basis. The applicable legal basis and purpose must be assessed and recorded for the relevant processing activity.

### 8.3 Revoke Sharing Grant

`POST /candidate/sharing/{grantId}/revoke`

The backend must verify that the authenticated candidate owns the grant.

Revocation must prevent further access where applicable, while respecting lawful retention obligations and the documented recruitment-record retention policy.

Revocation must be recorded and must invalidate any subsequent access that depends on the revoked grant.

Application submission and explicit sharing must be distinguishable in the access record.

### 8.4 Recruiter Candidate Access

Recruiter-facing candidate endpoints must only return candidate information that the requesting organisation is authorised to access.

The response must be restricted to the relevant application or sharing purpose.

The API must not provide unrestricted access to a candidate's complete CV history, private profile, unrelated assessments or other organisation applications.

Access to candidate data must be evaluated for each request. A previously authorised request must not create permanent access to the candidate's information.

## 9. Job Description Management Endpoints

These endpoints support job seekers who want to assess their suitability against an external job description.

They are distinct from employer-owned vacancies.

### 9.1 Job Description Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/jobs` | List the user's saved job descriptions |
| POST | `/jobs` | Create a job description |
| GET | `/jobs/{jobId}` | Retrieve job details |
| PATCH | `/jobs/{jobId}` | Update job details |
| DELETE | `/jobs/{jobId}` | Delete a job description |
| GET | `/jobs/{jobId}/versions` | Retrieve job description versions |
| GET | `/jobs/{jobId}/requirements` | Retrieve extracted requirements |
| PATCH | `/jobs/{jobId}/requirements` | Correct extracted requirements |
| POST | `/jobs/{jobId}/process` | Initiate requirement extraction |

### 9.2 Submit Job Description

`POST /jobs`

Request:

```json
{
  "title": "Full-Stack Developer",
  "company_name": "Example Company",
  "description": "We are looking for a full-stack developer..."
}
```

Response:

```json
{
  "data": {
    "id": "job-uuid",
    "title": "Full-Stack Developer",
    "status": "queued"
  }
}
```

The backend must associate the saved job description with its authenticated owner and must create a version when the content is changed.

### 9.3 Extracted Job Requirements

`GET /jobs/{jobId}/requirements`

Example:

```json
{
  "data": [
    {
      "id": "requirement-uuid",
      "category": "technical_skill",
      "description": "Experience developing REST APIs",
      "importance": "mandatory",
      "minimum_years": null,
      "required_project_count": null,
      "source_excerpt": "Experience developing REST APIs",
      "confidence": 0.96,
      "user_confirmed": false
    }
  ]
}
```

Requirement categories may include:

- Technical skills.
- Professional skills.
- Work experience.
- Project experience.
- Education.
- Certifications.
- Responsibilities.
- Additional criteria.

The API must not invent a required project count where the job description does not specify one.

The backend must preserve the distinction between extracted, inferred and user-confirmed requirements.

## 10. Vacancy Management Endpoints

Vacancies are employer-owned opportunities managed within an organisation.

A vacancy must belong to exactly one organisation and must be accessible only to authorised members of that organisation.

### 10.1 Vacancy Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/vacancies` | List published vacancies visible to the candidate |
| GET | `/vacancies/{vacancyId}` | Retrieve a published vacancy |
| GET | `/organisations/{organisationId}/vacancies` | List organisation vacancies |
| POST | `/organisations/{organisationId}/vacancies` | Create a vacancy |
| GET | `/organisations/{organisationId}/vacancies/{vacancyId}` | Retrieve an organisation vacancy |
| PATCH | `/organisations/{organisationId}/vacancies/{vacancyId}` | Update a vacancy |
| DELETE | `/organisations/{organisationId}/vacancies/{vacancyId}` | Archive or delete a vacancy according to lifecycle rules |
| POST | `/organisations/{organisationId}/vacancies/{vacancyId}/publish` | Publish a vacancy |
| POST | `/organisations/{organisationId}/vacancies/{vacancyId}/pause` | Pause a vacancy |
| POST | `/organisations/{organisationId}/vacancies/{vacancyId}/close` | Close a vacancy |
| GET | `/organisations/{organisationId}/vacancies/{vacancyId}/versions` | Retrieve vacancy versions |
| GET | `/organisations/{organisationId}/vacancies/{vacancyId}/requirements` | Retrieve vacancy requirements |
| PATCH | `/organisations/{organisationId}/vacancies/{vacancyId}/requirements` | Correct vacancy requirements |
| POST | `/organisations/{organisationId}/vacancies/{vacancyId}/process` | Extract vacancy requirements |

### 10.2 Create Vacancy

`POST /organisations/{organisationId}/vacancies`

Request:

```json
{
  "title": "Full-Stack Developer",
  "department": "Engineering",
  "location": "Pretoria, South Africa",
  "employment_type": "full_time",
  "work_arrangement": "hybrid",
  "description": "We are looking for an experienced full-stack developer.",
  "application_closing_date": "2026-12-15"
}
```

Response: `201 Created`

```json
{
  "data": {
    "id": "vacancy-uuid",
    "title": "Full-Stack Developer",
    "status": "draft",
    "processing_status": "queued",
    "created_at": "2026-11-09T08:30:00Z"
  }
}
```

The backend must:

- Verify organisation membership and vacancy-management permissions.
- Assign the organisation from the authorised route context.
- Record the creating user.
- Create an immutable initial vacancy version.
- Queue requirement extraction where appropriate.
- Prevent publication before required validation and processing steps are completed.
- Audit vacancy creation and material changes.

### 10.3 Vacancy Statuses

Initial statuses:

- `draft`
- `published`
- `paused`
- `closed`
- `archived`

Publication makes the vacancy available to eligible HireFit job seekers. It does not automatically authorise external job-board syndication.

The backend must validate all vacancy status transitions. A client must not be able to change a vacancy status by directly updating a generic status field where a dedicated lifecycle action is required.

### 10.4 Vacancy Requirement Extraction

`GET /organisations/{organisationId}/vacancies/{vacancyId}/requirements`

The response must use the same requirement structure and classification rules as candidate-owned job descriptions.

Recruiters must be able to review and correct extracted requirements before using them for candidate assessments.

Changes to vacancy requirements must create a new vacancy version. Existing applications and assessments must retain their original version references.

## 11. Application Management Endpoints

Applications connect a candidate to a specific vacancy and provide the basis for scoped recruiter access to the submitted candidate information.

### 11.1 Candidate Application Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/applications` | List the authenticated candidate's applications |
| POST | `/vacancies/{vacancyId}/applications` | Apply for a vacancy |
| GET | `/applications/{applicationId}` | Retrieve an application |
| POST | `/applications/{applicationId}/withdraw` | Withdraw an application |

### 11.2 Recruiter Application Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/organisations/{organisationId}/applications` | List organisation applications |
| GET | `/organisations/{organisationId}/applications/{applicationId}` | Retrieve an authorised application |
| PATCH | `/organisations/{organisationId}/applications/{applicationId}/status` | Update application status |
| GET | `/organisations/{organisationId}/applications/{applicationId}/candidate` | Retrieve authorised candidate information |
| GET | `/organisations/{organisationId}/applications/{applicationId}/cv` | Retrieve submitted CV information |
| POST | `/organisations/{organisationId}/applications/{applicationId}/assessments` | Initiate recruiter assessment |
| GET | `/organisations/{organisationId}/applications/{applicationId}/assessments` | List application assessments |

### 11.3 Submit Application

`POST /vacancies/{vacancyId}/applications`

Request:

```json
{
  "cv_id": "cv-uuid",
  "cv_version_id": "cv-version-uuid",
  "cover_message": "I am interested in this opportunity."
}
```

Response: `201 Created`

```json
{
  "data": {
    "id": "application-uuid",
    "vacancy_id": "vacancy-uuid",
    "status": "submitted",
    "submitted_at": "2026-11-09T08:30:00Z"
  },
  "message": "Your application has been submitted successfully."
}
```

The backend must:

1. Authenticate the candidate.
2. Verify that the vacancy is published and accepting applications.
3. If a CV is provided, verify ownership of the selected CV and version.
4. Confirm that the candidate can apply to the vacancy.
5. Bind the application to the exact vacancy version.
6. CV is optional at application submission. If no CV is supplied, accept an otherwise eligible application and identify it as awaiting CV evidence; do not allow recruiter assessment initiation until a CV is supplied and validated (PO-PACK-02). A later supplied CV may be associated through an explicit, authorized and auditable evidence action. Preserve the exact version used by each assessment; later uploads must not silently overwrite it.
7. Create the application transactionally.
8. Create the corresponding scoped candidate-access authorisation record.
9. Record the submission event.
10. Notify the relevant organisation according to notification settings.

The client must not be able to submit an application on behalf of another candidate or assign an arbitrary organisation.

The application must preserve its vacancy version and any CV version associated with it. A later CV upload does not silently change the application association or an existing assessment's pinned version; any explicit association or replacement flow requires authorization, audit and Technical Lead validation.

### 11.4 Application Statuses

Approved conceptual application statuses:

- `submitted`
- `under_review`
- `shortlisted`
- `offered`
- `accepted`
- `declined`
- `rejected`
- `withdrawn`
- `cancelled`
- `offer_expired`

`accepted` is the candidate's offer response. `hired`, if used, is a separate downstream employment outcome and is not an application status by default. Legacy `interview`, `closed` and `hired` require explicit mapping; no equivalence is inferred. The canonical graph and actors are in §30.1 and Phase 6A/6B. These conceptual values do not approve an API payload or database CHECK implementation.

Status transitions must be validated by the backend.

The recruiter must not be allowed to modify a withdrawn application as though it were still active without a permitted administrative or documented workflow.

Every status change must record the actor, previous status, new status, timestamp and applicable reason.

### 11.5 Update Application Status

`PATCH /organisations/{organisationId}/applications/{applicationId}/status`

Request:

```json
{
  "status": "shortlisted",
  "reason": "The candidate demonstrates relevant project experience."
}
```

The backend must:

- Verify active organisation membership.
- Verify the user's application-management permission.
- Verify that the application belongs to a vacancy owned by the organisation.
- Validate the transition.
- Record the actor, previous status, new status and timestamp.
- Keep internal recruiter notes separate from candidate-visible communications.
- Avoid exposing confidential internal evaluation notes to candidates.
- Audit the status change.

### 11.6 Application Withdrawal

`POST /applications/{applicationId}/withdraw`

The backend must verify candidate ownership and record the withdrawal.

Withdrawal must trigger the applicable access-policy evaluation. It must not automatically erase legally required recruitment records or previously created audit events.

The backend must determine whether the organisation's future access should be restricted or revoked according to the approved access and retention policy.

## 12. Assessment and Matching Endpoints

HireFit uses one shared matching engine for both user groups.

The same scoring methodology must be applied regardless of who initiates the assessment.

There are two primary assessment contexts:

1. **Candidate self-assessment** — a candidate compares their CV against a saved job description or an eligible vacancy.
2. **Recruiter application assessment** — an authorised recruiter may assess the authorized evidence against the vacancy version only after the application has an associated, supplied and validated CV version (PO-PACK-02), and all other assessment prerequisites are met. A no-CV application may be submitted and remains awaiting CV evidence; it cannot create an assessment.

The API must distinguish these contexts while preserving consistent scoring and evidence structures.

### 12.1 Assessment Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/assessments` | Create candidate self-assessment |
| GET | `/assessments` | List assessments accessible to the candidate |
| GET | `/assessments/{assessmentId}` | Retrieve assessment |
| GET | `/assessments/{assessmentId}/status` | Check processing status |
| GET | `/assessments/{assessmentId}/results` | Retrieve results |
| GET | `/assessments/{assessmentId}/report` | Retrieve report data |
| GET | `/assessments/{assessmentId}/report/download` | Download report |
| POST | `/assessments/{assessmentId}/cancel` | Request cancellation |
| POST | `/organisations/{organisationId}/applications/{applicationId}/assessments` | Create recruiter application assessment |
| GET | `/organisations/{organisationId}/assessments` | List organisation assessments |
| GET | `/organisations/{organisationId}/assessments/{assessmentId}` | Retrieve authorised assessment |
| GET | `/organisations/{organisationId}/assessments/{assessmentId}/results` | Retrieve recruiter assessment results |

Recruiter assessment endpoints must remain organisation-scoped. Candidate assessment endpoints must remain candidate-owned or otherwise explicitly authorised.

### 12.2 Candidate Self-Assessment

`POST /assessments`

Request using a saved job description:

```json
{
  "cv_id": "cv-uuid",
  "cv_version_id": "cv-version-uuid",
  "job_description_id": "job-uuid",
  "job_description_version_id": "job-version-uuid"
}
```

An eligible published vacancy may also be used as the comparison target:

```json
{
  "cv_id": "cv-uuid",
  "cv_version_id": "cv-version-uuid",
  "vacancy_id": "vacancy-uuid",
  "vacancy_version_id": "vacancy-version-uuid"
}
```

The request must specify exactly one comparison target.

Response: `202 Accepted`

```json
{
  "data": {
    "id": "assessment-uuid",
    "assessment_type": "candidate_self_assessment",
    "status": "queued",
    "created_at": "2026-11-09T08:30:00Z"
  }
}
```

The backend must:

1. Authenticate the user.
2. Verify ownership of the CV and CV version.
3. Verify access to the selected job description or published vacancy.
4. Verify that all required source versions are ready.
5. Create the assessment using immutable source versions.
6. Associate the applicable server-controlled scoring configuration.
7. Queue matching and analysis.
8. Return the assessment identifier and processing status.

### 12.3 Recruiter Application Assessment

`POST /organisations/{organisationId}/applications/{applicationId}/assessments`

Request:

```json
{
  "assessment_purpose": "candidate_vacancy_fit"
}
```

The backend must derive the candidate, submitted CV version, vacancy and vacancy version from the authorised application.

The client must not be permitted to substitute:

- A different candidate ID.
- A different candidate CV version.
- A different organisation.
- A different vacancy version.
- An arbitrary scoring configuration.

Response: `202 Accepted`

```json
{
  "data": {
    "id": "assessment-uuid",
    "assessment_type": "recruiter_application_review",
    "application_id": "application-uuid",
    "status": "queued",
    "created_at": "2026-11-09T08:30:00Z"
  }
}
```

The backend must verify that:

- The application belongs to the specified organisation.
- The recruiter has permission to assess applicants.
- The application is in a state that permits assessment.
- The candidate-data access authorisation is valid.
- The submitted CV and vacancy versions are available.
- The assessment is bound to those exact versions.
- The assessment is created within the organisation and application access scope.

### 12.4 Assessment Status

`GET /assessments/{assessmentId}/status`

Possible states:

- `queued`
- `processing`
- `validation_required`
- `completed`
- `failed`
- `cancelled`

The API must expose safe progress information without exposing internal prompts, provider credentials or sensitive processing logs.

### 12.5 Assessment Results

`GET /assessments/{assessmentId}/results`

Example:

```json
{
  "data": {
    "assessment_id": "assessment-uuid",
    "assessment_type": "candidate_self_assessment",
    "overall_score": 78.5,
    "score_band": "good_alignment",
    "coverage_percentage": 92.0,
    "categories": [
      {
        "name": "technical_skills",
        "weight": 30,
        "score": 85.0,
        "weighted_contribution": 25.5
      },
      {
        "name": "relevant_experience",
        "weight": 25,
        "score": 75.0,
        "weighted_contribution": 18.75
      },
      {
        "name": "education",
        "weight": 15,
        "score": 80.0,
        "weighted_contribution": 12.0
      },
      {
        "name": "responsibilities_alignment",
        "weight": 20,
        "score": 70.0,
        "weighted_contribution": 14.0
      },
      {
        "name": "additional_criteria",
        "weight": 10,
        "score": 82.5,
        "weighted_contribution": 8.25
      }
    ],
    "mandatory_gaps": [],
    "created_at": "2026-11-09T08:30:00Z"
  }
}
```

This is an illustrative response. The backend must calculate the overall score using the active, versioned scoring configuration.

The result must be consistent across candidate and recruiter contexts. Recruiter-facing responses may include additional authorised application context, but must not use a different scoring methodology.

The API must distinguish an overall score from coverage. Requirements that cannot be assessed must not silently be treated as failed requirements.

### 12.6 Recruiter Assessment Interpretation

Recruiter assessment results must:

- Present evidence supporting each match.
- Identify mandatory gaps.
- Distinguish directly evidenced experience from related or transferable experience.
- Explain uncertainty and insufficient evidence.
- Avoid presenting the score as a probability of hiring or future job performance.
- Make clear that the assessment is decision-support information.
- Preserve human recruiter authority over hiring decisions.
- Avoid presenting an AI-generated recommendation as an automatic hiring or rejection decision.

The API must not expose protected characteristics or use them as matching criteria.

### 12.7 Assessment Versioning and Corrections

Every assessment must retain references to:

- Candidate CV version.
- Job description or vacancy version.
- Extracted information version used.
- Requirement set version.
- Matching engine version.
- Scoring configuration version.
- Relevant processing and completion timestamps.

Completed results must not be silently overwritten.

Where a correction or reprocessing operation is permitted, the API must create an auditable new result or assessment revision and preserve the previous result.

## 13. Project Matching Results

Each project-based requirement must expose separate project counts and classifications.

Example:

```json
{
  "data": {
    "requirement_id": "requirement-uuid",
    "required_project_count": 3,
    "directly_matching_projects": {
      "count": 2,
      "projects": []
    },
    "related_projects": {
      "count": 1,
      "projects": []
    },
    "transferable_projects": {
      "count": 2,
      "projects": []
    },
    "direct_project_coverage": 66.67,
    "assessment_note": "Two directly evidenced projects match the required project type."
  }
}
```

Rules:

- Direct matches count toward direct project coverage.
- Related and transferable projects are reported separately.
- A project cannot be counted more than once for the same requirement.
- Unknown project details must not be treated as confirmed evidence.
- The API must expose explanations and evidence references supporting classifications.
- If no required project count is specified, the API must return `null` rather than inventing a number.
- Project similarity, complexity, candidate contribution, recency and evidence quality must inform the relevant-experience assessment.
- Missing evidence in a CV must not be represented as proof that the candidate has never performed the work.
- The API must preserve the distinction between directly evidenced and related experience.

## 14. Recommendations and Evidence

Assessment results should include:

- Matched requirements.
- Partially matched requirements.
- Requirements with no supporting evidence.
- Requirements that cannot be assessed.
- Direct and related project evidence.
- Strengths.
- Identified gaps.
- Recommended improvements.

Example recommendation:

```json
{
  "id": "recommendation-uuid",
  "category": "project_experience",
  "priority": "high",
  "title": "Provide additional REST API project evidence",
  "description": "Your CV contains evidence of API development, but the required number of directly matching projects is not yet demonstrated.",
  "related_requirement_ids": [
    "requirement-uuid"
  ]
}
```

Recommendations must not instruct users to claim qualifications or experience they do not possess.

Candidate-facing recommendations should focus on improving the accuracy and quality of their evidence and professional presentation.

Recruiter-facing explanations should focus on evidence relevant to the vacancy and must not expose private candidate recommendations unrelated to the application.

The API must distinguish factual evidence from AI-generated interpretations and recommendations.

## 15. Application Review and Recruiter Dashboard Endpoints

The MVP should provide basic recruitment workflow functionality without attempting to become a full applicant tracking system.

### 15.1 Application Review Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/organisations/{organisationId}/vacancies/{vacancyId}/applications` | List applicants for a vacancy |
| GET | `/organisations/{organisationId}/vacancies/{vacancyId}/applications/summary` | Retrieve application counts |
| GET | `/organisations/{organisationId}/applications/{applicationId}/notes` | Retrieve authorised internal notes |
| POST | `/organisations/{organisationId}/applications/{applicationId}/notes` | Add an internal review note |
| PATCH | `/organisations/{organisationId}/applications/{applicationId}/notes/{noteId}` | Update an authorised note |
| DELETE | `/organisations/{organisationId}/applications/{applicationId}/notes/{noteId}` | Delete an authorised note |

Internal notes must be restricted to authorised organisation members and must not be returned through candidate-facing endpoints.

### 15.2 Applicant List

`GET /organisations/{organisationId}/vacancies/{vacancyId}/applications`

Supported query parameters:

- `status`
- `assessment_status`
- `min_score`
- `max_score`
- `sort`
- `direction`
- `page`
- `per_page`

Example response:

```json
{
  "data": [
    {
      "id": "application-uuid",
      "status": "under_review",
      "submitted_at": "2026-11-09T08:30:00Z",
      "candidate": {
        "id": "candidate-uuid",
        "display_name": "Example Candidate",
        "professional_headline": "Full-Stack Developer"
      },
      "assessment": {
        "id": "assessment-uuid",
        "status": "completed",
        "overall_score": 78.5,
        "score_band": "good_alignment"
      }
    }
  ],
  "meta": {
    "current_page": 1,
    "per_page": 15,
    "total": 1,
    "last_page": 1
  }
}
```

Only candidates who have applied or otherwise granted valid access may appear.

Candidate information returned in the applicant list must be limited to fields required for the authorised recruitment workflow.

Scores must not be presented as final hiring decisions.

### 15.3 Application Summary

`GET /organisations/{organisationId}/vacancies/{vacancyId}/applications/summary`

Example:

```json
{
  "data": {
    "total_applications": 45,
    "submitted": 10,
    "under_review": 15,
    "shortlisted": 12,
    "rejected": 5,
    "withdrawn": 2,
    "hired": 1
  }
}
```

Summary values must be derived from authorised application records and must respect the requesting user's organisation access.

### 15.4 Internal Review Notes

Internal notes are organisation-owned recruitment records.

The API must:

- Verify organisation membership and note permissions.
- Associate each note with an application and author.
- Keep notes separate from candidate-visible feedback.
- Record creation and modification events.
- Apply retention and deletion rules.
- Prevent access by other organisations.
- Prevent candidates from retrieving internal notes through candidate-facing endpoints.

## 16. Privacy and Account Data Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/privacy/export-requests` | Request personal data export |
| GET | `/privacy/export-requests/{requestId}` | Check export status |
| POST | `/privacy/deletion-requests` | Request account deletion |
| GET | `/privacy/deletion-requests/{requestId}` | Check deletion status |
| GET | `/privacy/consents` | Retrieve applicable consent records |
| GET | `/privacy/access-history` | Retrieve available personal-data access history |

These operations must follow applicable privacy and data protection requirements, including South African POPIA obligations where applicable.

The API must support:

- Candidate access to relevant personal-data records.
- Tracking applicable sharing authorisations.
- Revocation of sharing where appropriate.
- Controlled data export.
- Controlled deletion and retention workflows.
- Transparency about relevant third-party processing.
- Organisation access records for candidate information.
- Recording applicable privacy choices and their changes.

Deletion requests must use a controlled lifecycle and must not bypass legitimate retention or legal requirements.

The backend must distinguish account deletion, profile removal, CV deletion, sharing revocation and deletion or retention of recruitment records. These operations must not be treated as interchangeable.

The API must not assume that all personal information can be immediately erased when a candidate withdraws an application or requests account deletion.

## 17. Health Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health/live` | Confirm application process is running |
| GET | `/health/ready` | Confirm required dependencies are available |

Health endpoints must not expose secrets, credentials, internal stack traces or sensitive infrastructure details.

The liveness endpoint should establish that the application process is running. The readiness endpoint should establish whether the dependencies required to serve requests are available.

Detailed infrastructure diagnostics must remain restricted to authorised operational monitoring.

## 18. Authentication and Authorisation Rules

All protected endpoints must require a valid authenticated session.

The backend must enforce the following rules.

### 18.1 User and Candidate Access

1. Users may only access their own CVs and CV versions.
2. Users may only access their own candidate profiles.
3. Users may only access their own saved job descriptions.
4. Users may only access their own candidate-side assessments and reports.
5. Users cannot modify assessment scores directly.
6. Users cannot select arbitrary scoring configurations.
7. Users cannot submit another user's resource identifiers to bypass ownership checks.
8. Candidate profile information remains private by default.
9. Candidate sharing must have a valid purpose and authorisation basis.
10. Candidate corrections must be validated and recorded where they affect previously extracted evidence.
11. Users may hold both candidate capabilities and recruiter memberships.
12. Candidate capabilities must not grant access to organisation-owned recruitment data.

### 18.2 Organisation Access

1. Organisation resources must be scoped to the relevant organisation.
2. Every organisation request must verify active membership.
3. Every protected action must verify the member's role and permissions.
4. Users cannot access another organisation's vacancies, applications, notes or reports.
5. Users cannot assign themselves organisation roles through request payloads.
6. Organisation IDs supplied by the client must never be trusted without server-side verification.
7. A user's membership in one organisation must not grant access to another organisation.
8. Organisation ownership and membership changes must be audited.
9. Removing or suspending a member must prevent future access according to the approved session and revocation policy.
10. Organisation membership does not automatically grant access to every candidate document beyond the relevant recruitment purpose.

### 18.3 Candidate Data Access by Recruiters

1. Recruiters may only access candidate information authorised for their organisation and purpose.
2. A candidate application grants access only to the information required for that application.
3. A recruiter must not access unrelated CV versions or private candidate assessments.
4. Explicit sharing grants must be validated before access.
5. Revoked or expired grants must be enforced.
6. Candidate-data downloads and sensitive profile access must be audited.
7. Recruiters cannot change candidate CV data or professional profiles.
8. Candidate access must not be transferred to another organisation merely by sharing an application identifier.
9. Application withdrawal must trigger the applicable access-policy evaluation.
10. Access must be checked again when retrieving or downloading candidate documents.

### 18.4 Assessment Permissions

1. Candidates may create assessments using resources they own or are authorised to access.
2. Recruiters may create assessments only for applications they are authorised to review.
3. The backend must derive recruiter assessment inputs from the application.
4. Assessment results must be immutable after completion, except through a controlled correction or reprocessing workflow that creates an auditable new result.
5. Users cannot alter category weights or scoring rules through API requests.
6. Human recruiters remain responsible for final recruitment decisions.
7. Assessment access must respect the ownership and authorisation scope of the underlying application.
8. Candidate-facing and recruiter-facing results must not expose information outside their respective access permissions.

### 18.5 Resource Disclosure

Return a consistent `404` or `403` response according to the chosen resource-disclosure policy.

Do not reveal private resource existence unnecessarily.

Use Laravel policies, gates and service-level authorisation checks. Route middleware alone is not sufficient for resource-level security.

The API must prevent insecure direct object reference vulnerabilities by verifying ownership and authorisation for every referenced resource.

## 19. Validation Rules

Initial proposed validation rules:

| Resource | Validation |
|---|---|
| Registration | Valid email, unique account, strong password |
| CV upload | PDF/DOCX only, configurable size limit |
| Candidate profile | Valid field lengths and formats |
| Project experience | Valid dates, descriptions and project type |
| Job description | Non-empty title and description |
| Vacancy | Valid organisation, title, description and status transition |
| Vacancy publication | Required vacancy information and completed validation |
| Organisation | Valid name and organisation details |
| Organisation invitation | Valid email, role and invitation state |
| Application | Published vacancy, owned CV version and valid application state |
| Candidate sharing | Valid candidate ownership, organisation, purpose and authorisation |
| Assessment | Valid source versions and appropriate permissions |
| Requirements | Valid category, importance and source references |
| Application status | Valid transition and organisation permission |

File validation must inspect actual file content and not rely only on the filename or browser-supplied MIME type.

The initial upload size limit is proposed at 10 MB per document and must be configurable.

The backend must also validate:

- UUID format and resource relationships.
- Allowed enumeration values.
- Date and time formats.
- Resource lifecycle state.
- Organisation membership and permission.
- Candidate ownership and sharing scope.
- Request payload size and field lengths.
- Any values used in sorting or filtering.

Validation failures must use the standard error response format.

## 20. Pagination, Filtering and Sorting

Collection endpoints should support:

- `page`
- `per_page`
- `sort`
- `direction`
- Resource-specific filters.

Example:

`GET /assessments?page=1&per_page=15&sort=created_at&direction=desc`

Recruiter applicant lists may additionally support:

- `status`
- `assessment_status`
- `min_score`
- `max_score`
- `submitted_from`
- `submitted_to`

Proposed maximum page size: 100.

The backend must validate all filtering and sorting parameters against an explicit allowlist.

Recruiter filtering must operate only on applications and candidate records accessible to the requesting organisation.

Pagination metadata must not disclose records outside the authorised resource scope.

## 21. Rate Limiting

Proposed initial limits:

| Operation | Limit |
|---|---|
| Authentication | 5 attempts per minute per account/IP combination |
| CV upload | 10 uploads per hour per user |
| Job submission | 30 submissions per hour per user |
| Vacancy creation | 30 per hour per organisation |
| Application submission | Configurable per user and vacancy |
| Assessment creation | 5 assessments per hour per user |
| General API requests | 120 requests per minute per user |
| Invitation creation | Configurable per organisation |

These are initial configuration values, not final production capacity guarantees.

Rate-limit responses must return HTTP `429` and, where applicable, a `Retry-After` header.

Limits should account for abuse prevention, fair usage and commercial operating costs.

Rate limiting must consider the authenticated user and, where appropriate, the relevant organisation, IP address and operation.

## 22. Idempotency and Duplicate Requests

Assessment creation, application submission and other expensive or state-changing operations should support an `Idempotency-Key` request header where appropriate.

Example:

`Idempotency-Key: unique-client-generated-value`

The backend must:

- Scope keys to the authenticated user, organisation context where applicable and operation.
- Prevent duplicate processing when the same request is retried.
- Return the original result for a valid replay.
- Reject reuse of the same key with a materially different request.
- Define a retention period for idempotency records.

Application submission must also prevent accidental duplicate applications to the same vacancy.

The business rule for reapplication after withdrawal must be enforced consistently.

File uploads must use a separate duplicate-detection strategy based on content hashes and ownership.

Idempotency must not bypass ownership checks, application eligibility or resource state validation.

## 23. Asynchronous Processing

The following operations should use background jobs:

- CV text extraction.
- CV information extraction.
- Vacancy requirement extraction.
- Saved job description requirement extraction.
- Semantic matching.
- Project similarity analysis.
- AI-generated explanations.
- Report generation.
- Privacy data exports.
- Relevant notification delivery.

The API must return `202 Accepted` when a request has been queued rather than completed.

Processing failures must:

- Set the resource or assessment to a failed state.
- Store safe failure metadata.
- Allow permitted retries.
- Avoid exposing provider credentials or raw internal exceptions.
- Prevent partial or unvalidated results from being presented as final.
- Avoid creating duplicate results when a job is retried.
- Preserve the original assessment inputs.

Long-running tasks must have defined timeouts, retry limits and failure handling.

The backend must ensure that background jobs revalidate relevant resource state and authorisation before accessing sensitive information or publishing results. A queued job must not assume that an earlier access grant remains valid indefinitely.

## 24. API Security Requirements

The implementation must include:

- HTTPS in production.
- Sanctum session authentication.
- CSRF protection.
- Secure, HttpOnly and appropriately configured SameSite cookies.
- Explicit CORS allowlisting for trusted frontend origins.
- Server-side resource ownership validation.
- Organisation-level tenant isolation.
- Policy-based authorisation.
- Request validation and output sanitisation.
- Private document storage.
- Short-lived, authorised download access.
- Rate limiting.
- Audit logging for sensitive actions.
- Protection against mass assignment.
- Protection against insecure direct object references.
- Safe handling of uploaded files.
- Malware scanning where supported.
- AI prompt-injection protections.
- No exposure of internal AI prompts or secrets.
- Restricted access to recruiter notes and candidate records.
- Audit records for candidate-data access and sharing changes.

### 24.1 Organisation Isolation

Every organisation-owned resource must be scoped to its organisation.

This includes:

- Vacancies.
- Vacancy versions.
- Applications.
- Recruiter assessments.
- Internal application notes.
- Organisation members and invitations.
- Organisation reports and summaries.

The backend must derive or verify organisation context from authenticated membership. It must never rely solely on a client-supplied `organisation_id`.

All queries and service operations involving organisation-owned data must enforce the relevant organisation boundary.

### 24.2 Candidate Privacy

CVs and candidate documents must be stored privately.

Recruiter access must be mediated through an authorised application or sharing grant.

Document download URLs must be short-lived and generated only after permission checks.

The API must not expose raw object-storage paths or permanent public document URLs.

Candidate data returned to recruiters must be limited to the relevant application and documented recruitment purpose.

### 24.3 AI Processing Security

Uploaded documents and job descriptions must be treated as untrusted input.

The AI processing layer must:

- Resist prompt injection in document contents.
- Prevent document content from overriding system instructions.
- Avoid disclosing one user's information to another user.
- Avoid exposing internal prompts or provider credentials.
- Record relevant processing metadata without unnecessarily storing sensitive raw content.
- Apply approved retention rules to third-party AI processing.
- Minimise personal information sent to external AI providers.
- Avoid intentionally using protected characteristics or sensitive personal information in matching.
- Preserve the distinction between source evidence and generated interpretation.

The API must not expose raw AI prompts, private provider responses or other users' processing context.

### 24.4 Sensitive Information and Employment Decisions

The API must support data minimisation and appropriate restrictions for sensitive personal information.

Protected characteristics and sensitive personal information must not be used as matching criteria.

Where uploaded documents contain sensitive information, processing must follow the approved privacy and data-handling rules.

Assessment results must remain decision-support information. The API must not implement an automated final hiring or rejection decision.

Recruiter workflows must allow meaningful human review rather than treating a generated score as an automatic decision.

### 24.5 Audit Logging

The API must create auditable events for relevant sensitive operations, including:

- Candidate CV and profile access by recruiters.
- Candidate document downloads.
- Sharing-grant creation and revocation.
- Application submission and withdrawal.
- Application status changes.
- Assessment creation and access.
- Organisation membership and role changes.
- Internal note creation and modification.
- Privacy export and deletion requests.
- Administrative access to candidate information.

Audit events must identify the actor, action, affected resource, relevant organisation or application scope and timestamp.

Audit records must not unnecessarily duplicate full CV contents or other sensitive personal information.

Audit access must itself be restricted and monitored.

## 25. API Documentation and Testing

The API should be documented using an OpenAPI-compatible specification.

The OpenAPI contract must describe authentication, permissions, request schemas, response schemas, validation failures, status codes and asynchronous operation states.

It must also identify which endpoints are candidate-facing, recruiter-facing or available to both contexts.

### 25.1 Authentication Tests

- Registration.
- Login and logout.
- Session handling.
- Email verification.
- Password reset.
- Account status restrictions.
- Users with both candidate and recruiter capabilities.
- Unverified account restrictions.
- Session invalidation after logout and relevant security events.

### 25.2 Candidate and CV Tests

- Valid and invalid uploads.
- File ownership.
- Extraction status.
- User corrections.
- CV version management.
- Candidate profile ownership.
- Sharing-grant creation and revocation.
- Privacy export and deletion requests.
- Private-by-default candidate profile behaviour.
- Unauthorised CV download prevention.

### 25.3 Organisation Tests

- Organisation creation.
- Initial owner membership.
- Invitations and acceptance.
- Role changes.
- Membership removal.
- Access to multiple organisations.
- Prevention of cross-organisation access.
- Organisation ownership and permission checks.
- Access restriction after membership removal.
- Prevention of client-controlled role escalation.

### 25.4 Vacancy Tests

- Vacancy creation and editing.
- Requirement extraction.
- Requirement corrections.
- Vacancy versioning.
- Publishing, pausing and closing.
- Vacancy visibility.
- Organisation ownership.
- Invalid status transitions.
- Prevention of unauthorised vacancy updates.
- Preservation of vacancy versions associated with applications.

### 25.5 Application Tests

- Successful application submission.
- Invalid or closed vacancy.
- CV ownership validation.
- Duplicate application prevention.
- Application version snapshots.
- Candidate withdrawal.
- Application status transitions.
- Organisation access restrictions.
- Candidate-data access grant creation.
- Revoked and expired access restrictions.
- Access-policy evaluation after withdrawal.
- Prevention of cross-organisation application access.
- Prevention of unauthorised candidate document access.

### 25.6 Assessment Tests

- Candidate self-assessment creation.
- Recruiter application assessment creation.
- Invalid resource identifiers.
- Ownership violations.
- Cross-organisation assessment access.
- Duplicate idempotency keys.
- Asynchronous status transitions.
- Score calculation.
- Mandatory gaps.
- Project evidence classification.
- Direct versus transferable project counts.
- Immutable input version references.
- Report access restrictions.
- Recruiter access after application withdrawal.
- Consistency of scoring across assessment contexts.
- Controlled correction and reprocessing.
- Prevention of client-controlled scoring configuration changes.

### 25.7 Security Tests

- Unauthenticated requests.
- Cross-user resource access.
- Cross-organisation resource access.
- Invalid file types.
- Oversized uploads.
- Rate limiting.
- Mass-assignment attempts.
- Forged organisation identifiers.
- Forged candidate identifiers.
- Expired and revoked sharing grants.
- Unauthorised CV downloads.
- Access to internal recruiter notes.
- Sensitive information leakage.
- Insecure direct object reference attempts.
- Unauthorised assessment result access.
- Access after organisation membership removal.
- Access to resources outside the relevant application scope.

Backend API tests should use Pest. API contract and frontend integration tests should verify that React consumes the documented response formats correctly.

## 26. MVP Scope Boundaries

The following functionality is included in the dual-sided MVP.

**Candidate functionality**

- Account registration and authentication.
- Candidate profile management.
- CV upload, extraction and correction.
- Project and experience evidence.
- Saved job descriptions.
- Candidate-side matching assessments.
- Vacancy browsing.
- Application submission and withdrawal.
- Application history.
- Candidate-data sharing controls.
- Assessment reports and recommendations.

**Recruiter functionality**

- Employer organisation creation.
- Organisation team invitations and membership management.
- Role-based recruiter permissions.
- Vacancy creation, editing and publication.
- Vacancy requirement extraction and correction.
- Application review.
- Authorised candidate and CV access.
- Recruiter-side candidate assessments.
- Evidence-based candidate fit explanations.
- Applicant filtering and sorting.
- Basic application status management.
- Shortlisting and internal review notes.
- Basic recruitment summaries.

The following are not required for the initial MVP unless separately approved:

- Full applicant tracking system functionality.
- Interview scheduling and calendar integrations.
- Automated recruitment campaigns.
- Job-board syndication.
- External ATS integrations.
- Automated hiring or rejection decisions.
- Global candidate database search.
- Unrestricted recruiter access to candidate CVs.
- Advanced recruitment workflow automation.
- Complex recruitment analytics.
- Subscription billing and payment processing.

These may be considered in later product phases.

## 27. Acceptance Criteria

The API specification will be considered implementation-ready when:

- [ ] All dual-sided MVP endpoints are documented.
- [ ] Candidate and recruiter user journeys are supported.
- [ ] Users can operate in both candidate and recruiter contexts.
- [ ] Authentication and session handling are established.
- [ ] Organisation creation and membership are supported.
- [ ] Organisation roles and permissions are established.
- [ ] Organisation-owned resources enforce tenant isolation.
- [ ] Candidate CV and profile access is private by default.
- [ ] Candidate sharing and access revocation are supported.
- [ ] Vacancy creation, versioning and publication are supported.
- [ ] Candidates can submit applications to published vacancies.
- [ ] Applications preserve submitted CV and vacancy versions.
- [ ] Recruiters can review authorised applications.
- [ ] Recruiters can initiate assessments against applications.
- [ ] Candidate-side and recruiter-side assessments use the same matching engine.
- [ ] Assessment scores are calculated server-side.
- [ ] Assessment inputs and completed results are versioned.
- [ ] Direct and transferable project evidence remain separate.
- [ ] Mandatory gaps and assessment coverage are exposed.
- [ ] Assessment explanations are evidence-based.
- [ ] Recruiter actions and candidate-data access are auditable.
- [ ] Pagination and filtering are standardised.
- [ ] Rate limiting and idempotency are specified.
- [ ] Asynchronous processing states and failure handling are documented.
- [ ] OpenAPI documentation is available.
- [ ] Backend tests cover API contracts and authorisation.
- [ ] Cross-user and cross-organisation access tests pass.
- [ ] The frontend can integrate without relying on database internals.
- [ ] Candidate-facing and recruiter-facing response data are appropriately separated.
- [ ] Application withdrawal and sharing revocation trigger the applicable access restrictions.
- [ ] Assessment results cannot be used as automated final hiring decisions.

## 28. Open Decisions and Pending Design Work

The following decisions must be finalised before or during implementation:

1. Final production domain and deployment topology.
2. Whether the frontend and API will share a parent domain for Sanctum stateful authentication.
3. Final document upload size and storage limits.
4. Background queue infrastructure and retry policy.
5. Report format: PDF, HTML or both.
6. API pagination conventions and maximum page size.
7. Whether assessment cancellation is supported after processing begins.
8. Exact privacy export and deletion workflows.
9. Whether API documentation will be generated from Laravel annotations or maintained through a separate OpenAPI source.
10. Implement and validate the approved candidate-data access lifecycle after withdrawal; Security/Privacy review remains pending.
11. General-purpose outside-application sharing is deferred from MVP; future enablement requires a separate decision/review.
12. Whether vacancy browsing is limited to registered users or includes publicly accessible vacancy pages.
13. Implement the approved new-ID reapplication and uniqueness behavior; physical enforcement and idempotency remain technical design.
14. Implement the approved candidate assessment summary/challenge; exact projection allowlist and authorization remain TL/Security/Privacy review items.
15. The final organisation membership invitation expiry and ownership-transfer rules.
16. The retention periods for applications, CV versions, recruiter notes, assessments and audit events.
17. Reconcile the approved application status graph and vacancy reopening rules across API/DB specifications; no additional transition is being decided here.
18. The exact permissions assigned to each organisation role and whether custom permissions are required.
19. The approved candidate-data access and document-download scope for each recruiter role.
20. The precise response-disclosure policy for unauthorised resource access.

These decisions must be documented before the affected functionality is implemented.

## 29. Document Approval

| Role | Responsibility | Status |
|---|---|---|
| Product Owner | Confirm product behaviour and MVP scope | Pending |
| Technical Lead | Confirm API architecture and security | Pending |
| Backend Developer | Confirm implementation feasibility | Pending |
| Frontend Developer | Confirm integration contract | Pending |
| Privacy / Compliance Reviewer | Review candidate-data access and retention | Pending |

**End of Document — HF-API-001 v2.0 (superseded working version)**

## 30. Phase 7B controlled reconciliation addendum

**Revision:** v2.1, 16 November 2026. This addendum governs conflicts with earlier endpoint/status/scope descriptions in this working draft. It defines API behavior requirements, not final request/response schemas or implementation. Technical Lead validation and independent Security/Privacy review remain required; no implementation is authorized.

### 30.1 Application lifecycle contract

Use the Product Owner-approved state graph: `SUBMITTED → UNDER_REVIEW`; `UNDER_REVIEW → SHORTLISTED` or `REJECTED`; `SHORTLISTED → UNDER_REVIEW` (reason recorded), `OFFERED` or `REJECTED`; `OFFERED → ACCEPTED`, `DECLINED`, `REJECTED` or distinct `OFFER_EXPIRED`; candidate withdrawal from `SUBMITTED`, `UNDER_REVIEW`, `SHORTLISTED` or `OFFERED` before acceptance; and authorized organization cancellation only from those same four states. `ACCEPTED`, `DECLINED`, `REJECTED`, `WITHDRAWN`, `CANCELLED` and `OFFER_EXPIRED` are terminal. No other transition is implied. The full actor/permission and audit matrix is governed by HF-DB-001/002 and Phase 6A/6B decisions.

`ACCEPTED` is the candidate's offer response. `HIRED` is not an application status by default and, if used, is a distinct downstream recruitment/employment outcome. Legacy `INTERVIEW`, `CLOSED` and `HIRED` require explicit mapping; do not silently equate them to approved states. Vacancy reopening permits new applications under the approved rules and never reactivates historical applications. Vacancy closure alone does not revoke access to active-review applications.

An application submission must bind the selected candidate profile, vacancy/version and owning organisation and, when supplied, its CV identity/version. CV is optional at submission. A no-CV application is identifiable as awaiting CV evidence and cannot be assessed. Recruiter assessment requires a supplied and validated CV version; assessment records pin the exact version and later uploads do not silently replace it. At most one active application exists per candidate profile/vacancy. Concurrent submission and vacancy close/reopen races must be handled transactionally. Retry is idempotent; before replaying a prior submission response, re-evaluate caller authorization. Do not disclose an application merely because a retry key matches. The idempotency persistence mechanism and exact replay period/response are unresolved technical design; no endpoint schema or store is selected here. Duplicate historical applications must be profiled/remediated before enforcement.

Withdrawal is candidate-confirmed and terminal. Reapplication after withdrawal creates a new independent application ID/history while the vacancy accepts applications. Rejected applications remain terminal. Exceptional reconsideration creates a new linked application ID, with authorized decision, reason and audit; normal vacancy/eligibility checks apply and the original is not reactivated or granted renewed recruiter access. Offers record issue and response-deadline times; authorized pre-expiry extension requires reason; expiry is distinct from decline/rejection. No default duration is specified. A new offer is an explicit authorized decision.

### 30.2 Persistent application drafts

Drafts are candidate-private, editable/deletable by the candidate, inaccessible to recruiters and separate from submitted applications. They create no assessment or recruiter-access record, do not consume active uniqueness, and do not block a valid submission. Submission runs normal validation/eligibility and creates the immutable application snapshot. Expiry is configurable; no duration is approved. Conceptual draft operations must be documented in a later API contract; this addendum does not prescribe endpoint paths, payloads, persistence or a `DRAFT` application status.

### 30.3 Assessment summary and challenges

Candidate access is limited to a controlled, version-specific summary of the candidate's own application assessment: approved overall/category scores, evidence coverage, evidence explanations, missing/uncertain evidence and source context. Exclude confidential recruiter deliberations, other candidates' data and internal security/investigation signals. Candidate and recruiter projections are separate. A challenge references the application and assessment version. An authorized reviewer may uphold, correct facts or request a new assessment; record the outcome/explanation, preserve prior completed versions, notify the candidate and do not change application status automatically. Exact response fields, challenge operations and disclosure allowlist require Technical Lead and Security/Privacy review; no endpoint schema is approved here.

### 30.4 Access, sharing and MVP scope

One application access-lifecycle policy governs withdrawal, final rejection, cancellation and retained records. Withdrawal immediately revokes ordinary recruiter access. On final rejection, ordinary recruiter review and access to the application assessment/supporting evidence ends, including view/download through ordinary recruitment workflows (PO-PACK-01; HF-US-001 v2.1 US-050). Exceptional audit/legal access requires separate authorization and is not ordinary recruiter access. Candidate access to their own permitted summary follows the separate approved policy. Vacancy closure alone does not revoke access to active-review applications. Rejection does not set retention, deletion or legal-hold periods. Retained records may not be reused for another recruitment assessment and exceptional access must be purpose-bound and audited. Re-evaluate authorization for new reads, previously issued links, caches/temp data and queued work before execution/publication. Retention periods and exceptional access remain pending independent Security/Privacy review; Technical Lead enforcement validation and QA evidence are also pending.

Recruiter notes are excluded from MVP (DB2-OD-025); associated note endpoints and user flows must not be represented as active MVP requirements. General-purpose outside-application sharing is deferred (DB2-OD-011); existing grant concepts may remain as future capability but endpoints must not imply MVP enablement. Application-scoped recruiter access is separate from sharing grants. Organization-level membership and permissions govern access; vacancy assignment is deferred (DB2-OD-017), and membership alone does not authorize unrestricted candidate data. Candidate self-assessment is permitted against owned or explicitly authorized shared JDs (DB2-OD-020); inspect current JD authorization first, and do not assume CV-sharing grants apply to JDs.

### 30.5 Decision and review status

Approved Product Owner decisions supersede stale PO “open decision” entries in §28. Technical questions remain open for state serialization, replay behavior, draft operations, offer-processing races, challenge resource/allowlist, JD authorization and access revocation. Technical Lead review is not Security/Privacy review. Security/Privacy remains pending for withdrawal/cancellation consequences, drafts, candidate assessment disclosure/challenges, access revocation, RLS/roles and retention. No API implementation or implementation authorization is granted.

## 31. Approved requirements alignment — v2.3

HF-API-001 v2.3 is reconciled to HF-SRS-001 v2.1 and HF-US-001 v2.2. PO-PACK-02 permits CV-free application submission but blocks recruiter assessment until a CV is supplied and validated; assessment provenance pins the exact version. PO-PACK-01 ends ordinary recruiter assessment/evidence access after final rejection. These are policy rules, not endpoint schemas or implementation approvals; validation behavior, authorization, and provenance enforcement require Technical Lead validation, Security/Privacy review and QA tests. The organisation-create endpoint, response membership and initial-role examples remain proposals only (PO-PACK-07); comparison/ranking permissions remain unresolved (PO-PACK-03).

The API uses the approved lifecycle and access rules recorded in SRS §5.7 and the Product Owner decisions. Technical Lead validation is pending for the post-Phase-7B requirements amendments and specific request/response, concurrency, idempotency, draft, offer, challenge and authorization details. Security/Privacy and QA approvals remain pending. This update does not approve implementation.

**Revision:** v2.3, 17 November 2026. Added explicit requirements conflict and conditional-contract status; clarified CV submission and organisation creation examples. No application code or API implementation was changed.

**End of Document — HF-API-001 v2.3**
