
> **Status — Integrity reference, not an ERD.** This document contains database integrity and isolation rules, not an entity-relationship diagram. The rules remain reference material; HF-DB-MAP-001 and current DB1–DB3 are the current working design sources. No authoritative ERD is approved.

Important database constraints
The diagram establishes the logical relationships. The following rules must also be enforced in the physical PostgreSQL schema:
Rule	Database requirement
User identity	One account can have both candidate and recruiter capabilities.
Organisation membership	Unique organisation/user membership; membership must be active for access.
CV versioning	Every application references the exact submitted CV version.
Vacancy versioning	Every application references the exact vacancy version at submission.
Application isolation	Organisation, vacancy and application ownership must be consistent.
Assessment integrity	Candidate self-assessments reference saved job-description versions; recruiter assessments reference authorised applications and vacancy versions.
Evidence traceability	Assessment evidence must trace back to a specific CV extraction and source evidence.
Sharing	Explicit sharing grants are separate from application-based access.
Tenant isolation	Recruiter access must be scoped to organisation membership, role, vacancy and application.
Auditability	Sensitive access and changes must generate auditable events.

Two important implementation details:
1. An assessment must preserve the CV version, vacancy or job-description version, scoring version and evidence used at the time. Reprocessing a CV must not silently change historical assessment results.
2. Application-based recruiter access and explicit candidate sharing are separate authorisation mechanisms. A sharing grant must not create unrestricted access to a candidate's entire CV library.
