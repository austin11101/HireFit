# R21 independent environment handoff

**BLOCKED — EXTERNAL AUTHORITY**

The workspace and its R19 evidence remain under the implementation account's administrative control. No assigned independent host, custodian or reviewer endpoint appears in the project records, R21 environment configuration or relevant SSH aliases. Local virtualization would retain the same administration. Platform and Security need to supply the independently managed endpoint, named custodian, authenticated reviewer identity and approved access route. Exchange access through the organization's identity system and pin the endpoint identity out of band.

## Provisioning and acceptance

| Custodian action | Independent acceptance evidence |
|---|---|
| Create a separate administrative boundary. Give implementation an intake identity and the reviewer a distinct read-only identity. | Record identity ownership and effective rights. Demonstrate that implementation cannot reset the reviewer, assume their identity, change access policies or administer the host. |
| Admit reviewed code and hashes into a custodian-owned release directory. Keep writable intake outside the release path. | From both restricted identities, attempt writes, renames, deletion and parent-directory replacement against controlled copies of scripts, tests, configuration and manifests. Record denials and verify the original bytes afterward. |
| Generate separate evidence and authorization signing keys through custodian-controlled key storage. Register each public key and its permitted purpose. | Verify signature, key authority and the current evidence head through the reviewer route. Confirm implementation cannot use either private key or replace the trust policy. |
| Write original evidence directly to independently retained storage. Give reviewers read access and a separate attributed findings channel. | Verify read access and denial of modifying, replacing or deleting originals. Reject an altered record, missing artifact, untrusted key and old signed head. Preserve the original versions and signed correction links. |
| Protect the replay ledger and its directory, journals and backup policy. Run the claimant under the custodian's protected launcher. | Submit one signed synthetic authorization concurrently. Require one durable claim, reject repeats after abort and restart, and fail closed on missing or unavailable state. A restored ledger must be reconciled against independent claim history before accepting requests. |
| Use an isolated synthetic PostgreSQL target. Bind the authorization to exact target, namespace, login, operation and manifest. Schedule independent revocation before enabling a temporary role. | Verify baseline denial, authorized access to the synthetic fixture only, then revoke access and terminate the held session. Verify revoked membership and ACLs, no active sessions, denial on reconnect and denial for the ordinary application identity. Repeat the revocation check after an induced launcher failure. |

Apply the [R20 authorization design](HF-MVP-023-R20-MIGRATION-AUTHORIZATION-DESIGN.md) and [evidence custody design](HF-MVP-023-R20-EVIDENCE-INTEGRITY-DESIGN.md). Use synthetic probes for the privilege lifecycle. The eight HireFit migrations remain outside this round.

## Verification completed here

- R20 signed-fixture checks passed again. They exercise artifact and signature validation using temporary keys.
- The pinned offline preflight verified all eight migration hashes.
- The [replay claim prototype](verification/r21/replay_ledger.py) commits the claim before returning success. The [local tests](verification/r21/test_replay_ledger.py) cover eight concurrent attempts, reuse after a simulated abort, rejection of the same ID with a changed digest and failure on a missing or uninitialized ledger. This prototype assumes a custodian-controlled local filesystem and is separate from privilege activation.

Live reviewer access, signing-key custody, write-denial tests and database privilege revocation remain unverified. No external host or database was provisioned or contacted for R21.
