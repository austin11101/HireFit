# R20 tampering and evidence verification

Reviewer /root/r20qa. Historical R19 evidence is preserved. This report separates offline signature and integrity checks from tests of an external protection boundary.

## Offline detection results

On 23 December 2026, all three R20 test methods passed independently using fixture keys and temporary directories. The verifier accepted the valid signed evidence. It rejected changed bytes, different replacement bytes, missing or deleted files, altered signed manifest bytes, an invalid signature, an untrusted signer, an altered signer policy and a valid signed record presented against a different trusted head.

In a separate QA probe, I instantiated the fixture class, signed the original digest of each placeholder below, verified it, replaced its bytes and verified again, then deleted it and verified once more. All originals were accepted. Each replacement triggered an evidence artifact mismatch. Each deletion raised FileNotFoundError. A separately signed record containing a duplicate JSON key was rejected.

| Individually signed placeholder | Replacement detected | Deletion detected |
|---|---|---|
| Verification script | Yes | Yes |
| Runner executable | Yes | Yes |
| Test definition | Yes | Yes |
| Evidence record | Yes | Yes |
| Checksum manifest | Yes | Yes |
| Reviewer configuration | Yes | Yes |

Original repository files and R19 evidence were outside these mutation probes. Ephemeral QA files were cleaned up.

## Independent protection tests outstanding

| Implementation-account attempt | Required protection on independently administered host |
|---|---|
| Modify verification script | File write denied and readback digest matches custodian manifest |
| Replace runner executable | File write, rename-over and deletion denied at both file and parent directory |
| Alter test definition | Write denied and sealed test definition remains available |
| Modify evidence record | Writable intake copy never supersedes custodian version. Digest of replacement fails against signed manifest |
| Delete evidence record | Canonical copy remains readable and immutable. Verification detects missing copies |
| Replace checksum manifest | Deny replacement. Verifier rejects changed signature or approved digest mismatch |
| Substitute reviewer configuration | Deny replacement and demonstrate implementation account lacks access to reviewer credential or trust configuration |

These access-denial tests require an implementation account outside the custodian's administrative boundary and authenticated reviewer readback. They were not run on the shared workspace. Testing write access here would not establish protection. Signer key custody, authoritative latest-head selection, replay-ledger mutation and retention controls also require independent operational verification.
