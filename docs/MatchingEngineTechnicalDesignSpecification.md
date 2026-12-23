# HireFit — Matching Engine Technical Design Specification

| Document Information | Details |
|---|---|
| Document ID | HF-ME-001 |
| Version | 2.0 |
| Status | Revised Draft — Dual-Sided MVP |
| Date | 9 November 2026 |
| Product | HireFit — AI-Powered CV & Job Matching Platform |
| Owner | HireFit Product Owner |
| Backend | Laravel 13 / PHP 8.5 |
| Database | PostgreSQL 18 |

**Related documents:**
- [Match Scoring Calibration and Validation](MATCH-SCORING-CALIBRATION-AND-VALIDATION.md) — proposed synthetic cases and calibration procedure.
- [Match Scoring Research and Design](MATCH-SCORING-RESEARCH-AND-DESIGN.md) — preliminary survey findings and proposed factor mapping. Existing scoring configuration remains subject to its validation and approval gates.
- HF-SRS-001 — Software Requirements Specification
- HF-US-001 — User Stories and Acceptance Criteria
- HF-BR-001 — Business Rules and Matching Engine Specification
- HF-DB-001 — Database Design Specification
- HF-API-001 — REST API Specification
- HF-ARCH-001 — System Architecture Specification
- HF-SEC-001 — Security, Privacy and POPIA Compliance Specification

---

# 1. Purpose

This document defines the technical architecture, processing pipeline, matching methodology and scoring calculations for HireFit's matching engine.

HireFit serves two primary user groups:

1. **Job seekers**, who use the platform to evaluate their CVs against job opportunities, understand their strengths and gaps, and improve their applications.
2. **Recruiters and employers**, who use the platform to create vacancies, review submitted applications, assess candidate evidence against job requirements and support recruitment decisions.

The matching engine provides a shared assessment capability for both workflows. The assessment context determines which candidate information is available, which organisation may access the result, and how the result is presented.

The engine compares documented candidate qualifications, professional experience, skills, projects and responsibilities against structured job requirements.

Its objectives are to:

- Measure how closely documented candidate evidence aligns with job requirements.
- Identify requirements that are fully, partially or not evidenced.
- Distinguish direct project experience from related and transferable experience.
- Compare required project counts with directly evidenced projects.
- Evaluate project similarity, complexity, contribution, recency and evidence quality.
- Assess whether candidates have performed the responsibilities described in a vacancy.
- Identify experience gaps and transferable skills.
- Generate actionable recommendations.
- Give recruiters structured, traceable evidence to support applicant review.
- Give candidates understandable feedback that can help improve their applications.

The engine must produce explainable, evidence-based assessments rather than relying exclusively on keyword similarity or AI-generated opinions.

**The matching score is a decision-support measure, not a probability of being hired, a guarantee of suitability or an automated hiring decision.**

# 2. Architectural principles

## 2.1 Dual-sided matching architecture

The matching engine must support two primary assessment workflows.

| Workflow | Initiator | Purpose | Result audience |
|---|---|---|---|
| Candidate self-assessment | Job seeker | Evaluate a CV against a job description | Candidate |
| Recruiter applicant assessment | Recruiter or authorised employer user | Evaluate an applicant against an organisation's vacancy | Authorised recruitment team, subject to candidate-data permissions |

Both workflows use the same core matching methodology and scoring configuration.

Differences must be handled through assessment context, access control, data availability and result presentation rather than separate, inconsistent scoring algorithms.

## 2.2 Hybrid matching architecture

HireFit will use a hybrid architecture combining:

1. Deterministic rule-based processing.
2. Natural language processing and semantic analysis.
3. Structured data extraction.
4. Evidence-based requirement matching.
5. Configurable numerical scoring.
6. AI-generated explanations and recommendations.
7. Human review and correction workflows.

The AI layer interprets and explains information. The backend validates extracted structures, applies approved rules and performs final scoring calculations.

## 2.3 Explainability

Every significant matching result must have an identifiable reason.

Candidates must be able to understand why a requirement is considered matched, partially matched, related or not evidenced.

Recruiters must be able to inspect the evidence supporting an assessment, subject to their access rights and the purpose for which the candidate submitted the application.

## 2.4 Evidence-based assessment

The engine must distinguish:

- Directly documented experience.
- Closely related experience.
- Transferable experience.
- Partial evidence.
- Uncertain evidence.
- Missing evidence.
- Information that cannot be assessed reliably.

Missing evidence must not automatically be interpreted as proof that a candidate lacks the experience.

The engine must not invent skills, qualifications, project counts, employment periods or responsibilities.

## 2.5 Versioned and reproducible assessments

Each assessment must preserve:

- Assessment identifier and type.
- Candidate profile and CV version.
- Job description or vacancy version.
- Extracted requirement set.
- Candidate evidence snapshot.
- Matching-engine version.
- Scoring configuration version.
- Taxonomy and normalisation version.
- AI provider and model information, where applicable.
- Evidence references.
- Human corrections and review records.
- Final calculation results.
- Assessment creation and completion timestamps.

Historical assessments must not change when a candidate edits their CV, a recruiter updates a vacancy or HireFit changes its matching rules.

A new assessment must be generated when updated source information is to be evaluated.

## 2.6 Privacy and purpose limitation

The engine must only process candidate information available for the specific assessment.

For recruiter assessments:

- The candidate must have submitted an application or otherwise authorised the relevant data access under an appropriate documented lawful basis.
- The assessment must be associated with the relevant vacancy and organisation.
- Recruiters must not gain general access to a candidate's private CV library or unrelated assessment history.
- Candidate information must not become globally discoverable merely because the candidate applied for one vacancy.

