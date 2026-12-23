# HF-MVP-023-R1 decision and readiness register

21 December 2026 · Version 1.1

All three Product Owner policy decisions are approved with conditions under [HF-MVP-023-PO-DEC-001](HF-MVP-023-PO-DEC-001-RECORD.md). R1 reviews remain historical static evidence. No access or implementation is authorised.

## Admin permissions and grant lifecycle

Owner — Product Owner. Policy — APPROVED WITH CONDITIONS, 21 December 2026. Technical review — PENDING final design. Implementation and QA execution — BLOCKED pending separate authorization.

**Approved direction** — A narrowly scoped, expiring platform grant with independent grantor and server-side enforcement. Exact grantor, duration, permissions and audit review require technical and security design.

**Recommendation** — Limit access to minimal health and redacted audit summaries, with account status visible only where necessary. Require explicit grant, expiry and revocation. Permanent grants simplify administration but increase exposure. Deferral avoids granting access without an authorized grantor.

**Consequences** — Server-side permission checks and grant lifecycle storage are needed. Organisation roles cannot confer platform rights. No private CV, assessment or application access, self-grant, or production administration follows.

**Acceptance** — Approved actions succeed only during a current grant; self-grant, expired/revoked grants and private-data requests fail. Significant actions are auditable.

**Follow-up** — Review the exact permission catalogue, grant authority and storage. Separate database implementation and isolated provisioning authorization remain necessary.

## Recruiter organisation and membership

Owner — Product Owner. Policy — APPROVED WITH CONDITIONS, 21 December 2026. Technical review — PENDING final design. Implementation and QA execution — BLOCKED pending separate authorization.

**Approved direction** — Controlled authorised organisation creation with explicit initial ownership and explicitly authorised membership. Creation does not confer ownership. Confirm grant authority, invitation approval and ownership recovery in design review.

**Recommendation** — Controlled operator creation with explicit grant, then expiring verified-account invitations approved by the authorised organisation administrator. Public self-creation increases ownership abuse risk. Existing organisations reduce provisioning work but require a verified owner. Deferral remains safe when no grantor is available.

**Consequences** — Use scoped roles, permissions and active memberships with composite tenant integrity and unique organisation/user pairs. Enforce current membership on every request. No discovery, ranking, unrestricted CV disclosure or unapproved messaging. Organisation verification remains deferred.

**Acceptance** — Pending/revoked memberships and cross-tenant requests fail, invitations cannot be replayed, initial ownership is explicit and changes are auditable.

**Follow-up** — Review exact role capabilities and recovery policy, preserve PO-PACK-08 and PO-PACK-09 restrictions, then separately authorize schema and provisioning. This decision does not grant discovery or ranking.

## Candidate account-to-profile mapping

Owner — Product Owner. Policy — APPROVED WITH CONDITIONS, 21 December 2026. Technical review — PENDING final design. Implementation and QA execution — BLOCKED pending separate authorization.

**Approved direction** — At most one private profile per active, email-verified account explicitly entering onboarding. Persistent ownership uses a foreign key matching the canonical user key. No email-based linking. Name collection and account lifecycle handling still require reviewed design.

**Design proposal** — Stable unique non-null user FK, transactional creation, private default and restrictive deletion. Prototype migration source uses an integer identity and the working specification uses UUID. Confirm the target canonical key under separate authorization without changing it solely for this relationship. No email or demo-ID matching.

**Consequences** — Key type and lifecycle decisions affect runtime mapping, constraints and migration scope. Restrict access to the authenticated owner and preserve historical application, CV and assessment references. Retention and suspension require explicit handling.

**Acceptance** — Concurrent onboarding produces one owned profile, foreign keys prevent orphans, cross-account requests fail and edits preserve historical snapshots.

**Follow-up** — Review exact mapping, lifecycle and rollback design. Obtain separate approval of schema and implementation, then verify persistence and isolation in a newly authorized environment.

## Decision recording

HF-MVP-023-PO-DEC-001 records the Product Owner outcomes and conditions. Technical design finalization, independent reviews, database implementation authorization and account provisioning authorization remain outstanding. HF-MVP-023 remains open.

