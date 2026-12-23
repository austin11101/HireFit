# R17 scope verification

The Database Architect accepts the [R16 row-by-row register](HF-MVP-023-R16-46-TABLE-RECONCILIATION.md) as a reduced proposal only. Independently compared CREATE TABLE names with [HF-DB-002 v1.5](../docs/HF-DB-002%20—%20Physical%20PostgreSQL%20Database%20Schema%20v1.5.md) §§5–18 and cross-checked the offline inventory.

46 baseline relations = 12 same-name counterparts + 6 renamed functional counterparts + 28 deferred baseline relations. 33 proposed implementation tables = 18 counterparts + 15 additional proposed structures.

| Class | Baseline identifiers or draft names |
|---|---|
| Same name | B01, B07, B13–17, B26, B28–29, B31, B34 |
| Functional | B11 project_experiences, B19 candidate_cvs, B20 candidate_cv_versions, B25 job_descriptions, B32 application_events, B46 audit_events |
| Deferred | B02–06, B08–10, B12, B18, B21–24, B27, B30, B33, B35–45 |
| Additional authority | operator_authorities, platform_permission_catalogue, grant_requests, grant_approvals, platform_grants |
| Additional succession and replay | recovery_cases, recovery_approvals, organisation_ownership_events, operation_receipts |
| Additional evidence and workflows | project_evidence, application_drafts, application_cv_evidence, assessment_challenges, job_description_authorizations, self_assessments |

No UUID import, profile history parity, extraction pipeline, privacy processing, normalized scoring catalogue, notification or durable dispatch readiness follows. JD authorization does not grant candidate sharing. Require explicit reduced-scope acceptance, evidence snapshot contracts and [service controls](HF-MVP-023-R17-MIGRATION-INTEGRITY-REPORT.md) before use. PO-DEC-002 and PO-DEC-003 remain unchanged.
