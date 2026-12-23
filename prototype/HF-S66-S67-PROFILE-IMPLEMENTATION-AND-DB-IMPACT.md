# HF-S66 / HF-S67 — Profile implementation and database impact

## Structured prototype update

The local candidate portal now provides section editing for personal details, summary, employment, education, skills and projects, with add/edit/remove for repeatable records, validation, private preview and informational completion. The prototype uses encrypted private files keyed to the authenticated demo actor, an exclusive lock and revision checks. The Compose `profile-data` volume retains them across API container replacement. The application key must remain stable. This is single-host prototype storage and requires separate review before use with real candidate data or multiple hosts. The demo identity mechanism is limited to local testing.

| Section | Requirement and mapping | Scope |
| --- | --- | --- |
| Personal details | FR-006, FR-064, US-004, working §7.1 | Name, phone and location. Account email remains verified separately. Country can be included in location; no separate country field is assumed. |
| Summary | FR-064, working §7.1 | Headline and summary. |
| Employment | FR-065, US-029, working §7.3 | Employer, title, type, dates, current status, responsibilities and technologies. |
| Education | FR-067, US-031, working §7.4 | Institution, qualification, field, dates and current study. |
| Skills | FR-066, US-031, working §7.2 | Candidate-entered skill, category, experience and proficiency. |
| Projects | FR-068–075, US-030, working §7.6 | Nullable name and description, contribution, technologies and dates. |
| Career preferences and links | No approved field-level policy identified | Displayed as pending, including salary and work authorisation. |
| CV documents | FR-073–074, US-005–007 | Existing versions and validation status shown. Upload and supporting-document processing remain separate. |

No CV extraction is imported into this store. Candidate-entered records are labelled by source in storage. A reviewed import and provenance design is needed before supporting extracted suggestions. Profile writes do not update CV versions, submitted applications or assessment snapshots. The profile completion indicator measures populated sections only.

Independent static Security/Privacy and QA reviews identified shared demo credentials, identity reuse, persistent-volume lifecycle, stale header names and unverified runtime persistence. The file namespace now includes the actor token hash and the UI updates the current workspace name after saving. Shared demo credentials remain unsuitable for real data. A stable identity and retention/cleanup design, key management, access controls, backups and multi-host storage require review before real use. Independent runtime QA, Security/Privacy and technical approval remain pending. Backend tests require a separately authorised isolated database and private temporary storage. No database tests were executed. The prior account-only disposition below records the earlier baseline.

## Disposition

Partial implementation, pending database design authorization and independent Security/Privacy and QA review. The authenticated account screen supports viewing email and editing the account name. It validates and trims the name, locks the authenticated user's row during update, rejects a stale revision with HTTP 409, and emits an application log event without field values. The screen provides save, error, conflict and unsaved-change feedback. The account email is read-only. The log is operational evidence, and durable audit compliance remains unverified.

The screen provides informational guidance and distinguishes unavailable professional editing from incomplete information. It does not change application or assessment eligibility, expose completeness to recruiters, or change CV or assessment records. Full candidate-profile editing and completeness calculation remain pending. No new database objects, migrations or requirements changes are included.

## Evidence and field mapping

The approved SRS FR-006, FR-064–072 and FR-073–075 and US-004, US-007, US-029–032 establish the relevant capabilities. The current runtime has `users.name` and `users.email` in `prototype/backend/database/migrations/0001_01_01_000000_create_users_table.php`. The demo domain uses separate `demo_actors` identities and `demo_cv_versions` JSON. These do not establish ownership by an authenticated user. The demo discovery profile is consent-scoped and must not be repurposed as a private candidate profile.

