# HireFit Prototype Build Readiness Assessment

**Assessment date** — 17 December 2026  
**Status** — Proposed readiness assessment for review  
**Recommendation** — Ready for a bounded synthetic-data prototype design and build once its scope is agreed. The full Phase 1 foundation and production implementation are not yet demonstrated or approved.

## 1. Scope and evidence

The roadmap defines Phase 1 as Platform Foundation (§8), with Sprints 1–4 covering repository/infrastructure, backend, frontend and platform services. Matching is scheduled in Phase 4 (§11). For this assessment, a prototype means a small local demonstration of the foundation and the scoring calculation using fictional data. This is a proposed scope assumption for review. A full Phase 1 milestone requires the roadmap's CI, deployment preparation and operational foundation deliverables.

The repository contains documentation and diagrams. Root inspection found no `composer.json`, `package.json`, lockfiles, Laravel application, container configuration or CI build. The current shell exposes Node.js, npm, Docker and Git commands. PHP, Composer and PostgreSQL client commands were not found on PATH. Command discovery does not establish that Docker or a database service is running.

The controlling requirements are HF-SRS-001 v2.1 and HF-US-001 v2.2. HF-DB-002 v1.5 is a 46-table working inventory. HF-API-001 v2.3 and HF-ARCH-001 v2.3 are working designs. Phase 7B Technical Lead follow-up approval applies to its recorded scope. Phase 9A's recommendation remains Not Approved. Later amendments and independent reviews remain outstanding.

## 2. Readiness by area

