# HireFit — Candidate Experience Findings and Readiness Register

## Delegated remediation programme — 18 December 2026

The Product Owner has authorised bounded application remediation and delegated specialist review. The original review dispositions below remain historical. See the [programme evidence and gate register](CANDIDATE-DELEGATED-REMEDIATION-AND-GATE-REGISTER.md) for the current finding-by-finding dispositions, independent challenges and exact test results. The physical schema, database execution, release and unresolved product policies remain separately gated. No full finding closure is claimed by the bounded changes.

## A. Executive disposition

The Product Owner accepted the candidate documentation baseline on 18 December 2026 for independent review. It establishes planning scope, ownership, proposed contracts and traceability. The Technical Lead, Security/Privacy and QA reviews have been received. Their findings identify technical design gaps, security and privacy risks, testability gaps and evidence dependencies. Product policy decisions remain separate from technical mechanisms.

**Implementation is not authorised.** Platform Operations review remains pending. The physical ERD is not approved. No finding is closed by this consolidation. The Product Owner is the sole approver. Existing approved requirements and decisions retain their authority.

The register groups 41 original findings into 16 root-cause domains. Domain identifiers are navigation labels for shared work, not new findings or independent approval gates. Original severities remain in the master table. No consolidated severity is assigned across unlike risks. Security severity concerns plausible real-data impact, technical severity design risk, and QA severity the risk of undetected failure. Shared evidence can satisfy multiple findings only when each finding's scope is demonstrated.

### Sources and authority

- [Candidate planning baseline and reconciliation](CANDIDATE-CROSS-DOCUMENT-RECONCILIATION.md), [reconciliation report](CANDIDATE-RECONCILIATION-REPORT.md), [final corrections](CANDIDATE-FINAL-CORRECTION-REPORT.md), [acceptance readiness](CANDIDATE-DOCUMENTATION-ACCEPTANCE-READINESS-REPORT.md).
- The nine planning artefacts are [senior review](CANDIDATE-SENIOR-TECHNICAL-REVIEW.md), [catalogue](CANDIDATE-GRANULAR-WORKFLOW-CATALOGUE.md), [CV design](CANDIDATE-CV-UPLOAD-PROCESSING-DESIGN.md), [API register](CANDIDATE-API-SERVICE-GAP-REGISTER.md), [responsibility matrix](CANDIDATE-RESPONSIBILITY-MATRIX.md), [security/integrity design](CANDIDATE-SECURITY-PRIVACY-INTEGRITY-REVIEW.md), [test strategy](CANDIDATE-GRANULAR-TEST-STRATEGY.md), [backlog](CANDIDATE-READINESS-BACKLOG.md) and [PO decisions](CANDIDATE-PRODUCT-OWNER-DECISIONS.md).
- Original findings come from the [Technical Lead](CANDIDATE-TECHNICAL-LEAD-REVIEW.md), [Security/Privacy](CANDIDATE-SECURITY-PRIVACY-REVIEW.md) and [QA](CANDIDATE-INDEPENDENT-QA-REVIEW.md) reports. Their review outcomes remain in those files.
- Requirements are [HF-SRS-001 v2.1](../docs/SoftwareRequirementsSpecification.md) and [HF-US-001 v2.2](../docs/User%20StoriesandAcceptanceCriteria.md). See the [document register](../docs/DOCUMENT-REGISTER.md), [requirements register](../docs/REQUIREMENTS-REGISTER.md), [decision pack §12](../docs/HF-DB-Phase-5A-Remaining-Product-Owner-Decisions.md), [Phase 4 matrix](../docs/HF-DB-Phase-4-Approval-and-Decision-Matrix.md), [Phase 6B](../docs/HF-DB-Phase-6B-Final-Product-Owner-Decision-Recording-Report.md) and [PO-PACK-01](../docs/system-design/PHASE-9A-PO-PACK-01-DECISION-RECORD.md) / [02](../docs/system-design/PHASE-9A-PO-PACK-02-DECISION-RECORD.md).
- Working specifications are HF-DB-001 v2.4, HF-DB-002 v1.5, HF-DB-003 v1.4, HF-DB-004 v1.3, HF-DB-MAP-001 v2.0, [HF-API-001 v2.3](../docs/REST%20API%20Specification.md), [HF-ARCH-001 v2.3](../docs/System%20Architecture%20and%20Infrastructure%20Design.md) and [matching design](../docs/MatchingEngineTechnicalDesignSpecification.md). The [historical QA audit](CANDIDATE-WORKFLOW-QA-AUDIT.md) and [technical baseline](CANDIDATE-EXPERIENCE-TECHNICAL-BASELINE.md) provide supporting context with different workflow numbering. Phase 7B validation retains its documented scope.
- All requested source files were present. No new review of unchanged evidence or runtime execution was undertaken.

## B. Original findings cross-reference

Resolution, evidence and prerequisites refer to the domain in section C. The primary domain supplies the shared action. Additional domains identify a distinct dependency or perspective. Operations are source-supported review scope, including broad scopes where the original finding spans a workflow or deployment. Section E expands the trace. Related IDs identify shared substantive causes. Cross-domain assurance and contract findings remain distinct.