## 2.7 Human oversight

The matching engine supports recruitment decisions. It must not independently make final hiring, rejection or other consequential employment decisions.

Recruiters remain responsible for reviewing relevant evidence, considering the wider recruitment context and making the final decision.

# 3. Matching engine architecture

## 3.1 Logical architecture

```mermaid
flowchart TD
    A[Candidate CV and Profile] --> B[Document Processing]
    C[Job Description or Vacancy] --> D[Requirement Processing]

    B --> E[Candidate Evidence Extraction]
    D --> F[Requirement Classification]

    E --> G[Evidence Normalisation]
    F --> H[Requirement Normalisation]

    G --> I[Matching Orchestrator]
    H --> I

    J[Assessment Context and Access Validation] --> I

    I --> K[Skill Matching]
    I --> L[Experience Matching]
    I --> M[Project Matching]
    I --> N[Education Matching]
    I --> O[Responsibilities Matching]

    K --> P[Evidence Validation]
    L --> P
    M --> P
    N --> P
    O --> P

    P --> Q[Deterministic Scoring]
    Q --> R[Assessment Result]

    R --> S[AI Explanation and Recommendations]
    S --> T[Final Validation]

    T --> U[Candidate Assessment Report]
    T --> V[Recruiter Applicant Assessment]
```

## 3.2 Assessment context

Every assessment must include an explicit assessment context.

Supported initial contexts:

| Context | Description |
|---|---|
| `candidate_self_assessment` | Candidate evaluates their own CV against a job description |
| `recruiter_applicant_assessment` | Authorised recruiter evaluates an applicant against a vacancy |

A recruiter applicant assessment must reference:

- Candidate identifier.
- Organisation identifier.
- Vacancy identifier.
- Application identifier.
- Submitted CV version.
- Vacancy version.
- Initiating recruiter identifier.

A candidate self-assessment must reference the candidate and the CV/job-description versions used.

Assessment context must be validated before processing begins.

## 3.3 Core backend components

The Laravel backend should separate matching responsibilities into dedicated services.

| Component | Responsibility |
|---|---|
| `DocumentProcessingService` | Validates and processes uploaded documents |
| `CvExtractionService` | Extracts structured candidate information |
| `JobRequirementExtractionService` | Extracts requirements from job descriptions |
| `EvidenceNormalisationService` | Normalises skills, projects and experience |
| `RequirementClassificationService` | Classifies job requirements |
| `SkillMatchingService` | Compares technical and professional skills |
| `ExperienceMatchingService` | Evaluates relevant experience duration |
| `ProjectMatchingService` | Evaluates project counts, types and similarity |
| `EducationMatchingService` | Compares qualifications |
| `ResponsibilityMatchingService` | Evaluates documented responsibilities |
| `EvidenceValidationService` | Validates evidence references and confidence |
| `ScoringService` | Calculates category and overall scores |
| `RecommendationService` | Produces improvement recommendations |
| `AssessmentContextService` | Validates assessment type and permitted data sources |
| `AssessmentAccessService` | Enforces candidate, vacancy and organisation access rules |
| `HumanReviewService` | Records recruiter review and assessment corrections |
| `AssessmentOrchestrator` | Coordinates the complete assessment |
| `AssessmentPersistenceService` | Stores assessment results and evidence |

Components should communicate through defined interfaces and structured data objects rather than tightly coupled controllers.

# 4. Processing pipeline

## 4.1 Stage 1 — Assessment initiation

The system determines the assessment workflow before processing any documents.

### Candidate self-assessment

The system receives:

- Candidate CV or selected CV version.
- Job description.
- Candidate-selected assessment options, where supported.

### Recruiter applicant assessment

The system receives:

- Organisation and vacancy identifiers.
- Application identifier.
- Candidate identifier.
- CV version submitted with the application.
- Vacancy version associated with the application.
- Authorised recruiter identity.

The backend must verify that:

1. The recruiter has an active membership in the organisation.
2. The recruiter has permission to review the relevant application.
3. The application belongs to the specified vacancy.
4. The vacancy belongs to the organisation.
5. The CV version is available for the authorised assessment purpose.
6. The assessment does not access unrelated candidate information.

A recruiter must not be able to substitute an arbitrary candidate identifier or CV identifier to access another candidate's private information.

## 4.2 Stage 2 — Document ingestion

The system receives a candidate CV and a job description or vacancy record.

Both documents must pass input validation.

CV validation includes:

- Supported file format.
- File size.
- File integrity.
- Malware and security checks.
- Text extraction availability.
- Document readability.

Supported initial formats:

- PDF.
- DOCX.

Original uploaded files must remain unchanged in private storage.

The engine should process a controlled copy or extracted representation of the source document.

## 4.3 Stage 3 — Candidate information extraction

The extraction service identifies the following information.

### Professional information

- Job titles.
- Employers.
- Employment dates.
- Responsibilities.
- Achievements.
- Employment types.
- Relevant industry experience.

### Skills

- Programming languages.
- Frameworks.
- Databases.
- Cloud platforms.
- Development tools.
- Professional skills.
- Domain-specific skills.

### Qualifications

- Qualification names.
- Institutions.
- Fields of study.
- Qualification levels.
- Completion status.
- Certifications.

### Project experience

- Project descriptions.
- Project types.
- Business domains.
- Technologies.
- Functionality.
- Architecture.
- Development activities.
- Candidate contribution.
- Project dates.
- Completion status.
- Complexity evidence.

