# HF-MVP-023 R8 remaining blockers

| Blocker | Responsible authority | Smallest next action | Evidence needed |
| --- | --- | --- | --- |
| Grant appointments | Product Owner and independent Security | Name authorizer, independent approver and revoke-only responder | Verified identities, time-bounded mandates and conflict assessment |
| Read permissions | Technical Lead, Security and QA | After separate implementation authorization, verify exact approved projections and negative direct-route tests | Independent purpose, allowlist, designation, expiry, revocation and audit evidence |
| Recovery policy | Product Owner and Security | Decide acceptable evidence sources, freshness, adjudication authority and appeals, appoint independent recovery authorities | Recorded policy, mandates and independently verified conflict checks |
| Classification | Product Owner | Designate classifier and acceptable evidence for existing accounts | Explicit classification and backfill authorization, pending default |
| Retention | Privacy, qualified legal adviser where applicable, Product Owner | Assess necessity and obligations per purpose and approve periods and disposal authority | Approved schedule, holds, backup expiry and restore reconciliation procedure |
| Target schema | Target owner and Database Architect | Authorize a named target and sanitized read-only metadata scope or provide independently verified sanitized evidence | Canonical key type, constraint and object inventory, collision and historical ownership mapping |
| Runtime controls | Target owner, QA and Security | Separately authorize bounded synthetic implementation and isolated verification after design gates | Concurrent onboarding and grants, tenant denial, lifecycle, audit durability and rollback results |
| Operations | Platform and Security | Obtain authorized environment and independent live verification plan | Isolation, scoped secrets, identity, monitoring, restore, cleanup and alert receipt |

The previous PostgreSQL fixture authorization covers only its reviewed synthetic database-level scenarios. It does not cover target inspection or application security. No authorization request for implementation is ready while these gates remain open.