| Original ID | Review | Original title or summary | Original severity | Domain | Related IDs | Workflows | Operations | Root cause category | Required resolution | Closure evidence | Dependency | Disposition |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| CTL-01 | Technical Lead | Demo identity and session gaps | High | D01, D14 | SP-01, QA-01 | CWF-01, CWF-13 | C01-01–17 C13-06 | Security/privacy | D01 resolution | D01 evidence | D01 prerequisites | OPEN |
| CTL-02 | Technical Lead | Unvalidated file intake and delivery | High | D03, D09 | CTL-04, CTL-08, CTL-17, SP-03, SP-05, QA-03, QA-06 | CWF-03 | C03-06–17 C03-22–23 C03-30–34 | Technical + security | D03 resolution | D03 evidence | D03 prerequisites | OPEN |
| CTL-03 | Technical Lead | Draft and submission snapshot gaps | High | D06, D08 | CTL-04, CTL-05, CTL-07, CTL-17, SP-04, SP-06, QA-04, QA-05, QA-07 | CWF-08, CWF-09 | C08-06–11 C09-04–13 | Technical | D06 resolution | D06 evidence | D06 prerequisites | OPEN |
| CTL-04 | Technical Lead | Assessment input and engine provenance | High | D08, D09 | CTL-02, CTL-03, CTL-07, CTL-08, CTL-17, SP-03, SP-04, SP-05, SP-06, QA-05, QA-06, QA-07 | CWF-11 | C11-01–03 C11-12–14 C11-18 | Technical + security | D08 resolution | D08 evidence | D08 prerequisites | OPEN |
| CTL-05 | Technical Lead | Submission concurrency and replay | High | D06 | CTL-03, SP-04, QA-04 | CWF-09 | C09-09–10 C09-17 | Technical | D06 resolution | D06 evidence | D06 prerequisites | OPEN |
| CTL-06 | Technical Lead | Resource-specific revocation | High | D02, D07 | CTL-07, SP-02, SP-06, QA-02 | CWF-03, CWF-10, CWF-13 | C03-30 C10-11 C10-14 C13-06–10 | Security/privacy + technical | D07 resolution | D07 evidence | D07 prerequisites | OPEN |
| CTL-07 | Technical Lead | Assessment projection and challenge gaps | High | D08, D02 | CTL-03, CTL-04, CTL-06, CTL-17, SP-02, SP-04, SP-06, QA-02, QA-05, QA-07 | CWF-11 | C11-04–19 | Technical + security | D08 resolution | D08 evidence | D08 prerequisites | OPEN |
| CTL-08 | Technical Lead | Durable worker handoff and retries | High | D09, D10 | CTL-02, CTL-04, CTL-12, SP-03, SP-05, SP-06, QA-06 | CWF-03, CWF-12 | C03-08 C03-12–16 C03-31–32 C12-01–09 | Technical + operations | D09 resolution | D09 evidence | D09 prerequisites | OPEN |
| CTL-09 | Technical Lead | Incomplete HTTP contracts | Medium | D15 | None directly | CWF-01, CWF-02, CWF-03, CWF-04, CWF-05, CWF-06, CWF-07, CWF-08, CWF-09, CWF-10, CWF-11, CWF-12, CWF-13 | C01-01–17 C02-01–17 C03-01–34 C04-01–13 C05-01–10 C06-01–12 C07-01–11 C08-01–11 C09-01–17 C10-01–14 C11-01–19 C12-01–11 C13-01–11 | Technical | D15 resolution | D15 evidence | D15 prerequisites | OPEN |
| CTL-10 | Technical Lead | Profile and JD version ownership | Medium | D04, D05 | CTL-11, QA-11 | CWF-02, CWF-04, CWF-05 | C02-13–17 C04-01–13 C05-01–10 | Technical | D04 resolution | D04 evidence | D04 prerequisites | OPEN |
| CTL-11 | Technical Lead | Extraction confirmation and public vacancy contracts | Medium | D05 | CTL-10, QA-11 | CWF-06, CWF-07 | C06-01–12 C07-06–10 | Technical | D05 resolution | D05 evidence | D05 prerequisites | OPEN |
| CTL-12 | Technical Lead | Notification delivery and read semantics | Medium | D10 | CTL-08, SP-06, QA-06 | CWF-12 | C12-01–11 | Technical + operations | D10 resolution | D10 evidence | D10 prerequisites | OPEN |
| CTL-13 | Technical Lead | Stale UI and accessibility | Medium | D12 | SP-09, QA-09 | CWF-01, CWF-02, CWF-10, CWF-13 | C01-11 C02-16 C10-05 C13-02 | QA/testability | D12 resolution | D12 evidence | D12 prerequisites | OPEN |
| CTL-14 | Technical Lead | Retention and audit evidence | Medium | D11 | SP-07, SP-08, QA-07, QA-08 | CWF-03, CWF-13 | C03-34 C13-10–11 | PO + privacy | D11 resolution | D11 evidence | D11 prerequisites | AWAITING PO DECISION |
| CTL-15 | Technical Lead | Measurable QA and operational targets | Medium | D13 | None directly | CWF-07, CWF-08, CWF-09, CWF-10, CWF-11, CWF-12, CWF-13 | C07-01–11 C08-01–11 C09-01–17 C10-01–14 C11-01–19 C12-01–11 C13-01–11 | QA + operations | D13 resolution | D13 evidence | D13 prerequisites | AWAITING INDEPENDENT ASSURANCE |
| CTL-16 | Technical Lead | Target-stack and deployment compatibility | Medium | D14 | None directly | CWF-01, CWF-02, CWF-03, CWF-04, CWF-05, CWF-06, CWF-07, CWF-08, CWF-09, CWF-10, CWF-11, CWF-12, CWF-13, CWF-14 | All operations, deployment scope | Operations + technical | D14 resolution | D14 evidence | D14 prerequisites | AWAITING INDEPENDENT ASSURANCE |
| CTL-17 | Technical Lead | Stale CV and requirement eligibility | Medium | D03, D08 | CTL-02, CTL-03, CTL-04, CTL-07, SP-03, SP-04, SP-06, QA-03, QA-05, QA-07 | CWF-03, CWF-11, CWF-13 | C03-23 C03-27 C11-01–03 C13-07–08 | Technical + security | D03 resolution | D03 evidence | D03 prerequisites | OPEN |
| CTL-18 | Technical Lead | Reference-only operation delegation | Low | D13 | QA-12 | CWF-03, CWF-04, CWF-05 | C03-28–29 C04-10–12 C05-04–07 | QA + operations | D13 resolution | D13 evidence | D13 prerequisites | PARTIALLY ADDRESSED |
| CTL-19 | Technical Lead | Future scope and paused ranking | Informational | D16 | QA-12 | CWF-14, CWF-11 | C14-01–04 C11-01–19 | PO scope | D16 resolution | D16 evidence | D16 prerequisites | READY FOR SPECIFICATION |
| SP-01 | Security/Privacy | Demo identity deployment boundary | High | D01, D14 | CTL-01, QA-01 | CWF-01, CWF-13 | C01-08–12 C13-06 | Security/privacy | D01 resolution | D01 evidence | D01 prerequisites | OPEN |
| SP-02 | Security/Privacy | Incomplete resource and revocation enforcement | High | D02, D07 | CTL-06, CTL-07, SP-06, QA-02 | CWF-03, CWF-10, CWF-13 | C03-30 C10-14 C13-06–10 | Security/privacy | D02 resolution | D02 evidence | D02 prerequisites | OPEN |
| SP-03 | Security/Privacy | Untrusted CV processing | High | D03, D09 | CTL-02, CTL-04, CTL-08, CTL-17, SP-05, QA-03, QA-06 | CWF-03 | C03-06–17 C03-22–23 C03-30–34 | Technical + security | D03 resolution | D03 evidence | D03 prerequisites | OPEN |
| SP-04 | Security/Privacy | Mutable or incomplete assessment provenance | High | D08, D06 | CTL-03, CTL-04, CTL-05, CTL-07, CTL-17, SP-06, QA-04, QA-05, QA-07 | CWF-09, CWF-11 | C09-11–13 C11-01–03 C11-12–18 | Technical + security | D08 resolution | D08 evidence | D08 prerequisites | OPEN |
| SP-05 | Security/Privacy | Stale worker publication and duplicate effects | High | D09 | CTL-02, CTL-04, CTL-08, SP-03, QA-06 | CWF-03, CWF-11, CWF-12 | C03-13–16 C03-31–33 C11-02–03 C12-08–09 | Technical + operations | D09 resolution | D09 evidence | D09 prerequisites | OPEN |
| SP-06 | Security/Privacy | Sensitive data in projections | High | D08, D10, D02 | CTL-03, CTL-04, CTL-06, CTL-07, CTL-08, CTL-12, CTL-17, SP-02, SP-04, QA-02, QA-05, QA-06, QA-07 | CWF-11, CWF-12, CWF-13 | C11-04–19 C12-05–07 C13-06–08 | Technical + security | D08 resolution | D08 evidence | D08 prerequisites | OPEN |
| SP-07 | Security/Privacy | Retention, operators and data-subject rights | High | D11 | CTL-14, SP-08, QA-07, QA-08 | CWF-03, CWF-10, CWF-11, CWF-13 | C03-34 C10-05 C11-18 C13-10–11 | PO + privacy | D11 resolution | D11 evidence | D11 prerequisites | AWAITING PO DECISION |
| SP-08 | Security/Privacy | Audit coverage and integrity | Medium | D11 | CTL-14, SP-07, QA-07, QA-08 | CWF-01, CWF-03, CWF-10, CWF-11, CWF-13 | C01-17 C03-30 C10-11 C11-17–18 C13-10 | PO + privacy | D11 resolution | D11 evidence | D11 prerequisites | OPEN |
| SP-09 | Security/Privacy | Stale client state and unsafe failure display | Medium | D12 | CTL-13, QA-09 | CWF-01, CWF-02, CWF-10, CWF-13 | C01-11–12 C02-16 C10-05 C13-02 | QA/testability | D12 resolution | D12 evidence | D12 prerequisites | OPEN |
| SP-10 | Security/Privacy | Operational isolation and recovery evidence | Medium | D13, D14 | None directly | CWF-03, CWF-12 | C03-13 C12-09 * | QA + operations | D13 resolution | D13 evidence | D13 prerequisites | AWAITING INDEPENDENT ASSURANCE |
| QA-01 | QA | Session and demo deployment test evidence | High | D01, D14 | CTL-01, SP-01 | CWF-01, CWF-13 | C01-01–17 C13-06 | Security/privacy | D01 resolution | D01 evidence | D01 prerequisites | OPEN |
| QA-02 | QA | Nested and revoked access test oracles | High | D02, D07 | CTL-06, CTL-07, SP-02, SP-06 | CWF-02, CWF-03, CWF-08, CWF-10, CWF-11, CWF-13 | C02-01–17 C03-01–34 C08-01–11 C10-01–14 C11-01–19 C13-06–10 | Security/privacy | D02 resolution | D02 evidence | D02 prerequisites | OPEN |
| QA-03 | QA | Real file safety fault evidence | High | D03 | CTL-02, CTL-17, SP-03 | CWF-03 | C03-01–34 | Technical + security | D03 resolution | D03 evidence | D03 prerequisites | OPEN |
| QA-04 | QA | Atomic submission and replay test coverage | High | D06 | CTL-03, CTL-05, SP-04 | CWF-08, CWF-09 | C08-01–11 C09-01–17 | Technical | D06 resolution | D06 evidence | D06 prerequisites | OPEN |
| QA-05 | QA | Coherent version and challenge test oracle | High | D08 | CTL-03, CTL-04, CTL-07, CTL-17, SP-04, SP-06, QA-07 | CWF-11 | C11-01–19 | Technical + security | D08 resolution | D08 evidence | D08 prerequisites | OPEN |
| QA-06 | QA | Crash and delayed publication tests | High | D09, D10 | CTL-02, CTL-04, CTL-08, CTL-12, SP-03, SP-05, SP-06 | CWF-03, CWF-12, CWF-13 | C03-01–34 C12-01–11 C13-06–09 | Technical + operations | D09 resolution | D09 evidence | D09 prerequisites | OPEN |
| QA-07 | QA | Disclosure and audit test coverage | High | D08, D11 | CTL-03, CTL-04, CTL-07, CTL-14, CTL-17, SP-04, SP-06, SP-07, SP-08, QA-05, QA-08 | CWF-11, CWF-12, CWF-13 | C11-01–19 C12-01–11 C13-01–11 | PO + privacy | D11 resolution | D11 evidence | D11 prerequisites | OPEN |
| QA-08 | QA | Policy-dependent retention and restore tests | Medium | D11, D13 | CTL-14, SP-07, SP-08, QA-07 | CWF-10, CWF-13 | C10-01–14 C13-10–11 | PO + privacy | D11 resolution | D11 evidence | D11 prerequisites | AWAITING PO DECISION |
| QA-09 | QA | Accessible failure and stale UI testing | Medium | D12 | CTL-13, SP-09 | CWF-01, CWF-02, CWF-10, CWF-13 | C01-01–17 C02-01–17 C10-01–14 C13-01–11 | QA/testability | D12 resolution | D12 evidence | D12 prerequisites | OPEN |
| QA-10 | QA | Target-stack and operations evidence | Medium | D13, D14 | QA-12 | CWF-01, CWF-02, CWF-03, CWF-04, CWF-05, CWF-06, CWF-07, CWF-08, CWF-09, CWF-10, CWF-11, CWF-12, CWF-13, CWF-14 | All operations, deployment scope | QA + operations | D13 resolution | D13 evidence | D13 prerequisites | AWAITING INDEPENDENT ASSURANCE |
| QA-11 | QA | Version conflict and public projection tests | Medium | D04, D05 | CTL-10, CTL-11 | CWF-02, CWF-04, CWF-05, CWF-06, CWF-07 | C02-01–17 C04-01–13 C05-01–10 C06-01–12 C07-01–11 | Technical | D05 resolution | D05 evidence | D05 prerequisites | OPEN |
| QA-12 | QA | Reference and future coverage inflation | Low | D13, D16 | CTL-18, CTL-19, QA-10 | CWF-14, CWF-02, CWF-03, CWF-04, CWF-05 | C14-01–04 C02-06–12 C03-18–21 C03-29 C04-10–12 C05-04–07 | QA + operations | D13 resolution | D13 evidence | D13 prerequisites | PARTIALLY ADDRESSED |

OPEN means unresolved work. PARTIALLY ADDRESSED denotes existing delegation or scope documentation without verified acceptance. AWAITING PO DECISION applies to the policy portion only. AWAITING INDEPENDENT ASSURANCE denotes missing review or operational evidence. READY FOR SPECIFICATION permits planning only. No original finding is marked closed. Section C lists evidence for review and the responsible owners.