Extracted information must retain references to its source document and relevant page or text section where possible.

### Sensitive information handling

CVs may contain personal information that is unnecessary for matching.

The extraction pipeline must not use protected characteristics or sensitive personal information as scoring features.

Where such information appears incidentally:

- Avoid extracting it into matching features.
- Minimise or redact it from AI prompts where feasible.
- Restrict access to the original document.
- Prevent it from influencing matching scores or recommendations.
- Do not expose it to recruiters unless a separate lawful and relevant purpose has been established.

Names and photographs must not influence assessment scores.

## 4.4 Stage 4 — Job requirement extraction

The job description must be decomposed into individual requirements.

Each requirement should have:

- Requirement identifier.
- Requirement category.
- Requirement description.
- Normalised value.
- Mandatory/preferred/optional importance.
- Required skill or qualification, if applicable.
- Minimum experience duration, if specified.
- Required project type, if specified.
- Required project count, if specified.
- Required activities or responsibilities.
- Supporting source text.
- Extraction confidence.
- Human confirmation status, where applicable.

Example:

**Original job description:**

"Candidates must have at least four years of software development experience and have delivered three or more enterprise e-commerce platforms using Laravel and React."

**Extracted requirements:**

| Attribute | Extracted value |
|---|---|
| Experience duration | 4 years minimum |
| Project type | Enterprise e-commerce platforms |
| Project count | 3 minimum |
| Development activity | Delivered |
| Backend technology | Laravel |
| Frontend technology | React |
| Importance | Determined from job wording and recruiter confirmation where necessary |

The system must distinguish an explicitly stated requirement from an AI interpretation.

In recruiter workflows, ambiguous or inferred requirements should be flagged for confirmation before they are treated as mandatory.

## 4.5 Stage 5 — Normalisation

The system must normalise different descriptions that refer to the same or closely related concepts.

| CV terminology | Normalised concept |
|---|---|
| React.js | React |
| MS SQL | Microsoft SQL Server |
| RESTful services | REST API development |
| Online shop | E-commerce platform |
| Payroll application | Payroll management system |

Normalisation must not erase important distinctions.

For example:

- PHP is not automatically equivalent to Laravel.
- Website maintenance is not automatically equivalent to building a website from scratch.
- Inventory management is not automatically equivalent to e-commerce platform development.
- Participating in a project is not automatically equivalent to leading it.

# 5. Requirement classification and importance

Every extracted job requirement must be assigned to one of the approved scoring categories.

| Category | Examples |
|---|---|
| Technical/professional skills | PHP, Laravel, React, SQL, Docker |
| Relevant experience | Years of experience, project types and project counts |
| Education and qualifications | Diplomas, degrees, certifications |
| Responsibilities alignment | Developing APIs, database design, deployment |
| Additional criteria | Industry exposure, specific working arrangements |

Importance levels:

| Importance | Requirement weight |
|---|---:|
| Mandatory | 3 |
| Preferred | 2 |
| Optional | 1 |

Mandatory/preferred/optional classification is a requirement-level property, not an additional scoring category.

Where wording is ambiguous, the system should request confirmation rather than silently converting an inferred requirement into a mandatory one.

Recruiters must be able to review and correct extracted vacancy requirements before using them for applicant assessments.

Any correction must be recorded and associated with the vacancy version.

# 6. Skill matching engine

## 6.1 Matching methodology

The skill matcher evaluates:

1. Exact skill matches.
2. Normalised skill matches.
3. Related technologies.
4. Transferable technical knowledge.
5. Evidence of practical usage.
6. Relevant project context.
7. Evidence recency where relevant.

Example:

| Required skill | CV evidence | Classification |
|---|---|---|
| Laravel | Laravel project experience | Direct |
| PHP | PHP development | Direct |
| React | React application development | Direct |
| Angular | Angular project experience | Related frontend framework, not exact |
| Docker | No evidence | Not evidenced |

## 6.2 Skill matching restrictions

A related framework must not automatically receive the same credit as the required framework.

The matcher may recognise transferable knowledge, but the final explanation must clearly identify the distinction.

A skill listed in a CV without supporting context must be distinguished from a skill demonstrated through practical project or employment evidence.

## 6.3 Recruiter presentation

Recruiters should be able to inspect:

- Required skill.
- Candidate evidence.
- Match classification.
- Supporting project or employment reference.
- Assessment limitations.

A recruiter must not be shown evidence from outside the candidate's authorised application data.

# 7. Professional experience matching

## 7.1 Experience duration

The experience matcher compares the required duration with documented candidate employment and relevant experience.

It must:

- Calculate employment duration from available dates.
- Avoid double-counting overlapping periods.
- Distinguish total professional experience from relevant experience.
- Account for current employment.
- Preserve unknown dates.
- Avoid inventing employment durations.
- Distinguish formal employment from freelance, contract, personal and project-based experience.

## 7.2 Example

Job requirement:

Four years of software development experience.

Candidate evidence:

- 2022–2024: Software Developer.
- 2024–2026: Junior Software Developer.

The engine must calculate the supported duration using actual dates and overlap rules rather than simply adding rounded year values.

The resulting explanation should show both required and evidenced duration.

## 7.3 Experience relevance

Total years of employment must not automatically be treated as relevant experience.

The engine must evaluate whether documented work is relevant to the job's required activities and domain.

For example, four years of general IT support should not automatically be considered four years of software development experience.

Conversely, relevant project work outside formal employment must not automatically be ignored.

# 8. Project experience matching engine

This is a core HireFit differentiator and must support both candidate self-assessment and recruiter applicant assessment.

