# HireFit Match Scoring Calibration and Validation

**Status** — Proposed review pack, 17 December 2026. No calibration, independent review or production approval has been completed.

## 1. Scope and authority

This pack provides synthetic cases and expected results for HF-ME-001 §§5–12, following [Match Scoring Research and Design](MATCH-SCORING-RESEARCH-AND-DESIGN.md). HF-SRS-001 v2.1 FR-032–051 and FR-127–145 and HF-US-001 v2.2 US-013–021, US-033–034 and US-054–057/062–064 govern the requirements. HF-BR-001 §8 and HF-ME-001 provide working calculation rules. The four survey responses provide preliminary context only.

The examples use the existing provisional category and requirement weights. The cases are fictional and are not evidence of predictive validity. All values below are expected results for future review and testing.

## 2. Calculation reference

| Category | Working weight |
|---|---:|
| Technical and professional skills | 30% |
| Relevant experience | 25% |
| Education and qualifications | 15% |
| Responsibilities alignment | 20% |
| Additional job-specific criteria | 10% |

Use fully matched 1.00, partially matched 0.50 and not evidenced 0.00. Requirement weights are mandatory 3, preferred 2 and optional 1. Exclude not-assessable requirements from the category score denominator and report them separately. Evidence coverage is evaluated requirement weight divided by total applicable requirement weight, multiplied by 100. An evaluated requirement with no supporting evidence is not evidence of inability. Use the same definitions of evaluated and not assessable in scoring and coverage.

Category score is 100 × sum of evidence score times requirement weight divided by sum of assessable requirement weights. Overall score is the sum of each category score times its weight. Keep full precision until display. A category with no assessable requirements has no score. Until an approved versioned policy specifies otherwise, show the overall result as incomplete when a weighted category has no score. An empty applicable set has undefined coverage.

## 3. Synthetic calculation cases

| ID | Input | Expected result |
|---|---|---|
| CAL-01 | One category has a fully matched mandatory requirement, partially matched preferred requirement and not-assessable optional requirement. | Score 100 × (3 + 1) / 5 = 80. Coverage 5 / 6 × 100 = 83.33%. Explain the excluded requirement. |
| CAL-02 | One category has a fully matched mandatory requirement and a preferred requirement with no supporting evidence. Both can be evaluated. | Score 100 × 3 / 5 = 60. Coverage 100%. Show the preferred evidence gap. |
| CAL-03 | One mandatory requirement is not evidenced and one preferred requirement is fully matched. | Score 100 × 2 / 5 = 40. Coverage 100% if both can be evaluated. Flag the mandatory gap separately. No automatic rejection. |
| CAL-04 | Category scores in the order above are 90, 80, 100, 70 and 60. | Overall 27 + 20 + 15 + 14 + 6 = 82. Report coverage separately. |
| CAL-05 | The education category has no assessable requirements, and the other categories have scores. | Education is not assessable. Overall result is incomplete under the proposed handling; no silent redistribution. Record applicable and evaluated weights. |
| CAL-06 | A vacancy specifies three direct projects. Evidence contains two distinct direct projects and two related projects. | Direct count 2, related count 2, direct coverage 66.67%. The related projects do not increase the direct count. |
| CAL-07 | Four distinct direct projects satisfy a minimum of three. | Show count 4 and capped direct coverage 100%. If no count is stated, show the count without inventing a minimum. |
| CAL-08 | The same project appears in a CV and portfolio, with one additional distinct project. | Count two distinct projects. Preserve both references to the duplicate. Flag uncertain duplicates for review. |
| CAL-09 | Two relevant employment periods run 1 Jan 2023–31 Dec 2024 and 1 Jan 2024–31 Dec 2025. | The union covers 1 Jan 2023–31 Dec 2025. Do not count the overlapping year twice. Document date granularity and duration convention. |
| CAL-10 | No requirements are applicable, or all applicable requirements cannot be assessed. | No numeric category score. Coverage is undefined for an empty applicable set and 0% for a nonempty wholly unevaluable set. Explain the limitation. |