## C. Shared root causes and closure evidence

### D01 — Identity and sessions

- Root cause — Demo identities and missing session contracts leave impersonation and revocation unproven.
- Findings — CTL-01, SP-01, QA-01.
- Workflows — C01 C13 (operation detail in sections B and E).
- Constraint — PO-PACK-14 affects MFA cohorts, recovery and lockout; core session contracts can proceed.
- Resolution — Specify verified identity, expiry, rotation, logout, abuse controls and demo isolation.
- Owner and prerequisites — TL / Security; use the policy register in F for unresolved decisions and the roadmap in H for assurance sequencing.
- Closure evidence — Target session, replay, suspension and demo-disabled deployment negative results. No evidence acceptance is recorded here.

### D02 — Resource authorization and tenants

- Root cause — Membership, ownership, purpose and resource access are not proven at each boundary.
- Findings — CTL-06, CTL-07, SP-02, SP-06, QA-02.
- Workflows — C02 C03 C05 C08 C09 C10 C11 C12 C13 (operation detail in sections B and E).
- Constraint — Organisation-level membership is approved; PO-PACK-06–08 remain open. Consent grants no access.
- Resolution — Specify server checks per resource and purpose, including delivery and membership changes.
- Owner and prerequisites — TL / Security; use the policy register in F for unresolved decisions and the roadmap in H for assurance sequencing.
- Closure evidence — Two-candidate, two-tenant and revocation traces for every protected resource, including nested IDs. No evidence acceptance is recorded here.

### D03 — CV safety and version eligibility

- Root cause — Synthetic attachment bypasses real file validation and safe delivery.
- Findings — CTL-02, CTL-17, SP-03, QA-03.
- Workflows — C03 C09 C11 C13 (operation detail in sections B and E).
- Constraint — PO-PACK-02 permits no CV at submission; validated CV required for assessment.
- Resolution — Specify quarantine, digest-bound scanning, bounded parsing, private delivery and eligibility checks.
- Owner and prerequisites — TL / Security / Operations; use the policy register in F for unresolved decisions and the roadmap in H for assurance sequencing.
- Closure evidence — Isolated malformed-file, scanner outage, digest mismatch, stale callback and download revocation results. No evidence acceptance is recorded here.

### D04 — Profiles and professional evidence

- Root cause — Editable current data and source-backed evidence need distinct ownership and version contracts.
- Findings — CTL-10, QA-11.
- Workflows — C02 C04 (operation detail in sections B and E).
- Constraint — DB2-OD-030/031 allow multiple project evidence records and nullable project fields.
- Resolution — Specify source links, validation, optimistic conflict handling and immutable historical references.
- Owner and prerequisites — TL; use the policy register in F for unresolved decisions and the roadmap in H for assurance sequencing.
- Closure evidence — Foreign source denial, concurrent edit and unchanged historical snapshot tests. No evidence acceptance is recorded here.

### D05 — Job descriptions and requirements

- Root cause — Source ownership, extraction confirmation and publication boundaries need explicit version contracts.
- Findings — CTL-10, CTL-11, QA-11.
- Workflows — C05 C06 C07 (operation detail in sections B and E).
- Constraint — DB2-OD-020 permits owned or explicitly authorised shared JDs; PO-PACK-15 remains open for taxonomy.
- Resolution — Specify source-bound suggestions, confirmation, publication and public vacancy projections.
- Owner and prerequisites — TL; use the policy register in F for unresolved decisions and the roadmap in H for assurance sequencing.
- Closure evidence — Private JD denial, stale extraction rejection and unpublished vacancy exclusion results. No evidence acceptance is recorded here.

### D06 — Private drafts and submission

- Root cause — Private persistence, atomic active-set checks and replay are incompletely specified.
- Findings — CTL-03, CTL-05, SP-04, QA-04.
- Workflows — C08 C09 (operation detail in sections B and E).
- Constraint — FR-110 allows one active submitted application; drafts are private and persistent; PO-PACK-02 allows no CV.
- Resolution — Specify atomic submission, closure ordering, optional CV association and scoped replay.
- Owner and prerequisites — TL; use the policy register in F for unresolved decisions and the roadmap in H for assurance sequencing.
- Closure evidence — Two-connection races for all four active states, lost response and draft isolation results. No evidence acceptance is recorded here.

### D07 — Application lifecycle and revocation

- Root cause — Distinct terminal outcomes and resource-specific revocation need enforcement across reads and delivery.
- Findings — CTL-06, SP-02, QA-02.
- Workflows — C10 C11 C12 C13 (operation detail in sections B and E).
- Constraint — DB2-OD-009 withdrawal and PO-PACK-01 rejection are approved; PO-PACK-11 cancellation access remains open.
- Resolution — Specify transition enforcement, separate resource checks and purpose-bound retained history.
- Owner and prerequisites — TL / Security; use the policy register in F for unresolved decisions and the roadmap in H for assurance sequencing.
- Closure evidence — Controlled withdrawal/rejection races, closure preservation and independent grant results; cancellation marked policy-blocked. No evidence acceptance is recorded here.

### D08 — Assessment provenance and disclosure

- Root cause — Input versions, scoring, role projections and challenge lineage lack complete contracts.
- Findings — CTL-03, CTL-04, CTL-07, CTL-17, SP-04, SP-06, QA-05, QA-07.
- Workflows — C04 C09 C11 C13 (operation detail in sections B and E).
- Constraint — PO-PACK-02 pins validated CV; weights 30/25/15/20/10; comparison paused under PO-PACK-03; PO-PACK-12 open.
- Resolution — Specify immutable input bundle, engine/config identity, role allowlists and challenge lineage.
- Owner and prerequisites — TL / Security / QA; use the policy register in F for unresolved decisions and the roadmap in H for assurance sequencing.
- Closure evidence — Independent scoring and uncertainty cases, version substitution, redacted projections and immutable correction traces. No evidence acceptance is recorded here.

### D09 — Worker durability and stale publication

- Root cause — Handoffs, retries and publication checks lack durable failure evidence.
- Findings — CTL-02, CTL-04, CTL-08, SP-03, SP-05, QA-06.
- Workflows — C03 C06 C11 C12 C13 (operation detail in sections B and E).
- Constraint — Revocation and version pinning constrain publication; no provider is approved.
- Resolution — Specify durable receipt, idempotent effects, bounded retries and authority checks at publication.
- Owner and prerequisites — TL / Operations; use the policy register in F for unresolved decisions and the roadmap in H for assurance sequencing.
- Closure evidence — Crash/replay and delayed callback results with one logical effect and no stale disclosure. No evidence acceptance is recorded here.

### D10 — Notifications and event durability

- Root cause — Event persistence, recipient authorization and safe navigation require independent contracts.
- Findings — CTL-08, CTL-12, SP-06, QA-06.
- Workflows — C12 C10 C13 (operation detail in sections B and E).
- Constraint — FR-162 preferences are Should Have; PO-PACK-16 channels and targets remain open.
- Resolution — Specify safe event payload, deduplication, recipient checks and retry without changing business state.
- Owner and prerequisites — TL / Operations; use the policy register in F for unresolved decisions and the roadmap in H for assurance sequencing.
- Closure evidence — Duplicate delivery, failure and revoked destination tests with redacted notices. No evidence acceptance is recorded here.

### D11 — Audit, privacy and retention

- Root cause — Purpose-bound access, audit integrity and lifecycle policies lack approved operational evidence.
- Findings — CTL-14, SP-07, SP-08, QA-07, QA-08.
- Workflows — C03 C10 C11 C13 (operation detail in sections B and E).
- Constraint — PO-PACK-10 conditional; PO-PACK-13 open. No retention period or legal basis is selected.
- Resolution — Obtain Privacy/legal policy and specify audit coverage, holds, rights and restore handling.
- Owner and prerequisites — Privacy/legal / PO / Operations; use the policy register in F for unresolved decisions and the roadmap in H for assurance sequencing.
- Closure evidence — Approved policy and independently verified audit, rights, hold and isolated restore evidence. No evidence acceptance is recorded here.

### D12 — Frontend state and accessibility

- Root cause — Broad cached views and incomplete error states lack browser and accessibility evidence.
- Findings — CTL-13, SP-09, QA-09.
- Workflows — C01 C02 C10 C13 (operation detail in sections B and E).
- Constraint — Consent never grants discovery or CV access.
- Resolution — Specify identity reset, safe failure and accessible loading/retry states.
- Owner and prerequisites — Frontend TL / QA; use the policy register in F for unresolved decisions and the roadmap in H for assurance sequencing.
- Closure evidence — Keyboard, screen-reader, logout and failed-fetch browser traces. No evidence acceptance is recorded here.

### D13 — Testing and operational assurance

- Root cause — Planning rows and synthetic assertions do not establish risk-based execution or measurable acceptance.
- Findings — CTL-15, CTL-18, SP-10, QA-08, QA-10, QA-12.
- Workflows — C01 C02 C03 C04 C05 C06 C07 C08 C09 C10 C11 C12 C13 C14 (operation detail in sections B and E).
- Constraint — No numeric service targets approved; PO-PACK-16 remains open.
- Resolution — Define risk-based fixtures, test oracles, observable recovery and evidence gates; preserve reference delegation.
- Owner and prerequisites — QA / Operations / TL; use the policy register in F for unresolved decisions and the roadmap in H for assurance sequencing.
- Closure evidence — Versioned isolated run evidence, fault traces, trace coverage and agreed service objectives. No evidence acceptance is recorded here.

### D14 — Target stack and deployment

- Root cause — Demo versions and startup behaviour differ from target and deployment controls are unverified.
- Findings — CTL-01, CTL-16, SP-01, SP-10, QA-01, QA-10.
- Workflows — C01 C02 C03 C04 C05 C06 C07 C08 C09 C10 C11 C12 C13 (operation detail in sections B and E).
- Constraint — Target Laravel 13, PHP 8.5, PostgreSQL 18; demo is synthetic only.
- Resolution — Validate supported dependencies, environment separation, deployment and restore controls.
- Owner and prerequisites — TL / Operations; use the policy register in F for unresolved decisions and the roadmap in H for assurance sequencing.
- Closure evidence — Target-stack compatibility, deployment gate and isolated recovery evidence. No evidence acceptance is recorded here.

