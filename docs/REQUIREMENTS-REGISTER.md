# HireFit Requirements Register

**Version:** 1.1 · **Status:** Canonical navigation register; requirements remain governed by cited records. Updated 18 November 2026 for PO-PACK-02.

Status terms: **PO approved** is an approved business outcome; **TL approved (scoped)** only refers to a recorded technical review scope; **working** is current design text awaiting follow-up; **open** requires a decision/review; **deferred** is outside MVP unless reopened. A recommendation is not an approval.

## Approved Product Owner requirements

| ID / requirement | Governing evidence | Current working expression | Remaining boundary |
|---|---|---|---|
| Application cardinality/lifecycle: one active per candidate profile/vacancy; terminal withdrawal; explicit transitions; distinct offer response/expiry; new linked record for reconsideration; reopening does not reactivate history | Phase 4 matrix; Phase 6A/6B records; Phase 7B traceability | DB1 §28.1; DB2 §33.1; API §30.1; ARCH §25.1 | Persisted states, transition enforcement, legacy mapping and concurrency: TL; access effects: Security/Privacy |
| Withdrawal and access: ordinary recruiter access revoked; restricted retention only for approved purpose; withdrawal distinct from deletion | DB2-OD-009, Phase 5C and later records | DB1/DB2 §28/33; DB3 §22; API/ARCH addenda | Exact authorization, retention and revocation behavior: TL/Security/Privacy |
| Candidate's own assessment summary and auditable challenge/correction; preserve prior result; no silent edits/status change | DB2-OD-010; Phase 6A | DB1 §28.4; DB2 §33.4; API §30.3; ARCH §25.2 | Disclosure allowlist, version lineage, storage/API: TL and Security/Privacy |
| Project can have multiple evidence records, tied to candidate and CV version; project name/description nullable; no fabricated missing data | DB2-OD-030/-031, approved 13 Nov 2026 | DB1 §28.3; DB2 §33.3 | Physical relation, eligibility rules and any inventory change: TL; 47th table conditional on explicit approval |
| Organisation-level membership/permissions for MVP; no vacancy assignment relation | DB2-OD-017 | DB1 §28.5; DB2 §33.5; ARCH §25.3 | Authorization validation: TL/Security/Privacy |
| Final rejection ends ordinary recruiter review and ordinary access to assessment/supporting evidence; exceptional audit/legal access requires separate authorization | HF-SRS-001 v2.0 §5.7; HF-US-001 v2.1 §9 US-050; PO-PACK-01 decision record | SRS §5.7; US-050; DB1–DB4 access lifecycle addenda; API/ARCH; D09–D11 | Product Owner outcome recorded; TL validates enforcement; Security/Privacy reviews exceptional access and retention; QA validates revocation paths |
| CV optional at application submission; no-CV application awaits evidence and cannot be assessed; recruiter assessment requires supplied/validated CV and pins exact version | HF-SRS-001 v2.1 FR-109/128/139; HF-US-001 v2.2 US-049/050; PO-PACK-02 decision record | DB1–DB4; API/ARCH; D05/D06/D09/D10 | Product Owner outcome recorded; TL validates pair integrity, attachment, ownership/equality, concurrency and provenance; Security/Privacy and QA review pending |
| Candidate comparison for a vacancy | SRS FR-138 marks Must; approved US-056 retains pending priority/unapproved criteria | SRS FR-138/NFR-019; US-056/US-063; BR-120; PO-PACK-03 | **Open approved-baseline conflict; Product Owner reconciliation required before final MVP story/acceptance criteria** |
| Preserve project state/provenance; no immutable edit-history entity absent a dispute-reconstruction need | DB2-OD-019 | DB1 §28.3; DB2 §33.3 | Provenance controls and retention: TL/Security/Privacy |
| Self-assessment only on owned or explicitly authorized shared JDs | DB2-OD-020 | DB1/DB2 addenda; API/ARCH | Existing authorization path or proposed grant; TL/Security/Privacy |
| Recruiter notes excluded from MVP; organization verification deferred absent explicit acceptance requirement; general-purpose outside-application sharing deferred | DB2-OD-025/-027/-011 | DB2 §33.5 and API/ARCH addenda | No feature/table inferred; future proposals require new approval and security review |
| Persistent private editable candidate drafts before submission; not submitted/assessed or active-uniqueness consuming; submit-time validation/snapshot | Phase 6B | DB1 §28.2; DB2 §33.2; API §30.2; ARCH §25.1 | Persistence, expiry and enforcement: TL/Security/Privacy |
| Offer deadline, reasoned pre-expiry extension, accept/decline/expiry; no hardcoded default duration | Phase 6A | DB1/DB2 lifecycle addenda and API | Persistence, jobs/race handling and configurable value: TL; notices/retention review |