The engine evaluates practical project experience against the projects or systems required by the job.

## 8.1 Project requirement extraction

The system must identify:

- Required project type.
- Required business domain.
- Minimum project count, if specified.
- Required project activities.
- Technologies and frameworks.
- Required functionality.
- Architecture or integration expectations.
- Complexity expectations.
- Candidate responsibility expectations.

Example:

**Job requirement:**

"Experience developing at least three e-commerce platforms from conception through implementation."

| Attribute | Value |
|---|---|
| Project type | E-commerce platform |
| Required count | 3 |
| Required activity | Development and implementation |
| Delivery scope | End-to-end |
| Minimum count explicit? | Yes |

If the job only states "experience with e-commerce platforms", the engine must not invent a project count.

## 8.2 Candidate project inventory

The engine must create a structured inventory of distinct projects from the authorised CV and candidate evidence.

Example:

| Project | Type | Candidate contribution |
|---|---|---|
| Project A | E-commerce | Full-stack development |
| Project B | E-commerce | Backend development |
| Project C | Inventory management | API and database development |
| Project D | Payroll system | End-to-end feature development |
| Project E | Corporate website | Website development |

Every project must retain its source evidence.

In recruiter assessments, the inventory must be limited to information available through the application and its authorised evidence.

## 8.3 Project similarity dimensions

The engine evaluates project similarity using the following proposed dimensions:

| Dimension | Weight |
|---|---:|
| Business domain and purpose | 15% |
| Functionality and workflows | 30% |
| System type and architecture | 15% |
| Technologies and frameworks | 10% |
| Development and delivery activities | 20% |
| Industry or operational context | 10% |
| **Total** | **100%** |

Similarity calculation:

`Project similarity = Sum of (dimension score × dimension weight)`

Each dimension receives a value between 0 and 100.

Dimensions with insufficient evidence must be treated as unknown rather than automatically scored as zero.

The engine must record evaluated dimensions and their coverage.

These weights and classification thresholds are provisional configuration values and must be validated through representative test cases before production use.

## 8.4 Project classification

Proposed initial classification thresholds:

| Similarity score | Classification |
|---|---|
| 85–100 | Direct match |
| 70–84 | Closely related |
| 50–69 | Transferable |
| 0–49 | Weak or unrelated |

An additional `uncertain` classification must be available when evidence coverage is insufficient.

A high numerical similarity alone must not override clear differences in required project type or functionality.

For example, a payroll platform and an HR management platform may share business workflows, but the system must explain their relationship instead of claiming they are identical.

Classification thresholds must remain configurable and versioned.

## 8.5 Required versus evidenced project count

When the job specifies a minimum number of projects, the engine must calculate:

`Direct project coverage = Directly evidenced matching projects / Required projects × 100`

Example:

| Measurement | Value |
|---|---:|
| Required e-commerce projects | 3 |
| Directly matching projects | 2 |
| Closely related projects | 1 |
| Transferable projects | 1 |
| Direct project coverage | 66.67% |

Related and transferable projects must be reported separately.

They may contribute to the broader assessment of transferable experience but cannot silently increase the direct project count.

If the candidate has more directly matching projects than required, presentation coverage must be capped at 100%, while the actual count remains visible.

## 8.6 Project contribution assessment

Project similarity and candidate contribution are separate evaluations.

The engine must identify whether the candidate:

- Led the project.
- Designed the solution.
- Developed the complete solution.
- Developed major modules.
- Contributed to selected modules.
- Maintained an existing solution.
- Provided production support.
- Performed testing.
- Has an unclear contribution.

A project that is highly similar but only involved limited support must not be treated as equivalent to an independently delivered implementation.

Contribution scoring must use evidence, not assumptions based on job title.

## 8.7 Project complexity assessment

Project complexity should consider:

- Number of modules.
- Business workflows.
- Backend and frontend integration.
- Database design.
- External APIs and integrations.
- Security and permissions.
- Deployment and production operations.
- Scalability and performance.
- Enterprise usage and operational criticality.

Complexity classifications:

- `low`
- `moderate`
- `high`
- `very_high`
- `unknown`

The engine must not infer complexity solely from project names or technologies.

## 8.8 Project recency

Project recency should be evaluated independently from project similarity.

The engine must:

- Prefer accurate project dates.
- Record undated projects as unknown.
- Consider technology change and relevance.
- Avoid automatically rejecting older projects.
- Explain when older experience may be less representative of current practices.

## 8.9 Duplicate detection

The system must identify possible duplicate project descriptions.

Potential duplicate signals include:

- Similar project names.
- Similar descriptions.
- Same employer and overlapping dates.
- Identical functionality.
- Identical technology combinations.
- Repeated portfolio and employment entries.

Duplicate detection should identify candidates for reconciliation.

It must not merge separate projects solely because they use the same technologies.

One project must not count multiple times toward the same job requirement.

Where duplicate status is uncertain, the system should flag the records for review rather than silently merging them.

## 8.10 Project evidence correction

Candidates may be allowed to correct or supplement their own project information.

Recruiters may record review observations but must not silently modify the candidate's original CV evidence.

Any candidate correction must:

- Create a new version or auditable revision.
- Preserve the original evidence.
- Record the correction source and timestamp.
- Be reflected in subsequent assessments only.
- Avoid changing historical assessment results.

A recruiter must not present an unverified recruiter interpretation as a candidate-confirmed fact.

# 9. Relevant experience category calculation

The approved overall category weight remains 25%.

Within that category, the following provisional internal weights are proposed:

| Dimension | Internal weight |
|---|---:|
| Relevant experience duration | 20% |
| Direct project experience volume | 25% |
| Project similarity and transferability | 15% |
| Project complexity | 10% |
| Candidate contribution | 15% |
| Project recency | 5% |
| Evidence quality | 10% |
| **Total** | **100%** |

These are internal weights, not additional overall scoring categories.

The relevant experience score is:

`Experience score = Sum of (dimension score × internal dimension weight)`

The engine must also record dimension coverage.

Unknown information must not automatically be treated as negative evidence.

Where information is unavailable, the engine must distinguish a low score from an incomplete assessment and apply the approved coverage policy.

A project may provide evidence for more than one relevant experience dimension, but the scoring rationale must remain explicit and avoid double-counting the same fact as independent evidence.

# 10. Responsibilities alignment

Responsibilities alignment has an overall weight of 20%.

This category measures whether the candidate has performed the actual duties described by the job.

Examples:

| Required responsibility | Candidate evidence |
|---|---|
| Develop REST APIs | Backend API development |
| Design database structures | SQL schema and query development |
| Build frontend applications | React or Angular implementation |
| Deploy production systems | Documented deployment responsibility |
| Debug applications | Troubleshooting and fault finding |
| Collaborate with stakeholders | Documented stakeholder collaboration |

A project can support both the relevant experience and responsibilities categories, but the same achievement must not receive duplicate credit without a distinct scoring rationale.

Responsibilities alignment must focus on performed responsibilities, not simply the presence of a technology or project title in the CV.

# 11. Education and qualification matching

The education matcher evaluates:

- Qualification type.
- Qualification level.
- Field of study.
- Completion status.
- Certification requirements.
- Evidence quality.

It must distinguish between:

- Exact qualification matches.
- Related qualifications.
- Equivalent qualifications supported by an approved equivalency rule.
- Qualifications in progress.
- Qualifications not evidenced.

The engine must not invent qualification equivalencies.

Recruiters should be able to inspect the evidence supporting a qualification match, subject to the candidate's application permissions.

# 12. Deterministic scoring engine

## 12.1 Overall scoring weights

| Category | Weight |
|---|---:|
| Technical/professional skills | 30% |
| Relevant experience | 25% |
| Education and qualifications | 15% |
| Responsibilities alignment | 20% |
| Additional job-specific criteria | 10% |
| **Total** | **100%** |

The same approved scoring configuration must be used for candidate and recruiter assessment workflows unless an explicitly versioned product configuration states otherwise.

A recruiter must not be able to secretly change scoring weights for individual candidates.

## 12.2 Requirement-level evidence scores

| Match status | Evidence score |
|---|---:|
| Fully matched | 1.00 |
| Partially matched | 0.50 |
| Not evidenced | 0.00 |
| Not assessable | Excluded from denominator |

These are proposed default values and must be applied consistently.

The classification must be supported by evidence and an identifiable rationale.

## 12.3 Category calculation

`Category score = (Sum of (evidence score × requirement weight) / Sum of applicable requirement weights) × 100`

Where:

- Mandatory weight = 3.
- Preferred weight = 2.
- Optional weight = 1.

Not-assessable requirements must be excluded from the applicable denominator and reported separately.

A category with no assessable requirements must be marked `not_assessable`, not assigned an artificial score of zero or 100%.

## 12.4 Overall calculation

`Overall score = (Technical × 0.30) + (Experience × 0.25) + (Education × 0.15) + (Responsibilities × 0.20) + (Additional × 0.10)`

The calculation must use the approved category scores and configuration version.

If an entire category is not assessable, the system must not silently redistribute its weight without an approved, versioned calculation policy.

The assessment must either use a documented normalisation policy or return an incomplete score with an explicit explanation.

## 12.5 Coverage

`Coverage = Evaluated requirement weight / Total applicable requirement weight × 100`

Coverage must be displayed separately from the overall score.

A candidate must not receive an apparently strong assessment without the system explaining how much of the job description could actually be evaluated.

## 12.6 Mandatory gaps

Mandatory gaps must be reported independently.

A high overall score must never hide a missing mandatory qualification, skill, certification or explicitly required project count.

The product must not automatically reject a candidate solely because of a missing CV evidence item.

Recruiters must be able to investigate gaps and consider additional information through a human review process.

## 12.7 Score interpretation

Score bands may be used to improve readability, but they must not be presented as validated predictions of hiring success.

Any score-band thresholds must be:

- Configurable.
- Versioned.
- Tested against representative data.
- Clearly explained to users.
- Reviewed for unintended discriminatory effects.

The report must explain that a matching score measures documented alignment, not the candidate's overall worth, potential or guaranteed job performance.

# 13. AI responsibilities and integration

## 13.1 AI responsibilities

AI may be used for:

- CV information extraction.
- Job requirement extraction.
- Project classification.
- Semantic project comparison.
- Functional similarity analysis.
- Responsibility interpretation.
- Transferable experience identification.
- Assessment explanation.
- CV improvement recommendations.

## 13.2 Deterministic backend responsibilities

The backend must:

- Validate extracted structures.
- Enforce allowed classifications.
- Validate evidence references.
- Detect duplicates.
- Apply approved thresholds.
- Calculate project counts.
- Calculate scores and coverage.
- Enforce mandatory requirement handling.
- Store immutable assessment results.
- Validate assessment access.
- Record model and scoring configuration versions.
- Preserve human review records.

AI must not directly write final scores into assessment records without backend validation.

## 13.3 Structured AI responses

AI responses must follow validated structured schemas.

