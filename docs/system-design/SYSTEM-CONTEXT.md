# HireFit System Context

**Status:** Conceptual system context proposal · **Version:** 1.0

## Scope and responsibilities

HireFit supports candidate profile/CV management, organisation-scoped vacancy and application workflows, evidence-based explainable assessment, and controlled candidate/recruiter experiences. Recruiters act through an organisation membership; membership is not vacancy assignment. Candidate visibility and access to submitted application material are separate authorization questions. Platform administrators handle approved support/operations duties, not unrestricted routine access.

## Actors and external systems

- **Candidate/jobseeker:** manages profile/CVs/projects, discovers vacancies, creates private drafts, submits applications, views own assessment summary and challenges/corrects results.
- **Recruiter:** acts for an organisation to author vacancies, review authorized applicants, assess and progress applications.
- **Organisation administrator:** manages organisation membership/permissions and authorized organisation workflows.
- **Platform support/administrator:** time-limited, approved and audited support access; precise privileges remain under S/P review.
- **Email/notification provider:** delivers verification, workflow and expiry notices; provider and payload are not selected.
- **Object/file storage:** stores private CV and supporting document objects; provider and access-control implementation are not selected.
- **CV/JD parsing and AI services:** may provide extraction or assistance; external processing, data scope and vendors require explicit privacy/security review. No external AI provider is assumed.
- **Monitoring/operations services:** receive minimized operational telemetry and audit signals; service selection and retention remain open.

## Context diagram

```mermaid
flowchart LR
  C[Candidate / Jobseeker]
  R[Recruiter]
  OA[Organisation administrator]
  SA[Platform support / administrator]
  subgraph TB1[User trust boundary: browser and public network]
    WEB[HireFit web client]
  end
  subgraph TB2[HireFit controlled application boundary]
    API[HireFit platform: authenticated API, workflows, authorization, assessment]
    DB[(PostgreSQL data store)]
    OBJ[(Private document storage)]
    JOB[Background processing]
    OBS[Audit, logs and monitoring]
  end
  subgraph TB3[External provider boundaries: not selected]
    MSG[Email / notification provider]
    PARSE[CV / JD parsing or AI provider]
  end
  C -->|profile, CV, draft, application, own result/challenge| WEB
  R -->|vacancy, authorized application review| WEB
  OA -->|membership and organisation permissions| WEB
  SA -->|approved support operations| WEB
  WEB -->|HTTPS, session/token; authorization on server| API
  API --> DB
  API -->|authorized upload/download intents| OBJ
  API --> JOB
  JOB -->|recheck access before processing| DB
  JOB --> OBJ
  API --> OBS
  JOB --> OBS
  JOB -.->|minimized approved payload only| MSG
  JOB -.->|only after vendor/security/privacy approval| PARSE
```

## Trust boundaries and principal interactions

1. Browser-to-API is untrusted; the server authenticates and authorizes every operation. Client-supplied tenant IDs or role claims are not authoritative.
2. Candidate-owned and organisation-owned data are distinct scopes. Organization membership grants organization-level permissions under approved rules; it does not itself settle candidate visibility or every application read.
3. PostgreSQL and object storage are separate data boundaries. Persisted object identifiers and short-lived access must not bypass current authorization; exact design requires TL/S/P approval.
4. Background jobs are principals: they must revalidate lifecycle, ownership, authorization and purpose at execution time.
5. External notification/parsing/AI vendors are separate trust boundaries. Data disclosure is not authorized by the conceptual diagram; assess minimization, retention, location and contracts first.
6. Support access is exceptional, purpose-bound, time-limited and auditable; exact policy remains open.

## Requirements versus proposals

The actor roles, organisation membership model, private drafts, application lifecycle, candidate-owned assessment summary/challenge and no-fabrication evidence rules are approved business requirements. The web-client/API/process/store arrangement is a conceptual proposal. Provider, cloud, network topology and trust controls remain unselected.