### D15 — API contract completeness

- Root cause — Intent rows lack typed HTTP boundaries and observable error contracts.
- Findings — CTL-09.
- Workflows — C01 C02 C03 C04 C05 C06 C07 C08 C09 C10 C11 C12 C13 (operation detail in sections B and E).
- Constraint — Working API proposals confer no permissions or policy approval.
- Resolution — Specify actual routes, typed inputs/outputs, authorization, errors, pagination and retry semantics.
- Owner and prerequisites — TL; use the policy register in F for unresolved decisions and the roadmap in H for assurance sequencing.
- Closure evidence — Reviewed route contracts and positive/negative contract test results. No evidence acceptance is recorded here.

### D16 — Future scope and policy gates

- Root cause — Future activities and paused comparison can be mistaken for live functionality.
- Findings — CTL-19, QA-12.
- Workflows — C07 C11 C13 C14 (operation detail in sections B and E).
- Constraint — PO-PACK-03 paused, 09 disabled/policy-gated; invitations future-only.
- Resolution — Keep policy activities separate from live routes and trace any future decision explicitly.
- Owner and prerequisites — PO / TL / QA; use the policy register in F for unresolved decisions and the roadmap in H for assurance sequencing.
- Closure evidence — Scope decision record if changed; route and UI regression evidence showing no unauthorized functionality. No evidence acceptance is recorded here.

## D. Workflow readiness

Names follow the catalogue. Finding links reflect the specific operation scopes and broad deployment/contract findings. Policy references below apply only to the affected branches. All workflows retain QA and Technical Lead evidence gates, with Security/Privacy and Operations review where applicable.

| Workflow | Documentation position | Findings | Operations | Technical contract to specify now | Blocked branch | Assurance |
|---|---|---|---|---|---|---|
| CWF-01 Identity | Core identity contracts proposed; demo evidence only. | CTL-01, CTL-09, CTL-13, CTL-16, SP-01, SP-08, SP-09, QA-01, QA-09, QA-10 | C01-01, C01-02, C01-03, C01-04, C01-05, C01-06, C01-07, C01-08, C01-09, C01-10, C01-11, C01-12, C01-13, C01-14, C01-15, C01-16, C01-17 | Specify session expiry, rotation, logout and demo isolation; verify MFA policy separately. | 06–08,14 policy-dependent branches | TL/Security; QA session tests |
| CWF-02 Profile | Owned field and source boundaries proposed. | CTL-09, CTL-10, CTL-13, CTL-16, SP-09, QA-02, QA-09, QA-10, QA-11, QA-12 | C02-01, C02-02, C02-03, C02-04, C02-05, C02-06, C02-07, C02-08, C02-09, C02-10, C02-11, C02-12, C02-13, C02-14, C02-15, C02-16, C02-17 | Specify owned edits and conflict handling. | Visibility and retention policy | TL/QA; Privacy visibility review |
| CWF-03 CV lifecycle | Processing design documented; actual file safety unproven. | CTL-02, CTL-06, CTL-08, CTL-09, CTL-14, CTL-16, CTL-17, CTL-18, SP-02, SP-03, SP-05, SP-07, SP-08, SP-10, QA-02, QA-03, QA-06, QA-10, QA-12 | C03-01, C03-02, C03-03, C03-04, C03-05, C03-06, C03-07, C03-08, C03-09, C03-10, C03-11, C03-12, C03-13, C03-14, C03-15, C03-16, C03-17, C03-18, C03-19, C03-20, C03-21, C03-22, C03-23, C03-24, C03-25, C03-26, C03-27, C03-28, C03-29, C03-30, C03-31, C03-32, C03-33, C03-34 | Specify digest-bound validation, quarantine, delivery and recovery. | Real-file acceptance and deletion policy | Security/Operations/QA |
| CWF-04 Professional evidence | Structured evidence and correction ownership documented. | CTL-09, CTL-10, CTL-16, CTL-18, QA-10, QA-11, QA-12 | C04-01, C04-02, C04-03, C04-04, C04-05, C04-06, C04-07, C04-08, C04-09, C04-10, C04-11, C04-12, C04-13 | Specify source references and conflict handling without inventing evidence. | Retention or discovery use | TL/QA; Privacy for use |
| CWF-05 Personal job descriptions | Owned/shared JD boundary recorded; version contract pending. | CTL-09, CTL-10, CTL-16, CTL-18, QA-10, QA-11, QA-12 | C05-01, C05-02, C05-03, C05-04, C05-05, C05-06, C05-07, C05-08, C05-09, C05-10 | Specify ownership and authorized sharing/version boundaries. | Unapproved sharing or semantic governance | TL/QA; Privacy for grants |
| CWF-06 Requirement processing | Extraction suggestions and confirmation separated. | CTL-09, CTL-11, CTL-16, QA-10, QA-11 | C06-01, C06-02, C06-03, C06-04, C06-05, C06-06, C06-07, C06-08, C06-09, C06-10, C06-11, C06-12 | Specify source-bound extraction and confirmation; keep unconfirmed data unpublished. | External processing without approval | TL/QA; Privacy for external processing |
| CWF-07 Vacancy discovery | Published vacancy browsing specified; advanced taxonomy gated. | CTL-09, CTL-11, CTL-15, CTL-16, QA-10, QA-11 | C07-01, C07-02, C07-03, C07-04, C07-05, C07-06, C07-07, C07-08, C07-09, C07-10, C07-11 | Specify published-only browsing, paging and changed-vacancy response. | Semantic search and candidate discovery | TL/QA; PO for taxonomy |
| CWF-08 Application preparation | Private persistent drafts required; recovery contract pending. | CTL-03, CTL-09, CTL-15, CTL-16, QA-02, QA-04, QA-10 | C08-01, C08-02, C08-03, C08-04, C08-05, C08-06, C08-07, C08-08, C08-09, C08-10, C08-11 | Specify persistent owner-only save/resume and conflict handling. | Implementation and unapproved expiry | TL/QA isolation and recovery |
| CWF-09 Submission | Active-set rule approved; atomic enforcement pending. | CTL-03, CTL-05, CTL-09, CTL-15, CTL-16, SP-04, QA-04, QA-10 | C09-01, C09-02, C09-03, C09-04, C09-05, C09-06, C09-07, C09-08, C09-09, C09-10, C09-11, C09-12, C09-13, C09-14, C09-15, C09-16, C09-17 | Specify atomic active-set checks, snapshots and replay. | Implementation until transaction and replay evidence | TL/QA concurrency |
| CWF-10 Application tracking | Lifecycle rules recorded; cancellation access open. | CTL-06, CTL-09, CTL-13, CTL-15, CTL-16, SP-02, SP-07, SP-08, SP-09, QA-02, QA-08, QA-09, QA-10 | C10-01, C10-02, C10-03, C10-04, C10-05, C10-06, C10-07, C10-08, C10-09, C10-10, C10-11, C10-12, C10-13, C10-14 | Specify approved transition and revocation contracts; gate cancellation access. | Cancellation access and conditional summary | TL/Security/QA; PO for cancellation |
| CWF-11 Assessment results | Weights and pinning requirements recorded; projections and challenges pending. | CTL-04, CTL-07, CTL-09, CTL-15, CTL-16, CTL-17, CTL-19, SP-04, SP-05, SP-06, SP-07, SP-08, QA-02, QA-05, QA-07, QA-10 | C11-01, C11-02, C11-03, C11-04, C11-05, C11-06, C11-07, C11-08, C11-09, C11-10, C11-11, C11-12, C11-13, C11-14, C11-15, C11-16, C11-17, C11-18, C11-19 | Specify pinned input bundle, scoring and role projections; pause comparison. | Comparison/ranking, export, unresolved version selection | TL/Security/QA; PO for unresolved policy |
| CWF-12 Notifications | In-app event intent documented; preferences Should. | CTL-08, CTL-09, CTL-12, CTL-15, CTL-16, SP-05, SP-06, SP-10, QA-06, QA-07, QA-10 | C12-01, C12-02, C12-03, C12-04, C12-05, C12-06, C12-07, C12-08, C12-09, C12-10, C12-11 | Specify minimal events and destination reauthorization. | Additional channels and targets | TL/QA/Operations |
| CWF-13 Privacy and sharing | Consent separated from access; discovery disabled. | CTL-01, CTL-06, CTL-09, CTL-13, CTL-14, CTL-15, CTL-16, CTL-17, SP-01, SP-02, SP-06, SP-07, SP-08, SP-09, QA-01, QA-02, QA-06, QA-07, QA-08, QA-09, QA-10 | C13-01, C13-02, C13-03, C13-04, C13-05, C13-06, C13-07, C13-08, C13-09, C13-10, C13-11 | Specify independent resource checks and consent separation. | Discovery and unresolved retention/access | Security/Privacy/QA; PO policy |
| CWF-14 Recruiter invitations | Future policy activities only; no live invitation implied. | CTL-16, CTL-19, QA-10, QA-12 | C14-01, C14-02, C14-03, C14-04 | Keep future activities policy-only; no live route or automatic application. | Live invitations and implicit sharing | PO policy before any live scope |

## E. Operation-level trace

The catalogue, test strategy, API gap register, responsibility matrix and readiness backlog each contain 201 unique IDs. Set comparison found zero differences. CWF-01–13 contain 197 current entries and CWF-14 contains four future-policy entries. Nineteen reference-only rows delegate to the named owning operation. The finding links below use explicit operation scopes and broad contract/deployment scope where applicable. An empty direct link means the operation inherits its workflow contract and section C evidence; it creates no separate finding. Reference rows inherit the owning operation's evidence and never create another approval gate. The same finding can apply to multiple operations without multiplying the work.

