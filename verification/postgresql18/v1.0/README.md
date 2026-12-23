# HireFit PostgreSQL 18 verification fixture v1.0

**Design for independent review only. Execution and provisioning are not authorised.** The source is [schema.sql](schema.sql). This is a deliberately reduced synthetic model, not HF-DB-002, a migration, an ERD approval or a production schema. No application or protected database may use it.

## Inventory and mapping

| Table | Purpose and integrity |
|---|---|
| organisations | Tenant identity |
| candidates | Synthetic candidate identity |
| actors | Synthetic principal identity |
| memberships | Actor/organisation composite key and review flag |
| vacancies | Organisation owner and accepting flag |
| vacancy_versions | Vacancy/version composite key and requirements |
| cv_versions | Candidate/version identity, validation flag, digest and composite reference key |
| applications | Candidate/vacancy, status, pinned submission version, nullable CV pair, same-candidate/vacancy predecessor |
| assessments | Application/candidate/vacancy and CV/version ownership FKs, requirement version and input/result data |
| request_receipts | Actor/operation/key uniqueness, fingerprint and application receipt |
| work_items | Unique input key, input snapshot, attempt, claim token, state and result |

The partial unique index covers submitted, under_review, shortlisted and offered while awaiting response. Status representation must enforce that meaning. CHECK plus MATCH SIMPLE permits both CV fields null or both present and validates the non-null tuple against its candidate. Assessment CV references are non-null. The composite predecessor FK prevents cross-candidate/vacancy links. Primary and unique keys supply reference indexes; additional performance indexes are outside this fixture.

Actor and candidate IDs are separate namespaces. The test harness must explicitly bind a synthetic actor to its candidate and derive tenant access from current membership. No RLS is defined. The fixture cannot prove production RLS or identity enforcement. Assessment eligibility, exact permitted CV association, append-only history, claim ownership, retry and replay semantics require transaction-level application checks. Worker lease expiry and durable dispatch are not modelled.

HF-DB-002 v1.5 §§5, 13, 19, 33–34 and HF-DB-003 supply working concepts. This fixture selects test mechanisms for active uniqueness and replay only, with no change to the 46-table inventory. Membership capability is synthetic and does not decide PO-PACK-08. Application checks must establish current membership, purpose, CV validation and the permitted association at assessment time. Foreign keys alone cannot establish those conditions or immutable history.

## Synthetic fixtures

Use numeric IDs only, no names, contact data, CV bytes or real credentials. Organisations 10/20, candidates 101/102, actors 201/202, memberships 201→10 and 202→20, vacancies 301→10 and 302→20, each version 1. CVs 401→101 and 402→102, version 1, with synthetic digest labels. Include a second unvalidated version for candidate 101. Use separate per-case application and assessment IDs. Use intentionally mismatched IDs and null pairs only in negative cases. No fixtures are inserted by this artifact.

## Verification trace

| Scenario | Required future evidence |
|---|---|
| Concurrent submission and uniqueness | Two independent connections contend on the same candidate/vacancy for each of the four active statuses; only one active row survives. Verify terminal history permits an eligible new ID. |
| Lock ordering and rollback | Coordinate vacancy/application locks with barriers; abort one transaction after writes and verify no partial application, receipt or work item. Record lock waits and retry outcomes. |
| CV pairing and ownership | Both null accepted for submission; half-null and foreign candidate/version rejected. Assessment requires validated associated CV, checked by application transaction. |
| Assessment context | Verify exact input version, configuration, engine and evidence; reject mismatched ownership. Concurrent edits must not change prior snapshots. |
| Tenant isolation | Use distinct actors and organisations; check scoped application queries and revoked membership. Table ownership and SQL constraints alone do not enforce tenant access. |
| Replay | Same actor/operation/key and fingerprint returns one authorized receipt; conflicting fingerprint rejected. Test unique-key races and transaction rollback. |
| Worker replay | Claim a work item, interrupt before/after commit, redeliver and check one logical result. Verify current authority and input snapshot before publication. Lease expiry and durable dispatch are not modelled. |

## Proposed provisioning procedure

Separate execution authorization is required. First pin the artifact checksum and an approved PostgreSQL 18 image digest. Use a fresh disposable container with network disabled, no published ports, no host sockets or protected mounts, ephemeral tmpfs storage and synthetic credentials. No inherited connection strings or cloud credentials. Use a dedicated non-superuser test role with only fixture permissions. Identify the container and its fresh database by an unpredictable run ID.

Before any write, verify container network and mount configuration, server major version, database name, role, instance identity and absence of pre-existing objects. Fail closed on any mismatch. Provision only the reviewed artifact in a single explicit transaction, with a controlled search path. SET LOCAL requires that transaction. Confirm the resulting inventory and checksum before synthetic DML. Never use Compose startup, Laravel migrations, seeders or RefreshDatabase. The eventual exact command and image digest require execution approval.

## Proposed cleanup procedure

After an authorised run, record redacted results and instance identity. Stop only the verified disposable instance and discard its ephemeral storage. Verify removal of that instance and its temporary resources. If identity differs, stop and escalate. Never issue broad volume cleanup, schema drops against shared databases or commands against protected environments.

## Compatibility and limitations

The SQL uses PostgreSQL 18-supported relational constructs, JSONB, partial indexes, composite foreign keys and transaction-local search paths by design. Compatibility has not been executed or verified. The artifact does not establish production RLS, application authorization, file scanning, durable messaging, immutable storage or the complete physical model. Application-level checks and independent tests remain necessary. Design review does not authorise execution.
