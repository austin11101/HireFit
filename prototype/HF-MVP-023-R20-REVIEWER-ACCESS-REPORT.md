# R20 authenticated reviewer access

Status remains blocked pending independent administration. The [R19 design and results](HF-MVP-023-R19-SECURITY.md) used a local nonce to correlate the fixed probe and result. The host account controlled both paths. The loopback HTTP attempt timed out and its handler lacked caller authentication.

Use individually issued identities with MFA in the independent identity service. Assign a short-lived read-only evidence role to a named review cohort and limit it to the approved run and exact immutable object versions. Provide original sanitized command results, exact test definitions, execution identity, target metadata, manifest, and signed linked corrections. Distribute signer public keys and the accepted run identifier from the independent control plane. Findings are submitted through a separate attributed append-only channel. Record login, object reads, attempted policy edits, findings and revocation in the custodian's audit trail.

| Probe for independent Security | Expected evidence |
|---|---|
| Reviewer authenticates and reads approved run | Identity, scope, evidence version, accepted signature and digests |
| Reviewer reads outside approved run or impersonates another reviewer | Access denial with attributable audit log |
| Reviewer overwrites, deletes or replaces original evidence, manifests, scripts or drafts | Access denial and identical protected versions |
| Reviewer changes role, invokes execution or signs authorization | Access denial with no privilege or execution state change |
| Author account impersonates reviewer, replaces evidence, modifies a finding or resets credentials | Access denial and independently recorded evidence |
| Revoked reviewer uses existing session or token | Access denies after configured revocation window and new tokens cannot be minted |

The proposed route was neither provisioned nor tested. Platform and Security must provide independent identities and direct access to the protected environment for these checks.
