# Frontend Architecture

**Status:** Proposed frontend design · **Version:** 1.0

## Application shape

Recommend one React/TypeScript frontend with two product shells: candidate and recruiter/organization administration. Shared code includes accessible UI primitives, form validation helpers, API client, session state, error/loading/empty states, notification presentation and telemetry redaction. Candidate/recruiter domain screens and navigation remain separate. Do not make a second app solely to create a visual role boundary; server authorization remains mandatory.

## Component layers

1. **App/bootstrap:** configuration, router, error boundaries, session initialization.
2. **Auth/session:** login, logout, verification/recovery, current principal and organization context; avoid persisting unnecessary sensitive claims in browser storage.
3. **API client:** typed versioned REST requests, CSRF/session handling as chosen, correlation IDs, normalized errors and retry policy only for safe/idempotent calls.
4. **Guards/navigation:** UX-level authentication, role and capability filters; never considered security enforcement.
5. **Shared UI:** accessibility-first fields, tables, dialogs, file upload, status chips, pagination, notification and audit-safe error reporting.
6. **Candidate shell:** candidate dashboard; profile/CV/project management; job discovery; draft/submission; own assessment summary and challenge.
7. **Recruiter shell:** organization/vacancy/JD management; authorized applicant pipeline; candidate review; assessment result and allowed workflow actions.
8. **Organization admin:** membership/permission management, subject to the approved organization-level model.

## State and privacy

Server is the source of truth for application lifecycle, draft state, assessment versions and permissions. Keep unsaved draft form state local only as a UX optimization; persistent draft is backend-held candidate-owned data. Never trust a hidden button or client route as permission. Clear sensitive cached state on logout and identity/organization switch; avoid caching private CV/result data in service workers or shared browser storage unless specifically reviewed. Use explicit field projections for candidate and recruiter assessment views.

## Key journeys

- Candidate uploads and reviews extraction, edits profile/project evidence, saves private draft, validates and submits, then follows status and sees/challenges own assessment.
- Recruiter manages organization-owned JD/vacancy, reviews eligible applications through organization membership, sees an authorized recruiter result projection and advances only permitted transitions.
- Navigation presents only likely available actions based on capabilities, but API responses remain authoritative. A 403 response is handled as an access boundary, not hidden by stale client state.

See [D04](diagrams/rendered/D04-frontend-architecture.svg). Route names and component hierarchy are illustrative pending API and UX review.
