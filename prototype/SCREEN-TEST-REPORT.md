# Screen test report

Browser smoke test against the React application using an in-memory synthetic API. No application database or live authentication was accessed. The temporary server was stopped after testing.

## Results

| Screen | Result |
|---|---|
| Public landing | Rendered, candidate and recruiter entry controls visible |
| Registration, sign-in, recovery and reset | Forms rendered and navigation exercised. Live submission and email delivery unverified |
| Candidate dashboard | Rendered with synthetic application and CV counts |
| Candidate profile | Discovery preference displayed. Structured profile editing unavailable |
| CV library | Version list and attachment controls rendered. Real upload and scanning unavailable |
| Job search | Search, category and published detail controls rendered |
| Candidate applications | Synthetic submission without CV succeeded; awaiting CV and ineligible assessment displayed |
| Candidate activity | Empty state rendered |
| Recruiter dashboard | Rendered counts and navigation |
| Organisation and team | Directory and editing controls rendered. Invitations unavailable |
| Vacancies | List, creation, add requirement and version history rendered |
| Recruiter applications | Inbox filters, review details and evidence rendered. Synthetic assessment and audit history exercised |
| Discovery | Unavailable message displayed as intended |
| Assessments | Empty state rendered, then assessment result exercised through application review |
| Interviews | Integration pending notice rendered |
| Reports | Descriptive report rendered |
| Activity, reconsiderations and settings | Navigation and empty or unavailable states rendered |

## Findings

The narrow viewport initially clipped the portal horizontally. Grid sizing was corrected in `web/src/style.css` and the dashboard and recruiter inbox were visually rechecked. Navigation can scroll horizontally on narrow screens and tables may scroll within their containers.

These checks establish screen rendering and selected interactions with mocked responses. They do not establish backend authorization, persistence, real email, file processing, production readiness or comprehensive accessibility compliance. Live integration requires an independently authorised isolated environment.

## Repeat locally

From `prototype/web`, with dependencies installed, run

```powershell
node screen-test/server.mjs
```

Open http://127.0.0.1:15174. The harness binds to loopback and uses synthetic in-memory responses only. Refreshing resets the data. Stop it with Ctrl+C. The harness is separate from the application and never forwards API calls.

Offline checks passed 13 frontend tests, TypeScript and `git diff --check`.
