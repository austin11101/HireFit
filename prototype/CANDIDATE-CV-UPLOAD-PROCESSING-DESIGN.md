# CV upload and processing technical design

**Proposed design for review** — No file service, scanner, parser, queue provider, state names or schema changes are approved by this document. Scope CWF-03, with CWF-04/06/08/09/11/13 dependencies. Governing requirements are HF-SRS-001 §§4.3, 5.3–5.7, FR-009–020, 073–076, 109, 128, 139 and HF-US-001 US-005–008/049/050. FR-018 correction is Should, while FR-071 structured profile correction is Must. PO-PACK-02 settles CV optionality and assessment gating. CWF-04 owns structured evidence corrections, CWF-09 application association and CWF-11 assessment pinning. C03-18–21 and C03-28–29 reference those owners.

## Current evidence and gaps

`DemoController::attach` creates a validated synthetic CV from `DemoSeeder::evidence()` for an owned active application. It accepts no multipart file. `assess` checks the CV owner and validated flag and snapshots evidence, requirements, CV and vacancy versions and configuration. `workspace` lists owned metadata. There is no real CV library, storage adapter, malware scanner, parser, upload endpoint or file delivery. `compose.yaml` configures a synchronous queue. HF-API-001 describes `/cvs`, versions, processing status, extracted data, reprocess and download as working contracts. Reconcile transport, limits, response schema and authorisation before implementation.

## End-to-end flow

1. The candidate opens the owned library and selects PDF or DOCX. React checks extension and configured size for immediate feedback and shows filename and size. Cancelling leaves no server record. Client checks provide convenience only.
2. The API authenticates the current actor, checks upload permission, enforces request and streaming size limits, validates actual content and rejects malformed or unsupported files. Treat names, MIME headers and document metadata as untrusted. Agree limits and multipart transport with API and operations reviewers.
3. Store accepted bytes under a generated private key in a restricted quarantine area. Keep a sanitized display filename separately, never use it as a storage path. Associate the owner, immutable file digest, size and detected type with the proposed version context. Use encryption in transit and at rest with managed access controls. No public URL.
4. Confirm durable storage and database metadata before returning a processing receipt. Coordinate database writes and object storage with compensating cleanup or reconciliation for failed writes. Avoid claiming a distributed atomic transaction. Duplicate requests use an agreed idempotency scope and payload digest; conflicting reuse fails. A retry after timeout first checks the receipt.
5. A restricted worker scans the quarantined file. Record verdict and scan context. Unsafe, indeterminate or unavailable scanning leaves the file inaccessible to parsing and ineligible. Retry only recoverable failures within reviewed limits. Quarantine and disposal follow approved retention and security policy.
6. Dispatch extraction only after a clean verdict for the exact immutable file. Queue dispatch must follow durable acceptance and survive a worker restart. A worker rechecks owner/account eligibility and version state, uses bounded resource/time limits and handles duplicate delivery idempotently. No external provider is selected.
7. Parse supported content in a restricted processing environment. Preserve source references and uncertainty. Partial extraction remains distinguishable from successful validation. Save structured suggestions separately from original bytes. A stale job cannot overwrite a newer review or version.
8. The candidate retrieves their own extracted data and reviews uncertainty. Where correction is required or permitted, delegate structured edits to CWF-04 and validate ownership, dates and project/CV consistency. Preserve optional project names/descriptions and multiple evidence references. Record provenance separately from original bytes. Manual confirmation of every extracted field is not assumed. Do not require immutable history of every profile edit.
9. Apply explicit validation criteria agreed by Technical Lead and Security/Privacy. Uploaded, scanned, parsed, reviewed and validated are distinct facts. A failure cannot produce assessment eligibility. Candidate review requirements and older-version eligibility after a failed replacement require technical clarification against approved requirements.
10. List version metadata and allow selection of an eligible owned version. CWF-09 owns submission and later explicit association. Submission preserves vacancy version and whether a CV was supplied then. CWF-11 checks current permissions, state, confirmed requirements and CV ownership/validation, then pins the exact CV, evidence, applicable vacancy version, configuration, engine build and time. Later uploads do not alter completed assessments. Applicable vacancy version after edits requires clarification.
11. Deliver a file only after current authorisation for the owner or an explicitly authorised application purpose. Recheck on delivery, including outcome-specific permissions and permission changes. Avoid permanent public URLs. Prefer an authenticated delivery path where immediate revocation is required. Any short-lived signed URL requires review of residual access until expiry.

## Processing facts for design review

These are conceptual processing facts, separate from application lifecycle states. They are not approved CV states or transitions. The representation requires design review.

