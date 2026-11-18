# Security and Tenant Isolation Design

**Status:** Conceptual requirements and unvalidated technical proposal · **Version:** 1.0

## Principal authorization model

Authenticate user, derive candidate ownership and active organization membership on the server, evaluate action/resource policy, establish trusted request/transaction context, then execute narrowly scoped data access. Organization-level memberships/permissions are the MVP business decision; organization membership does not automatically authorize every candidate profile or every assessment field. Application-scoped recruiter access additionally requires organization ownership, application state and purpose policy. Application access is independent of future sharing grants.

## Data scopes

- Candidate-private: profile, CVs, projects/evidence, drafts, own assessment projection and challenges.
- Organization-private: organization, memberships/permissions, own vacancies/JDs and permitted operational data.
- Application-bridged: submitted snapshots, review access while permitted, recruiter result projection and lifecycle history.
- Restricted retention: withdrawn/rejected/cancelled records may remain for approved purposes. Withdrawal revokes ordinary recruiter access. Final rejection also ends ordinary recruiter access to the assessment and supporting evidence, including view/download (PO-PACK-01; HF-US-001 v2.1 US-050). Exceptional audit/legal access requires separate authorization and must be purpose-bound and audited. Retention/deletion/legal-hold periods are not set by this decision; Security/Privacy review and technical/QA enforcement validation remain pending.
- Operational: audit, notifications and queue state use least privilege and minimized payloads.

## RLS boundary

Propose backend authorization as mandatory; evaluate PostgreSQL RLS as defense in depth, not sole authorization. Do not treat client tenant IDs or mutable session variables as trusted identity. Review non-owner runtime role, no `BYPASSRLS`, table-owner/FORCE behavior, connection pooling, transaction-local context, job identities, system tables, support tools, grants, backups and every access path. No RLS policies or controls have been deployed or validated. D11 communicates concepts only.

## Lifecycle and data protection

After withdrawal, reauthorize every API read, file download/link, assessment, cached result and queued job. Rejection and vacancy closure have distinct approved consequences. Candidate can access own allowed assessment summary/challenge; confidential reviewer deliberation and security signals are excluded. Audit records should include actor, resource, action, purpose, time and correlation while excluding unnecessary document/result payloads. Define retention/deletion/anonymization for rows, object files, derived data, backups, queues and logs before production.

## Review gates

Security/Privacy remains pending for tenant isolation, RLS, candidate/recruiter projections, revocation, retained access, files, external extraction/AI, audit and retention. Technical Lead must validate mechanism and threat boundaries. See [D11](diagrams/rendered/D11-tenant-authorization.svg); conceptual lines are not evidence of implementation.
