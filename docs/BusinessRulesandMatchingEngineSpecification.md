# HireFit
## Business Rules and Matching Engine Specification

| Document Information | Details |
|---|---|
| Project | HireFit |
| Document ID | HF-BR-001 |
| Version | 2.1 |
| Status | Reconciliation Working Draft — Derived from approved SRS/User Stories; Product Owner decisions pending |
| Product | AI-Powered CV, Job and Candidate Matching Platform |
| Primary Modules | Candidate Matching Engine, Vacancy Management, Applicant Assessment |
| Primary Users | Job Seekers, Recruiters and Employers |
| Regulatory Context | South Africa — POPIA and applicable employment legislation |

---

# 1. Introduction

## 1.1 Purpose

This document defines the business rules governing how HireFit processes CVs, interprets job descriptions and vacancy requirements, evaluates candidate suitability, calculates compatibility scores, manages candidate applications and generates evidence-based recommendations.

It establishes a consistent, explainable and testable assessment methodology that can be implemented independently of the selected AI provider.

The specification covers two primary assessment workflows:

1. **Job seeker assessment:** A candidate evaluates how closely their CV and documented experience align with a particular job opportunity.
2. **Recruiter assessment:** An employer evaluates how closely applicants' documented qualifications, skills, experience and projects align with a particular vacancy.

Both workflows must use consistent underlying matching principles. The presentation, permissions and actions available to each user may differ.

## 1.2 Core Business Principle

HireFit must evaluate evidence against the requirements of a specific job opportunity.

It must not simply count matching keywords or treat an AI-generated score as a definitive measure of professional ability.

The matching engine must consider:

- Skills and technical competencies.
- Related and transferable skills.
- Relevant professional experience.
- Education and qualifications.
- Advertised job responsibilities.
- Mandatory and preferred requirements.
- Directly relevant and transferable project experience.
- Project complexity, volume and candidate contribution.
- The quality and reliability of supporting evidence.

Every assessment must be explainable and traceable to the information used.

## 1.3 Dual-Sided Product Principle

HireFit must provide meaningful functionality to both job seekers and recruiters within the MVP.

Job seekers must be able to manage their professional information, assess opportunities, understand their strengths and gaps, and decide when to share their information with employers.

Recruiters must be able to create vacancies, receive candidate applications, evaluate applicants against vacancy requirements, review evidence, shortlist candidates and manage basic application statuses.

Recruiters must not automatically receive unrestricted access to every candidate's private CV or profile.

Candidate information must only be disclosed to a recruiter where an appropriate application, sharing authorisation or other lawful basis exists.

## 1.4 Assessment Limitations

HireFit provides decision-support information.

An assessment score is not:

- A probability of being hired.
- A prediction of interview success.
- A guarantee of employment.
- A definitive measurement of professional ability.
- An automated hiring decision.
- A substitute for human evaluation.

Recruiters remain responsible for making hiring decisions.

---

# 2. Core Business Entities

| Entity | Description |
|---|---|
| User | An authenticated HireFit account holder |
| Candidate Profile | Structured professional information belonging to a job seeker |
| CV Document | Original uploaded candidate document |
| CV Profile | Extracted and user-reviewed CV information |
| Organisation | Employer or recruitment organisation using HireFit |
| Organisation Membership | A user's authorised relationship with an organisation |
| Recruiter Profile | Recruiter-specific information and permissions |
| Job Description | Employment opportunity being evaluated |
| Vacancy | A job opportunity created and managed by an employer |
| Job Requirement | An individual requirement extracted from or defined for a vacancy |
| Application | A candidate's formal submission to a vacancy |
| Candidate Submission | Candidate information shared for a specific recruitment purpose |
| Assessment | A specific evaluation between a CV version and job description version |
| Match Result | Evaluation of an individual requirement |
| Assessment Score | Calculated compatibility score |
| Recommendation | Suggested candidate or recruiter improvement |
| Shortlist | A recruiter-managed collection or status of applicants under consideration |
| Scoring Configuration | Versioned assessment weights and calculation rules |
| Audit Event | A record of a security-sensitive or business-significant action |

---

# 3. CV Processing Business Rules

## 3.1 Document Upload

**BR-001 — Supported document formats**

HireFit shall initially support:

- PDF.
- DOCX.

Additional formats may be considered in later releases.

**BR-002 — Document validation**

Uploaded documents must be validated before processing.

Validation must include:

- File extension.
- Actual file content and detected MIME type.
- File size.
- File readability.
- Security scanning where supported.

**BR-003 — Secure document storage**

CV documents must be stored privately and must not be accessible through public file URLs.

**BR-004 — Document ownership**

Job seekers may only view, update, download or delete CV documents belonging to their accounts, subject to applicable retention, application and legal requirements.

Recruiters may only access candidate documents that have been made available to them through an authorised application or other approved sharing mechanism.

## 3.2 CV Information Extraction

**BR-005 — Structured information extraction**

The system must extract relevant information into structured fields.

The extracted information should include:

1. Personal and professional profile information.
2. Employment history.
3. Job titles.
4. Employment dates.
5. Responsibilities.
6. Achievements.
7. Technical skills.
8. Professional skills.
9. Education.
10. Qualifications.
11. Certifications.
12. Projects and relevant experience.

**BR-006 — Evidence preservation**

Extracted information must retain references to its original CV source wherever possible.

For example:

- Source document identifier.
- Page number.
- Extracted text segment.
- Relevant section.
- Extraction confidence.

**BR-007 — No unsupported information**

The system must not invent employment history, qualifications, certifications, skills or achievements.

**BR-008 — User verification**

Job seekers must be able to inspect and correct extracted information before it is used in an assessment or shared with a recruiter.

**BR-009 — Extraction confidence**

The system should distinguish between information extracted with high confidence and information requiring user verification.

---

# 4. Job Description and Vacancy Processing Rules

## 4.1 Job Requirement Extraction

**BR-010 — Job information extraction**

The system must identify available information including:

- Job title.
- Employer name.
- Job location.
- Employment type.
- Job responsibilities.
- Required skills.
- Preferred skills.
- Required experience.
- Required qualifications.
- Additional requirements.

**BR-011 — Requirement categorisation**

Every extracted requirement must be assigned an appropriate category.

| Category | Description |
|---|---|
| Technical skill | Programming languages, frameworks, tools and platforms |
| Professional skill | Communication, teamwork, leadership and problem-solving |
| Work experience | Years, industries and relevant employment experience |
| Education | Academic qualifications and study requirements |
| Certification | Professional certifications and licences |
| Responsibility | Duties and expected job activities |
| Project experience | Required project types, volume and delivery activities |
| Additional | Other explicitly relevant job-specific requirements |

**BR-012 — Requirement importance**

Every extracted requirement must be classified as:

- Mandatory.
- Preferred.
- Optional or informational, where appropriate.

The system must not automatically assume that every item mentioned in a job advertisement is mandatory.

**BR-013 — Requirement verification**

Recruiters must be able to review, edit and confirm extracted requirements before publishing a vacancy or using its requirements for applicant assessment.

Job seekers must be able to review and correct extracted requirements when submitting an external job description for personal assessment.

**BR-014 — Original description preservation**

The original job description must remain available for reference.

## 4.2 Vacancy Creation and Management

**BR-071 — Vacancy ownership**

Every vacancy created by a recruiter must belong to an organisation or an explicitly supported individual employer account.

A vacancy must not be accessible for modification by users who do not have the appropriate ownership or organisation permissions.

**BR-072 — Vacancy requirement confirmation**

A recruiter must review and confirm the extracted vacancy requirements before the vacancy becomes available for applications or applicant assessment.

**BR-073 — Vacancy status**

A vacancy must have a controlled lifecycle.

Initial statuses should include:

- Draft.
- Published.
- Paused.
- Closed.
- Archived.

Only authorised recruiters may change vacancy status.

**BR-074 — Published vacancy information**

A published vacancy must contain sufficient information for a candidate to understand the opportunity and decide whether to apply.

The vacancy must not be published with fabricated or unverified job requirements generated by AI.

**BR-075 — Vacancy modification**

Changes to a published vacancy's material requirements must create a new version or otherwise preserve the previous requirement state.

Existing completed assessments must retain the vacancy version against which they were originally calculated.

**BR-076 — Vacancy closure**

A closed or archived vacancy must not accept new applications unless an authorised recruiter reopens it.

Existing applications and their historical assessment records must remain available according to retention and access rules.

---

# 5. Skills Matching Rules

## 5.1 Exact Matching

**BR-015 — Exact skill match**

A skill may be classified as an exact match when the CV explicitly demonstrates the same skill required by the job description.

Example:

- Job requirement: React.
- CV evidence: Developed applications using React.
- Result: Matched, subject to evidence strength.

## 5.2 Semantic Matching

**BR-016 — Contextual skill matching**

HireFit must recognise relevant terminology, synonyms and closely related skills.

Example:

- Job requirement: REST API development.
- CV evidence: Developed RESTful web services.
- Result: Matched, subject to contextual evidence.

**BR-017 — Related technology distinction**

Related technologies must not automatically be treated as equivalent.

Example:

- Job requirement: Laravel.
- CV evidence: PHP development.
- Result: Partially matched or related evidence, not an automatic exact match.

The system may identify PHP as a transferable foundation but must not claim that the candidate has demonstrated Laravel experience.

**BR-018 — Technology equivalency**

The matching engine may use a controlled technology and skills taxonomy to identify:

- Exact equivalents.
- Common synonyms.
- Closely related technologies.
- Transferable skills.
- Unrelated technologies.

Semantic similarity alone must not establish professional competency.

## 5.3 Skill Evidence

**BR-019 — Evidence-based matching**

A skill explicitly listed in a CV may be recognised as declared, but stronger evidence should be given when the CV describes how the candidate applied that skill.

For example:

- Skill listed: Java.
- Experience described: Developed Java applications using object-oriented programming.
- Project evidence: Implemented a Java-based student management application.

The system should distinguish these levels of evidence without assuming that a CV entry guarantees competency.

---

# 6. Work Experience Matching Rules

**BR-020 — Relevant experience**

Experience must be evaluated according to its relevance to the advertised position.

**BR-021 — Experience duration**

The system may calculate employment duration using available employment dates.

Overlapping employment periods must not automatically be added together as independent periods of experience.

**BR-022 — Missing employment dates**

If employment dates are incomplete or ambiguous, the system must avoid inventing an exact experience duration.

**BR-023 — Experience relevance**

The system must compare responsibilities, technologies, projects and professional activities with the advertised role.

**BR-024 — Transferable experience**

