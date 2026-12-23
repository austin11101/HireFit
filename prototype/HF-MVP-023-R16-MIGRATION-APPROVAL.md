# R16 v1.2 migration decision request

**HOLD execution.** Request a scope decision only on the [local subset](HF-MVP-023-R16-46-TABLE-RECONCILIATION.md), [ERD](HF-MVP-023-R16-ERD.md) and [eight-file SHA-256 manifest](HF-MVP-023-R16-MIGRATION-CHECKSUMS.txt). Supersedes R15 for review only. No baseline replacement, production use or account activation. No migration, seed, grant or authority action taken.

## Security evidence and conditions

R16 operator inspected the stopped [R15 target](HF-MVP-023-R15-FINAL-IMPLEMENTATION-APPROVAL-REQUEST.md) by full ID. Local image ID, volume and loopback binding matched. Docker reported exited, zero attached endpoints on hirefit-r11-internal and Internal=false. No proof of outbound isolation. POSTGRES_PASSWORD is present in container metadata. No values recorded. No database contact. R15 privilege observations are historical.

Both ignored backend .env.r11 and .env.r11-admin files permitted Users read/execute and Authenticated Users modify. Protected both file DACLs and re-read explicit FullControl for owner, SYSTEM and Administrators only. Initial Set-Acl did not persist. FileSystemAclExtensions succeeded. This host change does not travel with Git. Parent directory remains group writable. Prior access unknown.

1. Platform must protect the launch tree against replacement, move secret injection outside shared paths, rotate both potentially exposed credentials under separate authority, restrict Docker access and replace environment password metadata with controlled secret injection. Preserve volume and recovery evidence. Rebind any new container identity in a new signed target record.
2. Platform must demonstrate default-deny egress and local-only ingress on an isolated network. Independent Security must inspect effective ACLs, secret sources, approved registry digest and image provenance, daemon permissions, bindings and network reachability directly. Reject shared attachments, exposed credentials or unverified controls. No live clearance.
3. Before execution independently recheck PostgreSQL 18.6 identity, database name, cluster identifier, empty target, no connection overrides, app CONNECT only and no other database access. Require a separate temporary migration principal confined to target schema, no elevated cluster privileges, no runtime grants. Revoke access and capture redacted evidence afterward.

## Technical differences from R15

- 000003 binds recovery approval to exact case hash. 000005 requires approved status and both purpose-specific approvals for recovery events. Distinct approvers follow from the existing case/user uniqueness. Other event types leave these references null. Approved history must remain immutable. Record later disputes separately and suspend access.
- 000004 binds each approver to actual request parties and excludes both. Each grant requires issued state, exact requested interval and both distinct approved purposes. Preserve request status as historical issuance, revoke on grant. Require fresh independent approvals on renewal. Service must still lock and recheck current mandates, conflicts, evidence, hash contents, server time and revocation. No grant enabled.
- No direct runtime writes. Verify append-only history, denial audit, current tenant membership, CV validation and challenge authorization separately. No technical approval of operational policy.

## Sequential decisions

| Decision | Owner | Required evidence | Outcome |
|---|---|---|---|
| Accept reduced local scope or require baseline expansion | PO, Database Architect, Technical Lead | Review all 46 dispositions, bigint and JSON differences, generated keys and current service gaps | Pending |
| Permit isolated rehearsal only | PO after independent Security and Platform clearance | Fresh synthetic target, restricted runner, pinned files, rollback and backup plan | Pending |
| Accept rehearsal | QA and Database Architect | [T01–T15](HF-MVP-023-R14-CONSTRAINT-AND-CONCURRENCY-MATRIX.md), business restore, concurrency, rollback and tests below | Pending |
| Permit empty local schema only | PO and Technical Lead after all preceding gates | Signed target, manifest, reviewer evidence, approved window and recovery owner | Withheld |

QA must independently reject stale case hashes, missing or duplicate reviewers, self-approval, altered windows, unissued grants, disputed recovery and concurrent revocation. Verify positive dual approvals, ordinary transfers without recovery pointers, owner-bound private JD, revoked share denial, wrong vacancy version, missing CV assessment denial and upheld challenge denial. Separate service denials from constraint failures.

Require reviewed runner with exclusive maintenance, verified immutable inputs, one transaction, controlled search path and external ledger. Only ordered up methods. No discovery or Laravel ledger. Compare objects, constraints, privileges and indexes before commit. Abort drift, roll back failures and reconcile unknown commits before retry. No destructive down. Postcommit recovery requires separate authorization.

Offline checks only. PHP lint and inventory assertions cover file hashes, ERD node and edge counts and composite unique target signatures. No SQL parser, database behavior, independent personnel sign-off or production readiness established.

Decision / reviewer / date / evidence / window: pending.
