# Identity mapping design and database impact

## Status

Proposed for Database Architect, Technical Lead, Security/Privacy, QA and independent review. Separate Product Owner database implementation authorization is required. No live schema inspection or database connection was performed.

## Evidence and gap

HF-DB-002 v1.5 §§6.1 and 7.1 specify UUID users and candidate_profiles, with a unique non-null candidate_profiles.user_id referencing users.id. This already establishes the intended one-to-zero-or-one relationship. Section 8.5 describes separate organisation memberships. These are working design specifications, not proof of deployed objects.

The runtime migration source `backend/database/migrations/0001_01_01_000000_create_users_table.php` defines integer users with email, name, password and verification timestamp, without account_status or a candidate profile FK. `2026_12_17_000001_create_prototype_domain.php` defines demo_actors and demo records. `2026_12_18_000001_extend_prototype_recruitment_workflows.php` extends demo workflows. No migration creates the specified candidate_profiles relationship. The existing candidate profile controller resolves demo actors and encrypted file storage through CandidateProfileStore. Neither actor IDs nor email matching establish ownership by Laravel users.

The gap is partially designed and missing from the runtime schema. Actual database state remains unknown until separately authorised inspection. No automatic association of existing records is justified.

## Proposed relationship

Retain existing runtime users.id as the stable account key for this prototype proposal, and create a separate candidate profile identifier. Enforce unique non-null user_id referencing users.id with a restrictive foreign key. Do not use demo_actors. This additive compatibility option requires explicit approval of the integer-key deviation from the UUID working design. Alternative adoption of the complete UUID working schema requires a separately scoped migration and identifier reconciliation; it is not part of this proposal.

Create a profile only through an authorised candidate onboarding path after email verification. Account authentication alone grants no candidate or recruiter membership. The product owner must confirm how candidate onboarding entitlement is recorded and how existing accounts are classified. A profile is private by default. Resolve it by the authenticated user ID on every request; never trust a supplied candidate ID. Return a clear not-provisioned response until onboarding succeeds. Do not grant recruiter privileges.

Use a transaction, lock the account row, and rely on the unique user_id constraint to prevent concurrent duplicates. Retry a uniqueness race by re-reading the same authenticated account's profile. Validate fields server-side. Do not split a full name into invented first and last names; settle required name fields in onboarding against the approved requirements. Use a revision or row lock for updates.

Keep account status and profile visibility distinct. The existing users migration lacks account status, so suspension enforcement requires separately approved lifecycle design. Restrict deletion while historical records reference the profile. Define deactivation and retention through approved policy before implementation. Historical application and assessment snapshots retain their original profile/CV/version references and never derive from mutable current profile data.

## Proposed database package for review

The following proposed objects and changes are subject to approval. No migration or SQL has been executed.

| Object | Proposed definition |
| --- | --- |
| candidate_profiles | Primary key id, runtime-compatible bigint; non-null bigint user_id; required first_name and last_name VARCHAR(100); nullable phone_number VARCHAR(30), professional_title VARCHAR(180), location VARCHAR(255), professional_summary TEXT; profile_visibility VARCHAR(30) default private; created_at and updated_at timestamps. |
| Ownership constraint | Unique user_id and foreign key to users.id with delete restricted. Unique index provides lookup coverage. Visibility constrained to approved values after policy confirmation. |
| Account status | Evaluate adding account_status VARCHAR(30) and approved lifecycle constraints separately. Do not infer active status for existing records. |

This package covers identity only. Structured profile sections, CV storage/version references, current selection, applications and assessments require a separate object-by-object mapping and approval against actual runtime schema. Do not claim the identity proposal enables these workflows alone. No change to HF-DB-002 or its 46-table inventory is authorised here.

## SQL for review only

Unapproved PostgreSQL proposal. Do not execute. Assumes an existing public.users table with bigint primary key matching the prototype migration. Confirm the live schema and naming conflicts under separate authorization. This does not add account lifecycle or entitlement fields. Visibility is restricted to private until an approved policy permits other values. PostgreSQL identity sequence ownership is managed by the table.

```sql
BEGIN;
CREATE TABLE public.candidate_profiles (
    id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    user_id bigint NOT NULL,
    first_name varchar(100) NOT NULL CHECK (btrim(first_name) <> ''),
    last_name varchar(100) NOT NULL CHECK (btrim(last_name) <> ''),
    phone_number varchar(30),
    professional_title varchar(180),
    location varchar(255),
    professional_summary text,
    profile_visibility varchar(30) NOT NULL DEFAULT 'private'
        CHECK (profile_visibility = 'private'),
    created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_candidate_profiles_user UNIQUE (user_id),
    CONSTRAINT fk_candidate_profiles_user FOREIGN KEY (user_id)
        REFERENCES public.users(id) ON DELETE RESTRICT
);
COMMIT;
```

Rollback proposal for an unused, empty table only. The exclusive lock prevents concurrent inserts between the check and drop. Existing dependencies cause DROP to fail without CASCADE. If data exists, abort and prepare a reviewed recovery plan. This is not authorization to run rollback.

```sql
BEGIN;
LOCK TABLE public.candidate_profiles IN ACCESS EXCLUSIVE MODE;
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM public.candidate_profiles) THEN
        RAISE EXCEPTION 'Profile data exists; use reviewed recovery plan';
    END IF;
END
$$;
DROP TABLE public.candidate_profiles;
COMMIT;
```

The SQL is a review draft for the additive option. It omits structured child records and CV persistence pending separate mapping. No account status default or entitlement is inferred. Technical review must confirm UUID versus bigint, field requirements, lifecycle policy and compatibility with the working design before authorization.

## Existing data and rollback

No automatic migration from demo actors or files. Inventory existing accounts and any real candidate records only in an authorised environment, then reconcile with explicit ownership evidence. Existing accounts remain unprovisioned until approved onboarding. Preserve historical data. Before any authorised change take and verify a protected backup, record counts and constraints, and test restoration in isolation. Roll back application routing first. Drop a newly created empty table only after confirming no records or references; otherwise use a reviewed forward recovery plan.

## Verification plan

In separately authorised isolated infrastructure test account registration and verification, candidate onboarding and duplicate/concurrent requests, foreign-key and uniqueness enforcement, own-profile retrieval and updates, cross-account denial, stale revisions, historical snapshot preservation and rollback after partial failure. Verify no organisation or membership is created. Review privacy defaults and sensitive logging. Validate identifier types against the live approved environment before applying changes.

## Review and authorization

Database Architect design approval pending. Technical Lead integration review, Security/Privacy ownership challenge, QA acceptance review and independent challenge pending. Product Owner authorization required for schema changes and any unresolved onboarding policy. No database execution, migration, provisioning, or approval is implied.