## Current working specifications and technical approvals

HF-SRS-001 v2.1 and HF-US-001 v2.2 are the current approved requirements baselines. The controlled revisions record PO-PACK-01/02 decisions dated 17/18 November 2026. QA review is in progress and Security/Privacy review is pending. Phase 6 Technical Lead approval remains scoped to its original review. The Technical Lead explicitly approved Phase 7B follow-up validation of the six reconciled working specifications on 17 November 2026 at the scope recorded in the Phase 7B reports. This does not approve unresolved design mechanisms, the ERD, Security/Privacy controls or implementation. Separate Technical Lead review remains for the PO-PACK-01/02 enforcement and later unresolved physical design choices. See exact versions and status in [Document Register](DOCUMENT-REGISTER.md#current-working-specifications).

## Open decisions and Security/Privacy dependencies

See [Open Design Decisions](OPEN-DESIGN-DECISIONS.md) and the consolidated [Product Owner decision pack](HF-DB-Phase-5A-Remaining-Product-Owner-Decisions.md#12-consolidated-product-owner-decision-pack-17-november-2026). Major themes: recruiter roles/visibility/ranking, draft/idempotency stores, evidence relation, assessment challenge/versioning, JD authorization, RLS/tenant trust boundary, retention/deletion, file security, audit, operational values and service levels. PO-PACK-01/02 policy is resolved; technical and independent review remains pending.

## Deferred / superseded requirements traceability

| Superseded statement or source | Replacement | Why / authority | Effective reference |
|---|---|---|---|
| HF-DB-001 v2.1 §11.1 unconditional application uniqueness | One active application only; resubmission/reconsideration create new records; physical enforcement remains open | Product Owner decision DB2-OD-002 / DB3-OD-007, Phase 5C/6A/6B; prevents permanent block and preserves history | DB1 v2.2 §§11.1, 28.1; DB2 v1.3 §§13.1, 33.1 |
| HF-DB-001 v2.1 project one-to-one/source assumption and HF-DB-002 v1.2 single evidence pointer as complete relationship | Multiple evidence per project, candidate/CV-version relationship; physical form unresolved | Approved DB2-OD-030; evidence cardinality/provenance must be represented; no table increase presumed | DB1 v2.2 §§9.2, 27–28; DB2 v1.3 §§7.6, 33.3 |
| HF-DB-002 v1.2 project name/description NOT NULL | These fields nullable; workflow-specific eligibility and validation | Approved DB2-OD-031; do not fabricate information or treat missing data as absent experience | DB2 v1.3 §§7.6, 33.3; DB1 v2.2 §28.3 |
| Earlier lifecycle lists omitting approved terminal states/transitions or treating `HIRED` as ordinary application status | Approved edge graph; `ACCEPTED` is offer response; `HIRED` downstream concept, not default app state | DB2-OD-002/DB3-OD-007, Phase 6A/6B; resolves product lifecycle | DB1 v2.2 §28.1; DB2 v1.3 §33.1; API v2.1 §30.1 |
| Earlier notes, organization verification, recruiter-vacancy assignment, unconditional history and general-sharing proposals as MVP | Exclude/defer per DB2-OD-025/-027/-017/-019/-011 | Explicit Product Owner decisions; MVP scope controlled without deleting historical proposals | DB1 v2.2 §28.3/.5; DB2 v1.3 §29, 33.3/.5 |

Historical files remain in place and are indexed, not rewritten by this register. Older Phase 7A snapshots are superseded only as current-state descriptions by Phase 7B and later records; retain them as review evidence.
