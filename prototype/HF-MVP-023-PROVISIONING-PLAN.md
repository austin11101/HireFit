# HF-MVP-023-R1 controlled provisioning plan

Version 1.0 · 21 December 2026 · BLOCKED — SEPARATE AUTHORIZATION

## Common controls

No accounts, roles, organisations or database writes are authorized by this plan. After explicit decisions and separate implementation and isolated-environment authorization, use Laravel's real account creation, password hashing, verification and session mechanisms. Use generated unique credentials delivered through an approved secret channel. Never store credentials in source, browser bundles, logs or reports. Restrict to the verified isolated MVP environment, disable in production, and use synthetic data only. Keep demo identities separate.

| Persona | Required records and proposed provisioning | Synthetic data and verification | Cleanup |
| --- | --- | --- | --- |
| MVP Admin | Verified user and explicit expiring platform grant issued by the approved independent authority. Platform grant design and permissions remain undecided. | Redacted platform health and scoped audit information where implemented. Verify allowed and denied operations, expiry and revocation. | Revoke grant, invalidate session and follow approved retention. |
| MVP Recruiter | Verified user, approved synthetic organisation, explicit active membership with scoped role. Operator creation and initial administrator require approval. No implicit owner. | Synthetic vacancies and authorised application projections only. Verify membership, tenant isolation and revoked access. No discovery, ranking or unrestricted CVs. | Revoke membership and sessions; retain required audit history. |
| MVP Candidate | Verified user and unique candidate_profiles.user_id ownership. Create through an approved onboarding step in a transaction. | Synthetic profile, projects, skills, education, CV versions and current selection only when storage and scanning are approved. Verify own access after login and denial to another account. | Revoke access and use approved retention/deletion procedures. |

## Release gates

1. Product Owner decides the three policy packs.
2. Database Architect and Technical Lead review exact runtime changes and constraints. Obtain separate database implementation authorization.
3. Platform and Security/Privacy independently verify isolated environment, credentials, network, privileges, data and cleanup.
4. Implement reviewed grant and ownership enforcement, then provision with an authorised operator using an audited, idempotent mechanism. Never reset an existing account by email match alone.
5. QA independently tests the browser and database evidence. Stop and revoke access on failure.

Account identifiers and credentials are intentionally unassigned until the provisioning authority establishes them. No seeder or production access is enabled by this plan.
