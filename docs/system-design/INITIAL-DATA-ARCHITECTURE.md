# HireFit Initial Data Architecture Assessment

**Status:** Assessment and proposed constraints; no schema or controls approved · **Version:** 1.0

## Ownership and tenancy

Model candidate-owned profile, CV, project and evidence data separately from organisation-owned vacancies and membership data. Application records bridge candidate and vacancy context and preserve the organization/JD version used. Authorize candidate-owned and organization-scoped operations explicitly; a tenant identifier alone is not authorization. The organization membership policy is approved, while access matrices, trusted tenant context, RLS coverage and revocation enforcement need TL/Security/Privacy review.

## Integrity and transactional boundaries

- Preserve candidate/CV-version/evidence ownership with composite integrity requirements; project evidence's physical association is unresolved.
- Submission should be atomic with vacancy-open/accepting check, active-application uniqueness, immutable source versions and idempotent retry behavior.
- Transition writes should record actor, time, reason where required, and source/target state; no unapproved transition is implied.
- Reconsideration creates a linked new application; terminal history remains unchanged.
- Candidate self-assessment binds an exact CV version and JD version; recruiter assessment binds the application and vacancy/JD context and binds a CV version when provided. No-CV recruiter-assessment eligibility remains open under PO-PACK-02 and explicit completeness/evidence rules. Supported assessments retain the scoring-configuration version. Corrections create a new linked result, preserving prior evidence.
- The 46-table HF-DB-002 inventory is a design reference. Additions/removals require explicit reasoning and governance; evidence association may conditionally require a 47th table and is not selected.

## Documents and processing

Keep private file bytes in object storage and ownership, version, checksum, processing state and retention metadata in relational storage as a proposal. Upload, parsing and downloads are asynchronous/authorized data flows: use malware/content validation, size/type limits, encryption, short-lived access, queued-job authorization rechecks and deletion/retention lifecycle. Storage vendor, encryption/key model, parsing provider, residency and exact deletion semantics remain open and require S/P review. Do not send CV/JD content to third parties by assumption.

## Lifecycle, audit and privacy

Drafts are private, editable and pre-submission; they must not be visible to recruiters, assessed or consume active uniqueness. Retention and expiry values are unset. Withdrawal, access revocation, restricted retention and deletion are separate events. Define policy for database records, files, backups, queue payloads, caches, logs and audit before production. Avoid sensitive document text in ordinary logs. Audit should identify actor, purpose and relevant record while limiting data exposure; immutability/tamper controls and retention remain review topics.

## Data boundaries and next investigation

1. Inventory existing 46 tables against domain ownership and all read paths; do not infer finality from count.
2. Validate per-entity keys, composite FKs, delete behavior and indexes with the Technical Lead.
3. Threat-model candidate/recruiter/support and worker access, RLS roles/context and direct SQL assumptions with Security/Privacy.
4. Select evidence association and draft/idempotency/challenge/offer persistence only after domain and query needs are documented.
5. Agree retention, file access and external processing policies before selecting vendors or enabling those flows.

No physical schema edits, ERD, DDL, migrations, storage provider or operational values are approved by this assessment.
