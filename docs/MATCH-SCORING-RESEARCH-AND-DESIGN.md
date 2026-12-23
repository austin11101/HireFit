# HireFit Match Scoring Research and Design

**Document status** — Proposed design and research interpretation for review, 17 December 2026. Product Owner, Technical Lead, Security/Privacy and QA approvals remain separate. No implementation is authorised.

## 1. Authority and research scope

HF-SRS-001 v2.1 §§4.4 and 5.1–5.3, HF-US-001 v2.2 US-013–021, US-033–034 and US-054–057/062–064 govern requirements. HF-BR-001 §8 and HF-ME-001 §§5–12 contain the existing working scoring design. This proposal maps research factors to those sources. Existing weights and thresholds remain working values pending validation.

Source — `HireFit Recruitment and Candidate Matching Research Survey.csv`, supplied export. Four responses were received, all South African and all identifying entry-level/graduate experience. One selected recruiter as their respondent group and three selected job seeker groups. The recruiter section has one response per populated question. Findings are exploratory and cannot establish population preferences or numerical weights. Some multiple-selection answers exceed the stated limits, so selection counts are descriptive. No respondent names or raw responses are reproduced here.

| Survey evidence | Observation | Design implication |
|---|---|---|
| B4–B8 | One recruiter rated relevant experience, responsibilities and qualifications 5/5, technical skills and individual contribution 3/5 and 2/5 respectively. They favoured directly relevant experience in B7. | Compare performed responsibilities and relevance, with contribution assessed separately from project similarity. Ratings are one person's views. |
| B9, B12–B14, D1–D5 | The recruiter selected several non-employment sources, favoured strong core experience despite missing preferred skills, and distinguished mandatory from desirable requirements. Scenario responses emphasise contribution and relevant experience. | Evaluate evidence from eligible sources against the stated requirement. Keep desirable gaps separate and avoid automatic penalties for employment gaps. |
| C5, C8–C12 | All four respondents selected relevant experience and three selected qualifications as important to employers. Two include projects regularly, one sometimes and one has projects they struggle to present. All four considered non-employment experience potentially relevant under differing conditions. | Offer clear project evidence prompts and explanations. Treat transferability and relevance as context dependent. |
| C15–C17, E2–E3 | All four preferred an honest lower score with explanations. Open responses raised transparency, privacy, bias and overlooked transferable skills. | Show evidence, limitations and actionable gaps. Keep human review and privacy controls visible. |

The survey does not settle comparison or ranking policy, approve new features or establish statistical fairness. PO-PACK-03 remains open.

## 2. Factor mapping

| Factor | Existing category or control | Evidence and treatment |
|---|---|---|
| Technical skills | Technical/professional skills | Match exact or normalised skills and record practical usage. Related technology can support partial alignment with an explanation. |
| Relevant experience and duration | Relevant experience | Compare role activities and supported dates. Deduplicate overlapping periods and distinguish total from relevant duration. |
| Project relevance and volume | Relevant experience | Compare explicit project types and counts. Show direct, related, transferable and uncertain projects separately. Count each distinct project once per requirement. |
| Complexity and individual contribution | Relevant experience | Use documented scope, workflows, delivery responsibilities and outcomes. A title or project name alone cannot establish contribution or complexity. |
| Responsibilities | Responsibilities alignment | Match duties actually performed to advertised duties. Explain the specific activity and source. |
| Qualifications and certifications | Education and qualifications | Compare field, level, completion and approved equivalencies. Keep mandatory and desirable criteria distinct. |
| Transferable skills and industry | Relevant experience or job-specific criteria, according to the requirement | Document the shared activity and differences. Avoid awarding the same evidence twice for the same requirement. |
| Recency | Relevant experience | Use dates when known and relevant to the requirement. Unknown dates remain unknown. Older experience alone is not a rejection reason. |
| Evidence quality and non-employment projects | Evidence controls within relevant categories | Distinguish declared claims from documented activities and supporting material. Personal, academic, freelance and open-source work may support relevant requirements. Do not infer independent verification from a CV claim. |
| Mandatory and desirable status | Requirement classification across categories | Record importance separately, show mandatory gaps and avoid automatic rejection. Ambiguous wording needs confirmation. |

Project dimensions remain within the 25% relevant-experience category. Responsibilities retain their 20% category. A source may support distinct requirements when the rationale is recorded. Avoid counting the same fact twice within a requirement.

