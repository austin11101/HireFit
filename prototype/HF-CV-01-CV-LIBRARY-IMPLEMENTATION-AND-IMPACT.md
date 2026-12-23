# HF-CV-01 Candidate CV library

## Disposition

Partially implemented in the local prototype. Full acceptance remains open pending malware scanning, trusted validation, authorized file delivery, real authentication integration and independent runtime QA. No database objects or migrations were changed.

## Delivered

- My CVs is accessible from candidate navigation and My Profile.
- Candidates can upload multiple PDF/DOCX files as independent CVs or as new versions of an existing CV. Original bytes are retained in encrypted private prototype storage. The upload size limit is 5 MiB.
- Server inspection checks size, extension and detected content. New uploads remain quarantined and cannot be downloaded, parsed or selected. No scan verdict is fabricated.
- Candidates can rename labels and explicitly select an existing validated synthetic CV as their current default. A locked revision check rejects stale updates. Uploads do not change the default.
- The current default is offered in job-fit and application selection. An individual choice does not change the default. Existing applications and assessment snapshots are untouched.
- Candidate ownership and role checks protect library operations. Recruiter responses do not include private library metadata.
- The prototype uses encrypted, actor-scoped file storage with a Compose volume. Shared demo identities are suitable only for synthetic local testing.

## Database impact and blockers

HF-DB-002 v1.5 §§9.1–9.2 already specifies `cvs`, `cvs.is_default`, the unique default-per-candidate index and immutable `cv_versions`. The prototype's `demo_cv_versions` contains only synthetic evidence and has no document storage, logical CV identity or default field. The separate file store is a temporary prototype adapter and does not implement the approved physical model.

Before production integration, separately review and authorize the mapping to the approved tables, ownership constraints, default selection transaction and version numbering. Confirm whether additional scan verdict, quarantine, idempotency and audit persistence are covered by the existing model. Any new columns, constraints or indexes require a separate database impact approval. No 47th table is proposed.

The scanner, restricted parser and validation workflow remain unimplemented. The existing synthetic records have no original files, so authorized document view/download cannot be demonstrated. Add delivery only after scan and ownership checks are available. Review file retention, deletion and recovery policy before enabling deletion.

## QA evidence and remaining scenarios

| Scenario | Disposition |
| --- | --- |
| Multiple uploads, version preservation, rename | Implemented in code; live backend test pending |
| Select, switch, refresh and session persistence | Implemented for synthetic validated records; live verification pending |
| Unvalidated selection, cross-owner access | Server guards implemented; independent execution pending |
| Individual assessment/application choice and optional initial CV | Existing version-pinned paths use the default as a suggestion; live verification pending |
| Historical evidence unchanged | Selection updates only library metadata; live verification pending |
| Invalid content, duplicate, concurrent selection | Guards implemented; runtime test pending |
| Network failure | UI reports errors and reloads library state; failure injection pending |
| Scan, validation, authorized download | Blocked pending approved scanner and delivery integration |

Frontend unit tests and TypeScript checks are run separately. The local browser could not connect to the synthetic test server in this session. No database operations were executed. Security/Privacy and QA acceptance remain pending.
