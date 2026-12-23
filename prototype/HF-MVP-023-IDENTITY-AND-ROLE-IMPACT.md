# HF-MVP-023 identity and role impact

## Static findings

HF-DB-002 v1.5 §§6.1, 7.1, 8.1–8.5 specify central users, a unique candidate profile user link, organisations, permissions, organisation roles, role permissions and memberships. Organisation membership has unique (organisation_id, user_id) and a composite organisation/role foreign key. Only active memberships authorise ordinary organisation access. These are working specifications. Runtime migrations define integer users and separate demo actors, not the proposed production role structures. Actual deployed schema is unverified.

## Proposed authority model

Candidate access requires a verified eligible account and its unique owned candidate profile. A recruiter requires a separately authorised active organisation membership and permission for each operation. An organisation administrator operates within that same organisation and approved permission set. Platform administration is a distinct authority and cannot be inferred from an organisation role or registration. No self-service assignment or client role claims.

No platform-wide role grant mechanism has been established in the inspected runtime. Confirm approved requirements and governance for platform administrator grants, revocation and audit before proposing a new structure. Do not add a global administrator flag to users or treat a recruiter as platform administrator. Organisation creation and initial ownership remain subject to Product Owner decisions.

## Database impact

Preserve the prior identity proposal and its bigint compatibility caveat. Evaluate the existing working design before introducing any objects. For a separate authorised runtime design, organisation identifiers, membership user foreign keys and role foreign keys must use compatible types. Enforce unique organisation/user membership, unique organisation/role key and composite organisation/role reference, unique role/permission pairs and permission slugs. Index foreign-key lookups and check membership status on each access. Revocation must preserve historical records.

The runtime prototype has demo_organisations and demo_actors. These cannot establish real organisation access. Do not backfill membership or roles from demo data, email, client input or account creation. Any initial grant requires a separately approved authority and auditable workflow. Do not automatically promote users.

## Review and verification

Database Architect must validate compatibility, constraints and migration/rollback against authorised schema evidence. Technical Lead must review endpoint enforcement. Security/Privacy must challenge cross-tenant, suspended/revoked membership, privilege escalation and platform access. QA must verify active versus revoked memberships, cross-organisation role rejection, candidate isolation and historical preservation. Independent review and Product Owner decisions remain pending.

No schema changes, migrations, live inspection or database operations were performed. This proposal grants no role or implementation authorization.