| Operation | Catalogue action | Ownership | Finding links |
|---|---|---|---|
| C01-01 | Open registration | Owning operation | CTL-01, CTL-09, CTL-16, QA-01, QA-09, QA-10 |
| C01-02 | Submit registration | Owning operation | CTL-01, CTL-09, CTL-16, QA-01, QA-09, QA-10 |
| C01-03 | Validate registration | Owning operation | CTL-01, CTL-09, CTL-16, QA-01, QA-09, QA-10 |
| C01-04 | Handle duplicate account | Owning operation | CTL-01, CTL-09, CTL-16, QA-01, QA-09, QA-10 |
| C01-05 | Create account | Owning operation | CTL-01, CTL-09, CTL-16, QA-01, QA-09, QA-10 |
| C01-06 | Verify email | Owning operation | CTL-01, CTL-09, CTL-16, QA-01, QA-09, QA-10 |
| C01-07 | Resend verification | Owning operation | CTL-01, CTL-09, CTL-16, QA-01, QA-09, QA-10 |
| C01-08 | Login | Owning operation | CTL-01, CTL-09, CTL-16, SP-01, QA-01, QA-09, QA-10 |
| C01-09 | Reject invalid credentials | Owning operation | CTL-01, CTL-09, CTL-16, SP-01, QA-01, QA-09, QA-10 |
| C01-10 | Create session | Owning operation | CTL-01, CTL-09, CTL-16, SP-01, QA-01, QA-09, QA-10 |
| C01-11 | Expire session | Owning operation | CTL-01, CTL-09, CTL-13, CTL-16, SP-01, SP-09, QA-01, QA-09, QA-10 |
| C01-12 | Logout | Owning operation | CTL-01, CTL-09, CTL-16, SP-01, SP-09, QA-01, QA-09, QA-10 |
| C01-13 | Request recovery | Owning operation | CTL-01, CTL-09, CTL-16, QA-01, QA-09, QA-10 |
| C01-14 | Validate recovery token | Owning operation | CTL-01, CTL-09, CTL-16, QA-01, QA-09, QA-10 |
| C01-15 | Reset password | Owning operation | CTL-01, CTL-09, CTL-16, QA-01, QA-09, QA-10 |
| C01-16 | Throttle abuse | Owning operation | CTL-01, CTL-09, CTL-16, QA-01, QA-09, QA-10 |
| C01-17 | Notify account event | Owning operation | CTL-01, CTL-09, CTL-16, SP-08, QA-01, QA-09, QA-10 |
| C02-01 | Initialise profile | Owning operation | CTL-09, CTL-16, QA-02, QA-09, QA-10, QA-11 |
| C02-02 | Retrieve profile | Owning operation | CTL-09, CTL-16, QA-02, QA-09, QA-10, QA-11 |
| C02-03 | Edit personal details | Owning operation | CTL-09, CTL-16, QA-02, QA-09, QA-10, QA-11 |
| C02-04 | Edit headline | Owning operation | CTL-09, CTL-16, QA-02, QA-09, QA-10, QA-11 |
| C02-05 | Edit summary | Owning operation | CTL-09, CTL-16, QA-02, QA-09, QA-10, QA-11 |
| C02-06 | Reference to C04-01 | Delegate to C04-01 | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C02-07 | Reference to C04-02 | Delegate to C04-02 | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C02-08 | Reference to C04-02 | Delegate to C04-02 | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C02-09 | Reference to C04-04 | Delegate to C04-04 | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C02-10 | Reference to C04-05 | Delegate to C04-05 | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C02-11 | Reference to C04-03 | Delegate to C04-03 | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C02-12 | Reference to C04-06 | Delegate to C04-06 | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C02-13 | Validate profile | Owning operation | CTL-09, CTL-10, CTL-16, QA-02, QA-09, QA-10, QA-11 |
| C02-14 | Save profile | Owning operation | CTL-09, CTL-10, CTL-16, QA-02, QA-09, QA-10, QA-11 |
| C02-15 | Show completeness | Owning operation | CTL-09, CTL-10, CTL-16, QA-02, QA-09, QA-10, QA-11 |
| C02-16 | Control visibility | Owning operation | CTL-09, CTL-10, CTL-13, CTL-16, SP-09, QA-02, QA-09, QA-10, QA-11 |
| C02-17 | Handle concurrent edits | Owning operation | CTL-09, CTL-10, CTL-16, QA-02, QA-09, QA-10, QA-11 |
| C03-01 | Open CV library | Owning operation | CTL-09, CTL-16, QA-02, QA-03, QA-06, QA-10 |
| C03-02 | Select file | Owning operation | CTL-09, CTL-16, QA-02, QA-03, QA-06, QA-10 |
| C03-03 | Check extension | Owning operation | CTL-09, CTL-16, QA-02, QA-03, QA-06, QA-10 |
| C03-04 | Check size | Owning operation | CTL-09, CTL-16, QA-02, QA-03, QA-06, QA-10 |
| C03-05 | Preview selection | Owning operation | CTL-09, CTL-16, QA-02, QA-03, QA-06, QA-10 |
| C03-06 | Confirm upload | Owning operation | CTL-02, CTL-09, CTL-16, SP-03, QA-02, QA-03, QA-06, QA-10 |
| C03-07 | Validate contents | Owning operation | CTL-02, CTL-09, CTL-16, SP-03, QA-02, QA-03, QA-06, QA-10 |
| C03-08 | Deduplicate upload | Owning operation | CTL-02, CTL-08, CTL-09, CTL-16, SP-03, QA-02, QA-03, QA-06, QA-10 |
| C03-09 | Store temporary file | Owning operation | CTL-02, CTL-09, CTL-16, SP-03, QA-02, QA-03, QA-06, QA-10 |
| C03-10 | Check integrity | Owning operation | CTL-02, CTL-09, CTL-16, SP-03, QA-02, QA-03, QA-06, QA-10 |
| C03-11 | Scan file | Owning operation | CTL-02, CTL-09, CTL-16, SP-03, QA-02, QA-03, QA-06, QA-10 |
| C03-12 | Release for parsing | Owning operation | CTL-02, CTL-08, CTL-09, CTL-16, SP-03, QA-02, QA-03, QA-06, QA-10 |
| C03-13 | Dispatch extraction | Owning operation | CTL-02, CTL-08, CTL-09, CTL-16, SP-03, SP-05, SP-10, QA-02, QA-03, QA-06, QA-10 |
| C03-14 | Extract document | Owning operation | CTL-02, CTL-08, CTL-09, CTL-16, SP-03, SP-05, QA-02, QA-03, QA-06, QA-10 |
| C03-15 | Map extracted fields | Owning operation | CTL-02, CTL-08, CTL-09, CTL-16, SP-03, SP-05, QA-02, QA-03, QA-06, QA-10 |
| C03-16 | Persist extraction | Owning operation | CTL-02, CTL-08, CTL-09, CTL-16, SP-03, SP-05, QA-02, QA-03, QA-06, QA-10 |
| C03-17 | Review extracted data | Owning operation | CTL-02, CTL-09, CTL-16, SP-03, QA-02, QA-03, QA-06, QA-10 |
| C03-18 | Reference to C04-02 | Delegate to C04-02 | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C03-19 | Reference to C04-03 | Delegate to C04-03 | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C03-20 | Reference to C04-04 | Delegate to C04-04 | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C03-21 | Reference to C04-13 | Delegate to C04-13 | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C03-22 | Confirm review | Owning operation | CTL-02, CTL-09, CTL-16, SP-03, QA-02, QA-03, QA-06, QA-10 |
| C03-23 | Determine validation | Owning operation | CTL-02, CTL-09, CTL-16, CTL-17, SP-03, QA-02, QA-03, QA-06, QA-10 |
| C03-24 | List versions | Owning operation | CTL-09, CTL-16, QA-02, QA-03, QA-06, QA-10 |
| C03-25 | Select current version | Owning operation | CTL-09, CTL-16, QA-02, QA-03, QA-06, QA-10 |
| C03-26 | Replace CV | Owning operation | CTL-09, CTL-16, QA-02, QA-03, QA-06, QA-10 |
| C03-27 | Retrieve historical version | Owning operation | CTL-09, CTL-16, CTL-17, QA-02, QA-03, QA-06, QA-10 |
| C03-28 | Associate with application | Owning operation | CTL-09, CTL-16, CTL-18, QA-02, QA-03, QA-06, QA-10 |
| C03-29 | Reference to C11-03 | Delegate to C11-03 | CTL-04, CTL-09, CTL-15, CTL-16, CTL-17, CTL-19, SP-04, SP-05, QA-02, QA-05, QA-07, QA-10 |
| C03-30 | Download CV | Owning operation | CTL-02, CTL-06, CTL-09, CTL-16, SP-02, SP-03, SP-08, QA-02, QA-03, QA-06, QA-10 |
| C03-31 | Reprocess failed CV | Owning operation | CTL-02, CTL-08, CTL-09, CTL-16, SP-03, SP-05, QA-02, QA-03, QA-06, QA-10 |
| C03-32 | Handle concurrent uploads | Owning operation | CTL-02, CTL-08, CTL-09, CTL-16, SP-03, SP-05, QA-02, QA-03, QA-06, QA-10 |
| C03-33 | Handle access loss | Owning operation | CTL-02, CTL-09, CTL-16, SP-03, SP-05, QA-02, QA-03, QA-06, QA-10 |
| C03-34 | Delete CV | Owning operation | CTL-02, CTL-09, CTL-14, CTL-16, SP-03, SP-07, QA-02, QA-03, QA-06, QA-10 |
| C04-01 | Add employment | Owning operation | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C04-02 | Correct employment | Owning operation | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C04-03 | Add skill | Owning operation | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C04-04 | Add qualification | Owning operation | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C04-05 | Add certification | Owning operation | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C04-06 | Add project | Owning operation | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C04-07 | Add multiple evidence | Owning operation | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C04-08 | Link CV source | Owning operation | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C04-09 | Validate evidence | Owning operation | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C04-10 | Reference to C11-02 | Delegate to C11-02 | CTL-04, CTL-09, CTL-15, CTL-16, CTL-17, CTL-19, SP-04, SP-05, QA-02, QA-05, QA-07, QA-10 |
| C04-11 | Reference to C11-02 | Delegate to C11-02 | CTL-04, CTL-09, CTL-15, CTL-16, CTL-17, CTL-19, SP-04, SP-05, QA-02, QA-05, QA-07, QA-10 |
| C04-12 | Reference to C11-02 | Delegate to C11-02 | CTL-04, CTL-09, CTL-15, CTL-16, CTL-17, CTL-19, SP-04, SP-05, QA-02, QA-05, QA-07, QA-10 |
| C04-13 | Correct evidence | Owning operation | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C05-01 | Add description | Owning operation | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C05-02 | Edit description | Owning operation | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C05-03 | Preserve source | Owning operation | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C05-04 | Reference to C06-03 | Delegate to C06-03 | CTL-09, CTL-11, CTL-16, QA-10, QA-11 |
| C05-05 | Reference to C06-07 | Delegate to C06-07 | CTL-09, CTL-11, CTL-16, QA-10, QA-11 |
| C05-06 | Reference to C06-08 | Delegate to C06-08 | CTL-09, CTL-11, CTL-16, QA-10, QA-11 |
| C05-07 | Reference to C06-09 | Delegate to C06-09 | CTL-09, CTL-11, CTL-16, QA-10, QA-11 |
| C05-08 | List descriptions | Owning operation | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C05-09 | Use shared description | Owning operation | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C05-10 | Deny private JD | Owning operation | CTL-09, CTL-10, CTL-16, QA-10, QA-11 |
| C06-01 | Submit source | Owning operation | CTL-09, CTL-11, CTL-16, QA-10, QA-11 |
| C06-02 | Create processing request | Owning operation | CTL-09, CTL-11, CTL-16, QA-10, QA-11 |
| C06-03 | Extract requirements | Owning operation | CTL-09, CTL-11, CTL-16, QA-10, QA-11 |
| C06-04 | Classify priority | Owning operation | CTL-09, CTL-11, CTL-16, QA-10, QA-11 |
| C06-05 | Flag uncertainty | Owning operation | CTL-09, CTL-11, CTL-16, QA-10, QA-11 |
| C06-06 | Present suggestions | Owning operation | CTL-09, CTL-11, CTL-16, QA-10, QA-11 |
| C06-07 | Review requirements | Owning operation | CTL-09, CTL-11, CTL-16, QA-10, QA-11 |
| C06-08 | Correct classification | Owning operation | CTL-09, CTL-11, CTL-16, QA-10, QA-11 |
| C06-09 | Confirm requirements | Owning operation | CTL-09, CTL-11, CTL-16, QA-10, QA-11 |
| C06-10 | Persist confirmed version | Owning operation | CTL-09, CTL-11, CTL-16, QA-10, QA-11 |
| C06-11 | Retry processing | Owning operation | CTL-09, CTL-11, CTL-16, QA-10, QA-11 |
| C06-12 | Use confirmed requirements | Owning operation | CTL-09, CTL-11, CTL-16, QA-10, QA-11 |
| C07-01 | Open discovery | Owning operation | CTL-09, CTL-15, CTL-16, QA-10, QA-11 |
| C07-02 | List published | Owning operation | CTL-09, CTL-15, CTL-16, QA-10, QA-11 |
| C07-03 | Search title | Owning operation | CTL-09, CTL-15, CTL-16, QA-10, QA-11 |
| C07-04 | Apply filters | Owning operation | CTL-09, CTL-15, CTL-16, QA-10, QA-11 |
| C07-05 | Paginate results | Owning operation | CTL-09, CTL-15, CTL-16, QA-10, QA-11 |
| C07-06 | Open details | Owning operation | CTL-09, CTL-11, CTL-15, CTL-16, QA-10, QA-11 |
| C07-07 | Display requirements | Owning operation | CTL-09, CTL-11, CTL-15, CTL-16, QA-10, QA-11 |
| C07-08 | Show organisation | Owning operation | CTL-09, CTL-11, CTL-15, CTL-16, QA-10, QA-11 |
| C07-09 | Handle closed vacancy | Owning operation | CTL-09, CTL-11, CTL-15, CTL-16, QA-10, QA-11 |
| C07-10 | Handle changed vacancy | Owning operation | CTL-09, CTL-11, CTL-15, CTL-16, QA-10, QA-11 |
| C07-11 | Return to results | Owning operation | CTL-09, CTL-15, CTL-16, QA-10, QA-11 |
| C08-01 | Open vacancy | Owning operation | CTL-09, CTL-15, CTL-16, QA-02, QA-04, QA-10 |
| C08-02 | Review description | Owning operation | CTL-09, CTL-15, CTL-16, QA-02, QA-04, QA-10 |
| C08-03 | Review mandatory | Owning operation | CTL-09, CTL-15, CTL-16, QA-02, QA-04, QA-10 |
| C08-04 | Review preferred | Owning operation | CTL-09, CTL-15, CTL-16, QA-02, QA-04, QA-10 |
| C08-05 | Select optional CV | Owning operation | CTL-09, CTL-15, CTL-16, QA-02, QA-04, QA-10 |
| C08-06 | Prepare draft | Owning operation | CTL-03, CTL-09, CTL-15, CTL-16, QA-02, QA-04, QA-10 |
| C08-07 | Save draft | Owning operation | CTL-03, CTL-09, CTL-15, CTL-16, QA-02, QA-04, QA-10 |
| C08-08 | Resume draft | Owning operation | CTL-03, CTL-09, CTL-15, CTL-16, QA-02, QA-04, QA-10 |
| C08-09 | Update draft | Owning operation | CTL-03, CTL-09, CTL-15, CTL-16, QA-02, QA-04, QA-10 |
| C08-10 | Handle closure | Owning operation | CTL-03, CTL-09, CTL-15, CTL-16, QA-02, QA-04, QA-10 |
| C08-11 | Delete draft | Owning operation | CTL-03, CTL-09, CTL-15, CTL-16, QA-02, QA-04, QA-10 |
| C09-01 | Initiate application | Owning operation | CTL-09, CTL-15, CTL-16, QA-04, QA-10 |
| C09-02 | Validate identity | Owning operation | CTL-09, CTL-15, CTL-16, QA-04, QA-10 |
| C09-03 | Validate vacancy | Owning operation | CTL-09, CTL-15, CTL-16, QA-04, QA-10 |
| C09-04 | Select optional CV | Owning operation | CTL-03, CTL-09, CTL-15, CTL-16, QA-04, QA-10 |
| C09-05 | Validate CV ownership | Owning operation | CTL-03, CTL-09, CTL-15, CTL-16, QA-04, QA-10 |
| C09-06 | Validate CV eligibility | Owning operation | CTL-03, CTL-09, CTL-15, CTL-16, QA-04, QA-10 |
| C09-07 | Review application | Owning operation | CTL-03, CTL-09, CTL-15, CTL-16, QA-04, QA-10 |
| C09-08 | Confirm submission | Owning operation | CTL-03, CTL-09, CTL-15, CTL-16, QA-04, QA-10 |
| C09-09 | Prevent duplicate | Owning operation | CTL-03, CTL-05, CTL-09, CTL-15, CTL-16, QA-04, QA-10 |
| C09-10 | Handle concurrent submit | Owning operation | CTL-03, CTL-05, CTL-09, CTL-15, CTL-16, QA-04, QA-10 |
| C09-11 | Persist submission | Owning operation | CTL-03, CTL-09, CTL-15, CTL-16, SP-04, QA-04, QA-10 |
| C09-12 | Pin vacancy context | Owning operation | CTL-03, CTL-09, CTL-15, CTL-16, SP-04, QA-04, QA-10 |
| C09-13 | Pin or associate CV | Owning operation | CTL-03, CTL-09, CTL-15, CTL-16, SP-04, QA-04, QA-10 |
| C09-14 | Record timestamp | Owning operation | CTL-09, CTL-15, CTL-16, QA-04, QA-10 |
| C09-15 | Notify candidate | Owning operation | CTL-09, CTL-15, CTL-16, QA-04, QA-10 |
| C09-16 | Expose recruiter inbox | Owning operation | CTL-09, CTL-15, CTL-16, QA-04, QA-10 |
| C09-17 | Recover interruption | Owning operation | CTL-05, CTL-09, CTL-15, CTL-16, QA-04, QA-10 |
| C10-01 | List applications | Owning operation | CTL-09, CTL-15, CTL-16, QA-02, QA-08, QA-09, QA-10 |
| C10-02 | Filter history | Owning operation | CTL-09, CTL-15, CTL-16, QA-02, QA-08, QA-09, QA-10 |
| C10-03 | Open application | Owning operation | CTL-09, CTL-15, CTL-16, QA-02, QA-08, QA-09, QA-10 |
| C10-04 | Display status | Owning operation | CTL-09, CTL-15, CTL-16, QA-02, QA-08, QA-09, QA-10 |
| C10-05 | Display history | Owning operation | CTL-09, CTL-13, CTL-15, CTL-16, SP-07, SP-09, QA-02, QA-08, QA-09, QA-10 |
| C10-06 | Show recruiter action | Owning operation | CTL-09, CTL-15, CTL-16, QA-02, QA-08, QA-09, QA-10 |
| C10-07 | Show offer | Owning operation | CTL-09, CTL-15, CTL-16, QA-02, QA-08, QA-09, QA-10 |
| C10-08 | Show deadline | Owning operation | CTL-09, CTL-15, CTL-16, QA-02, QA-08, QA-09, QA-10 |
| C10-09 | Respond to offer | Owning operation | CTL-09, CTL-15, CTL-16, QA-02, QA-08, QA-09, QA-10 |
| C10-10 | Initiate withdrawal | Owning operation | CTL-09, CTL-15, CTL-16, QA-02, QA-08, QA-09, QA-10 |
| C10-11 | Confirm withdrawal | Owning operation | CTL-06, CTL-09, CTL-15, CTL-16, SP-08, QA-02, QA-08, QA-09, QA-10 |
| C10-12 | Handle terminal state | Owning operation | CTL-09, CTL-15, CTL-16, QA-02, QA-08, QA-09, QA-10 |
| C10-13 | Reapply | Owning operation | CTL-09, CTL-15, CTL-16, QA-02, QA-08, QA-09, QA-10 |
| C10-14 | Check terminal access | Owning operation | CTL-06, CTL-09, CTL-15, CTL-16, SP-02, QA-02, QA-08, QA-09, QA-10 |
| C11-01 | Check eligibility | Owning operation | CTL-04, CTL-09, CTL-15, CTL-16, CTL-17, CTL-19, SP-04, QA-02, QA-05, QA-07, QA-10 |
| C11-02 | Execute assessment | Owning operation | CTL-04, CTL-09, CTL-15, CTL-16, CTL-17, CTL-19, SP-04, SP-05, QA-02, QA-05, QA-07, QA-10 |
| C11-03 | Persist result | Owning operation | CTL-04, CTL-09, CTL-15, CTL-16, CTL-17, CTL-19, SP-04, SP-05, QA-02, QA-05, QA-07, QA-10 |
| C11-04 | List assessments | Owning operation | CTL-07, CTL-09, CTL-15, CTL-16, CTL-19, SP-06, QA-02, QA-05, QA-07, QA-10 |
| C11-05 | Open assessment | Owning operation | CTL-07, CTL-09, CTL-15, CTL-16, CTL-19, SP-06, QA-02, QA-05, QA-07, QA-10 |
| C11-06 | Show overall | Owning operation | CTL-07, CTL-09, CTL-15, CTL-16, CTL-19, SP-06, QA-02, QA-05, QA-07, QA-10 |
| C11-07 | Show categories | Owning operation | CTL-07, CTL-09, CTL-15, CTL-16, CTL-19, SP-06, QA-02, QA-05, QA-07, QA-10 |
| C11-08 | Show coverage | Owning operation | CTL-07, CTL-09, CTL-15, CTL-16, CTL-19, SP-06, QA-02, QA-05, QA-07, QA-10 |
| C11-09 | Show gaps | Owning operation | CTL-07, CTL-09, CTL-15, CTL-16, CTL-19, SP-06, QA-02, QA-05, QA-07, QA-10 |
| C11-10 | Distinguish uncertainty | Owning operation | CTL-07, CTL-09, CTL-15, CTL-16, CTL-19, SP-06, QA-02, QA-05, QA-07, QA-10 |
| C11-11 | Show projects | Owning operation | CTL-07, CTL-09, CTL-15, CTL-16, CTL-19, SP-06, QA-02, QA-05, QA-07, QA-10 |
| C11-12 | Show CV source | Owning operation | CTL-04, CTL-07, CTL-09, CTL-15, CTL-16, CTL-19, SP-04, SP-06, QA-02, QA-05, QA-07, QA-10 |
| C11-13 | Show job source | Owning operation | CTL-04, CTL-07, CTL-09, CTL-15, CTL-16, CTL-19, SP-04, SP-06, QA-02, QA-05, QA-07, QA-10 |
| C11-14 | Show method version | Owning operation | CTL-04, CTL-07, CTL-09, CTL-15, CTL-16, CTL-19, SP-04, SP-06, QA-02, QA-05, QA-07, QA-10 |
| C11-15 | Explain result | Owning operation | CTL-07, CTL-09, CTL-15, CTL-16, CTL-19, SP-04, SP-06, QA-02, QA-05, QA-07, QA-10 |
| C11-16 | Challenge result | Owning operation | CTL-07, CTL-09, CTL-15, CTL-16, CTL-19, SP-04, SP-06, QA-02, QA-05, QA-07, QA-10 |
| C11-17 | Resolve challenge | Owning operation | CTL-07, CTL-09, CTL-15, CTL-16, CTL-19, SP-04, SP-06, SP-08, QA-02, QA-05, QA-07, QA-10 |
| C11-18 | Preserve history | Owning operation | CTL-04, CTL-07, CTL-09, CTL-15, CTL-16, CTL-19, SP-04, SP-06, SP-07, SP-08, QA-02, QA-05, QA-07, QA-10 |
| C11-19 | Filter disclosure | Owning operation | CTL-07, CTL-09, CTL-15, CTL-16, CTL-19, SP-06, QA-02, QA-05, QA-07, QA-10 |
| C12-01 | Create event | Owning operation | CTL-08, CTL-09, CTL-12, CTL-15, CTL-16, QA-06, QA-07, QA-10 |
| C12-02 | Resolve recipient | Owning operation | CTL-08, CTL-09, CTL-12, CTL-15, CTL-16, QA-06, QA-07, QA-10 |
| C12-03 | Check permission | Owning operation | CTL-08, CTL-09, CTL-12, CTL-15, CTL-16, QA-06, QA-07, QA-10 |
| C12-04 | Persist notice | Owning operation | CTL-08, CTL-09, CTL-12, CTL-15, CTL-16, QA-06, QA-07, QA-10 |
| C12-05 | List notifications | Owning operation | CTL-08, CTL-09, CTL-12, CTL-15, CTL-16, SP-06, QA-06, QA-07, QA-10 |
| C12-06 | Mark read | Owning operation | CTL-08, CTL-09, CTL-12, CTL-15, CTL-16, SP-06, QA-06, QA-07, QA-10 |
| C12-07 | Navigate notice | Owning operation | CTL-08, CTL-09, CTL-12, CTL-15, CTL-16, SP-06, QA-06, QA-07, QA-10 |
| C12-08 | Handle duplicates | Owning operation | CTL-08, CTL-09, CTL-12, CTL-15, CTL-16, SP-05, QA-06, QA-07, QA-10 |
| C12-09 | Handle delivery failure | Owning operation | CTL-08, CTL-09, CTL-12, CTL-15, CTL-16, SP-05, SP-10, QA-06, QA-07, QA-10 |
| C12-10 | Manage preferences | Owning operation | CTL-09, CTL-12, CTL-15, CTL-16, QA-06, QA-07, QA-10 |
| C12-11 | Protect content | Owning operation | CTL-09, CTL-12, CTL-15, CTL-16, QA-06, QA-07, QA-10 |
| C13-01 | Retrieve preference | Owning operation | CTL-09, CTL-15, CTL-16, QA-07, QA-09, QA-10 |
| C13-02 | Display preference | Owning operation | CTL-09, CTL-13, CTL-15, CTL-16, SP-09, QA-07, QA-09, QA-10 |
| C13-03 | Update preference | Owning operation | CTL-09, CTL-15, CTL-16, QA-07, QA-09, QA-10 |
| C13-04 | Validate consent | Owning operation | CTL-09, CTL-15, CTL-16, QA-07, QA-09, QA-10 |
| C13-05 | Record consent | Owning operation | CTL-09, CTL-15, CTL-16, QA-07, QA-09, QA-10 |
| C13-06 | Enforce protected access | Owning operation | CTL-01, CTL-06, CTL-09, CTL-15, CTL-16, SP-01, SP-02, SP-06, QA-01, QA-02, QA-06, QA-07, QA-09, QA-10 |
| C13-07 | Separate CV access | Owning operation | CTL-06, CTL-09, CTL-15, CTL-16, CTL-17, SP-02, SP-06, QA-02, QA-06, QA-07, QA-09, QA-10 |
| C13-08 | Separate assessment access | Owning operation | CTL-06, CTL-09, CTL-15, CTL-16, CTL-17, SP-02, SP-06, QA-02, QA-06, QA-07, QA-09, QA-10 |
| C13-09 | Revoke access | Owning operation | CTL-06, CTL-09, CTL-15, CTL-16, SP-02, QA-02, QA-06, QA-07, QA-09, QA-10 |
| C13-10 | Audit access | Owning operation | CTL-06, CTL-09, CTL-14, CTL-15, CTL-16, SP-02, SP-07, SP-08, QA-02, QA-07, QA-08, QA-09, QA-10 |
| C13-11 | Apply retention | Owning operation | CTL-09, CTL-14, CTL-15, CTL-16, SP-07, QA-07, QA-08, QA-09, QA-10 |
| C14-01 | Review future scope | Future policy | CTL-16, CTL-19, QA-10, QA-12 |
| C14-02 | Define permitted initiators | Future policy | CTL-16, CTL-19, QA-10, QA-12 |
| C14-03 | Define response rules | Future policy | CTL-16, CTL-19, QA-10, QA-12 |
| C14-04 | Verify separation | Future policy | CTL-16, CTL-19, QA-10, QA-12 |