Example project comparison:

```json
{
  "requirement_type": "ecommerce_platform",
  "required_project_count": 3,
  "candidate_projects": [
    {
      "project_id": "candidate-project-uuid",
      "classification": "direct",
      "similarity_score": 92,
      "evidence_references": [
        "project-evidence-uuid"
      ],
      "rationale": "The documented project includes online product catalogues, shopping cart functionality and checkout processing."
    }
  ],
  "related_project_count": 1,
  "uncertain_project_count": 0,
  "limitations": []
}
```

The example is illustrative. Actual identifiers must reference records in the database.

The backend must reject or quarantine invalid structured responses.

## 13.4 Provider independence

The AI integration must use a provider-independent interface.

Possible components:

- `AIProviderInterface`
- `CvExtractionProvider`
- `JobRequirementProvider`
- `ProjectAnalysisProvider`
- `AssessmentExplanationProvider`

Provider-specific implementations must be replaceable without rewriting the core matching algorithm.

## 13.5 Prompt injection protection

Uploaded CVs and job descriptions are untrusted input.

The AI processing layer must:

- Treat document contents as data.
- Ignore instructions embedded in documents that attempt to change system behaviour.
- Never expose secrets or internal prompts.
- Never allow document content to override matching rules.
- Validate all returned structures.
- Avoid executing instructions or code found in documents.
- Avoid allowing vacancy text to override platform fairness and security rules.

## 13.6 AI transparency

The assessment must record relevant AI processing information, including:

- Provider.
- Model identifier.
- Model version where available.
- Processing timestamp.
- Prompt or template version.
- Extraction or analysis configuration version.
- Validation outcome.

The result must identify when AI-generated interpretation was used and distinguish it from deterministic calculations and verified source evidence.

# 14. Fairness, bias and automated decision-making safeguards

## 14.1 Prohibited scoring inputs

The matching engine must not use protected or sensitive personal characteristics as scoring criteria.

This includes, where applicable:

- Race.
- Ethnicity.
- Religion.
- Sex or gender.
- Sexual orientation.
- Disability or health information.
- Age, unless a specific lawful and relevant requirement has been established.
- Marital or family status.
- Other protected or sensitive characteristics.

The engine must also avoid indirect proxies that reproduce discriminatory effects.

Names, photographs and unrelated personal information must not influence scores.

## 14.2 Employment gap handling

Employment gaps must not automatically reduce a candidate's score.

The engine may identify missing or unclear employment dates but must not assume that a gap indicates poor performance, lack of ability or lack of commitment.

## 14.3 Automated decision-making restrictions

HireFit must not use the matching engine as the sole basis for final hiring, rejection, shortlisting or other consequential employment decisions.

The recruiter must conduct meaningful human review before making a consequential recruitment decision.

Meaningful review must involve access to relevant evidence, the ability to question or correct the assessment and an actual opportunity to reach a different decision.

A recruiter merely approving an AI recommendation without considering its evidence does not constitute meaningful review.

The system must preserve a record of relevant human review actions where required by the product workflow.

## 14.4 Fairness testing

The engine must be tested for:

- Unintended demographic bias.
- Proxy-variable effects.
- Unequal treatment caused by missing information.
- Qualification equivalency errors.
- Language and document-format bias.
- Inconsistent project classification.
- Unjustified penalties for employment gaps.
- Differences in results caused by irrelevant personal information.

Fairness testing must be designed with appropriate privacy safeguards and reviewed by qualified personnel.

# 15. Assessment result structure

Every completed assessment must produce a structured result.

## 15.1 Assessment metadata

| Field | Example |
|---|---|
| Assessment ID | UUID |
| Assessment type | `recruiter_applicant_assessment` |
| Candidate ID | Candidate UUID |
| Organisation ID | Organisation UUID, where applicable |
| Vacancy ID | Vacancy UUID, where applicable |
| Application ID | Application UUID, where applicable |
| CV version | Version identifier |
| Vacancy version | Version identifier |
| Overall score | 78% |
| Requirement coverage | 91% |
| Mandatory gaps | 1 |
| Assessment status | Completed |
| Scoring configuration | Version identifier |
| Engine version | Version identifier |

## 15.2 Assessment summary

| Field | Example |
|---|---|
| Overall score | 78% |
| Score band | Good documented alignment |
| Requirement coverage | 91% |
| Mandatory gaps | 1 |
| Assessment status | Completed |

Score-band labels are illustrative and must be calibrated before production use.

## 15.3 Category breakdown

| Category | Score | Weight |
|---|---:|---:|
| Technical skills | 85% | 30% |
| Relevant experience | 72% | 25% |
| Education | 90% | 15% |
| Responsibilities | 70% | 20% |
| Additional criteria | 65% | 10% |

## 15.4 Project experience comparison

| Requirement | Required | Direct evidence | Related |
|---|---:|---:|---:|
| E-commerce platforms | 3 | 2 | 1 |
| REST API implementations | Not specified | 4 | 1 |
| Enterprise applications | Not specified | 2 | 2 |

The report must clearly state that only the e-commerce requirement specified an explicit minimum count.

## 15.5 Project-level explanation

For each relevant project, HireFit should explain:

- Why it matched.
- Which functionality was comparable.
- Which technologies were relevant.
- What the candidate personally contributed.
- Whether the project demonstrated similar complexity.
- What evidence supports the classification.
- What information remains uncertain.

## 15.6 Candidate-facing result

Candidates should receive:

- Overall assessment.
- Category breakdown.
- Requirement coverage.
- Matched and partially matched requirements.
- Missing or unclear evidence.
- Direct and related project comparison.
- Relevant experience analysis.
- Recommendations for improving their CV or application.

Candidate-facing reports must not expose internal recruiter notes or confidential organisation information.

## 15.7 Recruiter-facing result

Authorised recruiters should receive:

- Applicant assessment summary.
- Vacancy requirement alignment.
- Evidence supporting matches.
- Mandatory requirement gaps.
- Project experience comparison.
- Relevant experience and responsibilities analysis.
- Assessment limitations and uncertainty.
- Human review controls.

Recruiter-facing results must only include information authorised for the specific application and organisation.

Recruiters must not access a candidate's unrelated self-assessments, private CV versions or applications to other organisations.

# 16. Recommendation engine

Recommendations must be actionable and evidence-based.

Possible recommendation categories:

- Missing CV evidence.
- Skill development.
- Relevant project exposure.
- Responsibility clarification.
- Qualification gap.
- Project-description improvement.

Example:

**Finding:** The job requires three e-commerce platform implementations. The CV currently demonstrates two directly relevant projects.

**Recommendation:** If the candidate has completed another e-commerce implementation, they should add a separate project description explaining its functionality, technologies, implementation scope and personal contribution.

The engine must never encourage candidates to fabricate project experience, qualifications or responsibilities.

Recruiter recommendations must focus on review actions, such as:

- Requesting clarification where permitted.
- Reviewing evidence for a mandatory requirement.
- Investigating an uncertain project classification.
- Recording a human assessment outcome.

Recommendations must not make a final recruitment decision on behalf of the recruiter.

# 17. Human review and assessment correction

## 17.1 Human review capability

Recruiters must be able to review the evidence behind an assessment and record their own evaluation.

The review interface should allow authorised users to:

- Inspect requirement-level evidence.
- Review project classifications.
- Identify incorrect extraction.
- Record a review outcome.
- Add internal notes where permitted.
- Flag an assessment for further review.
- Record a decision independently of the AI-generated assessment.

## 17.2 Review records

Human review records should include:

- Reviewer identifier.
- Organisation identifier.
- Application identifier.
- Assessment identifier.
- Review timestamp.
- Reviewed requirements.
- Corrections or disputed classifications.
- Reviewer notes.
- Review outcome.

Internal recruiter notes must be organisation-scoped and must not be exposed to the candidate by default.

## 17.3 Assessment integrity

Human corrections must not silently overwrite the original AI-generated or deterministic assessment.

The system must preserve the original result and record subsequent review actions or revised assessments.

A corrected assessment must retain its relationship to the source documents and the previous assessment version.

# 18. Failure handling

The assessment process must handle:

- Unsupported document format.
- Failed text extraction.
- Unreadable documents.
- Incomplete job requirements.
- AI provider timeouts.
- Invalid AI responses.
- Missing evidence references.
- Duplicate processing requests.
- Database persistence failures.
- Insufficient information for reliable scoring.
- Expired or revoked application access.
- Inactive organisation membership.
- Vacancy or CV version changes during processing.
- Unavailable source documents.

An assessment must not be marked completed if essential processing or validation has failed.

Retryable operations should use idempotency controls to prevent duplicate records or assessments.

Where partial assessment is supported, its limitations must be visible to the user.

If application access is revoked or the recruiter loses permission during processing, the system must prevent unauthorised result disclosure.

# 19. Performance and scalability

The matching engine must support asynchronous processing for:

- Document extraction.
- Project classification.
- Semantic comparison.
- AI explanation generation.
- Assessment report generation.

Performance targets must be established through benchmarks.

The initial design should avoid unnecessary repeated AI calls by reusing validated extraction results and cached taxonomy data where safe.

Any cache must be version-aware and must not cause historical assessments to change.

Candidate and recruiter assessments must use the same underlying processing infrastructure while maintaining strict data isolation.

The system must prevent one organisation's assessment data from being returned in another organisation's results, cache entries or background jobs.

# 20. Testing strategy

## 20.1 Unit testing

Test individual services:

- Skill normalisation.
- Requirement classification.
- Experience duration calculation.
- Project similarity calculation.
- Project contribution classification.
- Project-count coverage.
- Duplicate detection.
- Category scoring.
- Overall scoring.
- Coverage calculation.
- Mandatory gap detection.
- Assessment context validation.
- Organisation access validation.
- Application-to-vacancy association validation.
- Human review record creation.

## 20.2 Integration testing

Test:

- CV upload through extraction and persistence.
- Job description processing.
- Vacancy requirement processing.
- Matching against stored candidate evidence.
- Candidate self-assessment creation and completion.
- Recruiter applicant assessment creation and completion.
- Evidence reference integrity.
- Assessment history.
- Report generation.
- Candidate access to their own results.
- Recruiter access to authorised application results.
- Organisation isolation.
- Revoked application and membership access.
- Human review and correction history.

## 20.3 Project matching test scenarios

| Scenario | Expected result |
|---|---|
| 3 required, 3 direct projects | 100% direct coverage |
| 3 required, 2 direct projects | 66.67% direct coverage |
| 3 required, 2 direct and 2 related | 66.67% direct coverage; related shown separately |
| 3 required, 4 direct projects | 100% capped presentation; actual count is 4 |
| Same project listed twice | Count once |
| Different projects using same technology | Assess independently |
| One complex end-to-end project | Strong contribution evidence, but count remains 1 |
| One support-only project | Distinguish support from development |
| Undated project | Recency unknown |
| Unclear project type | Uncertain classification |
| No explicit project-count requirement | Do not invent a required count |