## 4. Evidence and workflow cases

| ID | Scenario | Expected result |
|---|---|---|
| EVD-01 | Vacancy requires Laravel; CV documents PHP and a different framework. | Record related knowledge and differences. Do not claim direct Laravel experience. |
| EVD-02 | Candidate supported a complex platform but did not design or build its main modules. | Record platform complexity separately from the candidate’s documented contribution. |
| EVD-03 | A personal project documents the required activity; a formal role has an unrelated title. | Assess the relevant activity when evidence is eligible. Do not infer experience from the title. |
| EVD-04 | An essential qualification is not evidenced; a desirable certification is also absent. | Show separate mandatory and desirable gaps. Preserve uncertainty and human review. |
| EVD-05 | Dates are missing or a project description is incomplete. | Report unknown information. Apply documented completeness rules before assessment eligibility. Do not invent dates or project details. |
| EVD-06 | An employment gap is added while relevant evidence remains unchanged. | No automatic score penalty for the gap. |
| EVD-07 | Only name, photograph or unrelated personal details change. | Identical deterministic score and coverage. Review proxy effects separately. |
| EVD-08 | Candidate submits without a CV, then supplies a validated CV. | Submission succeeds if otherwise eligible. Assessment remains blocked until validated evidence and other prerequisites are present. Pin the version used. |
| EVD-09 | A later CV upload changes a completed assessment’s inputs. | Preserve the prior assessment and its version. A new assessment uses an explicitly selected version. |
| EVD-10 | The same authorised evidence, requirements and configuration are used in both assessment workflows. | Identical deterministic results. Each view exposes only permitted fields. |
| EVD-11 | Recruiter access is revoked after withdrawal or final rejection. | Ordinary recruiter assessment and supporting-evidence access ends. Exceptional access requires separate authorisation. |
| EVD-12 | AI explanation contradicts a computed result or supplies an unsupported qualification. | Reject or correct the explanation. Preserve the deterministic result and source references. |

## 5. Calibration procedure

1. Prepare a representative, authorised set of CV and vacancy pairs across roles, industries, career stages, document formats and experience sources. Record provenance, permissions and limitations. Keep personal data access limited to the review purpose.
2. Have qualified reviewers independently label requirement importance, evidence references, direct and related matches, project contribution and uncertainty. Record disagreements and adjudication. Keep a held-out set separate from tuning data.
3. Compare engine classifications with reviewer labels. Report agreement, error types, coverage and results by relevant role and document format. Examine cases where evidence is missing and where transferable experience is overlooked.
4. Evaluate proposed weight and threshold changes against the same held-out cases. Record sensitivity to changes, changes in mandatory gaps and cases where a result changes substantially. Keep the existing configuration version for comparison.
5. Review fairness and privacy with qualified reviewers. Where lawful and appropriate, assess group effects using separately governed data. Examine proxy variables and language or format effects. Avoid inferring protected characteristics from CVs.
6. Record decisions, limitations and unresolved cases. The Product Owner decides policy changes, the Technical Lead reviews calculation integrity, Security/Privacy reviews data handling and fairness safeguards, and QA records independent test evidence. Release approval remains separate.

## 6. Open decisions and review record

| Topic | Required review | Status |
|---|---|---|
| Category and internal project weights | Compare provisional values on representative cases. Record configuration versions. | Pending Product Owner and Technical Lead review |
| Project similarity and coverage thresholds | Calibrate direct, related, transferable and uncertain classifications. Examine false matches. | Pending Technical Lead and QA evidence |
| Missing categories and partial results | Confirm interpretation and any future normalisation policy. | Pending Product Owner and Technical Lead review |
| Evidence access, privacy and fairness | Review permissions, data sources, proxy effects and revocation. | Pending Security/Privacy and QA evidence |
| Candidate comparison and ranking | Preserve PO-PACK-03 open policy and access boundaries. | Pending Product Owner decision |

Record each reviewer, date, evidence reference, outcome and rationale in the review register when a decision is made. No approval is recorded by this pack.
