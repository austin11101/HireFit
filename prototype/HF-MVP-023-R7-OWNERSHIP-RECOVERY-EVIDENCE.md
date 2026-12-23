# R7 ownership recovery evidence

PO-DEC-002 D4 governs. No ownership change or recovery is authorized. This is a proposed technical evidence model, subject to review and policy decisions.

[PO-DEC-003](HF-MVP-023-PO-DEC-003-RECORD.md) D3 approves the deterministic technical gates, provenance, binding, dual approval, ordered locks, atomic events and fail-closed disputes. Acceptable evidence sources, freshness thresholds, adjudication authority and appeals remain pending explicit policy decisions. No transfer, recovery or access restoration is authorized.

The [R8 technical review](HF-MVP-023-R8-OWNERSHIP-RECOVERY-TECHNICAL-REVIEW.md) retains these conditions. No recovery execution was verified.

## Deterministic gates

| Situation | Minimum evidence and checks | Result |
| --- | --- | --- |
| Ordinary transfer | Authenticated current eligible owner, current ownership event, active verified successor membership in same organisation, explicit transfer intent and reason | Lock accounts then organisation, recheck current state, append ownership event and audit atomically. Reject self-transfer and foreign successor. |
| Last-owner loss | Current ownership and membership/account state after proposed change | Reject elective removal of last eligible owner. Account suspension proceeds and organisation access is suspended if no eligible owner remains. No creator promotion. |
| Ownerless recovery | Case bound to organisation, requester, proposed active verified same-organisation successor, reason, independently verifiable entitlement evidence, two distinct appointed approvals | Recheck under locks before recording recovery and restoring access. Neither requester nor successor may approve. |
| Disputed or conflicting claims | Record each claim and evidence provenance, timestamps and conflict references | Remain suspended. Reject conflicting, incomplete or unverified evidence. Refer to independent appointed authority for adjudication. |
| Suspected compromise | Record restricted incident reference and independently verified identity and entitlement | Suspend affected access, reject recovery pending independent security clearance and fresh evidence. |

## Evidence handling

Capture source authority, collection time, verification method, verifier identity, organisation and successor references, evidence version, reason and outcome. Store sensitive source evidence separately with restricted access. Bind the immutable case hash to organisation, requester, successor, reason and evidence version. Both approvals must reference that hash and distinct current independently appointed authorities. Reject revoked authority, mismatched hash, reused case, missing evidence and conflicting claims. Recheck authority, membership, account and ownership under ordered locks. Commit event, case disposition, receipt and success audit together. Record redacted denial evidence separately after rollback.

Record rejection reason codes without private evidence. Notify affected parties via approved channels only. Reconsideration requires a new case with corrected evidence and fresh independent approvals. Keep disputed access suspended until adjudication is explicitly authorised. No automatic adjudication.

## Policy boundaries

The technical model specifies provenance and fail-closed checks. The Product Owner must appoint recovery authorities and settle acceptable entitlement sources, evidence freshness thresholds, dispute adjudication and appeal procedures. Security must assess compromise clearance and conflicts. No appointments, legal conclusions or recovery decisions are inferred.

## Cross-review and acceptance

Technical Lead should verify state transitions and lock coverage. Database Architect should verify composite organisation/successor binding, unique event sequence and single case consumption. Security/Privacy should challenge provenance, independence and restricted evidence access. These are static review requirements pending independent verification.

QA scenarios cover O01–O06 in the R6 matrix, plus missing provenance, stale evidence, changed evidence after approval, conflicting claims, compromised successor, revoked approver and replay. Expect denial and continued suspension for unresolved cases, with no duplicate ownership event. Tests remain unexecuted. Independent review must verify the design and separately authorized runtime evidence before closure.
