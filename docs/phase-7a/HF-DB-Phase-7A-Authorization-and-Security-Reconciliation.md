# HireFit — Phase 7A Authorization and Security Reconciliation

## 1. Approved access baseline

DB2-OD-017 selects organization-level membership and permissions for MVP; it defers vacancy assignment. Candidates retain ownership of their own information. Submitted applications scope ordinary recruiter access. DB2-OD-009 requires immediate revocation of ordinary recruiter access after withdrawal and restricted audited retention only for approved purpose. Phase 6B makes drafts candidate-private and says cancellation has an authorized actor/state boundary. The Phase 6 Technical Lead access/RLS review is complete and approved as a design review; Security/Privacy is still pending, and no live policy/runtime role was verified.

## 2. Findings by access path

| Path | Current documentation | Required reconciliation |
|---|---|---|
| Candidate drafts | No draft table/endpoint/RLS. General candidate-owned access is present. | Only owner may read, resume, edit/delete; deny all recruiter access. Submission does not grant access earlier than commit. Define support/break-glass and audit. |
| Recruiter application | DB1/DB2/DB3/API/ARCH consistently require organization ownership/membership and resource checks in principle. | Explicitly use active org membership + permission + application/vacancy-org relationship; do not introduce per-vacancy assignment. Provide role-to-permission matrix. |
| Withdrawal | DB3 and ARCH say future access restricted/recalculated; API defers to policy; Phase 6B requires immediate ordinary-access revocation and org notice. | State/view/download/report/new assessment/queued job checks must reauthorize after transition. Define transaction boundary and retained access role/purpose separately. |
| Rejection | DB2-OD-009 says final rejection ends ordinary review access; source specs vary or are silent. | Align read, document, assessment and export access; do not make retained access general recruiter access. |
| Cancellation | Phase 6B limits sources and requires audit; access consequence is not separately specified. | Default technical design should apply least privilege and recheck lifecycle state; if business behavior cannot be derived, request narrow PO confirmation rather than inventing it. Security/Privacy review is mandatory. |
| Reconsideration | Approved new linked app, original remains terminal; no original access restore. | Authorize linked new app independently. Preserve original under restricted retention rules and prevent link from bypassing access checks. |
| Candidate assessment summary | API generic result access; no stable candidate projection for recruiter-generated assessment. | Own-application + version authorization; only approved candidate allowlist. Withdrawal retention scope must be reconciled with DB2-OD-009. |
| Downloads and jobs | API/ARCH support private storage and background jobs; DB3 says revoke where possible; signed URL strategy not demonstrated as immediately revocable. | Gateway/revocable token or equivalent; reauthorize every download and immediately before job read/publication. Short URL lifetime alone does not demonstrate immediate revocation. |
| Sharing grants | DB2 grant table and API CRUD exist, although general outside-app sharing is deferred. | Treat existing structure as future capability if retained; disable MVP routes/workflows until separately approved. Do not conflate application authorization with a sharing grant. |

## 3. RLS and tenant isolation

HF-DB-002 §21 describes proposed RLS coverage, a transaction-local custom PostgreSQL setting, and separate runtime/migration/admin roles. HF-DB-003 §9 recommends staged organisation-first RLS, cautions that a custom GUC is mutable by a role executing arbitrary SQL, and requires a non-owner runtime role without `BYPASSRLS`. HF-DB-004 §9 sequences RLS after code, context and role tests. API and architecture require backend authorization and tenant scoping. These principles are broadly consistent, but policy coverage for candidate-owned, application-scoped, system/operational records, drafts and multiple access paths is not finalized. No role grants, policy expressions or runtime tests have been verified.

### Required Security/Privacy review

- Final RLS/table coverage and candidate-versus-recruiter predicates, including drafts and linked applications.
- Connection pooling, transaction-local context, role inheritance, table-owner/`FORCE ROW LEVEL SECURITY`, function `SECURITY DEFINER`, and least privilege.
- Immediate access revocation for HTTP reads, report downloads, signed URLs, caches, workers and notifications.
- Restricted retained access purpose, role, audit, legal basis and duration after withdrawal/rejection/cancellation.
- Candidate assessment projection, challenge disclosure, internal notes, security/investigation exclusions.
- Sharing deferral, JD sharing authorization, drafts, expiry/deletion, backups, audit and data-subject handling.

Security/Privacy remains pending; this analysis does not interpret Technical Lead approval as Security/Privacy approval or operational assurance.
