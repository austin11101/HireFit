# Proposed Database Design

**Status:** Proposal for Technical Lead and Security/Privacy review · **Version:** 1.0 · **Not approved as ERD/DDL**

## Design constraints

HF-DB-001 v2.4 and HF-DB-002 v1.5 are the current working references. The physical file lists 46 tables as a reference inventory, not a finality guarantee. No tables or columns are added to that inventory by this proposal. D06 maps the current 46 physical table names and principal relationships while explicitly marking unresolved structures; it is not an authoritative ERD.

## Proposed core relationships and integrity

- `users` owns candidate profile data and may have organization memberships.
- `organisations` ↔ `users` through organization membership; enforce membership uniqueness and permission/active state checks.
- CV/version and extracted experience/project evidence preserve candidate and source-version ownership. Enforce composite referential integrity so evidence cannot cross candidate/version boundaries.
- Organization owns vacancy; JD/vacancy versions are immutable references used by submitted applications.
- Applications reference candidate, vacancy, organization context and exact vacancy version; CV identity/version may be absent at submission and associated later through an explicit, authorized and auditable evidence action. Under approved PO-PACK-02, an application without supplied and validated CV evidence is not assessment-eligible; every assessment pins the exact CV version used. The physical association and enforcement remain proposals subject to Technical Lead validation.
- One active application per candidate profile/vacancy; terminal withdrawal/rejection remain history. Physical unique predicate and concurrency/idempotency implementation require TL validation.
- Assessment versions bind input versions and scoring configuration; corrections/challenges link to prior result and never overwrite completed result.
- Tenant access is server-authorized; RLS is not yet validated/approved as an implemented control.

## Assessment context and lineage

The working physical draft's `assessments` concept is shared by two mutually exclusive assessment types; a nullable `application_id` does not mean the rest of the source context is optional. Candidate self-assessment binds the candidate's CV/version and exact saved JD version; the JD must be owned or explicitly authorized. Recruiter application assessment binds the application, candidate, organisation and vacancy/JD version, and requires an associated supplied and validated CV before assessment creation. The assessment pins the exact CV version; later uploads cannot silently alter its provenance. Supported assessments retain the scoring-configuration and engine versions. The application FK is nullable only for candidate self-assessment; other type-specific context remains required. These are proposed relational rules, not validated constraints.

Assessment and result versions preserve their exact inputs. A corrected/recalculated result must link to its prior version and retain the original; the physical correction/supersession relationship and restricted challenge record remain unresolved. Candidate self-assessment is permitted only for owned or explicitly authorised shared JDs (DB2-OD-020); the physical authorization mechanism remains open and must not be conflated with CV sharing. The current physical names/columns are working-reference examples, not approval of keys, checks or final FKs. D06 maps all 46 tables but remains a proposed relationship map. No 47th table or inventory change is introduced.

## Unresolved structures — alternatives, no selection

| Concept | Alternative A | Alternative B | Invariant / decision gate |
|---|---|---|---|
| Multiple project evidence | Add project FK on evidence rows (only if current evidence entity naturally supports N:1 and candidate/version constraints) | Dedicated project-evidence association entity/join table | Preserve candidate+CV version integrity, uniqueness and indexes. Could conditionally require table 47; no inventory change until explicit approval. |
| Persistent draft | Dedicated application-draft entity | Reuse proven candidate-owned draft-capable store | Private, editable, deletable, expiry configurable/unset, no active uniqueness or recruiter/assessment access. No `DRAFT` app status approved. |
| Durable idempotency | Existing durable request/job store | Dedicated idempotency record | Authorization recheck on replay, bounded replay data, vacancy concurrency and deterministic response; no option selected. |
| Shared JD authorization | Reuse existing explicit ownership/grant mechanism | Conditional dedicated JD grant relation | Self-assessment only on owned/explicitly authorized JD; never infer from CV sharing. |
| Assessment challenge/version | Link challenge to assessment versions in existing domain | Dedicated challenge/review entity with restricted projection | Preserve prior results, candidate-safe summary and reviewer-confidential data separation. |
| Offer deadlines/extensions | Current application row plus history/event records | Separate offer entity/event aggregate | Deadline, authorized pre-expiry reasoned extension, accept/decline/expiry and race-safe jobs; duration remains unset. |

## ERD limitations

D06 displays all 46 current table names and principal relationship paths from HF-DB-002 v1.5 §31. It is a proposed design aid, not a request to alter the inventory. It does not settle exact SQL types, all FK definitions, delete rules, unique indexes, RLS, migration order, project evidence association, draft persistence, durable idempotency, JD grants, challenge storage or offer representation. Technical Lead review and Security/Privacy review remain prerequisites to authoritative physical ERD approval. Any table count change requires separate explicit authorization.
