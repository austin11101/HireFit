# HF-MSG-01 Implementation and QA readiness

## Disposition

Prototype implementation is ready for further review. Full QA acceptance is open. The messaging adapter is local, encrypted file storage for synthetic data and does not replace a reviewed production persistence model. No schema changes, migrations, database execution, deployment or Git staging were performed.

## Implemented paths

- Both roles have an Inbox. Recruiters initiate from an application and reuse their existing conversation. Candidates can reply only to existing authorised conversations.
- `backend/app/Services/RecruitmentInbox.php` checks current demo actor permissions, application ownership, organisation, recruiter participation and active application/published vacancy context on each request.
- `backend/app/Http/Controllers/RecruitmentInboxController.php` validates message text and request IDs. The store serializes writes, deduplicates retries and persists read state through a specified message.
- Messages are rendered as React text. No attachments, rich content or discovery entry point are enabled.
- `web/src/MessageInbox.tsx` supports history pagination, polling, retry and stale-response handling. `web/src/Notifications.tsx` groups recipient-scoped unread message notices without message bodies.
- `compose.yaml` defines a private inbox volume for the local prototype. The demo identity system uses shared tokens and cannot establish production authentication or session revocation.

## API contract

| Method and path | Authorization and behaviour |
| --- | --- |
| GET `/api/v1/inbox` | Current participant only, authorised conversations and unread counts |
| POST `/api/v1/inbox/application/{applicationId}` | Recruiter with current application access, create or reuse thread and send `{body, requestId}` |
| GET `/api/v1/inbox/{id}?before={messageId}` | Current participant only, last 100 messages before optional cursor |
| POST `/api/v1/inbox/{id}/messages` | Existing authorised participant, send `{body, requestId}` |
| POST `/api/v1/inbox/{id}/read` | Current participant, mark received messages through `{throughId}` |
| GET `/api/v1/inbox/notifications` | Current recipient only, message event IDs and unread state |

Request IDs are UUIDs scoped to the sender. Reusing a request ID with different content or conversation is rejected. Notifications derive from persisted messages, so retrying a send cannot create another notification.

## Security and privacy review

Independent static review identified no route for candidate initiation in the reviewed code. The reviewer flagged notification grouping, read-through race and history overlap, which were addressed in code. Real account suspension, session expiry/logout, membership lifecycle and concurrency with external authorization changes remain unverified. The current demo identity middleware is insufficient for production. Formal Security/Privacy approval remains pending.

The prototype conservatively denies access after withdrawal, rejection, vacancy closure or loss of recruiter permission. This is an interim fail-closed control. It does not approve message retention, deletion, access after closure, exceptional access or multi-recruiter handover.

## Verification and defects

| Check | Status | Evidence or dependency |
| --- | --- | --- |
| Frontend automated tests | Passed | `npm test`, 21 tests including message grouping and deduplication |
| TypeScript | Passed | `npm exec tsc -- --noEmit` |
| Git whitespace | Passed | `git diff --check` |
| Backend security and retry tests | Prepared, unexecuted | `backend/tests/Feature/RecruitmentInboxTest.php`; guarded SQLite memory fixture requires authorised execution |
| Browser A and E | Blocked | Local synthetic server could not be reached by the in-app browser; no verified screenshots |
| Browser B, C and D | Pending | Execute with synthetic accounts and independent QA, including real session revocation and account restrictions |
| Persistence and production security | Pending | Review production persistence and authentication integration |

## Defect and dependency register

| ID | Dependency | Owner |
| --- | --- | --- |
| MSG-01 | Approve message and conversation entities, ownership keys, read state, uniqueness, indexes and retention in a separate database proposal | Database Architect, Technical Lead, Product Owner |
| MSG-02 | Decide post-withdrawal, rejection, vacancy closure, conversation closure and recruiter handover policy | Product Owner, Security/Privacy |
| MSG-03 | Integrate real authentication, account restriction and membership revocation checks | Technical Lead, Security/Privacy |
| MSG-04 | Independently execute backend authorization, idempotency, read-race and XSS tests in an authorised isolated environment | QA, Security/Privacy |
| MSG-05 | Capture browser journeys and screenshots for both roles, refresh, sign-in and notifications | QA |
| MSG-06 | Discovery messaging remains disabled pending explicit discovery and messaging authorization | Product Owner |
| MSG-07 | External notification channels and service targets remain subject to PO-PACK-16 | Product Owner, Platform Operations |

See [requirements and database impact](HF-MSG-01-REQUIREMENTS-API-AND-DATABASE-IMPACT.md) for the authorization matrix and proposed persistence design. Formal Technical Lead, Security/Privacy and QA approvals remain outstanding.
