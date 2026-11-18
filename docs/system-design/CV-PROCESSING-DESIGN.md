# CV Processing Design

**Status:** Proposed workflow · **Version:** 1.0

## Pipeline

1. Candidate requests an upload intent. Backend authenticates the session and authorizes candidate/profile ownership, current account state, size/type policy and any applicable quota before issuing an upload instruction.
2. Backend issues an appropriately scoped, short-lived upload instruction for one intended private object/version. Candidate transfers file bytes; the browser never receives general storage credentials.
3. A trusted backend/processing component validates the uploaded object and completion signal, including object identity, signature, size and allowed content type. Client-reported MIME type alone is not evidence.
4. Place the object in quarantine and perform malware scanning and file safety checks before it is marked accepted. An unsafe, invalid, incomplete or unscannable object remains quarantined/rejected; record sanitized reason/status and do not enqueue it for ordinary extraction.
5. Only an accepted scan result may create the CV version's extraction job. Persist status/correlation metadata. The worker reloads the version and reauthorizes purpose/access before reading accepted content through controlled private storage.
6. Call an internal parser or an explicitly reviewed provider adapter. Normalize extracted facts into candidate profile suggestions with source page/section, source evidence reference and confidence/provenance. Do not overwrite candidate-curated values silently.
7. Present skills, qualifications, employment and project suggestions for candidate review. Project name/description may be incomplete/NULL; do not fabricate missing values. Candidate accepts/edits/rejects suggestions and the system preserves entry/extraction provenance and same-version evidence links.
8. Record completed/partial/failed processing status and audit key events; communicate sanitized status/failure to the candidate. Failure retains the accepted uploaded version where policy permits and supports an explicit retry/manual correction workflow. Retry bounds, deduplication and idempotency mechanisms require Technical Lead validation.

Sequence visualization: [D08](diagrams/rendered/D08-cv-processing-sequence.svg).

## Failure and safety cases

Reject invalid/oversized/malicious files before parsing; quarantine suspicious objects. Never let unscanned or quarantined objects enter the ordinary worker path. Scan failure/unavailability fails closed to quarantine and a safe candidate status. Parser timeout/provider outage can be represented as retryable failure; backoff, dead-letter/operator visibility and idempotency remain technical decisions. Malformed/low-confidence extraction is labeled partial for candidate correction. Duplicate submissions do not silently replace versions. Candidate account closure/withdrawal and retention rules are rechecked before delayed jobs process; deletion/retention policy remains open. Minimize logs and vendor payloads, and never assert parsing is accurate merely because a job succeeded.

## Dependencies

Technical Lead: file metadata, version model, source evidence relation, scan/parser interfaces, queue idempotency and update transaction. Security/Privacy: provider disclosure, malware handling, storage encryption/access, retention/deletion, data residency, logs and support access. Provider, file limits and retention durations are not selected.