| Area | Readiness | Evidence and next action |
|---|---|---|
| Product requirements | Ready for scoped work | SRS and User Stories provide approved core workflows. Keep open comparison/ranking and organisation onboarding policies out of the demonstration. |
| Architecture | Ready for local foundation proposal | Modular monolith, React route shells, API and worker boundaries are documented in HF-ARCH-001 and D01–D04. Confirm local runtime versions and ownership when setting up the build. |
| Repository and environment | Setup required | No application manifests or runnable services found. Establish Laravel/PHP tooling, Node dependency locks, Docker service configuration, environment examples and setup instructions. Verify Docker engine availability. |
| Database | Design available, execution pending | HF-DB-002 §5 lists 46 tables. For a prototype, map only the chosen slice after reviewing keys and ownership. Physical enforcement, project-evidence association and draft persistence remain open. No 47th table is approved. |
| Scoring | Ready for synthetic calculation demonstration | The [calculation reference](MATCH-SCORING-CALIBRATION-AND-VALIDATION.md#2-calculation-reference) specifies working weights, coverage and gap handling. CAL-01–10 provide expected results. Production weights and thresholds require calibration and review. |
| API | Contract details needed | HF-API-001 describes workflows. Define the small prototype request/response and error contract, version context and authorization before connecting screens. Full contract review remains open under HF9A-16. |
| Security and privacy | Restricted scope only | HF9A-15/18/19 require independent evidence for isolation, retention and file security. Use fictional data, local access and no external processing. Any protected workflow needs server-side authorization and negative access checks. |
| Quality | Cases prepared, execution pending | CAL/EVD cases specify expected results. Establish automated backend/frontend checks and CI. No executed application tests or QA acceptance exist in this assessment. |
| Operations | Local setup pending | HF9A-20/23 leave durable job handling, deployment targets and operational evidence open. Use a documented local approach for the demo; production recovery and deployment need separate evidence. |

## 3. Proposed first build slice

1. Establish a local Laravel API, React/TypeScript client and PostgreSQL service with reproducible dependency versions, environment examples and no committed secrets. Provide health endpoints, API versioning, structured errors and a documented startup path.
2. Build a small synthetic fixture set of job requirements and candidate evidence. Include direct, related, not evidenced and not assessable examples. Use the existing five scoring categories and versioned working configuration.
3. Implement a deterministic calculation module and show category scores, overall score when complete, coverage, mandatory gaps and evidence references. Keep the two audiences' access boundaries distinct. Use an explicitly labelled demonstration interface if full identity workflows are outside this slice.
4. Demonstrate the CV-optional submission rule in fixtures. Assessment starts only after a supplied, validated CV is associated and the exact version is pinned. Preserve prior results when a later CV version is selected.
5. Add automated checks for the calculation cases, API validation, access boundaries and frontend states. Configure CI to run the agreed checks and document how to reproduce them.

This slice is a recommendation. It does not settle production access policies, schema mechanisms or deployment choices. Use synthetic fixtures and avoid external AI, real CV uploads and public deployment during this slice. A real upload workflow needs the scanning and storage controls documented in CV Processing Design and separate review.

## 4. Acceptance evidence

| Check | Expected evidence |
|---|---|
| Foundation | A fresh local setup starts the API, web client and PostgreSQL. Health checks report service status. The setup guide identifies required environment variables. |
| Calculation | CAL-01 yields 80 score and 83.33% coverage. CAL-04 yields 82 overall. CAL-06 yields 66.67% direct project coverage. CAL-05 and CAL-10 show incomplete/undefined results as specified. |
| Evidence | A duplicate project counts once. Related projects remain separate. Missing evidence and unassessable requirements are explained. Mandatory gaps remain visible. |
| Access and versions | Cross-organisation access is denied for protected endpoints. No-CV submission is allowed when otherwise eligible, assessment is blocked until validation, and later uploads leave prior results unchanged. |
| Quality | Backend and frontend checks run locally and in CI. Record actual results and failures. No secrets or personal CV data appear in logs or fixtures. |

## 5. Decisions and dependencies

| Decision or evidence | Owner | Effect |
|---|---|---|
| Confirm prototype slice and whether full Phase 1 M1 is expected | Product Owner | Determines scope and acceptance. Independent foundation planning can continue. |
| Select local runtime versions, data slice, API contract and constraint strategy | Technical Lead | Required for the affected build tasks. The 46-table design and conditional relationships remain under review. |
| Candidate comparison/ranking and permission policy, PO-PACK-03 | Product Owner | Exclude comparison/ranking from this demo. Full release scope remains open. |
| Organisation creation, invitation and initial roles, PO-PACK-06/07/08; discovery visibility, PO-PACK-09 | Product Owner | Use preconfigured synthetic memberships for the demo. Resolve before implementing affected user workflows. |
| Tenant isolation, access revocation, data lifecycle and file/provider security | Security/Privacy and Technical Lead | Review before handling real candidate data or exposing services. QA supplies negative-path evidence. |
| Scoring calibration and fairness evidence | Product Owner, Technical Lead, QA and Security/Privacy | Synthetic calculations verify arithmetic only. Broader representative review is needed before production weight approval. |
| Hosting, recovery, service levels and operations ownership | Product and Platform Operations | Required for deployment readiness. HF9A-23 records outstanding evidence. |

## 6. Readiness conclusion

The documentation supports planning and a limited local prototype. The full Phase 1 milestone remains unverified because runnable application infrastructure and CI evidence are absent. The proposed slice can proceed independently of unresolved release policies once its scope and build choices are agreed. Formal design approval, security review, QA acceptance and production authorization remain outstanding.

## References

- [Roadmap §8 and §11](Product%20Roadmap%2C%20Development%20Phases%20and%20Sprint%20Plan.md)
- [Requirements register](REQUIREMENTS-REGISTER.md)
- [Physical working schema](HF-DB-002%20%E2%80%94%20Physical%20PostgreSQL%20Database%20Schema%20v1.5.md)
- [Phase 9A findings](system-design/PHASE-9A-TECHNICAL-DESIGN-FINDINGS-REGISTER.md)
- [Phase 9A review](system-design/PHASE-9A-TECHNICAL-DESIGN-REVIEW-REPORT.md)
- [Calculation and validation pack](MATCH-SCORING-CALIBRATION-AND-VALIDATION.md)