## R4 review update

The [R4 execution report](HF-MVP-023-R4-EXECUTION-REPORT.md) records six static reviews of v0.3. The [R4 findings register](HF-MVP-023-R4-FINDINGS-REGISTER.md) remains blocked for implementation. The three PO policy approvals remain unchanged. Database implementation and account provisioning remain separately unauthorised. Historical R3 evidence is retained.

## R5 decision preparation

The [R5 decision pack](HF-MVP-023-R5-PRODUCT-OWNER-DECISION-PACK.md) identifies six pending policy decisions. The [consolidated findings](HF-MVP-023-R5-FINDINGS-REGISTER.md) retain all 25 findings with no verified closure. See [R5 next steps](HF-MVP-023-R5-READINESS-AND-NEXT-STEPS.md). Both implementation gates remain blocked.

## PO-DEC-002 update

The [Product Owner record](HF-MVP-023-PO-DEC-002-RECORD.md) approves D1–D6 on 21 December 2026. The earlier R5 pending status is historical. Appointments, exact read-only scopes, recovery evidence, classification procedures and retention schedules remain outstanding. No schema change, provisioning or implementation is authorized. HF-MVP-023 remains open.

## R6 design review

The [R6 register](HF-MVP-023-R6-DECISION-AND-READINESS-REGISTER.md) records policy incorporation and remaining design gates. The [R6 findings](HF-MVP-023-R6-FINDINGS-RECONCILIATION.md) retain all 25 findings without verified closure. Readiness remains blocked pending the documented evidence and approvals.

## R7 blocker resolution

The [R7 readiness register](HF-MVP-023-R7-DECISION-AND-READINESS-REGISTER.md) records **BLOCKED — PRODUCT OWNER**. D1–D6 remain approved. Actual appointments, individual read approvals and purpose-specific policy decisions remain pending. Target verification and implementation require separate authorization.

## PO-DEC-003 update

The [PO-DEC-003 record](HF-MVP-023-PO-DEC-003-RECORD.md) records the Product Owner's 21 December 2026 decisions. Appointment requirements are approved with individuals unassigned. Both read permissions are conditionally approved and disabled. Recovery evidence controls and the audit framework are approved with policy conditions outstanding. The identity model is approved as technical direction only. The [R7 register](HF-MVP-023-R7-DECISION-AND-READINESS-REGISTER.md) identifies remaining gates. Implementation and provisioning remain unauthorized.

## R8 evidence assessment

The [R8 readiness register](HF-MVP-023-R8-DECISION-AND-READINESS-REGISTER.md) and [blockers register](HF-MVP-023-R8-REMAINING-BLOCKERS-REGISTER.md) retain the PO-DEC-003 conditions. Static review and frontend unit tests provide no verified closure of the 25 historical findings. Implementation remains blocked.

## R9 engineering assessment

The [R9 execution report](HF-MVP-023-R9-EXECUTION-REPORT.md) records bounded account verification and frontend cancellation fixes. The [R9 findings](HF-MVP-023-R9-FINDINGS-RECONCILIATION.md) retain all 25 findings without verified closure. [Next steps](HF-MVP-023-R9-READINESS-AND-NEXT-STEPS.md) remain blocked for separate authorization and outstanding policy and external evidence. PO-DEC-002/003 remain in force.

## R10 engineering assessment

The [R10 execution report](HF-MVP-023-R10-EXECUTION-REPORT.md) records local runtime enablement and database-free verification. The [R10 findings](HF-MVP-023-R10-FINDINGS-RECONCILIATION.md) retain all 25 findings with zero independently verified closures. [Next steps](HF-MVP-023-R10-READINESS-AND-NEXT-STEPS.md) remain blocked for separate authorization. PO-DEC-002/003 and historical decisions remain in force.

## R11 local database verification

