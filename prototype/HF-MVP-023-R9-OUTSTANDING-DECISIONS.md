# R9 outstanding decisions and evidence

PO-DEC-002 and PO-DEC-003 remain approved within their recorded conditions. No reapproval is requested.

| Owner | Decision or evidence | Gate |
| --- | --- | --- |
| Product Owner | Appoint grant authorizer, independent approver and revoke-only emergency responder | Independently verify identities, mandates and conflicts before any issuance. Both read permissions remain disabled. |
| Product Owner and Security | Decide acceptable recovery evidence sources, freshness, adjudication authority and appeal procedure. Appoint independent recovery authorities. | Suspended disputes remain suspended. No recovery authorized. |
| Product Owner | Designate classifier and acceptable evidence for existing accounts | Unclassified accounts stay pending. Classification and backfill require separate authorization. |
| Privacy and qualified legal adviser, then Product Owner | Assess purpose-specific retention periods and triggers, designated readers, hold/release and disposal authority | Platform must verify backup expiry and restore reconciliation. Automated disposal remains disabled. |
| Target owner and Database Architect | Authorize named sanitized read-only metadata inspection or provide independently verified metadata | See [target request](HF-MVP-023-R9-TARGET-SCHEMA-AUTHORIZATION-REQUEST.md). No access authorized by this request. |
| Platform, Security and QA | Establish approved isolated runtime and independently verify safeguards | Run PHP, API, concurrency, browser, audit and lifecycle checks only within separately authorized scope. |
