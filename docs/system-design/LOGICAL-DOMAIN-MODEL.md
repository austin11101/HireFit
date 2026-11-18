# Logical Domain Model

**Status:** Proposed conceptual model · **Version:** 1.1 · **Not an authoritative ERD or physical schema**

## Bounded contexts

| Context | Principal concepts | Aggregate/invariant focus |
|---|---|---|
| Identity & security | User, session, role, permission, organization membership | Authenticated identity and organization-level permissions; tenant access requires policy checks |
| Candidate profile | Candidate profile, skill, qualification, work experience, privacy preference | Candidate-owned current profile with provenance |
| CV and evidence | CV, CV version, extracted fact, project, project evidence | Exact source version, ownership, confidence and review; multiple evidence rows per project |
| Organization/JD | Organization, membership, job description, JD version, requirement | Organization ownership and explicit shared-JD authorization |
| Vacancy | Vacancy, vacancy version, publication/accepting state | Organization owner; immutable snapshot version used by application |
| Recruitment | Candidate-owned persistent draft, target vacancy/JD, Application, transition, offer, reconsideration link | Draft is pre-submission and independent of Application; one active per candidate profile/vacancy; terminal history retained. Application CV context is retained when provided; CV requiredness is open (PO-PACK-02). |
| Assessment | Assessment requirement, config/engine version, assessment, category result, evidence reference, explanation | Immutable inputs and versioned output; no project double-counting; candidate self-assessment may have no application; recruiter no-CV eligibility remains open (PO-PACK-02). |
| Challenge | Candidate challenge, review, resolution | Own-application access; restricted reviewer material; corrected result is a new version |
| Operations | Notification intent/delivery, audit event, processing job | Idempotent work and access recheck |

The detailed conceptual diagram is [D05](diagrams/rendered/D05-logical-domain-model.svg). D05 distinguishes approved product relationships from unresolved persistence. [D06](diagrams/rendered/D06-proposed-database-erd.svg) maps the 46-table working inventory and does not add a table for a conceptual entity.

## Core relationships

One user may have candidate capabilities and organization memberships. One candidate profile owns CVs/versions, projects and project evidence; one project can have many evidence records, each preserving candidate and CV-version lineage. An organization has memberships and vacancies, but approved requirements conflict on independent creation and initial ownership (PO-PACK-07). A JD and vacancy are versioned. A candidate owns each persistent private draft and its target vacancy/JD context; the draft can be edited, deleted and resumed before submission, and has configurable inactivity expiry. It does not depend on an Application, expose data to recruiters, become assessable or consume the one-active-application allowance. Successful submission creates a new Application ID and immutable context; the draft remains a distinct pre-submission concept. Later allowed reapplication creates a new ID. Reconsideration links a new record to the rejected original without changing it. A recruiter assessment binds to application context and to a CV/version when provided; no-CV eligibility remains open. Candidate self-assessment binds to the candidate's own CV/version and an owned or explicitly authorized JD/version without requiring an Application. Supported assessments retain scoring configuration/engine version and immutable inputs. A challenge targets a specific assessment version; corrected results link to prior versions. Comparison/ranking remains open under PO-PACK-03.

## Domain terms that must stay distinct

- `ACCEPTED` is the candidate's offer response; `HIRED` is downstream and not an application status by default.
- A saved draft is pre-submission and not a submitted application state.
- Application-based access differs from candidate sharing grants; general-purpose sharing is deferred.
- Missing project data is unknown/incomplete, not proof of absent experience.

This model is conceptual only. Its relationship cardinalities and physical persistence choices remain subject to HF-DB-002 v1.5 and the unresolved decisions listed above; D05 is a proposal and D06 is not approved as an ERD.
- A project may have multiple evidence sources; a single evidence FK is insufficient as the complete conceptual relationship.

See [D06 proposed database relationship map](diagrams/rendered/D06-proposed-database-erd.svg) for the complete current table inventory, principal paths and unresolved structures. It is not an authoritative ERD.