| Approved information | Working design reference | Implementation disposition |
| --- | --- | --- |
| Personal details | HF-DB-002 v1.5 §7.1 `candidate_profiles` | Account name only in runtime. First/last names, phone and location need an authenticated candidate mapping. Do not split a full name automatically. Email changes need a separately reviewed verification flow. |
| Professional title and summary | §7.1 | Supported by the working design. Persistence and ownership integration pending. |
| Skills | §7.2 `cv_skills` | Repeatable, tied to a specific CV version. Keep source and candidate edits distinct. |
| Employment and responsibilities | §7.3 `cv_employment_history` | Repeatable CV-scoped entries. Preserve unknown dates and validate date ordering and current employment. |
| Education and qualifications | §7.4 `cv_education_history` | Repeatable CV-scoped entries. Validate date ordering. Do not infer official certification. |
| Projects and contribution | §7.6 `candidate_projects`, §7.6 provenance discussion | Repeatable CV-scoped entries. Names and descriptions may be null. Preserve evidence ownership and version. Multiple supporting evidence records require the separately tracked physical association decision. |
| Visibility | §7.1 `profile_visibility`, FR-072 / US-032 | Existing consent and visibility rules remain separate. No new recruiter discovery is enabled. |

## Separate database impact proposal

Authorize design review of the authenticated candidate-to-user relationship and the implementation mapping to the working 46-table schema. The prototype uses different identifiers and tables, so the working specification alone does not authorize migrations or schema changes. Confirm the representation of a current editable profile versus immutable CV versions before enabling structured editing. Existing CV-scoped records must not be edited in place when referenced by submitted applications or assessments. A future version or separately managed draft must be reviewed for consistency with approved versioning and the 46-table inventory. No additional table is assumed.

The Database Architect and Technical Lead should review ownership keys, foreign keys, indexes, concurrency and atomicity. Use a revision or equivalent optimistic concurrency mechanism with transactional ownership checks. Confirm how source evidence and candidate edits are recorded, including preservation of source CV identity. Identify any required changes to the working design, inventory, backfill and rollback before requesting separate authorization. Security/Privacy should review access, minimisation, retention and durable audit storage. Do not put personal profile contents in logs.

## Guidance and verification

After persistence is authorised, derive section guidance only from authorised candidate data. Show missing optional sections as suggestions. Explain that assessment uses authorised evidence, that CV validation and assessment eligibility are separate, and that incomplete optional sections do not prevent submission. Do not fabricate missing values or treat absence as negative experience.

QA should verify add/edit/remove for each supported collection, dates and nullable fields, extraction provenance, cross-user denial, stale updates and stale responses, persistence after sign-out/sign-in, and unchanged historical snapshots and assessment evidence. Verify no recruiter disclosure and no new eligibility gate. Current automated coverage includes frontend profile normalization, guidance and error handling, plus unexecuted backend feature tests for ownership, validation, persistence and stale updates. Independent Security/Privacy and QA sign-off remains outstanding.

## Verification and review disposition

- Frontend `npm test` passed 16 tests, including profile normalization, guidance and error handling. `npx tsc --noEmit` passed.
- The production frontend build reached Vite and failed because Windows Application Control blocked the Rollup native binary. No policy bypass was attempted.
- Backend feature tests were prepared but not run. PHP is unavailable on the host and the tests use `RefreshDatabase`, which requires separate isolated database authorization. No database was accessed.
- Static security review confirmed the update selects the authenticated user ID and ignores caller-supplied IDs. The endpoint is session-authenticated and uses the web CSRF middleware. The account update does not write CV, application or assessment tables. Database-backed audit durability and the actual concurrent locking behaviour remain unverified.
- Static QA review identified the missing structured editing and end-to-end persistence, sign-in, stale-response and historical immutability evidence. These remain open for independent QA. No independent Security/Privacy or QA approval is recorded.

### Browser preview

The isolated synthetic screen harness (`prototype/web/screen-test`) was used to check the profile screen. Saving a name, rejecting whitespace, displaying unsaved changes, handling a simulated concurrent update, reloading the latest value and revisiting the same tab all produced the expected feedback. The preview uses session storage and a simulated API. Real backend persistence, sign-in and database concurrency remain unverified.
