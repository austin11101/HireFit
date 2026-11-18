# HireFit — Phase 7A Database and Migration Impact

## 1. Governance distinction

| Category | Current status |
|---|---|
| Product Owner rules | Approved through Phases 5A, 5C, 6A and 6B; authoritative source is the Phase 4 matrix and Phase 6A/6B records |
| Technical Lead review | Completed and approved per Phase 6 context. Recommendations are design inputs, not proof of implementation or final DDL approval. |
| Technical details | Composite relation shape, draft persistence, offer/challenge/reconsideration representation, durable idempotency, exact FK actions/indexes and migration mechanics remain to be designed/reconciled. |
| Security/Privacy | Pending where applicable, especially access paths, RLS, retention, drafts, sharing and assessment disclosure. |
| Physical inventory | 46-table baseline; no changes authorized in this phase. |

## 2. Current physical design and integrity findings

HF-DB-002 v1.2 §5 declares 46 tables. It includes candidate/project/CV evidence, applications/history, sharing grants, assessments/results, notifications and audit/retention records. It includes no draft, offer event, reconsideration link, assessment challenge, shared-JD grant or durable idempotency relation. Their absence does not prove each needs a new table; each requires model analysis.

- **Primary/composite keys:** v1.2 defines composite unique contexts for organization roles, CV/version/evidence, vacancy/version, application snapshot, assessment and requirement context. Phase 6's Technical Lead review finds strong application snapshot provenance, subject to migration verification that referenced unique keys exist in the correct column order before composite FKs are created.
- **Composite FKs:** ownership and CV/vacancy version snapshots are partly present. Project/evidence association is not represented; assessment corrections lack lineage; reconsideration lacks an original-application reference.
- **Uniqueness:** DB2 §13.1 expressly omits restrictive active uniqueness due to stale policy status. Phase 6 validates a PostgreSQL partial unique index on candidate profile + vacancy for the approved active states as a suitable concurrency control. DB1's unconditional unique key conflicts with approved reapplication. The predicate must match the canonical state vocabulary and exclude drafts/terminal records.
- **Idempotency:** API §22 requires scoped keys, replay, mismatch rejection and retention, but no durable DB model exists. Phase 6 identifies application-scoped key/fingerprint versus a generic idempotency table as design options. A generic table would affect the 46 count; no option is approved.
- **CHECK/status constraints:** DB2 §25.1 values are explicitly proposed, not approved; they omit approved statuses. DB3 §11 uses generic “approved states”. Align status sets and transition function before any CHECK/trigger work.
- **Nullability:** DB2 project name/description are NOT NULL contrary to DB1 and DB2-OD-031; change is required by approved policy but no source edit is authorized here.
- **Delete actions and FK indexes:** DB2 §19.8 requires deliberate per-FK `ON DELETE` choices and index coverage but says exact schedule remains TL review. DB3 §12 and DB2 §20.7 require referencing-column index assessment. DB4 should sequence each FK only after target keys and explicit delete/retention decisions. Avoid blanket cascade on historical applications, assessments, audit or retained evidence.
- **Transactions:** DB2 §23 and DB3 §14 require transactional submission, status/history, assessment persistence, revocation and membership changes, but do not fully specify serialization. Phase 6's review recommends serializing vacancy acceptance/closure and application insertion/transition; idempotency must commit with the operation/result.
- **RLS/runtime roles:** DB2 §21 and DB3 §9 are proposals; DB4 §9 sequences enablement after code/context/role tests. Actual role provisioning and RLS coverage remain unapproved/unverified. Security/Privacy review is pending.

## 3. Conditional schema/inventory implications

| Requirement | Potential implementation implication | Inventory consequence |
|---|---|---|
| Multiple project evidence | Evidence-to-project FK or explicit association relation | 46 can remain if existing evidence entity relationship suffices; dedicated association could require 47. PO approved the cardinality, not the physical shape/count change. |
| Persistent drafts | Separate draft entity, or a carefully separated existing-table/store design | A new draft table may make 47; reuse may avoid a table but requires substantial constraint/RLS redesign. No assumption made. |
| Reconsideration | Original application link plus authorization/audit data, possibly in existing status history or dedicated relation | Could be columns/relationship or new table; evaluate audit/query needs before counting. |
| Offer expiry/extension | Offer timestamps and extension history/events | Could be application fields/history or a separate offer structure; no selection. |
| Assessment challenges/version lineage | New immutable assessment version linkage and structured challenge audit | Could use existing assessments/history or add relation/table; no selection. |
| Durable idempotency | Key/fingerprint on application versus generic ledger | Generic ledger may add one table; not approved. |
| Shared JD authorization | JD-specific grant or verified existing authorization relation | May add table/columns; no supported relation currently identified. |

None of these is an approved table addition. Do not combine potential additions or revise 46 to 47 without explicit inventory authorization.

## 4. Migration sequencing implications (no migrations created)

HF-DB-004 v1.1 offers a 12-batch order for the current 46-table inventory. It is a draft and does not reflect the full approved lifecycle/draft/offer/challenge decisions. After specification authorization, a revised plan should stage: canonical base/reference entities and candidate/org ownership keys; CV/version/evidence; vacancy/version; application + status history and approved relationships; idempotency/active uniqueness only after data profiling; assessment inputs/results and immutable lineage; offers/challenges/notifications if selected; draft persistence/RLS; then indexes, triggers/functions, runtime roles and RLS only after dependencies.

Before migrations: profile active duplicate applications and define safe remediation; handle existing NULL/missing project data before relaxing or backfilling constraints; validate composite FK source data and unique targets; create referenced keys before FKs; choose concurrent-index strategy and invalid-index recovery; define expand/contract and rollback; seed canonical statuses/permissions/reference data; verify grant/role inheritance and FORCE RLS behavior; test candidate/recruiter/tenant boundaries. No SQL, migration or test data was created in Phase 7A.

## 5. Technical Lead and Security/Privacy gates

Carry forward the Phase 6 Technical Lead conclusions on active uniqueness, vacancy/application serialization, durable idempotency requirements, project evidence/nullability conflict, candidate/recruiter projection and download/job reauthorization. Do not state these controls are deployed or newly tested. Security/Privacy must review access, retention, candidate result projection, draft data, JD grants, RLS, audit and downloaded/queued content before affected implementation. ERD approval depends on settled relationships, optionality, ownership, delete behavior and explicit inventory impact.
