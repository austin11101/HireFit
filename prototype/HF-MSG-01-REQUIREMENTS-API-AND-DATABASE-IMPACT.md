# HF-MSG-01 Messaging requirements and design

## Scope

Recruiters initiate through an authorised application. Candidates reply only to existing recruiter-initiated conversations. Neither role can use a conversation ID as a grant of access. Discovery remains disabled. Messages are plain text without attachments or rich content. Messaging access requires its own policy review.

## Existing architecture

HF-DB-002 v1.5 §18.2 defines user notifications with read timestamps. Its 46-table inventory has no message, conversation, participant or message-read entity. The prototype has demo applications, vacancies, actors and notifications. Application review permissions and organisation ownership are represented by demo actor capabilities and vacancy ownership. The prototype demo token mechanism is local-only and cannot establish real session revocation or account suspension.

The application-code prototype uses a private encrypted, locked store for conversations and messages. This is a single-host demonstration adapter, unsuitable for production or multi-instance delivery. It must not be used for real candidate communications. No database objects or migrations are authorised here.

## Authorization matrix

| Operation | Candidate | Recruiter |
| --- | --- | --- |
| List/read | Own existing conversations with current context authorization | Participating recruiter with current organisation and application permission |
| Initiate | Denied | Authorized application only |
| Send | Reply to authorized recruiter-initiated thread | Authorized existing thread or initiate through application |
| Read state | Own recipient state only | Own recipient state only |
| Discovery initiation | Denied | Disabled pending approval |
| Navigation | Own application only | Current authorised application only |

Check authorization on every request. Deny access when context is withdrawn, rejected, closed, membership is revoked or eligibility cannot be established. This conservative prototype restriction does not decide the future message retention or access policy. Messages are retained privately when access is denied.

## Proposed physical design

Review a conversation entity with application, candidate, organisation and initiating recruiter references; a message entity with conversation, sender, body, creation time and idempotency key; and per-recipient read state. Evaluate existing notifications for generic in-app notices and unique event delivery. Include composite ownership constraints, scoped uniqueness for thread reuse and request identifiers, chronological indexes and retention controls. Exact cardinality, multi-recruiter participation and deletion policy require separate approval. Any new or altered table, column, index, constraint or migration requires a separate database impact decision. The working inventory remains 46.

## Product decisions

| Decision | Interim behaviour | Owner |
| --- | --- | --- |
| Messaging after withdrawal or rejection | Deny access, preserve history | Product Owner and Privacy |
| Vacancy closure and conversation closure | Deny when context is unavailable; no closure operation | Product Owner |
| Membership revocation and account restrictions | Recheck current authority; deny when unavailable | Security and Product Owner |
| Discovery messaging | Disabled, no candidate discovery grant | Product Owner |
| Message retention, deletion and exceptional access | No automatic deletion or exceptional access | Product Owner and Privacy |
| External notifications and delivery targets | In-app only, no delivery SLA | PO-PACK-16 |
| Multi-recruiter participation and handover | Restrict to initiating recruiter | Product Owner |

## Review and evidence

See the implementation and QA readiness report for endpoint details, verification results and remaining review dependencies. Formal Technical Lead, Security/Privacy and QA approval remains outstanding.
