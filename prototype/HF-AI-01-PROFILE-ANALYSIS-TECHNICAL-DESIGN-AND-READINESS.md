# HF-AI-01 Candidate profile analysis

## Status

The dashboard and My Profile entry points and availability screen are implemented. Analysis is unavailable. Inspection of the prototype application and configuration found no approved AI provider, model or safe provider adapter. No profile data is sent to an external service. No synthetic recommendations are presented as AI results.

## Current source coverage

The private candidate profile store contains personal details, summary, experience with responsibilities, education, skills and projects. The CV library holds version metadata and a current selection. Career preferences and online professional links have no approved editable representation in this prototype. Treat these as unsupported sections, without inferring missing experience. Do not read quarantined CV bytes. CV comparison requires an approved validated evidence source and explicit authorization.

Profile updates produce a new revision. The prototype store is scoped to demo actors and uses encrypted local storage. The demo tokens do not establish production session security. The separate account login does not currently authorize these profile endpoints.

## Current API

| Endpoint | Behaviour |
| --- | --- |
| GET `/api/v1/candidate-profile-analysis` | Candidate only. Returns availability, last analysis date or null, and reason. |
| POST `/api/v1/candidate-profile-analysis` | Candidate only. Returns 503 while no approved provider exists. Does not accept profile content or modify the profile. |

The routes have rate limits and no-store responses. The unavailable attempt logs a generic event without profile text. Production requires account-scoped rate limits and a reviewed audit policy.

## Proposed service contract

After authorization, the server loads the authenticated candidate's saved profile and revision. It selects only fields necessary for the requested analysis, removing contact details, identifiers and sensitive personal information. Treat all profile text as untrusted data. Never send files, raw CV text or profile information to an external provider before provider, purpose, retention, training use and transfer controls are approved.

Validate a structured response against a strict schema. Each recommendation needs an ID, supported section, priority, explanation, actionable suggestion, source field references and completion state. Any example wording must be grounded in the supplied source text. Reject unknown source references, invented facts, discriminatory inferences and malformed output. Use placeholders or questions for missing facts. Return a safe failure without changing the profile.

The response should include overall feedback, strengths, weaknesses and ordered priorities, with section-specific explanations. Distinguish missing, incomplete and present-but-improvable information. Omit a numeric quality score until its purpose and methodology are approved. Keep job-fit scores separate.

The candidate must explicitly review and accept any wording in the existing profile editor before saving. Dismissal and addressed status apply to recommendations only. Profile edits invalidate the freshness of prior results. Preserve immutable historical analysis results and record the profile revision, timestamp, service version, status and minimal source references. Never expose results to recruiters.

## Persistence and approval proposal

Assess whether existing approved processing and audit structures can represent private analysis results and recommendation states. If they cannot, propose a separately reviewed analysis record and recommendation relationship with candidate ownership, revision reference, service version, timestamps and retention controls. Do not store raw prompts or full duplicate profiles. Review concurrent analysis, idempotency, deletion, access enforcement and retention. No database changes or migrations are authorized by this proposal.

## Verification and dependencies

The current UI supports opening each existing profile section for manual editing and checking availability. Backend tests for candidate access, recruiter denial and unavailable service are prepared in `backend/tests/Feature/CandidateProfileAnalysisTest.php`. They require an authorized isolated environment. Browser end-to-end acceptance and provider response tests remain pending.

Product Owner must approve provider and scope. Security/Privacy must review data handling and output safety. Technical Lead and Database Architect must review persistence and integration. QA must verify ownership, stale revisions, failure handling, explicit acceptance, all supported sections and cross-session history. No formal approval is recorded.
