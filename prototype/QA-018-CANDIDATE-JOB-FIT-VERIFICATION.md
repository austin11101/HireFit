# QA-018 Candidate job-fit verification

## Status

Prototype workflow implemented. Browser simulation and frontend unit tests passed. Backend integration and independent security acceptance remain pending. This is not production approval.

## Workflow and scope

- Candidate Job Fit supports selecting an owned validated CV, creating and reviewing a candidate-owned job description, mapping CV evidence to requirements, running an assessment, and reopening a saved result.
- The backend checks the demo actor, role, CV ownership and validation, and resolves the description and report within the actor's private store. Unknown evidence keys are rejected.
- Reports retain the input mapping, references, version identifiers, timestamp, methodology version and calculated result. Reassessment creates a new record. No application or recruiter disclosure is created by this workflow.
- The private store uses encrypted files with locking and a persistent prototype volume. The demo identity mechanism uses shared tokens and does not establish production authentication.
- Published vacancies do not by themselves establish job-description access. Vacancy-based assessment and sharing grants remain unavailable in this path.

## Evidence and limitations

| Check | Result | Evidence |
| --- | --- | --- |
| Browser CV and owned description selection, evidence mapping and report | Passed in synthetic simulation | `web/screen-test/mockApi.ts`, `web/src/CandidateJobFit.tsx` |
| Weighted score | Passed in simulation | Full/partial/full/full/not-evidenced gives 77.5 using 30/25/15/20/10 weights |
| Historical report retrieval | Passed in simulation | Reopened a different saved report with its original version and result |
| Incomplete category coverage | Passed in simulation | Overall shown as unavailable when a category has no assessed evidence |
| Frontend automated tests | Passed | `npm test`, 19 tests |
| TypeScript | Passed | `npm run build` completed type checking before bundling failed |
| Production bundle | Blocked | Windows Application Control blocked the Rollup native module |
| Backend ownership, replay, immutability and score reproduction | Tests prepared, not executed | `backend/tests/Feature/CandidateAssessmentTest.php`, `backend/tests/Unit/CandidateJobFitPreviewTest.php` |
| Live backend persistence and security | Pending | Requires separately authorised isolated test environment and independent review |

The browser harness uses synthetic responses and session storage. It does not prove live backend persistence or authorization. Evidence associations are candidate-selected from recorded CV references. Their semantic relevance is not independently verified. Missing references do not prove absent capability.

## Remaining acceptance work

1. Run the backend tests only against an explicitly authorized disposable in-memory test database. The new feature test refuses other database configurations. Review the full test bootstrap and test scope before execution.
2. Verify the complete browser journey against the real backend with synthetic data, including cross-owner requests, unvalidated CVs, reassessment, profile changes and report retrieval after restart.
3. Have QA independently reproduce results and Security/Privacy review authorization, shared demo identity limitations, storage and evidence association controls.
4. Resolve the approved authentication integration and any required trusted job-description sharing design before production acceptance.

No schema changes, database execution, migrations, Git staging or commits were performed for QA-018. Acceptance remains open.
