# Populated restore verification

Executed and passed for a synthetic fixture only. Run the [PowerShell procedure](verification/r14-restore.ps1) with PowerShell 7.6 and Docker Desktop. The procedure used two fresh PostgreSQL 18.6 containers from postgres@sha256:bd5dfa494a5a259704365813dbfa5fa6b3e69be7348d43b547f540c730478583, network none, temporary data mounts, no published ports. Local trust was limited to disposable containers. Neither command path addresses R11. No source objects or records were changed by this test.

| Evidence | Result |
|---|---|
| Origin | fixture_origin, d6cb7628d05da86adc000f26876210d03ff4597f58976c388f9806f1aeec8658 |
| Copy | fixture_copy, e4a89f53b9f733c0be0c42d5632e255e91de3064fca5487fedeab44503862896 |
| Custom archive SHA-256 before and after transfer | 6b4e74a8d828b5c4e0edc29c16fbd5a6b24befcc191a971e8860f203d486d69a |
| Both queries under fx_reader | 180006, 100 rows, keys 1–100, every value synthetic- plus its key, PK present, owner fx_owner, INSERT false |
| Cleanup | Docker returned both exact IDs on removal with volumes |

The script recreated both NOLOGIN roles before restoring with ownership and ACLs in a single transaction. SELECT succeeded through the restored grant. Insert denial was assessed by effective privilege lookup. The test excludes role credential recovery, business constraints, populated HireFit history, offsite storage and recovery objectives. After separate approval repeat against a disposable migrated copy with synthetic history and compare all keys, ACLs and immutable snapshots before releasing any service.
