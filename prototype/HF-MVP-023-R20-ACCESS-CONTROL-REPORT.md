# R20 access-control observations

23 December 2026 at 08:44 +02. Read-only checks used whoami /user, whoami /groups and Get-Acl -LiteralPath. The active account was ICE15\baloy. Windows reported local Administrators membership with Administrators marked deny-only in the observed token. A filtered token limits that process. It does not demonstrate separate administration. [Microsoft User Account Control](https://learn.microsoft.com/windows/security/identity-protection/user-account-control/how-user-account-control-works)

| Checked surface | Observed control |
|---|---|
| Checkout root, prototype and verification/r19 | Owned by ICE15\baloy. Inherited Authenticated Users Modify and Administrators FullControl. |
| R19 broker.py and local_review.py | Same owner and write-capable inherited ACL. The scripts implement the reviewer configuration through fixed handlers. |
| R19 security.result, qa.result and QA report | Same owner and write-capable inherited ACL. No independent append-only log or signed evidence provenance observed. |
| R17 preflight and R16 migration checksum manifest | Same owner and write-capable inherited ACL. Byte checks are useful for catching uncoordinated changes. |
| OS identities | LocalAccounts user and group enumeration failed with a null-reference provider error. No independently administered endpoint or reviewer account was supplied. |

ACL evidence is a configuration observation. No destructive write, replacement or deletion attempt against retained evidence was made. Before host acceptance, test the authenticated implementation identity and reviewer identity against controlled copies under protected permissions. Cover parent-directory replacement and deletion, identity reset, configuration modification, impersonation and log updates. Have Security verify both denial and protected logging directly.