| From | Event | To / constraint |
|---|---|---|
| Local selection | cancel | No server state |
| Upload received | invalid envelope or content | Reject; no eligible version |
| Accepted privately | durable storage confirmed | Pending scan; quarantine only |
| Pending scan | clean verdict | Pending extraction, bound to digest |
| Pending scan | unsafe / scanner unavailable | Quarantined / recoverable failure; no parsing |
| Pending extraction | worker succeeds | Review available, with uncertainty |
| Pending extraction | timeout, parser or queue failure | Recoverable failure or manual investigation; no validation |
| Review available | permitted corrections accepted and validation checks pass | Validated version |
| Review available | invalid corrections | Remain reviewable; no new eligibility |
| Validated | replacement uploaded | Distinct new version; earlier pinned references unchanged |
| Any retained version | integrity or access restriction | Deny new use pending review; historical record remains subject to policy |

## Responsibilities and contract gaps

| Layer | Proposed responsibility |
|---|---|
| React | Local selection, progress and accessible errors; show server receipt, status and review separately; cancel/retry without falsely reporting completion. |
| Laravel API | Authentication, owner policy, request validation, limits, safe errors, status and protected delivery. Do not trust supplied owner IDs. |
| Application services | Coordinate intake, scan and extraction attempts, review, eligibility and explicit application association; version-aware idempotency and audit. |
| Persistence | Retain source reference, immutable version identity, validated evidence and assessment context under the approved design. Physical representation remains subject to review. |
| Background processing | Restricted scan/parser execution, bounded retries, durable handoff, duplicate suppression, stale-result prevention and reconciliation. |
| Operations | Private storage, scanner health, queue monitoring, capacity limits, encrypted backup/recovery and incident response. No provider is prescribed. |
| Security/Privacy | Review threat model, permissions, isolation, content scanning, data residency, retention, audit and legal hold. |

HF-API-001 working areas include `POST /cvs`, `GET /cvs`, version retrieval, processing status, extracted-data review, reprocess and authorised download. Define multipart fields, maximum bytes, receipt/status semantics, safe error codes, idempotency scope, concurrency controls and deletion outcomes in contract review. Distinguish validation errors, unauthenticated/forbidden access, conflicting requests, oversized payloads, temporary service failure and asynchronous processing failure. Do not expose scanner internals or file contents in errors.

## Version integrity and eligibility

Lock or otherwise serialize version allocation per candidate, and enforce uniqueness using the approved design. Preserve the original file and reviewed evidence provenance. A failed replacement cannot silently replace an earlier validated file. Whether an older version remains selectable after a security incident depends on the actual restriction and approved policy. Selection checks current eligibility and ownership again at use time. Record submitted context separately from later CV association and assessment snapshot. Never overwrite prior assessment inputs or silently change the application selection.

## Failure and recovery test matrix

All scenarios below are proposed acceptance tests. Existing tests cover synthetic version pinning only. Run real file tests in an isolated environment with harmless fixtures and controlled scanner responses.

| Scenario | Expected outcome and evidence |
|---|---|
| Unsupported extension / spoofed MIME / wrong content | Server rejects bytes regardless of client hint; no eligible version. Assert safe error and no accessible object. |
| Empty or oversized file | Reject at request/content limits; no durable public file. Test boundary sizes. |
| Corrupt PDF / password-protected document | Reject or mark unprocessable under reviewed policy; never validate. Show actionable failure. |
| Duplicate upload / lost response | Same request resolves to same receipt; changed payload with reused key conflicts. Assert one accepted version. |
| Interrupted upload / network timeout | No partial eligible file; reconcile receipt before retry. Check temporary object cleanup. |
| Storage unavailable / digest mismatch | Fail closed, quarantine or clean orphan under policy; verify no successful receipt or parser dispatch. |
| Scanner unavailable / unsafe verdict | No parsing or download; record restricted verdict and alert operations. Retry only safe transient failure. |
| Parser failure / partial extraction | Retain safe failure or reviewable partial output; no automatic validation. Verify source references. |
| Queue failure / worker timeout | Preserve accepted intake, retry boundedly, surface failure and reconcile stuck work; no duplicate results. |
| Browser closes | Server processing remains independently observable; reopening lists owned status. |
| Retry failed processing | Recheck owner, verdict and retry limits; unsafe file stays blocked. |
| Concurrent uploads | Distinct version identities and deterministic ordering; no overwritten bytes or duplicate references. |
| Replacement during assessment | Assessment retains exact selected version and evidence; later version affects future selections only. |
| Account access lost during processing | Deny delivery and new use; worker rechecks current authority, isolate or dispose per approved policy. |
| Foreign CV or application | Deny read, write, association and assessment; test candidate and organisation boundaries. |
| Rejection, withdrawal and cancellation | Deny ordinary assessment/evidence access after final rejection. Check file permissions separately; withdrawal revokes ordinary recruiter review under DB2-OD-009, and cancellation remains open. Verify stale links and job rechecks against each applicable rule. |
| Retention/deletion request | Respect references and legal holds; no invented duration or automatic deletion. Test approved policy once settled. |

