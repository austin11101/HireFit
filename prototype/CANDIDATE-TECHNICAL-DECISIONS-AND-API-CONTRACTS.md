# Candidate technical decisions and API contracts

## Status

Bounded prototype decisions are implemented as listed in the [evidence log](CANDIDATE-REMEDIATION-EVIDENCE-AND-ASSURANCE.md). Production contracts below remain proposals pending review. They grant no schema or implementation authority for blocked branches.

| Contract | Current behaviour | Required design evidence |
|---|---|---|
| Identity | Demo middleware requires local/testing and enabled flag; current actor reloaded by token hash | Production session issuance, expiry, rotation, logout and revocation; MFA/recovery policy under PO-PACK-14 |
| Application submission | POST /api/v1/applications accepts vacancyId; optional initial CV remains unimplemented in demo; locks vacancy and actor and checks all active states | Specify optional owned CV selection, immutable submission context, replay actor/payload scope and conflict response; 201 on creation, 409 for active/closed conflict |
| CV association | POST /api/v1/applications/{id}/cv creates a synthetic version | Specify owned validated version association, separate immutable history and real quarantine; deny foreign or inactive applications |
| Assessment | POST /api/v1/applications/{id}/assess checks confirmed requirements and validated owned CV; captures version identities | Specify coherent pinned input selection, authorized reruns, append-only result/challenge lineage, and independent version selection review |
| Application access | Demo application helper checks ownership or current organisation capability | Specify distinct resource checks for application, CV, assessment and retained history; verify membership at commit/delivery. Cancellation remains policy gated |
| Notifications | Recipient-scoped list/read with visibility check | Specify durable event identity and delivery retry; reauthorize navigation and minimize payload; FR-162 remains Should |
| Privacy preference | GET/PUT /api/v1/discovery-consent records preference | No discovery or CV access is granted. PO-PACK-09 remains open |

Request validation failures should use the existing API error convention, with safe messages. Exact production status codes, response schemas, idempotency scope and retry behaviour require contract review. No external report export or comparative ranking is authorised.
