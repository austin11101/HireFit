# HF-MVP-023 R3 Technical Lead static review

## Disposition

Further evidence required. Reviewed [R3 implementation proposal v0.1](HF-MVP-023-R3-IMPLEMENTATION-PROPOSAL-v0.1.md), SHA-256 E3D879B943ACB7B6B853AD54E8C65ED524BEA240AEC7134EE27F5467334A948B. This review does not approve implementation, schema, provisioning or deployment.

## Evidence and findings

| Area | Assessment | Required evidence |
| --- | --- | --- |
| Identity | The mapping draft uses a unique non-null user reference with restrictive deletion. The Laravel users migration uses the default integer key while HF-DB-002 v1.5 §§6.1, 7.1 uses UUIDs. | Record explicit approval of the target key strategy and verify the actual authorized environment before applying any mapping. |
| Candidate onboarding | PO-DEC-001 permits one private profile per active verified account explicitly entering onboarding. The mapping draft omits durable account status and onboarding entitlement; mandatory first/last names are not justified by the account name. | Specify lifecycle, entitlement persistence and approved field requirements; test concurrent onboarding, suspension, cross-account denial and no email linking. |
| Admin | PO-DEC-001 permits scoped expiring revocable grants, without automatic Super Admin authority. AccountWorkspacePolicy denies workspace access. | Define independent grantor, exact scope, expiry, revocation and audit; test direct self-grant and stale-session denial. |
| Recruiter | Approved direction requires authorised organisation creation and explicit ownership and membership. Demo actors are not real membership evidence. | Define grant authority, transfer/recovery and scoped permissions; verify concurrent invitation acceptance, revoked membership and tenant isolation. |
| Historical integrity | Current profile and CV data must remain separate from submitted and assessed snapshots. | Verify version references and no historical rewrite; no demo identity conversion. |

## Boundaries

Sources include the exact R3 v0.1 proposal above, HF-MVP-023-PO-DEC-001-RECORD.md, HF-MVP-023-PO-DEC-001-REVIEW-AND-PLAN.md, HF-MVP-IDENTITY-MAPPING-DESIGN.md, the R1 technical review, Laravel users migration and account policy source. The earlier identity SQL remains an unapproved draft and is superseded as a design direction by v0.1. Live schema evidence remains unavailable. No database connection, execution or runtime testing occurred.

Obtain exact design, independent Security/Privacy and Database Architect review, QA and Platform evidence and separate authorization before any database or account provisioning work. Product Owner policy approval remains limited to its recorded scope.

## Version 0.1 challenge

- The proposed API boundaries and server-derived capabilities support deny-by-default integration. Define idempotency fingerprint, replay authorization and transaction ordering for organisation creation and onboarding. Membership revocation must check current actor authority inside the write boundary.
- Grant overlap prevention needs a concrete serialization mechanism even when no grant row exists. Define time boundaries and distinguish grantor eligibility from grant-holder permissions. Authority and maximum duration remain unresolved.
- Scoped role references and ownership events support tenant isolation. Specify transfer locking, last-owner handling and recovery authorization before enabling mutations. Avoid implicit creator ownership.
- Candidate key mapping requires target key verification and explicit approval of any bigint deviation from the UUID working design. Define durable active/verified/onboarding eligibility and concurrent creation behavior. Avoid inferred name fields.
- Historical references and audit append-only guarantees require exact integrity and access controls. Redacted audit projections need a field allowlist; retention and legal holds remain separately governed.
- Add failure oracles for partial transaction failure, concurrent grants and onboarding, stale sessions, revocation during writes and rollback after data exists. Verify target schema identity, backup restoration and isolated test environment under separate authorization.

Formal Technical Lead, Security/Privacy, Database Architect, QA, Platform and independent dispositions remain pending. The proposal is a basis for bounded design review; implementation and database gates remain closed.

## Version 0.2 follow-up

Reviewed [v0.2](HF-MVP-023-R3-IMPLEMENTATION-PROPOSAL-v0.2.md), SHA-256 7BC20B76531F94DBB636A8148B757BBE0BB035C262FFE2CA49E5B9E8EB5E05C5. This supersedes v0.1 for design review. **Disposition — conditional design direction; formal approval pending.**

The proposed recipient-row lock covers absent grants, half-open intervals clarify expiry, and renewal and audit share a transaction. Scoped membership references, ordered ownership events and last-owner protection address the earlier transfer concern. Account locks, unique profile ownership and no email linking address duplicate onboarding. Receipts now bind actor, scope and request hash and require reauthorization.

Remaining conditions:

- Specify a consistent lock order for all actor, recipient and organisation operations, including revocation and status changes. Confirm how sensitive reads serialize with revocation and define the effective authorization boundary.
- Define independent operator authority, grant duration and permission catalogues, ownership recovery and account lifecycle policy before enabling routes. Verify active/verified status under the transaction protocol.
- Confirm target key types and collisions under separately authorized inspection. Add exact nullability and status/timestamp invariants, ordered ownership event semantics and audit append-only privilege enforcement to the physical review.
- Resolve durable recording of denied audit events when a business transaction rolls back. Define replay retention and payload canonicalization with Privacy and the Technical Lead.
- Independently verify concurrent grants, onboarding, transfer versus suspension, stale sessions, receipt replay and historical reference integrity. Establish backup/restore and bounded migration lock budgets before any execution.

No live schema or runtime evidence was inspected. No physical objects, migrations, provisioning or deployment are approved. Review is limited to the design described in the checksum above.