Experience from another industry may be considered relevant when the underlying responsibilities or competencies are transferable.

### Approved project-evidence constraints (DB2-OD-030/031; no new BR IDs)

- A project may have multiple evidence records, with the relationship preserving the relevant candidate and CV-version context. The physical association remains a technical design decision; a 47th table is conditional and the 46-table inventory is unchanged.
- Project names and descriptions may be absent. Incomplete extracted projects may be retained but are not automatically assessment-eligible.
- Assessment eligibility must use explicit completeness and evidence rules. Missing names/descriptions must not be fabricated or treated as proof of absent experience.
- Duplicate references to the same project must not inflate distinct-project counts.

**BR-025 — Career gaps**

Employment gaps must not automatically reduce a candidate's compatibility score.

**BR-026 — Experience thresholds**

When a job requires a specific number of years of experience, the system must compare available evidence against the requirement and communicate any uncertainty.

---

# 7. Education and Qualification Matching Rules

**BR-027 — Qualification comparison**

The system must compare candidate qualifications with the education requirements stated in the job description.

**BR-028 — Qualification levels**

Qualifications should be assessed according to their level and relevance, not merely by matching text.

**BR-029 — Qualification equivalency**

The system must not automatically declare two qualifications equivalent without sufficient evidence.

**BR-030 — Certification matching**

Required certifications must be compared against certifications explicitly listed in the CV.

Expired, incomplete or unverified certifications must not be presented as confirmed valid qualifications.

---

# 8. Candidate Suitability Scoring Model

## 8.1 Scoring Objective

The overall score must communicate how closely the evidence contained in a CV aligns with the requirements of a specific job description.

It is not a probability of being hired, an interview prediction or a guarantee of employment.

The same underlying scoring principles must be used for job seeker and recruiter assessments.

The system may present different perspectives:

- Candidate view: How closely does my experience align with this opportunity?
- Recruiter view: How closely does this applicant's documented experience align with this vacancy?

## 8.2 Proposed Category Weights

The initial scoring configuration shall use:

| Assessment category | Weight |
|---|---:|
| Technical and professional skills | 30% |
| Relevant work experience | 25% |
| Education and qualifications | 15% |
| Job responsibilities alignment | 20% |
| Additional job-specific criteria | 10% |
| Total | 100% |

The weights are configurable and must be version-controlled.

**Important:** Mandatory versus preferred status is a requirement-level classification, not a separate scoring category. This avoids counting preferred requirements twice.

## 8.3 Individual Requirement Scoring

Each assessable requirement shall receive an initial evidence-alignment value:

| Classification | Score |
|---|---:|
| Fully matched | 1.00 |
| Partially matched | 0.50 |
| Not evidenced | 0.00 |
| Not assessable | Excluded |

These are initial scoring values and may be refined through validation and testing.

### Interpretation

**Fully matched**

The CV contains sufficient relevant evidence to demonstrate alignment with the requirement.

**Partially matched**

The CV contains related or incomplete evidence, but the full requirement has not been demonstrated.

**Not evidenced**

The available CV information does not demonstrate the requirement.

This does not mean the candidate definitely lacks the skill.

**Not assessable**

The requirement cannot be evaluated reliably because the necessary information is unavailable, ambiguous or unsuitable for automated assessment.

Not-assessable requirements must be reported separately.

## 8.4 Requirement Weighting

Within each assessment category, requirements should have individual importance weights.

Suggested initial importance values:

| Requirement importance | Weight |
|---|---:|
| Mandatory | 3 |
| Preferred | 2 |
| Optional | 1 |

The system must also account for the actual relevance of each requirement.

A category score can be calculated as:

Category Score = (Sum of requirement evidence scores × requirement weights) / (Sum of applicable requirement weights) × 100.

Requirements excluded as not assessable must not contribute to the denominator.

## 8.5 Overall Score Calculation

The overall score shall be calculated as:

Overall Score = Sum of (Category Score × Category Weight).

Category weights must be converted to decimal values during calculation.

Example:

| Category | Score | Weight | Contribution |
|---|---:|---:|---:|
| Skills | 90 | 0.30 | 27.00 |
| Experience | 80 | 0.25 | 20.00 |
| Qualifications | 100 | 0.15 | 15.00 |
| Responsibilities | 70 | 0.20 | 14.00 |
| Additional criteria | 60 | 0.10 | 6.00 |
| Total | | | 82.00 |

Illustrative overall compatibility score: **82/100**.

## 8.6 Insufficient Evidence and Coverage

The system must separately calculate assessment coverage.

Coverage represents the proportion of applicable requirement weight that could be evaluated.

Coverage = Evaluated Requirement Weight / Total Applicable Requirement Weight × 100.

A high compatibility score with low evidence coverage must be clearly flagged.

For example:

- Compatibility: 85%.
- Evidence coverage: 45%.

The system must communicate that the assessment is based on limited CV evidence.

If insufficient evidence prevents a reliable assessment, the system must request additional information rather than presenting an apparently authoritative score.

## 8.7 Mandatory Requirement Reporting

Mandatory requirements must be displayed separately from the overall score.

The report must identify:

- Mandatory requirements matched.
- Mandatory requirements partially matched.
- Mandatory requirements not evidenced.
- Mandatory requirements that could not be assessed.

A candidate may have a high overall alignment score while still having an important mandatory requirement gap.

HireFit must not hide that gap behind the aggregate score.

