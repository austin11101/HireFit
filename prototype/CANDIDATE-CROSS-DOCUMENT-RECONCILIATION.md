# Candidate experience cross-document reconciliation

**Disposition** — Documentation reconciled for Product Owner review. This record grants no product, architecture, schema, security, QA or implementation approval.

## Authority and inventory

HF-SRS-001 v2.1 and HF-US-001 v2.2 are the approved requirements. The [document register](../docs/DOCUMENT-REGISTER.md) identifies HF-DB-001 v2.4, HF-DB-002 v1.5, HF-DB-003 v1.4, HF-DB-004 v1.3, HF-API-001 v2.3, HF-ARCH-001 v2.3 and HF-DB-MAP-001 v2.0 as working references. Phase 7B follow-up approval remains valid at its recorded scope. Later amendments and unresolved mechanisms require separate review. The [requirements register](../docs/REQUIREMENTS-REGISTER.md) and [decision pack §12](../docs/HF-DB-Phase-5A-Remaining-Product-Owner-Decisions.md) provide navigation to governing decisions.

The [PO-PACK-01](../docs/system-design/PHASE-9A-PO-PACK-01-DECISION-RECORD.md) and [PO-PACK-02](../docs/system-design/PHASE-9A-PO-PACK-02-DECISION-RECORD.md) records approve policy only. Phase 6A/6B decision records cover earlier lifecycle, challenge and draft outcomes. The Phase 5C material is historical. The nine candidate documents are working planning artefacts without independent approval or versioned authority. The [QA audit](CANDIDATE-WORKFLOW-QA-AUDIT.md) is prototype evidence.

## Findings and resolutions

Status Corrected refers to documentation only. Remaining decisions and reviews retain their own status. Document abbreviations below refer to the nine candidate files listed in the reconciliation report.