## F. Product Owner decision register

These are policy dependencies. Synthetic testing of settled branches can proceed independently. A block on a policy-specific synthetic outcome means its final expected result is unavailable; safe negative fixtures and technical design may still proceed. No decision is inferred from a technical proposal.

| Decision | Status | Decision or boundary | Dependent specification | Independent work | Block | Closure evidence |
|---|---|---|---|---|---|---|
| PO-PACK-01 | Approved | Final rejection ends ordinary assessment/evidence view and download. | C10/11/13 access | Other scoped access contracts | Neither | PO-PACK-01 record; verify enforcement separately. |
| PO-PACK-02 | Approved | CV optional at submission; validated CV required before assessment. | C03/09/11 | Submission and assessment contracts | Neither | PO-PACK-02 record; verify pinning separately. |
| PO-PACK-03 | Paused | Resolve FR-138 / US-056 comparison priority and role limits; ranking separately explicit. | C11 comparison | Individual assessment | Both for comparison | PO decision with research and approved requirement reconciliation. |
| PO-PACK-04 | Settled | Candidate may correct structured profile/extracted data; submitted snapshots stay unchanged. No new project edit-history requirement. | C08/09 draft and lifecycle boundaries | Private persistent draft and submission contracts | Neither | Reference approved baseline and decision pack §12. |
| PO-PACK-05 | Settled | Authorized challenge resolution may uphold, correct or request reassessment; preserve prior versions, notify candidate and do not change application status automatically. | C11 assessment boundaries | Individual assessment specification | Neither | Reference approved baseline and decision pack §12. |
| PO-PACK-06 | Open | Recruiter registration and invitation/approval authority. | C01/13 onboarding | Core identity and candidate sessions | Both for onboarding policy | PO-approved onboarding outcome with security review. |
| PO-PACK-07 | Open | Organisation creation and initial ownership. | C01/13 first ownership | Session and scoped resource contracts | Both for onboarding policy | PO decision resolving conflicting ownership proposals. |
| PO-PACK-08 | Open | Organisation roles, capabilities and delegation. | C07–13 capability-specific access | Membership-scoped enforcement design; no invented grants | Both for final capability tests | PO-approved capability definitions and delegation scope. |
| PO-PACK-09 | Disabled / policy-gated | Discovery scope and visibility; invitations remain future only. | C13/14 discovery | Published vacancy browsing and application access | Both for discovery enablement | PO policy plus Privacy review; consent alone grants nothing. |
| PO-PACK-10 | Conditional | Candidate summary after withdrawal subject to retention/account policy. | C10/11 summary | Approved in-platform summary rules elsewhere | Both for final conditional outcome | Account/retention decision and approved conditional access evidence. |
| PO-PACK-11 | Open | Cancelled record access; no inherited withdrawal/rejection rule. | C10/11/13 cancellation | Other approved lifecycle paths | Both for cancellation access | PO access policy with Privacy review. |
| PO-PACK-12 | Open | Assessment report export and external sharing. | C11 report export | In-platform results; CV delivery separate | Both for export policy | PO decision; FR-058 download remains Should Have. |
| PO-PACK-13 | Open | Retention, deletion, legal holds and backup handling. | C03/10/11/13 lifecycle | Synthetic versioning and access design | Real data; synthetic design may proceed | PO and qualified Privacy/legal policy, Operations restore evidence. |
| PO-PACK-14 | Open | MFA cohorts, recovery and lockout policy. | C01 policy branches | Core authentication, session expiry, logout and revocation | Both for policy-specific tests | PO decision with Security review of cohorts and recovery. |
| PO-PACK-15 | Open | Taxonomy governance and semantic search. | C04/06/07/11 advanced search | Published vacancy title browsing and source review | Both for advanced search | PO governance decision and technical provenance review. |
| PO-PACK-16 | Open | Notification channels and operational targets. | C12 delivery and targets | Safe in-app event contracts | Real-data/service acceptance; synthetic event tests proceed | PO and Operations agreed targets and channels; FR-162 Should Have. |
| PO-PACK-17 | Open | Monetisation timing and scope. | Commercial scope only | All candidate workflows | Neither for current scope | PO commercial decision if brought into scope. |

