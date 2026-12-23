# Recruiter experience implementation

## Current correction pass

The local prototype now supports vacancy drafts, editing, requirement confirmation, publication, closure and archiving. Reopening and exceptional lifecycle actions require a separate demo management capability. Local rule-based extraction produces unconfirmed suggestions.

Shortlists are independent of application status. Application transitions record actor, time, reason and previous/new values. In-app notifications, offer responses and deadline handling, scoped history, and linked reconsideration are available. Candidate discovery consent is recorded, with discovery itself gated pending the approved visibility boundary.

See [the current coverage report](RECRUITER-USER-STORY-VALIDATION.md) for remaining limitations. Organisation creation and membership policy, secure document access, candidate discovery, comparison and production authentication remain outstanding or deferred. The sections below describe the earlier implementation baseline.

## Scope and authority

This is a local prototype extension. HF-SRS-001 v2.1 and HF-US-001 v2.2 remain the requirements baseline. HF-API-001 v2.3 and HF-ARCH-001 v2.3 are working designs. This work grants no additional approval.

## Screens and integration

| Screen | Implementation |
|---|---|
| Dashboard | Counts of visible applications, submitted and shortlisted records, vacancy activity, quick navigation and recent activity. Counts exclude restricted records. Interview counts are unavailable. |
| Organisation and team | Read-only organisation name and recruiter directory from the scoped organisation endpoint. Invitation, branding and permission changes remain unavailable. |
| Vacancies | Search, sorting, visible application counts and navigation to the inbox. Create and edit forms are local previews with validation. No save or publish occurs. |
| Applications | Search and filters for vacancy, status, dates, CV and assessment availability. Review opens the individual application and scoped evidence. Existing review and status actions remain connected. |
| Candidate evidence | Attached CV version, validation and synthetic evidence references from the authorised application endpoint. Full profile, document downloads and external verification are unavailable. |
| Assessments | Individual results, evidence coverage, working weights and methodology version using stored results. No ranking or comparison. |
| Interviews and discovery | Clearly labelled unavailable. Interview form is a local preview. Discovery requires approved discoverability controls. |
| Reports and settings | Descriptive counts from visible records and read-only demo profile. Account and preference changes are unavailable. |

## Components and routes

RecruiterViews provides recruiter screens and previews. recruiterLogic contains inbox filtering and metrics. PortalViews supplies shared icons and candidate navigation. The main application retains the shared layout and existing application actions.

The existing /api/v1/workspace, application actions and assessment endpoints remain in use. GET /api/v1/organisation supplies the recruiter-only directory. GET /api/v1/applications/{id}/evidence returns the application-linked CV version and synthetic evidence for an accessible application.

## Privacy and limitations

The local identity selector uses public demo tokens. It provides no production authentication. Server-side checks scope organisation and application access and exclude rejected or withdrawn applications from ordinary recruiter access. No global CV library is exposed. Synthetic evidence is preclassified. Avoid real candidate information.

The prototype has no vacancy publication, invitations, team permission management, interviews, notifications, account management, document download or candidate discovery API. Preview forms do not persist changes. Production integration requires approved contracts and server-side authorization for each operation. Recruiter notes remain deferred under DB2-OD-025. Candidate comparison and ranking remain paused under PO-PACK-03.

## Review and next phase

Validation completed locally with 14 backend tests and 81 assertions, 6 frontend tests, TypeScript checks, a Docker production build and git diff whitespace checks. Browser checks covered recruiter navigation, organisation data, the vacancy preview, the inbox and individual evidence rendering. Responsive styles are present. Independent device testing and formal QA acceptance remain pending.

The independent technical review identified the need to keep interview counts unavailable, label visible-record metrics and validate preview dates. These findings were incorporated. Independent Security/Privacy, QA and Product Owner approvals remain outstanding.

Prioritize reviewed vacancy and organisation management contracts, authenticated permission controls, audited status transitions and secure document access. Coordinate remaining policy decisions before implementing affected workflows.