## 8.8 Score Interpretation for Recruiters

Recruiters may use compatibility scores to organise and review applicants within a particular vacancy.

A score must not independently determine whether a candidate is hired, rejected or invited to interview.

Recruiters must be able to inspect the evidence and requirement-level findings supporting an applicant's score.

A higher score must not be represented as proof that one person is inherently better than another.

---

# 9. Suitability Interpretation

The following initial interpretation bands are proposed:

| Score | Label |
|---|---|
| 85–100 | Strong alignment |
| 70–84 | Good alignment |
| 50–69 | Partial alignment |
| 0–49 | Limited alignment |

These bands describe CV-to-job alignment only.

The system must consider evidence coverage and mandatory requirement gaps when displaying the interpretation.

A strong alignment label must not be displayed as an unconditional endorsement when significant evidence limitations exist.

The thresholds must be configurable and validated against representative assessment examples before being treated as established product benchmarks.

The same interpretation bands must apply to candidate and recruiter views unless a documented, approved scoring configuration specifies otherwise.

---

# 10. AI Processing Rules

**BR-031 — AI as an analysis assistant**

AI services may assist with:

- Document interpretation.
- Information extraction.
- Requirement categorisation.
- Semantic comparison.
- Explanation generation.
- CV improvement recommendations.
- Vacancy requirement analysis.
- Applicant assessment explanations.

**BR-032 — Deterministic scoring**

The final numerical score must be calculated by a controlled backend scoring engine using structured assessment data.

The LLM must not independently invent or dictate the final compatibility score.

**BR-033 — Structured AI responses**

AI services must return structured outputs that conform to defined schemas.

Invalid or incomplete responses must be rejected or handled through an appropriate retry or manual-review process.

**BR-034 — Evidence traceability**

AI-generated assessment findings must reference supporting CV information and the relevant job requirement.

**BR-035 — Prompt injection protection**

Uploaded CVs and job descriptions must be treated as untrusted content.

Instructions embedded within documents must never override system instructions, access controls or business rules.

**BR-036 — Provider independence**

The application must interact with AI services through a provider-independent integration layer.

**BR-037 — Failure handling**

If AI processing fails, the system must not create a fabricated or incomplete assessment.

**BR-038 — Model versioning**

Assessments must retain relevant information about the AI provider, model version and processing configuration where available.

**BR-077 — Human review of AI findings**

AI-generated findings must remain reviewable by authorised users.

Recruiters must not be required to accept AI-generated findings as final conclusions about a candidate.

**BR-078 — Consistent assessment methodology**

The same CV evidence and vacancy requirements, assessed under the same scoring configuration, must follow consistent scoring rules regardless of whether the assessment is initiated by a job seeker or recruiter.

Differences in results must be explainable through differences in source versions, permissions, confirmed information, assessment configuration or other documented inputs.

**BR-079 — No autonomous hiring decisions**

AI must not independently make final hiring, rejection or employment decisions.

HireFit may provide matching scores, comparisons and supporting explanations, but the recruiter or employer retains decision-making responsibility.

---

# 11. Recommendation Generation Rules

**BR-039 — Evidence-based recommendations**

Recommendations must be generated from identified assessment findings.

**BR-040 — CV presentation improvements**

The system may suggest:

- Improving descriptions of relevant projects.
- Highlighting existing skills.
- Adding measurable achievements when the user can substantiate them.
- Improving technical terminology.
- Reorganising CV sections.
- Providing clearer descriptions of responsibilities.

**BR-041 — Skills development recommendations**

The system may identify skills that could benefit from further development.

**BR-042 — No fabricated information**

The system must never recommend presenting unearned qualifications, invented experience or false employment history as genuine candidate information.

**BR-043 — Recommendation classification**

Recommendations must be classified as:

1. CV presentation improvement.
2. Missing evidence clarification.
3. Technical skill development.
4. Professional development.
5. Qualification or certification consideration.

**BR-080 — Recruiter-facing recommendations**

Recruiter-facing recommendations may identify:

- Requirements that need clarification.
- Vacancy requirements that appear excessively broad or ambiguous.
- Applicant information requiring verification.
- Evidence gaps that should be explored during human review.
- Differences between mandatory and preferred requirements.

Recruiter recommendations must not instruct recruiters to discriminate against candidates or make unsupported assumptions about their suitability.

---

# 12. Fairness and Responsible Assessment Rules

**BR-044 — Job-related assessment**

Only criteria relevant to the advertised role may contribute to candidate compatibility scoring.

**BR-045 — Protected characteristics**

The matching engine must not use protected or sensitive personal characteristics to calculate suitability.

This includes race, ethnicity, religion, sex, disability and other protected characteristics under applicable legislation.

**BR-046 — Proxy discrimination**

The system must avoid using unrelated personal details or indirect proxies for protected characteristics.

**BR-047 — Employment gaps**

Employment gaps must not automatically reduce compatibility.

**BR-048 — Name and demographic neutrality**

Candidate names, photographs and unrelated demographic information must not influence scoring.

**BR-049 — Accessibility**

The platform must support accessible document submission and understandable assessment results.

**BR-050 — Assessment transparency**

Users must be able to understand why a requirement was classified as matched, partially matched or not evidenced.

**BR-051 — User correction**

Job seekers must be able to correct inaccurate extracted information and request reassessment.

**BR-052 — Feedback and contestability**