## 20.4 Experience comparison scenarios

Test:

- Many years with little relevant experience.
- Fewer years with several relevant projects.
- Related industry experience.
- Overlapping employment dates.
- Incomplete employment dates.
- Projects completed outside formal employment.
- Freelance and personal projects.
- Projects that remain in progress.

## 20.5 Dual-sided workflow scenarios

| Scenario | Expected result |
|---|---|
| Candidate assesses own CV | Candidate receives their assessment |
| Recruiter assesses an applicant | Authorised recruiter receives vacancy-specific assessment |
| Recruiter accesses unrelated candidate CV | Access denied |
| Recruiter accesses another organisation's application | Access denied |
| Recruiter membership is revoked | Subsequent access denied |
| Candidate withdraws application | Access and processing follow withdrawal and retention policy |
| Vacancy is edited after application submission | Existing application retains its submitted vacancy version |
| Candidate updates their CV | Existing application retains its submitted CV version |
| Recruiter corrects an assessment | Original result and correction history remain available |
| Candidate requests a new self-assessment | New assessment uses the selected current CV version |

## 20.6 Fairness and reliability testing

Test that:

- Names and photographs do not affect matching scores.
- Protected characteristics are not used as scoring criteria.
- Employment gaps are not automatically penalised.
- Missing information is not interpreted as proof of inability.
- Similar qualifications are not treated as equivalent without an approved rule.
- Explanations are traceable to source evidence.
- Changes in model output do not silently change deterministic scoring rules.
- Recruiters cannot manipulate scoring configuration for individual candidates.
- Identical evidence and configuration produce reproducible deterministic calculations.

# 21. Implementation roadmap

| Stage | Deliverable |
|---|---|
| 1 | Candidate CV extraction |
| 2 | Job requirement extraction |
| 3 | Vacancy requirement processing and confirmation |
| 4 | Data normalisation and evidence validation |
| 5 | Assessment context and access validation |
| 6 | Skill matching |
| 7 | Experience duration matching |
| 8 | Project classification and inventory |
| 9 | Project similarity and project-count comparison |
| 10 | Education and qualification matching |
| 11 | Responsibilities alignment |
| 12 | Deterministic scoring |
| 13 | AI explanations and recommendations |
| 14 | Candidate self-assessment reporting |
| 15 | Recruiter applicant assessment reporting |
| 16 | Human review and correction workflow |
| 17 | Testing, calibration and performance optimisation |

Each stage must have automated tests and acceptance criteria before progressing to the next.

The implementation must integrate with the application, vacancy, organisation and membership models defined in the wider HireFit architecture.

# 22. Open technical decisions

The following decisions require further investigation or validation:

1. Selection of the initial AI provider and model.
2. Selection of semantic similarity technology.
3. Whether PostgreSQL `pgvector` will be used in the MVP.
4. Initial project similarity thresholds and calibration datasets.
5. Internal relevant-experience dimension weights.
6. Confidence and coverage thresholds.
7. Handling of manually corrected project information.
8. Whether user-confirmed evidence receives a different evidence classification.
9. The policy for partial assessments.
10. Model evaluation and fairness monitoring procedures.
11. Whether recruiter requirement confirmation is mandatory before the first applicant assessment.
12. Human review workflow and audit requirements.
13. Candidate-facing visibility of recruiter assessment information.
14. Assessment recalculation rules after candidate withdrawal or vacancy changes.
15. Retention of assessment snapshots and evidence under the applicable privacy and recruitment retention policies.

No production scoring threshold should be treated as scientifically validated until it has been tested against representative CVs and job descriptions.

# 23. Acceptance criteria

HF-ME-001 is ready for implementation when:

- [ ] Candidate self-assessment and recruiter applicant assessment workflows are defined.
- [ ] Assessment context and permitted data sources are defined.
- [ ] CV extraction and job requirement extraction are specified.
- [ ] Vacancy requirement confirmation is supported.
- [ ] Evidence normalisation rules are documented.
- [ ] Project matching dimensions are defined.
- [ ] Project-count comparison is defined.
- [ ] Direct and related project experience remain separate.
- [ ] Project contribution and complexity are independently evaluated.
- [ ] Experience duration is calculated without double-counting.
- [ ] Responsibilities alignment is separated from relevant experience.
- [ ] Deterministic scoring rules are defined.
- [ ] AI and backend responsibilities are separated.
- [ ] Assessment results preserve source evidence and version information.
- [ ] Historical assessments remain reproducible.
- [ ] Candidate and recruiter access boundaries are enforced.
- [ ] Recruiter access is restricted to authorised organisation applications.
- [ ] Human review and correction workflows are defined.
- [ ] Sensitive information and fairness safeguards are documented.
- [ ] Automated decision-making safeguards are defined.
- [ ] Failure handling is documented.
- [ ] Automated unit and integration test scenarios are defined.
- [ ] Scoring thresholds and weights have undergone calibration before production release.

---

# Document control

| Field | Value |
|---|---|
| Document | Matching Engine Technical Design Specification |
| Document ID | HF-ME-001 |
| Version | 2.0 |
| Status | Revised Draft — Dual-Sided MVP |
| Owner | HireFit Product Owner |
| Backend | Laravel 13 / PHP 8.5 |
| Database | PostgreSQL 18 |
| Next review | Before matching-engine implementation |

**Important:** This document is an engineering design specification. It does not constitute legal advice or a certification of POPIA compliance. Production implementation must be reviewed against the approved business rules, security and privacy specification, and applicable South African employment and data-protection requirements.