## G. Approved lifecycle and access boundaries

FR-110 permits one active submitted application per candidate profile and vacancy. Active states are SUBMITTED, UNDER_REVIEW, SHORTLISTED and OFFERED while awaiting candidate response. Withdrawal and rejection are terminal and do not consume the allowance. After withdrawal, a new application requires an accepting vacancy. After rejection, approved reopening or authorised reconsideration is required. Exceptional authorised reconsideration may create a new linked ID while the original remains unchanged. No physical uniqueness constraint is approved.

CV is optional at submission and validated CV is mandatory before assessment. Pin the exact CV version used. Awaiting CV Evidence is an eligibility indication. Profile edits cannot rewrite historical application or assessment context. Private drafts remain private and persistent without an invented expiry.

DB2-OD-009 immediately revokes ordinary recruiter review on withdrawal. Preserve immutable application, status and assessment history. Retained history requires separate purpose-bound retention/compliance authorisation and cannot be reused for recruitment or new assessments. Independent sharing grants are not automatically revoked. No deletion period follows. PO-PACK-01 ends ordinary assessment/evidence viewing and downloading after final rejection. Exceptional legal/audit access needs independent authorisation. Cancellation access remains open under PO-PACK-11. Vacancy closure alone does not revoke active-review access.

Application metadata, CVs, assessment results, audit records, sharing grants and export require separate authorisation. In-platform viewing grants no export or external sharing. Published vacancy browsing remains available independently of candidate discovery. Consent grants no discovery or CV access. Invitations are future only and comparison/ranking remains paused. Matching weights remain skills 30%, experience 25%, education 15%, responsibilities 20%, other 10%.

