# HireFit — Documentation Change Set
**Document ID:** HF-DC-001  
**Version:** 1.0  
**Status:** Approved requirements change  
**Date:** 6 November 2026  
**Related documents:**
- HF-SRS-001 — Software Requirements Specification
- HF-US-001 — User Stories and Acceptance Criteria
- HF-BR-001 — Business Rules and Matching Engine Specification

---

# 1. Change overview

## 1.1 Objective

Extend HireFit's experience-matching capabilities to evaluate not only how many years of experience a candidate has, but also the type, quantity, relevance, complexity and delivery responsibilities of projects documented in their CV.

The system must compare the experience explicitly required by a job description against the experience supported by the candidate's CV.

The objective is to produce a more meaningful and explainable assessment of practical experience.

## 1.2 Approved product decisions

1. Experience duration and project experience must be evaluated separately.
2. Explicit project-count requirements must be compared against the number of distinct, directly evidenced projects.
3. Related projects must be identified separately from direct project matches.
4. Project similarity must consider business purpose, functionality, architecture, technologies and responsibilities.
5. Project complexity and the candidate's actual contribution must influence evidence strength.
6. Project recency must be considered where relevant.
7. Missing information must not be treated as proof that experience does not exist.
8. Duplicate project references must not inflate project counts.
9. The matching engine must explain project gaps and transferable experience.
10. The existing overall scoring weights remain unchanged.

---

# 2. SRS updates — HF-SRS-001

The following functional requirements must be added to the experience and matching sections.

| Requirement ID | Requirement |
|---|---|
| FR-059 | The system shall extract distinct projects and substantial project engagements from uploaded CVs. |
| FR-060 | The system shall classify extracted projects by project type, business domain and technical characteristics where evidence permits. |
| FR-061 | The system shall extract project responsibilities, technologies, functionality, duration, delivery status and candidate contribution where available. |
| FR-062 | The system shall identify explicit project-count and project-type requirements from submitted job descriptions. |
| FR-063 | The system shall compare required project counts against distinct, directly evidenced candidate projects. |
| FR-064 | The system shall distinguish direct project matches from closely related and transferable project experience. |
| FR-065 | The system shall assess project similarity using documented functionality, domain, architecture, technologies and delivery activities. |
| FR-066 | The system shall assess project complexity and candidate contribution when sufficient evidence is available. |
| FR-067 | The system shall evaluate relevant experience duration separately from project volume. |
| FR-068 | The system shall consider project recency where relevant to the job requirements. |
| FR-069 | The system shall detect potential duplicate project records and prevent duplicate counting. |
| FR-070 | The system shall identify uncertain or insufficient project evidence without presenting it as confirmed absence of experience. |
| FR-071 | The system shall provide a project experience comparison in assessment results. |
| FR-072 | The system shall explain direct project-count gaps, transferable experience and evidence limitations. |
| FR-073 | The system shall preserve the project evidence and matching rationale used to generate an assessment. |

## 2.1 Assessment output requirements

The assessment result must include a dedicated **Project Experience Comparison** section containing:

- Required project type.
- Required project count, if specified.
- Directly evidenced project count.
- Closely related project count.
- Other transferable project experience.
- Project similarity explanations.
- Candidate contribution and responsibilities.
- Project complexity alignment.
- Project recency.
- Evidence quality and confidence.
- Direct project-count coverage, where applicable.
- Identified gaps and recommendations.

The system must not manufacture a project-count requirement where the job description does not specify one.

---

# 3. User story updates — HF-US-001

The following stories extend the existing matching and assessment epics.

## Epic 4 — CV-to-job matching

### US-029 — Extract project experience

**As a** job seeker,  
**I want** HireFit to identify projects documented in my CV,  
**So that** my practical experience can be evaluated beyond employment dates and job titles.

Acceptance criteria:

- Given an uploaded CV containing project descriptions, when extraction completes, then the system identifies distinct project entries where possible.
- Given a project description, when it is processed, then the system extracts available project type, technologies, functionality and responsibilities.
- Given missing project information, when extraction completes, then the missing fields are recorded as unknown rather than fabricated.
- Given multiple references to the same project, when duplicate detection runs, then potential duplicates are flagged for reconciliation.

### US-030 — Compare required project counts

**As a** job seeker,  
**I want** HireFit to compare the number of projects required by a job with the number of relevant projects in my CV,  
**So that** I can understand whether my practical project experience meets the requirement.

Acceptance criteria:

- Given a job requiring at least three e-commerce projects, when my CV contains two distinct directly evidenced e-commerce projects, then the system reports two of three.
- Given related inventory management experience, when the comparison is generated, then that experience is shown separately and is not silently counted as a direct e-commerce project.
- Given a job with no explicit project-count requirement, when the assessment runs, then the system does not invent a required number.
- Given uncertain project evidence, when the assessment runs, then the system identifies the uncertainty.

### US-031 — Evaluate project similarity

**As a** job seeker,  
**I want** HireFit to compare what my previous projects actually did with the work required by a job,  
**So that** related experience is recognised even when project titles differ.

Acceptance criteria:

- Given two projects with different names but similar business functionality, when matching runs, then the system can identify their functional similarities.
- Given a project using a related technology but performing a different function, when matching runs, then the system does not classify it as an exact project match.
- Given a project with insufficient supporting details, when matching runs, then the system identifies the evidence limitation.

### US-032 — Evaluate project complexity and contribution

**As a** job seeker,  
**I want** HireFit to consider the complexity of my projects and my actual contribution,  
**So that** project participation is not treated as equivalent to independently delivering a complete solution.

Acceptance criteria:

- Given evidence of end-to-end development, when matching runs, then the system records the documented development contribution.
- Given evidence of maintenance or support only, when matching runs, then the system distinguishes it from new solution development.
- Given documented integrations, modules or deployment responsibilities, when matching runs, then these can contribute to project complexity evaluation.
- Given insufficient complexity evidence, when matching runs, then the system does not assume enterprise-scale delivery.

### US-033 — Evaluate project recency

**As a** job seeker,  
**I want** HireFit to consider when I completed or worked on relevant projects,  
**So that** the assessment reflects the relevance of my recent practical experience.

Acceptance criteria:

- Given dated project evidence, when matching runs, then the system considers project recency.
- Given an undated project, when matching runs, then the system records its recency as unknown.
- Given older but relevant experience, when matching runs, then it is not automatically discarded.

## Epic 5 — AI assessment and recommendations

### US-034 — Explain experience and project gaps

**As a** job seeker,  
**I want** HireFit to explain how my experience compares with the job's requirements,  
**So that** I know what evidence or experience I may need to strengthen.

Acceptance criteria:

- Given a job requiring specific years of experience, when the assessment runs, then required and evidenced duration are compared.
- Given an explicit project-count requirement, when the assessment runs, then required and evidenced project counts are displayed.
- Given related project experience, when the assessment runs, then its transferable value is explained separately.
- Given a project-experience gap, when recommendations are generated, then they explain the missing evidence or experience without fabricating qualifications.
- Given an assessment, when the report is downloaded, then the project comparison and its supporting explanations are included.

---

# 4. Business rules updates — HF-BR-001

The following rules are approved additions to the existing business rules specification.

| Rule ID | Rule |
|---|---|
| BR-058 | Identify distinct projects and substantial project engagements in CV evidence. |
| BR-059 | Classify projects by type and domain using an extensible taxonomy. |
| BR-060 | Extract project characteristics and candidate responsibilities only where supported by evidence. |
| BR-061 | Extract explicit project-type and project-count requirements from job descriptions. |
| BR-062 | Compare direct, related, transferable and uncertain project experience separately. |
| BR-063 | Calculate direct project-count coverage when a job specifies a minimum count. |
| BR-064 | Evaluate project similarity beyond keyword or title matching. |
| BR-065 | Distinguish project leadership, development, contribution, maintenance and support. |
| BR-066 | Evaluate experience duration and project volume as separate dimensions. |
| BR-067 | Assess project complexity using documented characteristics. |
| BR-068 | Consider project recency without automatically rejecting older relevant experience. |
| BR-069 | Detect duplicates and avoid counting the same project multiple times. |
| BR-070 | Include project experience in the relevant-experience scoring category. |
| BR-071 | Do not make unsupported claims about candidate project experience. |
| BR-072 | Include a dedicated project experience comparison in assessment reports. |
| BR-073 | Preserve evidence, matching rationale and assessment version information. |

The detailed definitions and examples for these rules must be maintained in the master HF-BR-001 specification.

---

# 5. Matching-engine scoring updates

## 5.1 Overall scoring model

The approved category weights remain:

| Category | Weight |
|---|---:|
| Technical/professional skills | 30% |
| Relevant experience | 25% |
| Education and qualifications | 15% |
| Responsibilities alignment | 20% |
| Additional job-specific criteria | 10% |
| **Total** | **100%** |

## 5.2 Relevant experience — 25%

The relevant-experience category must consider:

1. Relevant professional experience duration.
2. Directly relevant project volume.
3. Project-type similarity.
4. Related and transferable project experience.
5. Project complexity.
6. Candidate contribution and delivery responsibility.
7. Project recency.
8. Evidence quality and confidence.

The system must not assume that a greater number of projects automatically means better experience. A smaller number of substantial, highly relevant projects may provide stronger evidence than many unrelated projects.

## 5.3 Responsibilities alignment — 20%

This category must evaluate whether the candidate has actually performed the responsibilities specified in the job description.

Examples include:

- Designing software solutions.
- Developing backend services.
- Building frontend interfaces.
- Designing and querying databases.
- Integrating APIs.
- Testing and debugging applications.
- Deploying and maintaining production systems.
- Collaborating with stakeholders.

The same project evidence may support both project relevance and responsibility evidence, but the same achievement must not be awarded duplicate scoring merely because it appears in both categories.

## 5.4 Project-count coverage

Where a job specifies a minimum project count:

**Direct project-count coverage:**

`Directly evidenced matching projects / Required projects × 100`

Example:

- Required: 3 e-commerce projects.
- Directly evidenced: 2.
- Related: 1 inventory management project.
- Direct coverage: 66.7%.

Related projects must be displayed separately. They may influence the broader project similarity assessment but must not silently increase the direct project count.

Project-count coverage is an explanatory metric. It is not automatically the same as the relevant-experience category score.

## 5.5 Evidence classification

The system must distinguish:

- **Direct evidence:** The CV clearly documents the relevant project or activity.
- **Related evidence:** The CV documents comparable or transferable experience.
- **Partial evidence:** Some relevant details exist, but the match is incomplete.
- **Uncertain evidence:** The available information is insufficient to classify confidently.
- **Not evidenced:** The CV does not currently demonstrate the requirement.

"Not evidenced" must never be presented as proof that the candidate has no such experience.

---

# 6. Database and data-model implications

The database design must support the new project-based matching requirements.

The following entities must be considered:

| Entity | Purpose |
|---|---|
| `candidate_projects` | Stores distinct projects extracted from or provided by a candidate. |
| `project_types` | Maintains the extensible project classification taxonomy. |
| `project_technologies` | Links projects to documented technologies. |
| `project_responsibilities` | Records the candidate's documented contributions. |
| `project_evidence` | Stores source references supporting extracted project details. |
| `job_requirements` | Stores job requirements, including project type and required project count. |
| `requirement_matches` | Records the candidate's evidence-based match against each requirement. |
| `project_match_results` | Records project similarity, classification and matching rationale. |
| `assessment_results` | Preserves the final assessment and scoring breakdown. |

The schema must also support:

- Potential duplicate-project detection.
- Unknown and incomplete project details.
- Project dates and completion status.
- Project evidence provenance.
- Assessment versioning.
- Historical scoring configuration snapshots.
- Reproducible assessment results.

These are logical data entities; their final table structure, cardinalities, indexes and constraints will be defined in the database design document.

---

# 7. AI and matching-engine responsibilities

The AI layer may:

- Extract project descriptions from CVs.
- Identify project types and relevant characteristics.
- Interpret project similarity.
- Identify related or transferable project experience.
- Explain the relationship between project evidence and job requirements.
- Identify missing information and suggest clarifying details.

The deterministic backend must:

- Validate extracted data.
- Resolve project records and potential duplicates.
- Apply approved matching rules.
- Calculate project-count coverage.
- Calculate category and overall scores.
- Preserve assessment evidence and scoring configuration.
- Enforce ownership, privacy and access-control rules.

The AI must not independently determine or invent the final numerical score.

CVs and job descriptions must be treated as untrusted input. Instructions embedded in uploaded documents must never override HireFit's system instructions or business rules.

---

# 8. Definition of done for this change

The experience and project-matching enhancement is ready for implementation when:

- [ ] SRS requirements have been incorporated.
- [ ] User stories and acceptance criteria have been incorporated.
- [ ] Business rules have been incorporated.
- [ ] Project taxonomy and classification approach have been defined.
- [ ] Database entities and relationships have been designed.
- [ ] Project-count and similarity calculations have been specified.
- [ ] Scoring rules prevent duplicate credit.
- [ ] Assessment reports include project comparisons.
- [ ] Test scenarios cover direct, related, uncertain and duplicate projects.
- [ ] Privacy and evidence provenance requirements are addressed.
- [ ] Historical assessments preserve the rules and evidence used at assessment time.

**Change approval:** Approved by product owner through the HireFit requirements discussion on 6 November 2026.