# HireFit local prototype

This evolutionary prototype demonstrates a local application-to-assessment flow using fictional data. It uses Laravel 12, React, TypeScript and PostgreSQL. The scoring configuration is provisional and requires calibration and review before any real use.

## Start

Install Docker Desktop with the Compose plugin. From the repository root run

```powershell
docker compose -f prototype/compose.yaml up --build -d
docker compose -f prototype/compose.yaml ps
```

Open [the workspace](http://localhost:15173). The API health endpoint is at [localhost:18080/api/v1/health](http://localhost:18080/api/v1/health). The first build downloads images and dependencies. Ports bind to the local machine only. Set `HIREFIT_WEB_PORT` and `HIREFIT_API_PORT` in your shell to override occupied ports.

## Demonstrate the flow

1. Select Alex to inspect an existing fictional application.
2. Select Riley and run an assessment. Expand evidence details to inspect the calculation inputs.
3. Select Sam, submit without a CV and return as Riley. Assessment is unavailable until Sam attaches a validated synthetic CV.
4. Run the assessment, attach another synthetic CV as Sam and run it again as Riley. Select earlier assessments to inspect their pinned CV record.
5. Final rejection or candidate withdrawal removes the application from ordinary recruiter access. Candidate summaries remain available.
6. Jordan belongs to another organisation and cannot access Northstar applications.

The identity selector uses public demonstration tokens. It is intended for local simulation only. Never expose this environment to a network or use real candidate data. The attachment action creates a fixed synthetic record and performs no file upload or malware scanning.

## Verify

```powershell
docker compose -f prototype/compose.yaml --profile test run --build --rm tests
docker compose -f prototype/compose.yaml build web
```

Frontend helper tests can run with Node 24 or later

```powershell
npm ci --prefix prototype/web
npm test --prefix prototype/web
```

The test database is separate and temporary. The backend tests exercise PostgreSQL constraints, authorisation, lifecycle and scoring. The web image runs TypeScript checks and the production build.

Stop the services with

```powershell
docker compose -f prototype/compose.yaml down
```

The local database volume persists across restarts. To start a fresh demo, explicitly remove the project volume with `docker compose -f prototype/compose.yaml down --volumes`. This deletes the prototype database.

## Design boundaries

The prototype uses a small independent schema and immutable assessment snapshots. It does not implement or approve the 46-table working physical schema. The calculation follows [the working reference](../docs/MATCH-SCORING-CALIBRATION-AND-VALIDATION.md#2-calculation-reference). Requirement evidence is preclassified in fixtures. No automated CV extraction, similarity inference, external AI, ranking or hiring decisions are performed. Project counts use explicit fixture identities and retain source references. Duration counts the union of inclusive calendar days.

The API is versioned under `/api/v1`. The workspace endpoint scopes applications to the current candidate or recruiter organisation. Recruiter access ends after rejection or withdrawal. Submission permits an absent CV, while assessment requires a validated version and stores a snapshot of the selected inputs. The demo permits repeated assessments and synthetic CV replacement while an application is active.

The calculator keeps full precision until display, reports coverage separately and leaves overall results incomplete when any weighted category lacks an assessable requirement. Missing evidence does not establish inability. Project counts and overlapping dates have separate tested helpers. Project identity and evidence classifications require human review.

## MVP path

Retain the modular API, calculation tests, version provenance and interface components as candidates for reuse. Before promoting them, reconcile the schema slice with the approved physical design, replace demo authentication with reviewed identity and permission controls, implement secure file processing and retention, and complete independent QA, Security/Privacy, technical and operations reviews. Resolve outstanding product decisions and calibrate the scoring rules on authorised representative evidence. Deployment, recovery, monitoring and CI gates require separate approval.
