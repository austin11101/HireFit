# R20 independent QA review

Reviewer /root/r20qa independently inspected the workspace on 23 December 2026. I did not implement the verifier, prepare signing keys, administer a verification host or authorize migrations. This review records software verification independently of the implementation agent. The workspace uses a shared operating environment.

## Migration integrity

Recomputed the SHA-256 of the R16 manifest using Windows PowerShell Get-FileHash. The result was `40A58440DE94CF1CB1B5D64B5C03B00D06349BDB14D9EBC86ED990B65CFADE60`. The eight ordered file digests matched every manifest row, and the draft directory contained exactly eight files. R20 explicitly requires the fresh byte verification. QA did not repeat Laravel connectivity or the R19 synthetic database privilege tests. Their limited scope and limits remain in the [R19 QA report](HF-MVP-023-R19-QA.md).

## Review disposition

On the same date I independently ran `python -B prototype/verification/r20/test_verify.py`. All three test methods passed. The fixture used Windows OpenSSH and ephemeral keys. Positive checks accepted the valid signed evidence and matching synthetic authorization. Negative checks refused missing authorization, invalid signature, untrusted key, wrong namespace, wrong cluster and schema, unauthorized requester, expiry exactly at the boundary, spent ID, altered manifest and an execution request. The authorization test supplies a spent-ID set to the verifier. Atomic redemption of a real authorization was outside this test.

I also ran focused signed-artifact mutation and deletion probes against six artifact classes and rejected duplicate fields in a validly signed JSON record. See the [tamper results](HF-MVP-023-R20-TAMPER-TEST-REPORT.md). The verifier checks every declared artifact. Before release, the trusted policy or custodian's sealing service should enforce a complete expected inventory and retain its authoritative head outside the implementation workspace. The fixture supplied the expected head and observed target as test inputs.

Independent QA accepts the eight-file checksum result. Release clearance requires a protected environment test under separately administered identities. In that environment, repeat the scenarios in the [R20 tamper test report](HF-MVP-023-R20-TAMPER-TEST-REPORT.md) using the implementation identity, then verify the original evidence separately as reviewer. Prove that wrong target, wrong schema, missing authorization and expired or spent authorizations fail before privilege assignment. Demonstrate atomic authorization consumption, revocation and termination of the elevated session, and continued denial for the ordinary application role.

No independent live target, OS identity or privilege lifecycle test was executed by QA. No database was contacted. No business migrations ran.
