# HireFit — Phase 4 Security and Privacy Review Checklist

| Document information | Details |
|---|---|
| Document ID | HF-DB-P4-003 |
| Version | 1.0 |
| Status | Security/Privacy review checklist — pending review |
| Date | 13 November 2026 |
| Baseline | HF-SEC-001 v2.0; HF-DB-002 v1.2; HF-DB-003 v1.1; HF-API-001 v2.0 |

HF-DB-003 v1.1 retains Product Owner approval, while Technical Lead and Security/Privacy review remain pending. Nothing below implies a review or approval has occurred.

## 1. Access and isolation

- [ ] Approve RLS coverage table-by-table and policy expressions, staged organization-first then candidate access (DB2-OD-005; DB3-OD-001/003; DB004-OD-002).
- [ ] Threat-model RLS as defense in depth; ensure runtime is not table owner/superuser/`BYPASSRLS` and cannot bypass controls through role inheritance or unsafe SQL (DB3-OD-002).
- [ ] Approve trusted transaction-local tenant context, server-side authorization before setting context, pool reset/rollback behavior and missing/stale context denial (DB2-OD-006; DB004-OD-003).
- [ ] Verify organization ownership across roles, memberships, vacancies, applications and assessments; reject cross-organization composite references.
- [ ] Verify candidate-owned CV/profile/evidence remains private by default and recruiter access derives from the authorized application or explicit grant, never caller-supplied IDs alone (HF-API-001 v2.0 §§9, 14; HF-SEC-001 v2.0 §§18, 22).
- [ ] If DB2-OD-030 chooses multiple project-evidence links, ensure every link inherits project candidate/CV-version scope and cannot authorize unrelated evidence disclosure.

## 2. Candidate sharing and application access

- [ ] Define recipient identity, organization scope, purpose, expiry, revocation and revalidation for out-of-application sharing (DB2-OD-011).
- [ ] Review access after withdrawal separately from retention and deletion (DB2-OD-009; HF-SEC-001 v2.0 §27).
- [ ] Define which recruiter results/explanations are candidate-visible and ensure recruiter-only context is not exposed through candidate APIs (DB2-OD-010).
- [ ] Confirm cross-organization access denial, inactive-membership denial, revoked/expired grant denial and no unrelated CV/assessment disclosure.

## 3. Authentication and database privileges

- [ ] Decide MFA-required user groups, permitted methods, enrollment gates, reset and recovery safeguards (DB2-OD-024; HF-SEC-001 v2.0 identity controls).
- [ ] Confirm TOTP secrets are encrypted, recovery codes one-time hashed, WebAuthn credentials protected, and support-assisted reset audited.
- [ ] Approve migration/runtime/reporting/backup/monitoring role separation and credential rotation (DB004-OD-004); review inherited/effective privileges.
- [ ] Restrict runtime direct UPDATE/DELETE on immutable assessment, version, history and audit records; validate privileged lifecycle functions.

## 4. Audit, retention and personal information

- [ ] Approve append-only audit controls, privileged correction model, protected external export and monitoring (DB2-OD-007; DB3-OD-004; DB004-OD-005).
- [ ] Approve retention schedule by data class, purpose and responsible-party/operator context; include legal holds, deletion/anonymization, backup expiry and audit retention (DB2-OD-008/028; DB004-OD-009).
- [ ] Define account closure disposition, application withdrawal access and candidate privacy-request workflow (DB2-OD-026; HF-SEC-001 v2.0 §§25–27).
- [ ] Assess CV file deduplication side channels; default against cross-candidate existence disclosure and approve scope (DB2-OD-023).
- [ ] Review project names/descriptions and partial extracted experience as personal information: minimize exposure, preserve correction/provenance and do not force disclosure beyond authorized purpose (DB2-OD-031).
- [ ] Confirm assessment evidence, AI-provider payloads and operational logs avoid unrelated personal information; distinguish source evidence from generated interpretation.

## 5. Sign-off record

Security/Privacy reviewer(s), date, scope, evidence and conditions must be entered by the reviewers. This checklist is not a sign-off or legal determination.