The [R11 execution report](HF-MVP-023-R11-EXECUTION-REPORT.md) records a dedicated PostgreSQL 18.6 instance and a successful restricted Laravel connection. This does not approve business schema or application workflows. The [physical-schema request](HF-MVP-023-R11-PHYSICAL-SCHEMA-IMPLEMENTATION-AUTHORIZATION-REQUEST.md) requires separate authorization. The [R11 findings](HF-MVP-023-R11-FINDINGS-RECONCILIATION.md) retain zero verified closures and the [next steps](HF-MVP-023-R11-READINESS-AND-NEXT-STEPS.md) preserve outstanding decisions. PO-DEC-002/003 remain unchanged.

## R12 design review

The [R12 execution report](HF-MVP-023-R12-EXECUTION-REPORT.md) records read-only baseline inspection and a proposed physical design. The [consolidated request](HF-MVP-023-R12-PHYSICAL-SCHEMA-IMPLEMENTATION-AUTHORIZATION-REQUEST.md) remains in review. Independent live assurance, final artifact review and separate implementation authorization remain outstanding. Historical decisions and disabled permissions are unchanged.

## R13 technical closure

The [R13 execution report](HF-MVP-023-R13-EXECUTION-REPORT.md) records draft migration artifacts and a local empty-database restore. The [independent review](HF-MVP-023-R13-INDEPENDENT-REVIEW.md) retains BLOCKED — TECHNICAL DESIGN. No migrations were executed. Independent live security and operational acceptance remain pending. PO-DEC-002/003 remain unchanged.

## R14 physical design

[Execution report](HF-MVP-023-R14-EXECUTION-REPORT.md) · [Independent review](HF-MVP-023-R14-INDEPENDENT-REVIEW.md) · [Decision scope](HF-MVP-023-R14-IMPLEMENTATION-AUTHORIZATION-REQUEST.md)

BLOCKED — TECHNICAL DESIGN. Revised migration sources remain outside automatic discovery. PO-DEC-002/003 remain in force. No implementation approval or historical closure recorded.

## R15 scoped proposal

[Approval request](HF-MVP-023-R15-FINAL-IMPLEMENTATION-APPROVAL-REQUEST.md) · [Technical evidence](HF-MVP-023-R15-SECURITY-AND-TECHNICAL-REVIEW.md). Execution withheld pending independent review and operational controls. PO decisions unchanged.

## R16 scoped migration hold

[Decision request](HF-MVP-023-R16-MIGRATION-APPROVAL.md) and [source comparison](HF-MVP-023-R16-46-TABLE-RECONCILIATION.md). Local credential ACLs narrowed. Independent clearance, scope acceptance, rehearsal and execution remain pending.

## R17 verification only

[Evidence and acceptance](HF-MVP-023-R17-EXECUTION-REPORT.md) · [Migration request withheld](HF-MVP-023-R17-IMPLEMENTATION-AUTHORIZATION-READINESS.md). Security and live runner gates outstanding. No change to PO decisions or R16 scope.

## R18 disposable verification

[Execution evidence](HF-MVP-023-R18-EXECUTION-REPORT.md) and [readiness disposition](HF-MVP-023-R18-IMPLEMENTATION-AUTHORIZATION-READINESS.md). Independent live inspection recovered for the disposable target. Release clearance withheld. Restricted verification role tested. PO-DEC-002 and PO-DEC-003 unchanged.

## R19 scoped verification

[Migration decision package](HF-MVP-023-R19-MIGRATION-APPROVAL.md). Independent QA reproduced 12 denials and Security observed six live checks. Laravel read-only verification passed. Release withheld pending protected reviewer and executor controls.

## R20 independent custody and migration authorization

[Execution record](HF-MVP-023-R20-EXECUTION-REPORT.md) and [readiness decision](HF-MVP-023-R20-IMPLEMENTATION-AUTHORIZATION-READINESS.md). Independent Platform and Security custody remains the external dependency. Synthetic offline signature checks and the eight migration hashes passed. Existing Product Owner policy remains in force.

## R21 independent environment

[Provisioning handoff and acceptance evidence](HF-MVP-023-R21-INDEPENDENT-ENVIRONMENT.md). Local atomic replay claim tests passed. Independent host, read-only reviewer access, signing custody and live privilege revocation remain blocked on Platform and Security.
