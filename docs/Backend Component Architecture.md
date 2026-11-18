> **Status — Explanatory architecture reference; not an approved module design or implementation record.** Use the Phase 8B backend component proposal for current review.

Backend module responsibilities
Module	Main responsibility
Identity and Profiles	User accounts, candidate profiles and account capabilities
Organisations	Employer organisations, memberships, roles and permissions
CV Management	Uploads, versions, storage and document lifecycle
CV Extraction	Structured information extraction and evidence generation
Vacancies	Employer vacancy creation, versioning and publishing
Applications	Application submission, review, withdrawal and status history
Matching	Shared candidate and recruiter assessment workflows
Privacy	Sharing grants, privacy requests, retention and deletion workflows
Audit	Security events, sensitive access and administrative activity

The matching engine is a logical component within the backend, not a separate independently deployed microservice.
