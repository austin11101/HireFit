# Matching and Assessment Engine Design

**Status:** Proposed engineering design constrained by approved product rules · **Version:** 1.0

## Inputs and reproducibility

Use immutable candidate identity/profile snapshot, CV identity and exact CV version, exact JD or vacancy/JD version, requirement snapshot, approved scoring configuration version, matching-engine version and evidence references. Self-assessment has no application context; it requires an owned or explicitly authorized shared JD. Recruiter application assessment is bound to the immutable application context and organization. Candidate profile changes create a new assessment input version rather than silently altering old results. Assessment version/correction lineage retains the prior completed result; exact physical supersession linkage remains open.

## Evaluation pipeline

1. Normalize job requirements into skills, qualifications, responsibilities, experience criteria and project type/count requirements, retaining source version and human confirmation state.
2. Retrieve candidate facts and evidence permitted for this workflow; record evidence coverage and source provenance.
3. Evaluate skill and qualification alignment, relevant experience, responsibilities alignment and other approved category dimensions independently.
4. Relevant experience evaluates actual project types/counts, not just years. Compare direct evidence and related/transferable projects using requirement similarity, complexity, candidate contribution, recency and evidence quality. A project can contribute only once within the same criterion/result; related/transferable contributions are labeled and not represented as direct matches.
5. Aggregate using the approved weights from HF-ME-001/DB2-OD-014; this design neither changes nor restates numeric weights. Preserve category components and scoring configuration version.
6. Generate explanations from matched criteria and evidence references, coverage, uncertainty and gaps. Missing evidence means unknown/insufficient support, not proof of no skill or experience.
7. Persist immutable assessment context and result version. Evaluate candidate and recruiter authorizations independently: candidates access only their own eligible assessment; recruiters require current organization permission and the relevant application context. Give each audience a distinct projection. Candidate receives only the approved summary (overall/category scores, coverage, evidence-based explanations, missing/uncertain evidence and version/source context); exclude confidential recruiter deliberations, organization-confidential information, other candidates, fraud/security investigation signals, moderation/abuse signals and internal security metadata.
8. Candidate may challenge only their own eligible assessment/version. Authorized reviewer records uphold/correct/request-new-assessment outcome; corrected or recalculated result is a new linked version; preserve earlier result, explain outcome and notify candidate. A challenge or correction does not automatically change application status.

Architecture visualization: [D09](diagrams/rendered/D09-matching-assessment-architecture.svg); interactions: [D10](diagrams/rendered/D10-assessment-sequence.svg).

## Human oversight and quality controls

Assessment is decision support, not an automated hiring decision. Show evidence coverage and uncertainty. Measure calibration, disparate impact and missing-data behavior with approved data access and governance before operational claims. Require tests for no-double-count, evidence lineage, exact version context, reproducibility and stable explanations; no test or fairness approval is claimed by this design.

## Open implementation choices

Rule-based/scoring service in-process versus external model adapter; normalized feature records versus structured versioned result payload; explanation templates versus constrained model-assisted text; batch/queue versus synchronous low-latency evaluation; category version storage; candidate challenge storage and field allowlist. No scoring weight or model provider is invented. TL and Security/Privacy reviews remain pending.