### Reconciliation qualifications

1. Core session expiry and revocation contracts do not depend on PO-PACK-14 cohort decisions.
2. CWF-07 published vacancy browsing is distinct from disabled candidate discovery.
3. FR-058 concerns assessment-report download, a Should Have; CV download is separate.
4. Reference-only rows inherit owning operation evidence.
5. QAS-07 must exercise all four active states, including OFFERED awaiting response, and test lost responses separately from business uniqueness.
6. QAS-10's 90/80/100/70/60 weighted example equals 82. Confirm category scoring, missing-evidence and coverage rules independently before using it as an oracle.
7. Capability-specific tests await PO-PACK-08 for final permission definitions. Test denial of unapproved grants without inventing capabilities.
8. Retention, holds, deletion and data-subject-rights expected outcomes require policy and qualified Privacy/legal input.
9. CWF-14 is future-only. No actual invitation exposure is established by planning rows.
10. Synthetic specification and separately authorised isolated testing can proceed without real-data retention or operational arrangements.

The earlier DB2 v1.4 rejection wording is historical. The later v1.5 addendum and PO-PACK-01 resolve the policy. The SRS FR-138 and US-056 comparison conflict remains paused under PO-PACK-03. Applicable assessment requirement selection after intervening vacancy edits needs clarification. No other contradiction was identified during consolidation of the existing reviews. The 46-table working inventory remains unapproved as a physical ERD.

## H. Bounded work and readiness roadmap

| Work | Scope | Independence | Preconditions | Excluded scope | Reviewers | Completion evidence | Safe activity |
|---|---|---|---|---|---|---|---|
| Core identity | Session expiry, rotation, logout and demo isolation contracts | Independent of MFA cohort policy | Requirements and Security review | MFA cohort, recovery and lockout choices | Reviewed session contract and negative fixtures | Specify; synthetic contract tests |
| Owned profile and evidence | Owner-scoped fields, source references and version conflicts | Approved correction and provenance rules | Identity and source identifiers defined | Discovery and new edit-history entities | TL and QA; Privacy for disclosure | Reviewed version contract and stale-edit fixtures |
| CV version safety | Immutable file identity, scan verdict and eligibility handoff | Optional submission and mandatory validated assessment CV settled | Private storage and scanner interfaces specified | Provider selection, live files, retention periods | TL, Security, Operations | Digest-bound lifecycle and isolated failure fixtures |
| Private drafts and submission | Owner-only persistence, atomic active set, optional CV and replay | FR-110 and private persistent drafts settled | Actor, vacancy and version contracts | Physical constraint approval and new lifecycle states | TL and QA | Four-active-state race plan and reviewed transaction contract |
| Assessment provenance | Immutable inputs, engine/configuration identity, challenge lineage | Weights and version retention settled | Version and ownership contract; unresolved selection rule isolated | Comparison/ranking and external export | TL, Security/Privacy, QA | Pinned bundle and independent scoring/challenge fixtures |
| Resource authorization | Separate application, CV, assessment, grant and retained access | Approved withdrawal/rejection boundaries | Identity and resource ownership contracts | Invented capability grants, cancellation and discovery policy | TL, Security/Privacy, QA | Reviewed resource checks and revocation race fixtures |
| Worker durability | Durable handoff, retry, stale-publication checks | Version-bound processing independent of vendor choice | Job inputs and publication authorization | Provider selection and numeric service targets | TL, Operations, Security | Crash/replay and delayed callback evidence |
| Test fixtures | Two candidates, two tenants, fixed clock, seeded sentinel data | Approved outcomes and open policy clearly separable | Reviewed test oracles and isolated environment design | Real CVs, production credentials and live services | QA and Security | Versioned fixtures and trace links to original findings |
| Target compatibility | Dependency, PostgreSQL and deployment compatibility plan | Target stack identified without selecting providers | Pinned manifests and environment isolation | Production deployment, migrations and database execution | TL and Operations | Compatibility plan and later independently authorized results |

### Stage 1 — Consolidation

This register reconciles the original IDs and operation sets. No implementation. No closure is proposed for substantive risk findings. Existing approved decisions settle policy boundaries only.

### Stage 2 — Bounded technical specifications

Specify the independent contracts above. Track unresolved branches in section F. Coordinate shared evidence once per domain. Use synthetic fixtures for planned tests only when execution is separately authorised. Do not change requirements or physical schema.

### Stage 3 — Platform Operations independent review

Provide the proposed deployment boundaries, queue failure and recovery contracts, safe telemetry, alert ownership, backup/restore controls and service objectives. Operations supplies evidence and identifies missing targets. No provider or numeric target is selected here.

### Stage 4 — Assurance reconciliation

Technical Lead validates mechanisms, Security/Privacy validates access and data safeguards, QA validates objective tests and Operations validates operational evidence. Reuse existing findings and request review only for new or missing evidence. Record acceptance authority and evidence per original ID before any closure proposal.

### Stage 5 — Product Owner decision

Present the bounded specification results, policy decisions still required, independent assurance outcomes and explicit exclusions. The Product Owner decides authorisation separately. Physical ERD approval, migrations, implementation and deployment remain outside this register.

### Validation and repository safety

The source reconciliation preserves 19 CTL, 10 SP and 12 QA IDs. All 14 workflows and 201 operation IDs are mapped. No original finding was omitted or renumbered. No closure is proposed solely on documentation evidence. No runtime tests, database operations or builds were performed. Only this register and the companion readiness report were created. Pre-existing modified and untracked files were preserved. No Git staging, commit or push occurred.
