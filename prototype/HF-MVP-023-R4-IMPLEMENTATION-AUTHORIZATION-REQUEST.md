# HF-MVP-023 R4 separate authorization requests

21 December 2026 · **Both blocked for approval consideration**

Baseline [v0.3](HF-MVP-023-R4-IMPLEMENTATION-PROPOSAL-v0.3.md) SHA-256 `55BD134D47AB5A484DA5C6205F277F16BD141F8A89A0423AD933B398579C7AE6`. These are separate proposed scopes. Neither is approved by R4.

## A. Database implementation authorization

Proposed scope is additive users.account_status and operator_authorities, platform_permission_catalogue, platform_grants, organisations, organisation_roles, permissions, role_permissions, organisation_memberships, organisation_ownership_events, candidate_profiles, operation_receipts and audit_events, as specified in the [physical design](HF-MVP-023-R4-DATABASE-PHYSICAL-DESIGN.md). Reconcile existing compatible objects first. No change to users.id or HF-DB-002 inventory.

Future permitted environment would be one explicitly identified disposable PostgreSQL instance with synthetic data. Permit only reviewed additive migration specifications, constraint verification, rollback rehearsal and isolated concurrency tests. No protected database access, real data, unrelated objects, production deployment or executable migrations under this request draft.

**Blocked.** Exact target identity, object collision inventory, complete FK/status constraints, migration filenames and per-step lock budgets, verified restore, authority designation and independent review remain outstanding. Supply a new reviewed version and checksum before requesting approval. Separate permission is required for any target inspection or execution.

Decision fields remain pending for final version and checksum, environment identity, exact migration specifications, authorized operations, reviewers, Product Owner decision, date and conditions.

## B. MVP account and access provisioning

Proposed scope is one synthetic Admin account with explicitly approved expiring read grants, one synthetic Recruiter account with one controlled organisation and explicit initial owner membership, and one active verified synthetic Candidate account explicitly entering onboarding for one private profile. Assign the initial owner explicitly. Do not grant implicit creator ownership. A separately approved independent operator is required for each action.

**Blocked.** Request only after database and backend authorization controls have been separately approved, implemented and verified. Identify the exact disposable environment, operator identities, approved permission catalogue, duration, credential delivery and revocation, audit evidence, cleanup and browser/API scenarios. Security and Platform must independently verify isolation before writes. No real data, startup provisioning, demo linking or production credentials.

Decision fields remain pending for environment, account and scope manifest, prerequisite evidence, provisioning procedure, Product Owner decision, date and conditions.

Approval of A cannot authorize B. Neither authorizes Git publication or production deployment.
