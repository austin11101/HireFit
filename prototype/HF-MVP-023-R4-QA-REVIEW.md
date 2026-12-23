# HF-MVP-023 R4 QA review

21 December 2026 · Codex QA static review · BLOCKED / IN REVIEW

Reviewed v0.3 SHA-256 55BD134D47AB5A484DA5C6205F277F16BD141F8A89A0423AD933B398579C7AE6, checked locally, with the linked R4 acceptance, lifecycle, security and physical design and R3 findings register.

## Findings

| R3 finding | Design evidence | Remaining acceptance condition |
| --- | --- | --- |
| R3-QA-01 | A01–A05 cover grant scope, expiry, renewal, revocation and authority | Specify exact authority and duration, test exact expiry, concurrent issue and renewal versus revocation. No runtime evidence. |
| R3-QA-02 | C01–C04 and C06–C07 cover eligibility, concurrent onboarding, isolation, stale revision and sessions | Verify status administration and session generation invalidation on suspend/reactivate, including old sessions after reactivation. |
| R3-QA-03 | R01–R08 cover initial owner, receipt replay, membership, transfer and recovery | Specify approved role permissions and recovery authority. Add explicit authorised transfer/recovery, last-owner removal and replay-after-revocation cases. |
| R3-QA-04 | S01–S05 cover direct access, CSRF, audit rollback and stale responses | Verify denial sink failure and independent alert, redaction and audit-reader restrictions. Retention and operational ownership remain open. |
| R3-QA-05 | D01–D04 and C05 cover constraint, transaction and historical preservation oracles | Historical mapping is deferred. Keep dependent operations disabled and verify rejection until immutable references and ownership mapping are separately reviewed. |

P01–P02 require independently verified isolation, wrong-target denial and restore/cleanup evidence. X01 needs concrete existing workflow regression scenarios and expected lifecycle transitions. Expand each case with explicit payload, HTTP status, persisted rows and correlation evidence before execution. Test receipt expiry, hash mismatch, concurrent retries, and audit failure after each mutation boundary.

## Evidence and disposition

Static traceability review only. All 32 planned cases are NOT RUN. No PASS or FAIL execution results are claimed. No DB, SQL, browser, provisioning or Git mutation performed. Separate authorization and verified environment are required for integration, PostgreSQL concurrency, browser and operational testing. Design progress does not close R3 findings. Re-review material revisions and obtain independent verification before closure.
