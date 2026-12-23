# R20 trust boundary design

Select a host or VM administered by the Security/Privacy and Platform custodians outside the implementation account's control. The custodian must document ownership of its hypervisor or cloud project, IAM, recovery credentials, signing service, storage and audit log. Accept a VM only when the implementation operator cannot administer its host, reset its identities, modify its images or access its disks and snapshots. Keep the synthetic runner and database within this verification boundary and deny routes to R11 and unrelated systems.

| Principal | Allowed | Boundary |
|---|---|---|
| Implementation operator | Submit an immutable source bundle for intake and read agreed results | No administration, signing, verifier code changes, evidence writes or reviewer impersonation |
| Security/Platform custodian | Admit reviewed code, pin execution image and provision access | Named independent administrator and logged changes |
| Verification service | Run pinned probes, capture sanitized output and send it to independent storage | Fixed actions, target binding and short-lived service identity |
| Evidence custodian | Publish original versions and control signing | Key custody independent of the implementation operator |
| Reviewer | Read exact evidence versions, verify manifest and submit attributed findings | No write to originals or runner, Docker, approval or permission-management access |
| Migration approver | Authorize exact target and scope when formally appointed | Separate from reviewer and requester. No appointment follows from this design |

The repository becomes an intake and results mirror. The custodian accepts a reviewed bundle by digest and verifies every file from a protected copy. The protected launcher checks the target and trusted artifacts before any probe. The execution identity emits output directly to a custodian-controlled collector. The collector signs the manifest against externally managed keys and stores originals in immutable versioned storage before publishing reviewer access. Corrections append a linked record. Retention and recovery settings belong to the custodian. If using Amazon S3, lock the exact object version under approved retention and separately pin the latest accepted manifest in the review system. [Amazon S3 Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html)

The existing workstation is unsuitable for this boundary. Platform and Security must supply an independently administered host or control plane, reviewer identity authority, verification service identity, protected signing key, protected evidence store and independent audit access.
