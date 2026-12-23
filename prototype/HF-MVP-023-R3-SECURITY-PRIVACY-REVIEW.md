# HF-MVP-023-R3 Security and Privacy review

21 December 2026 · Static review by Codex security review agent

**Disposition — IN REVIEW.** Initial assessment recorded the missing proposal. The version 0.1 review below supersedes that initial inventory assessment. No implementation approval or live security verification is claimed.

## Evidence and findings

| ID | Severity | Evidence and impact | Required action |
| --- | --- | --- | --- |
| R3-SEC-01 | High | AccountWorkspacePolicy denies all workspaces; SessionAuthController returns no roles. No exact final grant model or authorized grantor has been specified. Enabling selector-driven access would permit escalation. | Define independently authorized grantor, scoped action catalogue, expiry, renewal, revocation and redacted audit. Enforce live grants on every endpoint; reject self-grants and private data access. |
| R3-SEC-02 | High | DemoIdentity uses token hashes for demo actors, gated to local/testing. CandidateProfileController resolves demo actor, not Laravel account. It cannot prove account ownership. | Require active verified account and explicit onboarding; resolve ownership from server-authenticated user, never email matching, client IDs or demo tokens. Enforce unique mapping, private default and conflict rejection. |
| R3-SEC-03 | High | HF-DB-002 §§8.1–8.6 describes working organisation structure; runtime demo migration cannot establish real membership. | Define explicit creation and initial ownership authority, atomic membership changes and recovery. Check active organisation, membership and permission against each resource including files. Reject cross-tenant and revoked access. |
| R3-SEC-04 | High | Users migration lacks account status; login and email verification alone cannot enforce suspension. | Specify durable status and revocation enforcement on every protected request and session invalidation. Test existing sessions after suspension and logout across tabs. |
| R3-SEC-05 | Medium | Identity mapping draft requires names and lacks status/onboarding entitlement. Private fields and immutable history cannot be assumed from draft. | Review exact field minimisation, separate immutable snapshots and CV versions, audit metadata without secrets, retention and least-privilege audit access. |
| R3-SEC-06 | High | No frozen exact endpoint-to-permission matrix or independent live evidence exists for proposed access. | Specify authentication, authorization, resource ownership and denial responses per endpoint. Test unverified onboarding, foreign profile substitution, cross-organisation access, unauthorized grant, expired/revoked grant, selector manipulation and suspended-session reuse in separately authorized isolated environment. |

## Evidence reviewed

- [PO decision](HF-MVP-023-PO-DEC-001-RECORD.md) and [follow-up plan](HF-MVP-023-PO-DEC-001-REVIEW-AND-PLAN.md)
- [R1 security review](HF-MVP-023-R1-SECURITY-REVIEW.md), [identity design draft](HF-MVP-IDENTITY-MAPPING-DESIGN.md)
- backend/app/Services/AccountWorkspacePolicy.php, backend/app/Http/Controllers/SessionAuthController.php, backend/app/Http/Middleware/DemoIdentity.php, backend/app/Http/Controllers/CandidateProfileController.php, backend/routes/web.php
- backend/database/migrations/0001_01_01_000000_create_users_table.php, docs/HF-DB-002 — Physical PostgreSQL Database Schema v1.5.md

## Review boundary

R1 static review predates the final design. No legal certification, runtime isolation proof or independent verification of implementation is claimed. No database access, writes or provisioning performed.

## Version 0.1 follow-up

Reviewed [implementation proposal v0.1](HF-MVP-023-R3-IMPLEMENTATION-PROPOSAL-v0.1.md), SHA-256 `E3D879B943ACB7B6B853AD54E8C65ED524BEA240AEC7134EE27F5467334A948B`.

| Finding | Disposition | Evidence and remaining action |
| --- | --- | --- |
| R3-SEC-01 | OPEN, high | Scope table and platform grant lifecycle specify separate read permissions and no self-grants. Identify independently authorised grantor, maximum duration and audit reviewer. Deny issuance until authority established. |
| R3-SEC-02 | RESOLVED — AWAITING VERIFICATION, high | Candidate onboarding specifies active verified identity, unique owner, no email linking or demo conversion. Verify enforcement and race handling independently after authorization. |
| R3-SEC-03 | OPEN, high | Membership and scoped composite references and explicit initial ownership are proposed. Creation/recovery authorities and permission catalogue remain unresolved. Add exact suspension, ownership transfer and recovery contracts and verify resource and file isolation. |
| R3-SEC-04 | OPEN, high | Account status is proposed without defined transition authority or session invalidation mechanism. Specify live status checks and revocation for all protected requests, including stale sessions. |
| R3-SEC-05 | OPEN, medium | Audit redaction and private profile defaults proposed. Define audit field allowlists, access, retention and immutable historical reference mapping. |
| R3-SEC-06 | OPEN, high | API table omits exact grant revocation, renewal, suspension and ownership recovery contracts by its own admission. Complete endpoint-to-permission matrix and denial tests before review closure. |

No material disagreement with policy direction. Final security disposition remains conditional on design corrections and independent evidence. No findings verified closed. Any changed proposal requires a new checksum and affected re-review.

## Version 0.2 follow-up

Reviewed [proposal v0.2](HF-MVP-023-R3-IMPLEMENTATION-PROPOSAL-v0.2.md), SHA-256 `7BC20B76531F94DBB636A8148B757BBE0BB035C262FFE2CA49E5B9E8EB5E05C5`.

| Finding | Proposed disposition | Evidence and conditions |
| --- | --- | --- |
| R3-SEC-01 | ACCEPTED WITH CONDITION | Permission and lifecycle contract isolates read grants, serializes changes and prohibits self-grants. Named grantor, maximum duration and audit reviewer remain mandatory before enabling issuance. |
| R3-SEC-02 | RESOLVED — AWAITING VERIFICATION | Candidate onboarding and profile keys bind to active verified account, private visibility and unique ownership. Verify race, conflict and cross-account denial under separate execution authorization. |
| R3-SEC-03 | ACCEPTED WITH CONDITION | Scoped composite references, lock and last-owner checks address tenant design. Creation/recovery authorities and role capabilities remain unapproved. Confirm organisation suspension path and enforce access on every resource. |
| R3-SEC-04 | RESOLVED — AWAITING VERIFICATION | Proposed account status and live request checks address stale sessions. Verify status transition authority and concurrent revocation against protected operations. |
| R3-SEC-05 | OPEN | Audit allowlist and append-only role proposed. Retention and audit reviewer remain open. Ensure denied-action logging survives business transaction rollback without leaking private data. Historical CV/application mapping requires separate review. |
| R3-SEC-06 | ACCEPTED WITH CONDITION | Routes cover grant renewal/revocation, membership and recovery, with server checks and private-state clearing. Organisation suspension and account-status administration contracts remain unspecified. Define their authority and API or explicit non-API operational controls before enabling. |

Overall static disposition — IN REVIEW with conditions. No verified closure, runtime security proof or implementation authorization. Any material change requires a new checksum and affected re-review.
