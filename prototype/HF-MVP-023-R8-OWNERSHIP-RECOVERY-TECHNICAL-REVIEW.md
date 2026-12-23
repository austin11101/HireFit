# R8 ownership recovery technical review

PO-DEC-003 D3 approves the R7 deterministic technical direction. No recovery, transfer or access restoration is authorized.

R7 ownership evidence and R6 physical design bind organisation, requester, successor and evidence version to a case hash. Require distinct current independently appointed approvers, exclude requester and successor, recheck membership, account, authority and ownership under ordered locks, and atomically record ownership event, receipt and success audit. Require unique case consumption and event-type/reference pairing. Changed evidence invalidates approvals. Last eligible owner loss suspends organisation access. Disputes and suspected compromise remain suspended.

Static review supports the proposed control direction. No executable enforcement or independent evidence-source validation was verified. PO decisions remain necessary on acceptable evidence sources, freshness thresholds, adjudication authority and appeal procedures. Require independent security clearance for compromised identities. Reject missing, contradictory, changed or revoked evidence and preserve redacted rejection history.

QA must verify ordinary same-tenant transfer, last-owner loss, concurrent transfer and suspension, conflicting claims, requester/successor approval, revoked authority, changed hash, replay and atomic rollback under separately authorized isolated testing. No tests or ownership operations were executed in R8.