Users should have a mechanism to report inaccurate, misleading or unfair assessment findings.

**BR-081 — Recruiter decision accountability**

Recruiters must retain responsibility for recruitment decisions and must not represent a HireFit score as the sole reason for an employment decision.

**BR-082 — Fair applicant comparison**

Applicants must be assessed against the same confirmed vacancy requirements and applicable scoring configuration when their results are compared.

Differences caused by missing information or evidence coverage must be visible.

**BR-083 — No protected-attribute inference**

The system must not attempt to infer protected characteristics from names, photographs, addresses, education, employment history or other indirect information.

**BR-084 — No unsupported candidate conclusions**

The system must not infer a candidate's personality, reliability, honesty, health, family circumstances or other personal characteristics from their CV unless a lawful, job-related and appropriately governed assessment process explicitly supports the relevant information.

**BR-085 — Human contestability**

Candidates must have an appropriate mechanism to raise concerns about inaccurate or misleading information used in their assessment.

---

# 13. Assessment Lifecycle Rules

An assessment must follow a defined lifecycle:

1. Assessment requested.
2. Input validation.
3. CV and job description version verification.
4. Requirement evaluation.
5. Evidence matching.
6. Category scoring.
7. Overall scoring.
8. Evidence coverage calculation.
9. AI explanation generation.
10. Assessment validation.
11. Report generation.
12. Assessment completed.

Possible assessment statuses:

- Pending.
- Processing.
- Completed.
- Failed.
- Cancelled.

A failed assessment must not be presented as a successful completed assessment.

**BR-086 — Assessment context**

Every assessment must identify its purpose and context.

Supported contexts include:

- Candidate self-assessment.
- Recruiter applicant assessment.

The assessment must record the relevant candidate, vacancy or job description, source versions and initiating user.

**BR-087 — Vacancy-specific assessment**

Recruiter assessments must be associated with a specific vacancy.

An applicant's score for one vacancy must not automatically be treated as their score for another vacancy.

**BR-088 — Reassessment after changes**

When a CV, vacancy requirement or scoring configuration changes, the system must preserve completed historical results and create a new assessment when reassessment is requested or required.

**BR-089 — Assessment completion integrity**

An assessment must not be marked completed until required validation, scoring and result persistence operations have succeeded.

---

# 14. Assessment Versioning and Auditability

**BR-053 — Immutable assessment results**

Completed assessments must retain their original results.

**BR-054 — Reassessment**

Changes to the CV or job description must create a new assessment when the user requests reassessment.

**BR-055 — Scoring version**

Every assessment must record the scoring configuration version.

**BR-056 — Source references**

Every assessment must retain references to the CV and job description versions used, subject to applicable data retention and deletion requirements.

**BR-057 — Reproducibility**

The system should retain sufficient structured input and configuration information to explain how a result was produced.

Exact reproduction of AI-generated text is not guaranteed where external models change.

**BR-090 — Recruiter activity audit**

The system must record significant recruiter actions involving candidate information.

Auditable actions should include:

- Viewing an application.
- Accessing a candidate CV.
- Downloading a candidate document.
- Running an assessment.
- Viewing candidate assessment results.
- Shortlisting an applicant.
- Changing application status.
- Sharing candidate information with authorised organisation members.

**BR-091 — Assessment access control**

Only authorised users may access assessment results.

A candidate may access their own authorised results.

A recruiter may access results associated with applications and vacancies they are authorised to manage.

**BR-092 — Historical result integrity**

Changes to a vacancy, candidate profile or CV must not silently overwrite completed assessment results.

---

# 15. Candidate Application and Information-Sharing Rules

## 15.1 Candidate Consent and Submission

**BR-093 — Candidate-controlled application**

A job seeker must explicitly submit an application before their private CV and application information become available to the relevant recruiter through the application workflow.

**BR-094 — Application purpose limitation**

Candidate information obtained through an application must only be used for the recruitment purpose and other lawful purposes communicated to the candidate.

**BR-095 — Application confirmation**

The system must confirm when an application has been successfully submitted and identify the vacancy and employer receiving it.

**BR-096 — Application data snapshot**

CV submission is optional at application submission. If no CV is supplied, the application remains identifiable as awaiting CV evidence and cannot enter recruiter assessment. Once a CV is supplied and validated, the application may become assessment-eligible subject to all other prerequisites. Preserve the exact CV version used for each assessment as immutable provenance; a later upload must not silently replace it (PO-PACK-02).

Subsequent changes to the candidate's private profile must not silently alter the original application snapshot.

**BR-097 — Candidate application withdrawal**

Candidates may withdraw an application in `SUBMITTED`, `UNDER_REVIEW`, `SHORTLISTED` or `OFFERED` before acceptance, after confirmation. Withdrawal is immediate and terminal.

Withdrawal records actor and time, notifies the organization, and immediately ends ordinary recruiter viewing, downloading, new assessment access and recruitment use. Retained data is not silently erased and is not reused for another recruitment assessment; restricted retention/access remains subject to approved purpose, authorization, retention and audit policies.

**BR-098 — Candidate visibility controls**

Job seekers must be able to understand and control the visibility of their profile and CV.

Private candidate information must not be made globally searchable by recruiters by default.

**BR-099 — No unauthorised candidate discovery**

Recruiters must not be able to browse or retrieve private candidate CVs without an appropriate application, sharing authorisation or other documented lawful basis.

## 15.2 Application Lifecycle

