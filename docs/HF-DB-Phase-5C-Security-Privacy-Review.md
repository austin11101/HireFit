# HireFit — Phase 5C Security and Privacy Review

| Document information | Details |
|---|---|
| Document ID | HF-DB-P5C-004 |
| Version | 1.0 |
| Status | Product Owner policies approved; Security/Privacy review pending; no legal conclusion |
| Date | 13 November 2026 |
| Baseline | HF-SEC-001 v2.0 §§8, 10–15, 18; HF-DB-002 v1.2 §§14, 21–24, 28; HF-DB-003 v1.1 §§9–10 |

## 1. Review boundary

The Product Owner approved the four underlying policy decisions on 13 November 2026. This checklist identifies outstanding Security/Privacy review; it does not constitute that review or claim POPIA/legal compliance. Legal basis, responsible-party/operator allocation and retention periods require appropriate Privacy/Compliance validation; no periods are approved here.

## 2. DB2-OD-002 / DB3-OD-007 — Withdrawal and reapplication

- [ ] Confirm withdrawal UX, confirmation, reversibility and notification; ensure no ambiguous or coercive control.
- [ ] Confirm a new reapplication record does not expose the prior application to an unauthorized recruiter or another organization.
- [ ] Review duplicate/retry behavior for races, abuse, enumeration and accidental duplicates.
- [ ] Ensure closed-vacancy checks cannot be bypassed by stale UI or concurrent submission.
- [ ] Preserve application and assessment history only on documented purpose/retention basis; do not infer deletion or indefinite retention from immutability.
- [ ] Ensure status reasons/audit fields do not capture unnecessary sensitive information.

## 3. DB2-OD-009 — Access after withdrawal

- [ ] Approve least-privilege rules for ordinary recruiter access, retained read-only access, privacy/compliance access and support/admin access.
- [ ] Define which states (active, withdrawn, rejected, offered, vacancy closed) terminate or limit each access path; do not conflate withdrawal, closure and deletion.
- [ ] Confirm retention basis and responsible-party/operator allocation for submitted CV, application snapshot and assessment after withdrawal; periods remain undecided.
- [ ] Revoke or expire access tokens/download URLs where possible; bound cache lifetime; reauthorize list/read/download/export endpoints.
- [ ] Revalidate queued jobs and assessment workers at execution; prevent post-withdrawal new assessment unless separately approved.
- [ ] Audit access attempts, revocations and retained access without logging CV contents or unnecessary prompts.
- [ ] Test cross-organization isolation and active membership/permission checks in service authorization and proposed RLS roles.

## 4. DB2-OD-010 — Candidate visibility of recruiter assessments

- [ ] Approve a field-level disclosure map separating candidate summary, recruiter application context and security/moderation/fraud information.
- [ ] Decide candidate access to score, categories, coverage, mandatory gaps, evidence citations, assessment date/version, uncertainty and correction/challenge channel.
- [ ] Ensure internal deliberations or confidential organization information cannot leak through JSON, exports, logs, errors or reports. Approved DB2-OD-025 excludes recruiter notes from MVP.
- [ ] Verify visibility after withdrawal, rejection, vacancy closure and account closure independently of recruiter access and retention.
- [ ] Preserve immutable canonical results and source versions; corrections retain prior records and audit evidence.
- [ ] Ensure explanations are evidence-based, uncertainty is visible, protected characteristics are not scoring inputs, and human decision responsibility remains clear.

## 5. DB2-OD-011 — Sharing outside applications

- [ ] Confirm whether MVP needs outside-application sharing; general candidate discoverability is not approved by default.
- [ ] If enabled later, require explicit informed consent, named individual or organization, defined purpose/data scope, exact CV version, expiry and revocation as approved.
- [ ] Define whether CV contents, profile, evidence, assessment result or reports are included; minimize scope. Existing grant model is CV/version-centric.
- [ ] Recheck individual account status or organization active membership/permissions on every request; revoked membership/grant and expired scope must deny future access.
- [ ] Define how application access and independent sharing interact; check each basis independently so revoking one does not silently revoke or expand the other.
- [ ] Explain that platform revocation can stop future access but cannot guarantee recall of downloaded/copied material.
- [ ] Audit grant creation, access and revocation; prevent recipient enumeration and cross-tenant side channels.
- [ ] Review account closure, withdrawal and retention treatment of grants and access evidence.

## 6. Cross-cutting RLS, service authorization and validation

- [ ] Confirm Laravel/service authorization remains primary and checks user, active membership, permission, application relationship, purpose and state.
- [ ] Review candidate/recruiter RLS paths separately; DB2-OD-005/006 and DB3-OD-001/002/003 remain open. Transaction-local custom PostgreSQL settings are not trusted identity if runtime arbitrary SQL is compromised.
- [ ] Validate connection-pool context clearing and deny behavior for missing/stale context.
- [ ] Test RLS with actual non-owner runtime roles, without BYPASSRLS.
- [ ] Reconcile delete actions with retention, version immutability and assessment history before implementation.

## 7. Pending outcome

### Product Owner decisions recorded (not Security/Privacy approval)

- **DB2-OD-002 / DB3-OD-007:** one active application; withdrawal terminal; approved reapplication is a new record while vacancy accepts applications; retries idempotent; concurrent submission prevention subject to TL validation.
- **DB2-OD-009:** immediately revoke ordinary viewing, download, new assessment and recruitment use after withdrawal; restrict retained access to authorized roles/purposes; audit it; no retention duration or legal basis approved. Final rejection ends ordinary review; vacancy closure alone does not revoke access to active-review applications.
- **DB2-OD-010:** candidate receives approved summary fields only for own application; internal deliberations, confidential organization/other-candidate data, fraud/security, moderation and internal security metadata excluded. Recruiter notes remain excluded under DB2-OD-025. Candidate/recruiter access independent; candidate summary may remain after withdrawal subject to retention/account policies.
- **DB2-OD-011:** outside-application sharing deferred from MVP; existing grant is future capability; no new table; future enablement requires explicit PO and Security/Privacy review.

The following remain pending: Security/Privacy review of withdrawn/rejected access, restricted retained-record roles/purpose, retention and lawful basis; candidate assessment-summary disclosure and correction/challenge protections; access revocation at read/download/assessment/background-job boundaries; and any future sharing consent/scope/revocation proposal. Technical Lead validation also remains pending for lifecycle state mapping, uniqueness/concurrency, idempotency, service enforcement and result projections. Implementation remains unauthorized.

Security/Privacy reviewer: ____________________  Date: __________  Status: Pending

Findings/conditions: ______________________________________________________

