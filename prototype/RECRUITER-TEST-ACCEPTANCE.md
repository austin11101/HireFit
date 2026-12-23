# Recruiter test and acceptance report

## Executed checks

| Check | Result | Scope |
|---|---|---|
| `docker compose -f prototype/compose.yaml --profile test run --build --rm tests` | Pass, 24 tests / 167 assertions | Isolated PostgreSQL; existing scoring and workflow tests plus disclosure, permission revocation, reporting and version isolation |
| `npm test --prefix prototype/web` | Pass, 6 tests | Score formatting, filters, date boundaries and dashboard counts |
| `npm exec --prefix prototype/web -- tsc --noEmit -p prototype/web/tsconfig.json` | Pass | TypeScript |
| `docker compose -f prototype/compose.yaml build web` | Pass | Production frontend build |
| `git diff --check` | Pass | Tracked diff whitespace, with Windows line-ending warnings |

Host `npm run build` was blocked by Windows Application Control when loading the native Rollup binary. The Docker build succeeded. No lint script is configured in the frontend package.

An intermediate run failed one assertion because the terminal-withdrawal test omitted the newly required confirmation. The test now supplies confirmation and checks missing confirmation separately. The final suite passed.

## Acceptance boundaries

Automated tests exercise synthetic identities and selected API paths. They cover vacancy lifecycle, independent shortlisting, valid and invalid transitions, offers, expiry, cancellation, reconsideration, CV gating and version pinning, tenant isolation, revoked review capability, notification access and structural disclosure filtering.

The independent technical review was static. Browser-level accessibility, responsive device testing, real identity/session revocation, secure document URLs, external delivery, retention and legal review remain unverified. Real membership suspension cannot be tested until its approved lifecycle exists. No formal QA acceptance or production approval is recorded.

## Remaining acceptance work

Run browser tests for keyboard navigation, error recovery, empty states and responsive layouts. Test concurrent transitions, permission changes and historical snapshots under load. Security/Privacy must verify source-level evidence disclosure and retention; Platform Operations must verify expiry scheduling, monitoring and recovery. Product Owner decisions remain as documented in the decision briefs.