| ID / priority | Finding and conflict | Affected documents / operations | Authority and evidence | Correction | Approval dependency | Status |
|---|---|---|---|---|---|---|
| CR-01 High | Submission and assessment snapshots conflated; latest vacancy selection assumed | Review, catalogue, CV design, API, matrix, tests, backlog; C09-12/13, C11-01–19 | US-049/050, FR-109/139, SRS §§5.5–5.7; DemoController::submit/assess | Separate submission version, optional submitted CV, later association and exact assessment inputs. Escalate applicable assessment version when vacancy changes. | TL, PO if policy ambiguity, QA | Corrected; version selection remains open |
| CR-02 High | Synthetic validation and proposed CV processing treated too broadly | Catalogue C03, CV design, API, matrix, security, tests, backlog | FR-009–020/071/109/128/139; PO-PACK-02 | Distinguish intake, safety, extraction, review where required, validated library version, application association and assessment pinning. Label mechanisms proposed. | TL, Security/Privacy, Operations, QA | Corrected; mechanisms pending |
| CR-03 Medium | Profile and evidence operations overlap | Catalogue, API, matrix, tests, backlog; C02-06–12, C04, C03-18–21 | FR-064–071/075; DB2-OD-019/030/031 | Profile presentation and personal fields belong to C02; structured evidence to C04. Preserve IDs as cross-references. CV review delegates structured corrections. | TL, QA | Corrected |
| CR-04 High | Internal operations described as API or implementation obligations | API, matrix, catalogue, backlog; all | HF-API-001 §§3–6, 30; prototype routes | Classify local UI, public API, domain, worker and infrastructure work separately. Working contracts and internal proposals remain unapproved. | TL, Security/Privacy | Corrected |
| CR-05 High | Duplicate handling conflated with retry and reapplication | CV design, catalogue, API, tests, backlog; C09-09/10/17 | FR-110, SRS §5.6, DB2-OD-002/DB3-OD-007, SD-02 | Separate business uniqueness, idempotent replay, transaction locking and new-ID reapplication. Database enforcement remains a proposed mechanism. | TL, QA | Corrected; mechanism pending |
| CR-06 High | Terminal access rules overgeneralised | Security, review, CV design, API, tests, PO register; C10/C13 | PO-PACK-01/10/11, DB2-OD-009, SRS §5.7 | DB2-OD-009 immediately revokes ordinary recruiter review on withdrawal. SRS §5.7 ends ordinary review after rejection; PO-PACK-01 separately ends ordinary assessment/evidence viewing and downloading. The earlier interim uncertainty is superseded. Cancellation remains open under PO-PACK-11; other outcomes require separate rules. Separate metadata, files, results and legal audit access. | Security/Privacy, QA; PO for cancellation | Corrected; withdrawal approved, cancellation open |
| CR-07 High | Consent, discovery and sharing conflated | Security, PO, catalogue, API, tests; C05/07/13/14 | SRS §5.4, PO-PACK-09, DB2-OD-011/020 | Keep vacancy search, private JD use and application access separate. Consent grants no recruiter discovery or CV access. Invitations future only. | PO, Security/Privacy | Corrected; policy open |
| CR-08 High | Candidate results lack distinct projection and engine lineage | Review, catalogue, CV, API, tests, backlog; C11 | FR-139/150, US-050, DB2-OD-010, PO-PACK-05 | Separate initiation, execution, versioned result, role-specific disclosure and auditable challenge. Retain prior versions and unchanged application status. | TL, Security/Privacy, QA | Corrected; technical design open |
| CR-09 Medium | Notification event, delivery and preference scope conflated | Catalogue, API, matrix, tests, PO; C12 | FR-113/158–162, PO-PACK-16 | Persist business events independently of external delivery; preferences remain Should. | PO, Operations, QA | Corrected; channels open |
| CR-10 High | Retention/deletion could imply unapproved periods | CV design, security, PO, backlog; C03-34/C13-11 | PO-PACK-13, SD-12 | No default duration, permanent retention or automatic deletion; legal holds and historical references need reviewed policy. | PO, Privacy/legal, Operations | Requires decision |
| CR-11 High | Circular vacancy/application dependency and ambiguous ready labels | Review, catalogue, backlog, tests; C07-01/02, C08, C09, C10-01 | FR-104–110/111; US-046/049/050; PortalSection, workspace | Published vacancy read precedes preparation and submission. C07-01 opens the view, C07-02 lists titles and C10-01 lists owned applications. Source inspection and bounded demo assertions have limited coverage; see the final correction report. | TL, QA | Corrected; full acceptance unverified |
| CR-12 Medium | Generic tests and exit criteria mask missing evidence | Tests, backlog, API, catalogue; all | Operation catalogue and HF-US-001 acceptance criteria | Specify observable inputs, results, side effects and evidence; label all new cases planned. Distinguish design readiness from execution. | QA | Corrected; execution pending |
| CR-13 High | Stack mismatch and incomplete physical design | Review, CV design, backlog, security | Document register; HF-DB-002 §5/33, SD-04/08/10 | Record unverified target compatibility, 46-table working inventory and conditional project association. No schema or provider selected. | TL, Security/Privacy, Operations | Requires independent review |
| CR-14 Medium | Catalogue duplicates extraction/review and assessment responsibilities | Catalogue, API, matrix, tests, backlog; C05-04–07/C06, C03-28/29/C09/C11, C04-10–12/C11 | DB2-OD-020, FR-075/109/128/130–139 | Preserve identifiers as reference-only where operations overlap. C05 owns JD context, C06 processing; C09 association, C11 assessment pinning/evaluation. | TL, QA | Corrected |

## Remaining review gates

Product Owner — PO-PACK-03, 06–09, 11–17 remain open. PO-PACK-04/05 are settled requirements and 10 is conditional. See [decision register](CANDIDATE-PRODUCT-OWNER-DECISIONS.md).

Technical — resolve version selection after vacancy change, idempotency and concurrency, safe CV processing handoff, evidence association and role-specific projection. Security/Privacy and legal — independently review access, sensitive content, file handling, retention and legal holds. QA — execute the planned cases against authorised isolated environments. Operations — validate recovery, monitoring and service targets. No gate is closed here.

## Dependency changes

Identity and ownership support profile and CV work. Published vacancy discovery precedes private preparation, submission and tracking. Assessment needs an owned validated CV and confirmed requirement context. Notifications and privacy controls cut across these workflows. Personal JD processing can be designed independently; discovery of candidates and invitations remain disabled. No workflow needs candidate discovery to submit an application.

## Verification and working tree

Read-only inspection and operation-ID comparisons verify 197 current workflow entries plus four future-only review activities. All five operation registers retain the same 201 identifiers. No tests, migrations, seeders or database operations were executed for this reconciliation. Previous QA evidence remains scoped to the demo.

Branch `main`, starting commit `9198c8b04e190ddfdd4e53458ec2b5c22ea98c41`. The index was empty at entry. Existing modified and untracked files were preserved outside the nine named documents. No staging, commits or pushes were performed. See the [reconciliation report](CANDIDATE-RECONCILIATION-REPORT.md).
