# R9 independent engineering challenge

Static review of the actual R9 changes and security report. No database or live infrastructure accessed.

| Change | Independent assessment | Remaining evidence |
| --- | --- | --- |
| SessionAuthController updateProfile | Rechecks verified email on freshly locked user before revision comparison and write. This closes the visible check-before-lock gap in source. | Authorized backend test of concurrent verification loss remains necessary. PHP unavailable on host. |
| ApplicationAccess | Original declined-state handling retained. SRS § application lifecycle and User Stories US-050 distinguish candidate offer decline from final rejection. PO-PACK-01 revokes ordinary recruiter assessment/evidence access on rejection. It does not establish a decline-specific revocation rule. | Verify rejected and withdrawn denial and preserve distinct decline semantics in authorized direct-route tests. Continued inclusion of declined in this demo review gate does not establish authority to access assessment evidence. PHP execution remains pending. |
| AccountProfile and authClient | AbortController cancels pending save/reload on unmount or identity change, and checks aborted signals before updating state. A stale 401 no longer dispatches session expiry if aborted. | Client tests cover signal propagation and aborted 401. Component-level race testing remains useful. Cancellation cannot undo a server write already received. |

No verified historical closure is supported. The changes address bounded technical defects and do not implement the missing authenticated profile FK, current membership, grant lifecycle, durable audit or suspension generation. Both platform permissions remain disabled. No schema or policy gates are bypassed.

Independent review requires authorized backend execution and separate target evidence before any finding closure. Frontend unit results support client helper behaviour only.