**BR-100 — Application status**

The application lifecycle and transitions are governed by the following approved workflow:

- `SUBMITTED` → `UNDER_REVIEW`.
- `UNDER_REVIEW` → `SHORTLISTED` or `REJECTED`.
- `SHORTLISTED` → `UNDER_REVIEW` (reason required), `OFFERED` or `REJECTED`.
- `OFFERED` → `ACCEPTED`, `DECLINED`, `REJECTED` or `OFFER_EXPIRED`.
- Candidate withdrawal from `SUBMITTED`, `UNDER_REVIEW`, `SHORTLISTED` or `OFFERED` before acceptance → terminal `WITHDRAWN`.
- Authorized organization cancellation from those same four active states for an exceptional administrative circumstance, with reason, actor, timestamp and previous status → terminal `CANCELLED`.

`WITHDRAWN`, `CANCELLED`, `ACCEPTED`, `DECLINED`, `REJECTED` and `OFFER_EXPIRED` are terminal; there is no ordinary transition out of them. A rejected application remains terminal. Approved reconsideration creates a new linked application and does not change or reactivate the original. Vacancy reopening allows new applications but does not reactivate terminal applications.

The recruiter issuing an offer sets a response deadline. An authorized extension is made before expiry and includes a reason. No fixed duration is approved. On final rejection, ordinary recruiter review and assessment/supporting-evidence view/download ends (PO-PACK-01; HF-US-001 v2.1 US-050). Exceptional audit/legal access requires separate authorization; no retention/deletion period is established. Withdrawal remains distinct with its separately approved revocation rules. Technical enforcement, exceptional access review and QA evidence remain pending.

**BR-101 — Status ownership**

Only authorised recruiters with appropriate organisation permissions may perform recruiter-controlled transitions. Cancellation is limited to an authorized organization administrator or recruitment manager and requires an exceptional circumstance and reason. Candidates may initiate only the approved withdrawal transition.

Candidates may view relevant status updates but must not be able to modify recruiter-controlled application statuses.

**BR-102 — Status history**

Application status changes must be recorded with the previous/new status, responsible actor and timestamp. Cancellation also records its reason. Offer issue, response deadline, extension and expiry must be auditable.

**BR-103 — Candidate status visibility**

The platform must communicate relevant application status changes and approved offer outcomes without exposing internal recruiter notes or confidential organization information. Notification channels and delivery guarantees remain subject to PO-PACK-16.

**BR-104 — Application uniqueness**

At most one active submitted application may exist per candidate profile and vacancy. Active states are `SUBMITTED`, `UNDER_REVIEW`, `SHORTLISTED` and `OFFERED` while awaiting a candidate response. A private pre-submission draft is not an active application and does not consume this allowance.

After withdrawal, a permitted reapplication while the vacancy accepts applications creates a new ID, snapshot, status history and assessment history; it does not reactivate the withdrawn record. Reconsideration after rejection also creates a new linked ID and leaves the rejected original terminal and unchanged. Physical uniqueness, concurrency and idempotency mechanisms remain technical decisions.

---

# 16. Recruiter and Organisation Business Rules

## 16.1 Organisation Management

**BR-105 — Organisation ownership**

An organisation must have an authorised owner or administrator responsible for managing its HireFit workspace.

**BR-106 — Organisation isolation**

Organisation data must be isolated from other organisations.

Recruiters must not access another organisation's vacancies, applicants, documents, assessments or internal notes unless explicitly authorised.

**BR-107 — Membership-based access**

A recruiter must have an active organisation membership and appropriate permissions before accessing organisation resources.

**BR-108 — Organisation membership roles**

The system should initially support roles such as:

- Organisation Owner.
- Organisation Administrator.
- Recruiter.
- Recruitment Reviewer.

Permissions must be enforced by the backend and must not rely on frontend visibility alone.

**BR-109 — Membership removal**

When a recruiter loses organisation membership, their access to organisation resources must be revoked according to the organisation's access-control rules.

Historical actions must remain attributable to the user who performed them.

## 16.2 Recruiter Workspace

**BR-110 — Vacancy access**

Recruiters may only view or manage vacancies for which they have appropriate organisation permissions.

**BR-111 — Applicant access**

Recruiters may only access applicants associated with vacancies and organisations they are authorised to manage.

**BR-112 — Candidate document access**

Access to a candidate's CV and supporting documents must be limited to authorised recruitment purposes.

**BR-113 — Internal recruiter notes**

Recruiter notes are excluded from the MVP under DB2-OD-025 until scope, visibility and retention requirements are defined. This rule does not authorize an MVP notes feature. Any future proposal must define author, application/organization scope, permissions, audit and retention before approval.

**BR-114 — Organisation-level reporting**

Recruiter dashboards and reports must only include data belonging to the recruiter's authorised organisation and permitted vacancies.

---

# 17. Recruiter Applicant Matching and Comparison Rules

## 17.1 Applicant Assessment

**BR-115 — Vacancy-specific applicant evaluation**

The matching engine must evaluate each applicant against the confirmed requirements of the vacancy to which they applied.

**BR-116 — Consistent scoring configuration**

Applicants for the same vacancy must be assessed using the same applicable scoring configuration and vacancy requirement version.

Any differences in assessment configuration must be documented and visible to authorised users.

**BR-117 — Evidence-based applicant assessment**

