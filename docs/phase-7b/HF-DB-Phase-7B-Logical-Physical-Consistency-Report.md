# HireFit — Phase 7B Logical and Physical Consistency Report

**Baseline:** HF-DB-001 v2.2 logical working draft; HF-DB-002 v1.3 physical working draft. The logical model remains distinct from the physical schema; traceability is provided by DB1 §27 and this report.

## Entity and relationship traceability

| Logical concept / decision | Physical working representation | Phase 7B outcome and remaining issue |
|---|---|---|
| User and candidate profile | `users`, `candidate_profiles` | Candidate profile is the subject for active application uniqueness; retain ownership checks. Exact key enforcement remains for TL validation. |
| CV identity/version | `cvs`, `cv_versions` | Application snapshot binds exact CV identity and selected version; immutable after submission. Composite-key target/order remains a technical validation item. |
| Candidate projects | `candidate_projects` | `project_name` and `project_description` are now nullable in DB2 v1.3, matching DB1 §9.2 and DB2-OD-031. Eligibility is workflow-specific, not implied by nullability. |
| Project evidence | Logical `project_evidence`; physical `cv_evidence` plus an unresolved association | DB1 §9.5 and §28.3 require multiple evidence records per project, preserving candidate and CV version. DB2's single `candidate_projects.source_evidence_id` is insufficient alone; Phase 7B explicitly identifies the conflict and leaves association structure unresolved. Do not claim the physical design is ERD-ready. |
| Project technologies | Logical `project_technologies`; physical `candidate_project_technologies` | Name mapping retained in DB1 §27. No new table implied by the logical name. |
| Applications | `applications`, `application_status_history` | Submitted application binds candidate profile, organization, vacancy, CV identity/version and vacancy version. At most one active application per profile/vacancy; index/transaction mechanism remains open. |
| Persistent drafts | No selected physical entity | Separate candidate-private pre-submission concept. Persistence alternatives remain open; no draft table or submitted `DRAFT` status is approved. |
| Reconsideration | New application linked to terminal rejected application | Link/audit representation is a logical requirement; physical FK/column/relationship remains undecided. Original is not reactivated and access is not restored. |
| Offer lifecycle | Application status plus as-yet-unselected deadline/extension representation | Deadlines, reasoned pre-expiry extension and distinct `OFFER_EXPIRED` are approved; no offer entity/table or duration selected. |
| Assessment challenges | Existing assessment/result model; challenge and lineage representation unselected | Preserve old completed result and use new version for changes; candidate summary and recruiter view remain separate. No challenge or projection table approved. |
| Shared JD authorization | Existing `saved_job_descriptions` ownership path; explicit shared authorization not identified | Inspect current ownership/authorization mechanisms. Any additional relation is conditional and affects inventory only if separately chosen/approved. Candidate CV grant is not JD permission. |
| General sharing and notes | `candidate_sharing_grants` exists; no `application_notes` physical table in 46 inventory | Outside-app general sharing deferred; recruiter notes excluded. Application-scoped recruiter authorization is separate from both. No removal/addition approved. |
| Organization permissions | `organisations`, `organisation_memberships`, role and permission tables | MVP uses organization membership plus permissions and ownership path; no vacancy-assignment relation is approved. Membership alone does not grant unrestricted candidate access. |
| Retention/audit | Existing `retention_records`, `audit_logs` and related data | Existence of records does not decide retention period, restricted access, legal holds or backups. Security/Privacy review remains pending. |

## Logical and physical boundaries

- DB1 describes logical entities and semantics; it does not set physical table count.
- DB2 v1.3 retains the 46-table inventory. No new table, column, relation, index or constraint is approved merely because it is discussed in an addendum.
- Project evidence cardinality is approved. Its physical shape is not. The possible 47th association table requires a reasoned Technical Lead design and separate inventory approval before changing the count.
- Draft, durable idempotency, challenge/projection and shared-JD authorization mechanisms remain unselected. Each needs a physical-impact assessment; no count change is implied.
- The DB1 mapping table now references HF-DB-002 v1.3 and marks the evidence relationship as logically approved but physically unresolved. The old Phase 1 mapping artefact remains historical evidence and was not modified.

## ERD readiness

The six documents now state common business constraints and the unresolved physical decisions explicitly, but an authoritative ERD is **not ready**. At minimum, Technical Lead validation must select or bound the project-evidence relation, application uniqueness/replay, draft persistence, reconsideration link, offer/challenge lineage and shared-JD authorization. Security/Privacy review must independently approve access/RLS/retention paths. No ERD was produced in Phase 7B.