## Audit and operational gates

### Transaction and recovery decisions

| Boundary | Recommended behaviour | Evidence to obtain |
|---|---|---|
| Upload receipt | Stream to restricted temporary storage, verify digest and limits, then commit metadata and a durable processing intent. Reconcile orphaned objects if the metadata commit fails. | Fault-inject storage and database failures; no eligible version or public object remains. |
| Dispatch | Dispatch after commit using the existing queue boundary once a durable handoff is selected. Deduplicate work by version and attempt. | Kill a worker before and after result persistence; replay produces one authoritative result. |
| Scan and parse | Bind clean verdict to immutable bytes. Isolate parser resource limits and deny access on unknown verdict. | Simulate scanner outage, timeout and corrupt input; parser never receives unsafe files. |
| Review | Apply optimistic concurrency or equivalent locking to reviewed structured data. Preserve original document and source references. | Two review sessions cannot silently overwrite each other. |
| Assessment | Lock or otherwise consistently read selected application/CV and confirmed vacancy context; persist exact versions and configuration with result. | Concurrent replacement and vacancy edits leave a reproducible snapshot. |
| File delivery | Authenticate and reauthorize every delivery against current owner or applicable application permission. Prevent shared cache storage. | PO-PACK-01 ends ordinary assessment/evidence viewing and downloading after final rejection. DB2-OD-009 immediately revokes ordinary recruiter review on withdrawal; retain pinned history under separate authorization. Assess file and metadata permissions separately. Cancellation remains open under PO-PACK-11. |

These are recommendations requiring technical design review. A durable handoff mechanism, file-size limit, retry budget, scanner and storage provider remain unselected. Temporary objects and failed attempts need a reviewed retention and deletion policy. A signed URL cannot promise immediate revocation once issued.

### Contract decisions

The working API specification §6.2 describes upload and §6.3 describes extracted data. Review `POST /cvs`, `GET /cvs/{cvId}/versions`, processing status, extracted-data correction, reprocess and download against actual ownership and error behaviour. The prototype's `POST /applications/{id}/cv` is a synthetic association action and cannot accept a file. Specify whether the upload returns a processing receipt or completes synchronously, which fields identify a version, and how a client recovers after a lost response. Reject unsupported bytes independently of file extension. No proposed response shape is approved.

Record actor or service identity, time, version reference, action, outcome and safe correlation ID for upload, processing, review, association, access and failures as required. Exclude document text, credentials and sensitive filenames from logs. Limit access to security verdicts. Monitor queue age, failure rate, stuck quarantine, orphan objects and retry exhaustion with an accountable operator.

PO-PACK-13 retention and deletion, Security/Privacy review of scanning and storage, Platform Operations recovery evidence, and Technical Lead contract/transaction review remain open. PO-PACK-02 is settled. No new application state or 47th working table is implied.


## Final reconciliation boundaries

C09-12/13 preserve the submitted vacancy version, time and CV selection. C11-03 records the actual confirmed requirement version, CV/version, evidence, scoring configuration, engine build and time. Subsequent revisions leave both snapshots unchanged.

In-platform candidate summary access and authorised recruiter access to application-scoped evidence are separate from report download/export, external report sharing, CV download and external CV sharing. Check file permissions separately. FR-058 PDF download is Should; PO-PACK-12 remains open for export/sharing and PO-PACK-09 remains open for discovery. General-purpose sharing is deferred under DB2-OD-011. No additional disclosure rights are granted.

Under approved DB2-OD-009, withdrawal immediately revokes ordinary recruiter review of the withdrawn application. Preserve immutable application/status history and pinned assessment versions. Retained history requires separate purpose-bound retention/compliance authorization and cannot support new assessments or other recruitment use. CV delivery requires its own current authorization at download. Existing candidate sharing grants remain independent. No universal result-view or evidence-download rule follows from withdrawal. See the [outcome matrix](CANDIDATE-FINAL-CORRECTION-REPORT.md). No retention period or implementation authorization is established.