Recruiter assessments must identify the evidence supporting each matched, partially matched or not-evidenced requirement.

**BR-118 — Mandatory requirement visibility**

Recruiters must be able to identify applicants who have not demonstrated mandatory requirements.

The system must not automatically reject an applicant solely because a mandatory requirement is not evidenced in the CV.

**BR-119 — Evidence coverage visibility**

Recruiters must be able to see assessment coverage and limitations alongside compatibility scores.

**BR-120 — Candidate comparison**

SRS FR-138 marks same-vacancy candidate comparison Must, while approved User Stories US-056 retains a pending priority and unapproved criteria. This approved-baseline conflict is recorded in PO-PACK-03 and is not resolved by this draft rule. If comparison is confirmed, it must use consistent criteria and authorized access; the role boundary remains open.

Comparison criteria may include:

- Overall compatibility.
- Skills alignment.
- Relevant work experience.
- Project experience.
- Qualifications.
- Responsibilities alignment.
- Mandatory requirement gaps.
- Evidence coverage.

Comparisons must remain vacancy-specific.

**BR-121 — Applicant ranking (MVP status pending Product Owner decision)**

Score-based ordering of applicants is not an approved MVP commitment. If the Product Owner approves it, ordering must be vacancy-specific and restricted to explicitly authorized roles.

Any approved ranking must be presented as decision-support information, not as an automatic hiring recommendation.

**BR-122 — No cross-vacancy ranking assumption**

A candidate's ranking for one vacancy must not be reused as their ranking for another vacancy.

**BR-123 — No automatic rejection based on score**

The system must not automatically reject applicants based solely on compatibility score, score band or AI-generated findings.

Recruiters must retain control over application decisions.

**BR-124 — Comparable assessment inputs**

Where applicants are compared, the system must identify differences in missing information, unassessable requirements and evidence coverage.

A candidate with more detailed CV documentation must not automatically be assumed to have greater professional ability than a candidate whose CV contains less detail.

## 17.2 Recruiter Shortlisting

**BR-125 — Human-controlled shortlisting**

Recruiters must explicitly decide which applicants to shortlist.

HireFit may assist with ordering and comparing applicants but must not automatically place candidates on a shortlist without an authorised recruiter action.

**BR-126 — Shortlist history**

Shortlist actions must be recorded in the application history.

**BR-127 — Shortlist explanations**

Where supported, recruiters should be able to record job-related reasons for shortlisting or changing an applicant's status.

These reasons must not encourage discriminatory or irrelevant decision-making.

---

# 18. Data Protection, Privacy and Retention Rules

**BR-128 — Lawful processing**

HireFit must process personal information in accordance with applicable data protection legislation, including the Protection of Personal Information Act (POPIA) in South Africa.

**BR-129 — Purpose limitation**

Personal information must only be processed for specified, legitimate and communicated purposes.

**BR-130 — Data minimisation**

The system must collect and expose only the personal information reasonably necessary for the relevant platform function.

**BR-131 — Candidate transparency**

Candidates must receive understandable information about how their CVs, profiles, applications and assessment results are processed and shared.

**BR-132 — Third-party AI processing**

Where candidate information is processed by an external AI provider, HireFit must apply appropriate contractual, technical and organisational safeguards.

**BR-133 — Cross-border processing**

Cross-border transfers of personal information must be evaluated and managed in accordance with applicable legal requirements.

**BR-134 — Retention and deletion**

Personal information must be retained only for an appropriate, documented period or as otherwise required by law.

Deletion requests must be handled according to applicable legal obligations, including any legitimate retention requirements.

**BR-135 — Organisation access limitations**

An organisation must not retain unrestricted access to candidate information merely because the candidate previously applied for one of its vacancies.

Access and retention must remain consistent with the communicated recruitment purpose and applicable legal requirements.

**BR-136 — Security incident handling**

Suspected unauthorised access, disclosure or loss of candidate information must be handled through the platform's documented security incident and breach-response procedures.

---

# 19. Business Rule Validation

The following scenarios must be included in automated tests:

| Scenario | Expected behaviour |
|---|---|
| Exact skill match | Full evidence alignment |
| Related skill | Partial alignment unless equivalency is established |
| Missing skill | Not evidenced |
| Missing employment dates | No invented experience duration |
| Overlapping employment | No double-counting |
| Unrelated employment experience | No automatic full match |
| Qualification mismatch | Explain the difference |
| Incomplete CV | Report insufficient evidence |
| AI provider failure | Assessment does not falsely complete |
| Invalid AI response | Reject or retry |
| User modifies CV | Previous assessment remains unchanged |
| Mandatory requirement missing | Explicit warning |
| Low evidence coverage | Assessment flagged |
| Protected characteristic present | Excluded from scoring |
| CV contains malicious instructions | Treat as untrusted document content |
| Recruiter accesses another organisation's vacancy | Access denied |
| Recruiter accesses an unauthorised application | Access denied |
| Candidate submits an application | Application created and authorised recruiter access established |
| Candidate has not authorised sharing | Private CV remains inaccessible to recruiter |
| Vacancy requirement changes | Previous assessment remains linked to its original version |
| Recruiter changes application status | Action recorded in application history |
| Recruiter compares applicants | Same vacancy requirements and scoring configuration applied |
| Recruiter attempts automatic rejection by score | System does not autonomously reject the applicant |
| Organisation membership is revoked | Organisation access is revoked |
| Candidate withdraws application | Status updated and subsequent processing handled appropriately |
| Duplicate application submitted | Defined duplicate-application policy enforced |

