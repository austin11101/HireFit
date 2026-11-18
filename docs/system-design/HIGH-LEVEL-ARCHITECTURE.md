# HireFit High-Level Architecture

**Status:** Proposed MVP architecture for review · **Version:** 1.0

## Recommendation

Begin with a **modular monolith**: one backend deployment, a separately built web frontend, PostgreSQL, private object storage, and a worker process using a durable queue. Organize backend modules around domain boundaries and expose a versioned REST API. This reduces operational overhead while keeping seams for later extraction. Separate deployables are not required by current approved requirements and should be justified by scaling, isolation or team needs.

Laravel 13, React 19/TypeScript, PostgreSQL 18, Sanctum and versioned REST are named in the SRS as planned technology. Repository inspection found no application source, manifests or lockfiles. Confirm supported versions, hosting and auth topology with Technical Lead before treating them as selected implementation choices.

## Component boundaries

| Component/module | Responsibility | Boundary / caution |
|---|---|---|
| Web client | One frontend application containing candidate and recruiter/admin route shells | Distinct navigation and screens; no authority for tenant, access, assessment or lifecycle decisions |
| API/authentication | Versioned endpoints, identity/session, validation, authorization, rate limits | Server rechecks role, organization membership, ownership and application state |
| Candidate/profile | Profile, CV versions, skills, qualifications, experience, projects/evidence | Preserve provenance and candidate/CV-version ownership |
| Organisation/vacancy/JD | Organisations, memberships, permissions, vacancies and JD versions | No vacancy-assignment feature; shared JD needs explicit authorization |
| Application lifecycle | Private drafts, submission snapshots, transitions, offer deadline and expiry, reconsideration | Draft separate from submitted state; transitions only on approved edges |
| Assessment/matching | Requirements, scoring configuration, evidence evaluation, explanation and versioned result | Human decision support; missing evidence is not proof of absence; reproducible inputs |
| Challenge/correction | Candidate challenge, authorized review, auditable resolution and linked new assessment version | Candidate-safe projection separated from confidential reviewer material |
| File service | Upload intent, validation, private object access, download authorization | No public object paths; provider, scanning and retention remain open |
| Notification | Email/in-app dispatch and expiry reminders | Minimize payload; queue work rechecks access and state |
| Persistence | PostgreSQL transactions/constraints and object metadata | Current 46-table list is reference; no physical design finality |
| Worker | CV/JD extraction, assessment jobs, expiry and notification processing | Durable, idempotent jobs; reauthorize before reads/writes |
| Audit/operations | Security-relevant events, logs, metrics, alerts and recovery | Do not place CV text, secrets or sensitive assessment data in routine logs |

## Architecture diagram

```mermaid
flowchart TB
  subgraph Client[Single frontend application — client boundary]
    CUI[Candidate route shell]
    RUI[Recruiter / organisation admin route shell]
  end
  subgraph App[HireFit application boundary — proposed modular monolith]
    EDGE[HTTPS / web delivery]
    API[Versioned REST API + authentication]
    AUTH[Authorization and tenant context]
    PROF[Candidate profile and CV module]
    ORG[Organisation, vacancy and JD module]
    APP[Application lifecycle and drafts]
    MATCH[Matching, scoring and explanations]
    CHAL[Assessment challenge and versioning]
    FILE[Private file access service]
    NOTIFY[Notification module]
    AUDIT[Audit, logs, metrics]
  end
  subgraph Worker[Separate worker deployment — same backend artifact]
    WORKER[Asynchronous worker]
  end
  subgraph Data[Persistence boundary]
    PG[(PostgreSQL)]
    STORE[(Private object storage)]
    QUEUE[(Managed durable queue)]
  end
  subgraph Vendors[External providers — pending approval]
    EMAIL[Email provider]
    EXTRACT[CV/JD extraction or AI provider]
  end
  CUI --> EDGE
  RUI --> EDGE
  EDGE --> API --> AUTH
  AUTH --> PROF
  AUTH --> ORG
  AUTH --> APP
  APP --> MATCH
  AUTH --> CHAL
  PROF --> FILE
  FILE --> STORE
  PROF --> PG
  ORG --> PG
  APP --> PG
  MATCH --> PG
  CHAL --> PG
  PROF --> QUEUE
  ORG --> QUEUE
  APP --> QUEUE
  API --> QUEUE
  QUEUE --> WORKER
  WORKER --> PG
  WORKER --> STORE
  WORKER --> NOTIFY --> EMAIL
  WORKER -.->|only after security/privacy approval| EXTRACT
  API --> AUDIT
  QUEUE --> AUDIT
```

## Cross-cutting design rules

- Enforce authorization at service boundaries and recheck it for file downloads, queues and replayed idempotent requests.
- Use tenant context as a filter, never a substitute for ownership/permission checks. RLS strategy remains pending review.
- Submission records immutable input identity/version and the exact vacancy/JD version used for evaluation.
- Treat assessment output as versioned evidence with explanation and challenge lineage; do not silently overwrite completed results.
- Keep raw documents in private object storage and relational metadata/ownership in PostgreSQL; exact lifecycle and provider remain design decisions.
- Avoid direct vendor access to unminimized candidate data. External parsing/AI requires review and explicit data-flow approval.

## Confirmed requirements vs proposal

Confirmed: the business capabilities and privacy/lifecycle rules in [requirements register](../REQUIREMENTS-REGISTER.md). Proposed: one frontend with two route shells, modular monolith, separate worker deployment, managed durable queue, provider categories and storage split. API/runtime producer and worker consumer use a secure connection to the managed queue boundary. Neither this diagram nor the existing architecture diagrams approve deployable topology, vendors, RLS or physical schema.
