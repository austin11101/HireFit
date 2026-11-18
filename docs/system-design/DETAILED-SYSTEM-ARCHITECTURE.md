# Detailed System Architecture

**Status:** Proposed MVP architecture · **Version:** 1.0 · **Approval:** none claimed

## Architectural shape

Propose one responsive frontend application with distinct candidate and recruiter route shells, one backend application exposing a versioned REST API, one PostgreSQL database, private object storage, a managed durable queue, and a separately deployed background worker using the same backend artifact. Backend code is a modular monolith with explicit domain boundaries; the managed queue is outside the application network and has authenticated producer/consumer paths. The worker is not a new microservice boundary. Deploy frontend and API separately only if the selected hosting model makes that operationally simpler.

This is a maintainable MVP default: it minimizes distributed transactions, duplicated authorization and deployment overhead while preserving module seams. Separate services become a later option only if measured load, team ownership, provider isolation or availability requirements justify them.

## Client decision

Recommend one frontend application with candidate/recruiter route groups, shared design system, auth/API plumbing and role/permission-aware navigation. The audiences have substantially different workflows, but a single repository/build/deployment avoids duplicate auth, components and accessibility work. Keep candidate and recruiter shells/layouts separate inside the application, with route and data boundaries enforced by the backend. Reconsider two applications if independent release cadence, branding, regulatory boundary or team scale becomes material.

## Request/data flow

Browser HTTPS → versioned REST API → authentication and policy checks → domain module/application service → PostgreSQL transaction and/or private object access. Long-running parsing, matching, expiry and notification tasks are placed on a durable queue; workers reload data and recheck lifecycle/authorization before acting. External notification and extraction services are adapters behind provider boundaries. No provider or cloud deployment has been selected.

## Cross-module rules

- Modules own their invariants and expose application-level commands/queries; avoid direct cross-module table writes.
- Submission is an application transaction: validate vacancy, candidate/CV/JD versions, eligibility and active uniqueness; write immutable context and outbox/job intent atomically where feasible.
- Assessment outputs reference immutable input versions/configuration; challenge correction creates a new linked result and preserves prior result.
- File access is mediated by a backend service. Signed links are short-lived and issued only after authorization; workers reauthorize on use.
- Tenant context is derived from authenticated identity and membership, never trusted from a client-provided organization ID.
- Audit records capture actor, action, target, purpose/reason where required, and correlation ID without copying sensitive file content into logs.

## Diagram and trace

See [D02 container architecture](diagrams/rendered/D02-container-architecture.svg), [D03 backend components](diagrams/rendered/D03-backend-components.svg), [D04 frontend architecture](diagrams/rendered/D04-frontend-architecture.svg), [D11 access boundaries](diagrams/rendered/D11-tenant-authorization.svg), and [D12 deployment proposal](diagrams/rendered/D12-deployment-architecture.svg). Detailed alternatives and approvals are in [Design Decision Register](DESIGN-DECISION-REGISTER.md).

## Decisions still required

Validate stack versions, identity/session topology, backend authorization and RLS relationship, object store/scanning, external extraction provider and data residency, queue/outbox choice, deployment region, SLO/RPO/RTO, audit/retention policy and cost envelope. Technical Lead and Security/Privacy approvals remain separate.