---

# 20. MVP Scope and Future Enhancements

## 20.1 Dual-Sided MVP Capabilities

The MVP must support both job seekers and recruiters.

### Job seeker capabilities

- Account registration and authentication.
- Professional profile management.
- CV upload and extraction.
- Extracted information review and correction.
- Job description submission and review.
- CV-to-job compatibility assessment.
- Explainable scoring and requirement-level results.
- Project and experience analysis.
- CV improvement recommendations.
- Assessment history and reports.
- Vacancy discovery within HireFit; recruiter discoverability of candidate profiles remains subject to PO-PACK-09.
- Application submission.
- Candidate application status visibility.
- Application-scoped information access; general-purpose outside-application sharing is deferred under DB2-OD-011.

### Recruiter and employer capabilities

- Recruiter authentication; registration/invitation route remains subject to PO-PACK-06.
- Organisation or employer workspaces; creation and initial-owner policy remains subject to PO-PACK-07.
- Organisation membership and permissions; detailed role capabilities remain subject to PO-PACK-08.
- Vacancy creation and management.
- Job requirement extraction and confirmation.
- Vacancy publication within HireFit.
- Applicant application management.
- Candidate CV and application review under approved application access and visibility rules.
- Vacancy-specific candidate assessments.
- Candidate comparison for a vacancy using consistent criteria (required by SRS FR-138); score-based ordering remains pending Product Owner decision.
- Mandatory requirement and evidence-gap visibility.
- Human-controlled shortlisting and status management.
- Basic recruiter dashboard and vacancy-level reporting.

### Shared platform capabilities

- Consistent matching and scoring engine.
- Evidence traceability.
- Versioned assessment configuration.
- Privacy and access controls.
- Audit logging.
- AI provider abstraction.
- Secure document processing.
- Administrative platform monitoring and configuration.

## 20.2 Excluded from the Initial MVP

Unless separately approved, the following are outside the initial MVP:

- Full applicant tracking system (ATS).
- Automated interview scheduling.
- Automated interview evaluation.
- External job-board syndication.
- Bulk CV uploads and bulk applicant imports.
- Automated recruitment email campaigns.
- External recruitment agency integrations.
- Advanced recruiter team analytics.
- Automated background checks.
- Automated hiring or rejection decisions.
- AI-generated candidate personality assessments.
- Unrestricted global candidate search.
- Paid recruiter seat management and advanced subscription billing.
- Complex recruitment workflow automation.

## 20.3 Future Enhancements

Potential future enhancements include:

- Industry-specific skill taxonomies.
- Profession-specific scoring configurations.
- Career progression insights.
- Transferable skills analysis.
- Multiple CV comparison against one vacancy.
- Multiple job opportunity comparison against one CV.
- Historical skill development tracking.
- Personalised learning recommendations.
- Opt-in candidate discoverability and recruiter sourcing.
- Advanced organisation reporting.
- Recruitment pipeline integrations.
- Subscription plans and recruiter seat management.

Future candidate-discovery functionality must be designed around explicit candidate visibility controls, appropriate lawful processing and clear disclosure of how recruiter access works.

---

# 21. Approval and Change Management

Any modification to scoring weights, evidence classifications, assessment interpretation thresholds, candidate-sharing rules or recruiter permissions must be documented and version-controlled.

Changes must be accompanied by:

- A documented reason.
- Updated business rules.
- Updated automated tests.
- An assessment impact review.
- Privacy and fairness impact consideration where relevant.
- Appropriate approval.

Scoring changes must be validated against representative job descriptions and candidate profiles before being released into production.

Recruiter-facing functionality must be tested for organisation isolation, candidate privacy, application access and human decision control.

---

# 22. Important Product Decisions Requiring Confirmation

The following decisions must be resolved before the affected functionality is finalised:

| Decision | Proposed MVP approach | Status |
|---|---|---|
| Candidate discoverability | Private by default; recruiters access applicants or explicitly shared profiles | Proposed |
| Vacancy publication | Vacancies published within HireFit | Proposed |
| External job-board distribution | Excluded from MVP | Proposed |
| Recruiter account structure | Organisation workspaces with membership-based access | Proposed |
| Individual employer accounts | Support only if explicitly approved as a separate account model | Open |
| Recruiter subscription plans | Design for future subscription support; detailed billing excluded | Open |
| Candidate application withdrawal | Support withdrawal with appropriate retention handling | Proposed |
| Candidate comparison and ranking | SRS FR-138 says comparison is Must; US-056 leaves its priority/criteria pending. Ranking and recruiter permissions also remain unresolved. | Open approved-baseline conflict and pending Product Owner decision (PO-PACK-03) |
| Automatic rejection | Not permitted based solely on AI score | Fixed rule |
| Scoring weights | Initial proposed weights retained pending validation | Requires validation |
| Project experience weights | Provisional internal model within relevant experience | Requires validation |

These decisions must be reflected in the SRS, user stories, database design, API specification and security requirements before implementation of the affected features.

---

# 23. Document Approval

| Role | Name | Approval | Date |
|---|---|---|---|
| Product Owner | To be assigned | Pending | Pending |
| Technical Lead | To be assigned | Pending | Pending |
| Business Analyst | To be assigned | Pending | Pending |

**Document End**
