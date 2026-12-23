# R5 audit durability review

Static Security/Privacy assessment of R4 v0.3, especially R3-SEC-05, R3-QA-04 and R3-OPS-04. No runtime verification or approval.

## Proposed technical controls

Record grant issue, renewal, revocation and privileged reads, authority and account status changes, organisation creation, ownership transfer/recovery, membership transitions and candidate onboarding or material profile edits. Record denied sensitive operations and audit failures. Include opaque actor/subject/scope references, action, outcome, server timestamp and correlation ID. Allowlist fields. Exclude credentials, tokens, CVs, profile payloads and assessment contents.

Commit successful mutations and audit events atomically. If append fails, roll back the mutation and deny success. Record denied actions after rollback in a separate restricted durable sink. If unavailable, deny the operation and alert through an independently monitored channel. An alert alone is not proof of durable denial capture. Reconcile failures using correlation IDs and investigate gaps before re-enabling sensitive writes.

Restrict application credentials to append only. Separate redacted reader, retention operator and application authority. Prevent update/delete by application roles, monitor privileged changes and test restoration. Account and membership revocation must preserve audit references. Restrictive references and controlled deactivation prevent cascading history deletion. Legal holds and approved retention govern eventual deletion and backup expiry.

## Policy decisions

Option A is a fixed approved retention period with scheduled deletion. Option B is tiered retention by event sensitivity and investigation need with controlled holds. Prefer B for minimisation if operational ownership and deletion verification can be supported. A is simpler to operate but may retain low-value records longer. The Product Owner and Privacy authority must approve periods, hold authority, reader eligibility and backup treatment. No duration or legal compliance is asserted.

## Verification

Require tests of failed append, rollback, denial sink outage, independent alert receipt, restricted-role mutation denial, redacted reads, revocation preserving history and restore/retention enforcement. R4's separate sink is a design proposal. Its durability, retention and independent failure channel remain unverified. Keep R3-SEC-05, R3-QA-04 and R3-OPS-04 open pending evidence.
