# HF-MVP-023 R3 final review submission

21 December 2026 · **IN REVIEW — not ready for authorization**

## Proposed baseline

The current review candidate is [implementation proposal v0.2](HF-MVP-023-R3-IMPLEMENTATION-PROPOSAL-v0.2.md), SHA-256 `7BC20B76531F94DBB636A8148B757BBE0BB035C262FFE2CA49E5B9E8EB5E05C5`. This submission identifies the candidate without changing it. It is not a definitive approved physical implementation. The specialist reviews identify material gaps requiring a further version and fresh affected reviews.

## Scope

The proposal covers the three policies approved in [PO-DEC-001](HF-MVP-023-PO-DEC-001-RECORD.md). It specifies scoped expiring platform permissions, explicit organisation ownership and membership, and private account-owned candidate onboarding. It preserves separate CV and assessment history, excludes discovery and unrestricted access, and proposes Laravel session and React integration with server-side permission enforcement.

The candidate contains proposed runtime data objects, constraints, endpoint contracts, non-executable migration ordering and recovery, synthetic verification and isolation controls. It leaves exact target types, lifecycle authority, permission catalogues, grant duration, audit retention and operational parameters unresolved. The working HF-DB-002 v1.5 inventory remains unchanged. No runtime schema has been verified.

## Required revision

Use the [findings register](HF-MVP-023-R3-FINDINGS-REGISTER.md) and six specialist reports. Complete nullability and composite references, common lock ordering and revocation semantics, idempotency and ownership recovery, status classification and authority, audit denial durability and retention, and precise recovery budgets. Map historical records or keep dependent operations disabled. Define exact operational identities and isolation evidence and expand QA oracles. Escalate unresolved policy to the Product Owner. Produce a new version, recalculate its checksum and obtain fresh affected reviews before readiness.

## Implementation scope after separate authorization

Application work would extend account policies and session capabilities, add reviewed scoped endpoints and transaction services, and connect React navigation to server-derived authorization. Database work would require an exact reviewed mapping for account lifecycle, platform permissions and grants, organisation membership and ownership, candidate profiles, receipts and audit. Do not create objects or executable migrations from this submission. Historical workflows remain disabled until their mappings are approved.

## Exclusions

No automatic grants, demo identity conversion, email-based linking, candidate discovery, ranking, comparison, unrestricted CV access, Super Admin rights, production deployment or changes to the approved requirements. No executable migration, database operation or provisioning is authorized.