## 3. Calculation and evidence rules

1. Validate assessment access and pin the CV, vacancy or authorised job description, requirement snapshot, engine and scoring configuration versions. Recruiter assessment requires a supplied and validated application CV under PO-PACK-02.
2. Classify each confirmed requirement by category and importance. Retain its source text and identifier. Ask for confirmation of ambiguous mandatory wording.
3. Record evidence references, direct/related/transferable classification, rationale, limitations and provenance. Distinguish fully matched, partially matched, not evidenced and not assessable. Missing evidence does not prove absent ability.
4. Apply the working values of 1.00, 0.50 and 0.00 respectively to the first three statuses. Exclude not-assessable requirements from the category denominator. Suggested importance weights are mandatory 3, preferred 2 and optional 1.
5. Calculate category score as 100 × sum of evidence score × requirement weight divided by sum of assessable requirement weights. Calculate coverage separately as evaluated requirement weight divided by total applicable requirement weight × 100. Document which requirements are assessable and why. Flag inadequate evidence and report mandatory gaps separately.
6. Use the existing working category weights of 30% skills, 25% relevant experience, 15% education, 20% responsibilities and 10% additional criteria. If a category cannot be assessed, report the incomplete result and its coverage until a versioned policy for that case is approved. Do not silently redistribute weight.
7. Generate explanations from the recorded evidence and deterministic results. Preserve historical results when inputs or rules change. Human reviewers retain hiring responsibility.

### Worked example

For one category, a mandatory requirement is fully matched (weight 3), a preferred requirement is partially matched (weight 2), and an optional requirement is not assessable (weight 1). The category score is 100 × (3 × 1 + 2 × 0.5) / 5 = 80. Coverage is 5 / 6 × 100 = 83.33%. The report explains the excluded item. A not-evidenced requirement remains distinct from an item that cannot be evaluated reliably.

For three explicitly required projects, two distinct direct matches yield 66.67% direct project coverage. Related projects appear separately. With no explicit count, report relevant projects without inventing a target. Duplicate descriptions do not increase the count.

## 4. Explanation and safeguards

Each requirement result should show the requirement, evidence references, classification, rationale, uncertainty and any missing information. Display compatibility and coverage separately. Flag mandatory gaps even when the overall score is high. Show practical next steps without fabricating qualifications or achievements.

Exclude names, photographs and unrelated personal characteristics from scoring. Avoid using job title, employment gaps or industry labels as substitutes for demonstrated work. Apply role and application access controls to evidence views. The same core scoring rules apply to self and recruiter assessments under the same configuration. AI explanations cannot change deterministic scores. No automatic hiring or rejection follows from a score.

## 5. Validation and decisions

The [calibration and validation pack](MATCH-SCORING-CALIBRATION-AND-VALIDATION.md) provides synthetic cases, expected calculations and a review procedure.

| Scenario | Expected result | Review owner |
|---|---|---|
| Direct versus related framework | Direct evidence receives its own classification, related evidence remains explicitly related. | QA / Technical Lead |
| Three required projects, two direct and two related | 66.67% direct coverage, related shown separately. | QA |
| Same project appears in CV and portfolio | Count once per requirement, preserve provenance. | QA / Technical Lead |
| Strong practical work with an employment gap | Evaluate relevant work without an automatic gap penalty. | QA / Product Owner |
| Missing mandatory certification | Flag the evidence gap, show explanation and allow human review. | QA |
| Missing or ambiguous evidence | Distinguish not evidenced from not assessable, show coverage and limitations. | QA / Technical Lead |
| Same evidence and configuration in both workflows | Same deterministic result, with role-appropriate access and presentation. | QA / Security/Privacy |
| Irrelevant personal details changed | Scores remain unchanged. Review proxy effects and document bias testing. | QA / Security/Privacy |

The Technical Lead should review reproducibility, deduplication, coverage handling and calculation boundaries. QA should prepare representative, independently labelled cases and check results across roles, industries and document formats. Security/Privacy should review evidence access and data use. The Product Owner should review any proposed changes to scoring policy, scope or comparison behaviour. Calibrate weights and thresholds on a broader, appropriately governed dataset before production use. Record configuration versions and approval evidence for changes.

HF-ME-001 §§8.3–9 and 12 contain the current provisional dimension weights and thresholds. This proposal leaves them unchanged. No new category, schema, application code or approval is introduced.
