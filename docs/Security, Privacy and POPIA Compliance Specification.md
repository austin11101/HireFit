# HireFit — Security, Privacy and POPIA Compliance Specification

| Document Information | Details |
|---|---|
| Document ID | HF-SEC-001 |
| Version | 2.0 |
| Status | Revised Draft — Dual-Sided MVP |
| Product | HireFit — AI-Powered CV & Job Matching Platform |
| Jurisdiction | South Africa (initial market) |
| Primary Legislation | Protection of Personal Information Act 4 of 2013 (POPIA) |
| Related Documents | HF-ARCH-001, HF-DB-001, HF-API-001, HF-BR-001, HF-ME-001 |

---

# 1. Purpose

This document defines HireFit's security, privacy and personal information protection requirements.

HireFit serves two primary user groups:

1. **Job seekers** — individuals who create profiles, upload CVs, manage professional information, receive matching assessments and apply for vacancies.
2. **Recruiters and employers** — individuals and organisations that create vacancies, review applicants, access authorised candidate information and use matching assessments to support recruitment activities.

HireFit supports users who may operate in both capacities. Candidate and recruiter capabilities must not be modelled as mutually exclusive account types.

The platform processes personal information belonging to candidates, applicants, recruiters, organisation representatives and other individuals whose information may appear in uploaded documents or recruitment records.

This specification establishes controls for:

- User account security.
- Candidate and recruiter privacy.
- Organisation and tenant isolation.
- Personal information processing.
- CV, vacancy and application protection.
- Authentication and authorisation.
- Candidate-data sharing.
- Encryption and secrets management.
- AI provider data handling.
- Secure document processing.
- Data retention and deletion.
- Audit logging and security monitoring.
- Incident response.
- User privacy rights.
- Third-party processing.
- Regulatory compliance.

The objective is to establish privacy and security by design from the beginning of development and throughout HireFit's commercial operation.

This document is an engineering specification, not a legal opinion or certification of POPIA compliance. Final policies, processing arrangements and contractual obligations must be reviewed by an appropriately qualified South African privacy professional.

# 2. Security Objectives

HireFit must:

1. Protect personal information against unauthorised access, alteration, loss or disclosure.
2. Prevent users from accessing another user's CVs, profiles and assessments without appropriate authorisation.
3. Prevent recruiters from accessing candidate information outside their authorised recruitment purposes.
4. Isolate employer organisations and prevent cross-tenant data access.
5. Protect uploaded documents, applications and generated reports.
6. Process personal information only for defined and lawful purposes.
7. Minimise unnecessary collection, disclosure and retention.
8. Provide appropriate transparency about AI-assisted analysis.
9. Support applicable data subject access, correction, objection and deletion requests.
10. Maintain accountability and traceability for sensitive operations.
11. Detect and respond to security incidents.
12. Protect information shared with external service providers.
13. Prevent AI-generated assessments from becoming unreviewed or unjustified employment decisions.
14. Preserve the confidentiality of recruitment information and internal employer evaluations.
15. Ensure that organisation membership, resource ownership and application relationships are validated server-side.
16. Preserve the integrity and traceability of CV versions, vacancy versions and assessments used in recruitment decisions.

# 3. Regulatory and Governance Framework

## 3.1 POPIA

HireFit must be designed around the applicable conditions for lawful processing under POPIA:

1. Accountability.
2. Processing limitation.
3. Purpose specification.
4. Further processing limitation.
5. Information quality.
6. Openness.
7. Security safeguards.
8. Data subject participation.

The platform must maintain appropriate technical and organisational measures to demonstrate how these conditions are addressed.

## 3.2 Other Applicable Legal Considerations

The business must assess other legislation and regulatory requirements that may apply to recruitment, employment-related processing, electronic communications, contractual relationships and commercial operation.

Particular attention must be given to:

- POPIA provisions concerning automated decision-making.
- POPIA provisions concerning special personal information.
- POPIA provisions concerning information about children.
- POPIA provisions concerning cross-border transfers.
- Applicable employment and equality legislation.
- Applicable electronic communications and consumer-protection requirements.

The exact legal obligations must be confirmed through qualified legal review.

## 3.3 Responsible Parties and Operators

The legal role of each party must be determined according to the actual purpose and manner of processing, not merely the platform's technical architecture.

HireFit's operating company will generally act as the responsible party for personal information processed for its own platform purposes, such as:

- User account administration.
- Platform security.
- Billing, if introduced.
- Platform support.
- Service operation.
- Product communications.
- Processing necessary to deliver HireFit's own services.

When an employer organisation uses HireFit to manage recruitment information, the employer may act as the responsible party for recruitment-related processing, while HireFit may act as an operator for processing performed on the employer's behalf.

The actual allocation of responsibilities must be documented and legally assessed for each processing activity.

HireFit must not assume that it is always an operator for all employer-related information. Its role must be assessed against its actual purposes, decisions and processing activities.

External service providers processing personal information on behalf of HireFit or an employer may act as operators, depending on their actual role.

Examples may include:

- Cloud hosting providers.
- Document-processing providers.
- AI providers.
- Email delivery services.
- Object storage providers.
- Monitoring providers.
- Analytics providers.

Operator relationships must be assessed and governed through appropriate written agreements.

Where required, agreements must address:

- Processing instructions.
- Confidentiality.
- Security safeguards.
- Subprocessor management.
- Breach notification.
- Retention and deletion.
- Assistance with data subject requests.
- Cross-border processing.
- Audit and assurance requirements.
- Restrictions on independent use of submitted information.

The business must maintain a documented processing-activity register that identifies the purpose, information categories, responsible parties, operators and applicable lawful basis for each material processing activity.

## 3.4 Information Officer

The business must determine and formally appoint an Information Officer and, where applicable, Deputy Information Officers in accordance with POPIA requirements.

Responsibilities should include:

- Promoting compliance.
- Handling data subject requests.
- Coordinating privacy policies.
- Supporting Information Regulator engagement.
- Managing privacy-related complaints.
- Overseeing compliance documentation.
- Coordinating incident and breach response.
- Reviewing relevant processing arrangements.
- Supporting privacy impact assessments where appropriate.

## 3.5 Employer Organisation Governance

Each employer organisation must be treated as a separate security and data-access boundary.

The platform must support:

- Organisation-specific membership.
- Role-based permissions.
- Organisation-level resource ownership.
- Restricted recruiter access to candidate applications.
- Organisation-specific recruitment records.
- Auditable team administration.
- Removal and suspension of organisation members.

A recruiter belonging to one organisation must not gain access to another organisation's recruitment records.

Organisation membership must be active at the time of each protected operation. Previously authenticated access must not override a subsequently suspended or removed membership.

# 4. Data Classification

HireFit must classify information according to sensitivity and business impact.

| Classification | Examples | Protection |
|---|---|---|
| Public | Public marketing content and published vacancies | Standard publication controls |
| Internal | Internal configuration and documentation | Authenticated access |
| Confidential | CVs, contact information, applications and assessments | Restricted access and encryption |
| Restricted | Authentication secrets, encryption keys, security credentials and incident evidence | Strict access and enhanced monitoring |

CVs, extracted candidate information, applications, recruiter notes and assessment reports must be classified as confidential at minimum.

Information that qualifies as special personal information under POPIA must receive additional protection.

The platform must not assume that all information in a CV is ordinary personal information.

For example, a CV or supporting document may contain information concerning:

- Health or disability.
- Religious or philosophical beliefs.
- Race or ethnic origin.
- Political persuasion.
- Trade union membership.
- Biometric information.
- Other categories potentially covered by POPIA's special personal information provisions.

The presence of such information does not automatically make it relevant to recruitment matching. The platform must avoid collecting, extracting, transmitting or scoring it unless there is a properly assessed lawful basis and a justified purpose.

The system must distinguish between information that is technically present in a document and information that is necessary and authorised for the intended processing purpose.

# 5. Personal Information Inventory

HireFit may process the following information:

| Data category | Examples | Purpose |
|---|---|---|
| Identity | Name and email address | Account management |
| Contact | Phone number and location | Profile and communication management |
| CV information | Employment and education history | Candidate profile and matching |
| Skills | Technical and professional skills | Requirement comparison |
| Projects | Project descriptions and contributions | Experience analysis |
| Job descriptions | Employer requirements | Matching |
| Vacancy information | Role details and recruitment criteria | Vacancy publication and recruitment |
| Applications | Candidate submissions and application status | Recruitment administration |
| Assessment results | Scores, gaps and explanations | Candidate reporting and recruiter decision support |
| Recruiter information | Name, work email and organisation membership | Employer account management |
| Recruiter notes | Internal application-review notes | Recruitment administration |
| Account security | Sessions and login events | Account protection |
| Operational data | Processing status and error metadata | Platform operation |
| Audit information | Access records and administrative actions | Accountability and security |

The platform must document the purpose and lawful basis for each processing activity.

Information must not be collected simply because it is technically possible.

## 5.1 Data Subject Categories

The platform must identify the relevant data subject category when documenting processing activities.

These may include:

- Job seekers.
- Applicants.
- Recruiters.
- Employer representatives.
- Organisation administrators.
- Individuals named in uploaded documents.
- Other individuals whose personal information appears in recruitment records.

The platform must not assume that the person who uploads a document is necessarily the data subject described in every part of that document.

## 5.2 Data Minimisation

HireFit must avoid intentionally collecting information that is not necessary for its documented purposes.

Examples requiring particular scrutiny include:

- National identity numbers.
- Full dates of birth.
- Marital status.
- Health information.
- Religious beliefs.
- Political information.
- Criminal history.
- Photographs and biometric information.

Such information must not be required merely because it may appear in conventional CV formats.

Where information is not necessary for a particular matching or recruitment operation, it should be excluded from processing inputs where technically feasible.

# 6. Lawful Processing and Consent

## 6.1 Processing Purposes

HireFit must clearly explain why it collects and processes personal information.

Primary purposes include:

**Platform and account purposes**

- Creating and maintaining accounts.
- Authenticating users.
- Managing organisation memberships.
- Providing customer support.
- Protecting platform security.
- Maintaining service reliability.

**Candidate purposes**

- Storing CVs.
- Extracting candidate information.
- Maintaining candidate profiles.
- Processing job descriptions.
- Performing CV-to-job matching.
- Generating assessment reports.
- Providing recommendations.
- Supporting vacancy applications.
- Managing candidate-authorised sharing.

**Recruitment purposes**

- Creating and publishing vacancies.
- Receiving applications.
- Reviewing submitted candidate information.
- Assessing candidate suitability against vacancy requirements.
- Managing application status.
- Maintaining recruitment records.
- Supporting authorised recruiter collaboration.

## 6.2 Lawful Basis Assessment

The business must assess the appropriate lawful basis for each processing activity.

Consent must not be treated as the universal lawful basis for every operation.

Depending on the specific processing activity, applicable grounds may include:

- Consent.
- Processing necessary to perform a contract or take steps at the request of a data subject before entering into a contract.
- Compliance with an obligation imposed by law.
- Other grounds permitted under POPIA.

The business must document its reasoning and ensure that the selected basis is appropriate for the actual processing purpose.

A candidate submitting an application does not automatically establish consent for every possible subsequent use of their information. The responsible party must identify and document the applicable lawful basis for recruitment processing.

## 6.3 Consent Management

Where consent is the appropriate lawful basis, it must be:

- Voluntary.
- Specific.
- Informed.
- Unambiguous.
- Recorded.
- Withdrawable.

Consent for optional AI processing, marketing communications and unrelated secondary uses must not be bundled unnecessarily with essential account functionality.

The system must distinguish between:

- Essential service processing.
- Candidate-authorised sharing with an employer.
- Optional marketing communications.
- Optional secondary data uses.
- Optional research or product-improvement activities.

Withdrawal of consent must be handled according to the relevant processing purpose and lawful basis. It must not be represented as automatically requiring the deletion of every record where another lawful retention obligation applies.

## 6.4 Candidate Sharing and Employer Access

A candidate's CV must remain private by default.

Uploading a CV to HireFit does not automatically authorise every recruiter or employer to access it.

Recruiter access must arise through an authorised recruitment workflow, such as:

1. A candidate submits an application to a vacancy.
2. A candidate explicitly shares information with an organisation.
3. Another documented and legally assessed basis authorises the particular processing.

The platform must record:

- Candidate identity.
- Receiving organisation.
- Relevant vacancy or application.
- Shared CV version, where applicable.
- Purpose of access.
- Authorisation method.
- Applicable lawful basis.
- Grant creation time.
- Expiry, where applicable.
- Revocation time and status.

Access must be restricted to the information necessary for the authorised purpose.

A candidate must not be required to make their entire CV history publicly accessible to apply for a vacancy.

## 6.5 Privacy Notice

Before collecting personal information, users must receive a clear privacy notice explaining:

- Who operates HireFit.
- What information is collected.
- Why information is collected.
- Which party is responsible for relevant processing.
- How matching and AI processing work.
- Which external providers may receive information.
- Whether information may be transferred internationally.
- How long information is retained.
- How candidate information is shared with employers.
- What recruiters can access after an application.
- How users can exercise their rights.
- How users can contact the Information Officer.

Candidate and recruiter experiences may require different notices because their processing purposes differ.

Where HireFit processes information on behalf of an employer, the platform must support the employer's provision of the appropriate recruitment privacy information.

# 7. Authentication Security

HireFit will use Laravel Sanctum for first-party session-based authentication.

Required controls:

- Secure password hashing using an appropriately configured Argon2id implementation.
- Minimum password length of 15 characters, subject to the approved authentication policy.
- Password reset using secure, time-limited tokens.
- Email verification.
- Session invalidation on logout.
- Protection against session fixation.
- CSRF protection.
- Rate limiting for authentication endpoints.
- Secure cookie configuration.
- Account suspension and recovery procedures.
- Protection against credential stuffing and brute-force attacks.
- Stronger authentication for privileged administrative access.

Passwords must never be stored or logged in plaintext.

Authentication secrets must not be exposed to frontend code.

The backend must remain authoritative for authentication and authorisation. Hiding frontend routes or controls is not a security boundary.

## 7.1 Session Management

Sessions must:

- Use secure, HttpOnly cookies.
- Use an appropriately configured SameSite policy.
- Be transmitted only over HTTPS in production.
- Have documented inactivity and absolute expiry policies.
- Be invalidated after logout.
- Be invalidated or rotated following relevant security events.
- Be protected against session fixation and hijacking.
- Be associated with the authenticated user.
- Be revocable when an account is suspended or a security incident requires it.

HireFit must use database-backed Laravel sessions and maintain the separate session registry defined in the identity and authentication requirements.

The session registry must support security review and session revocation without exposing session secrets.

The frontend must use the Sanctum stateful session and CSRF workflow. Long-lived authentication tokens must not be stored in browser localStorage.

## 7.2 Multi-Factor Authentication

Multi-factor authentication must be required for privileged platform administration and considered for employer organisation administrators.

The approved authentication policy must define:

- Supported authentication factors.
- Mandatory enrolment conditions.
- Recovery procedures.
- Device enrolment and removal.
- Lost-device handling.
- Administrative recovery controls.
- MFA reset authorisation and audit requirements.

Where mandatory MFA enrolment applies, users must complete enrolment before accessing protected application functionality.

Recovery mechanisms must not become a weaker alternative to the primary authentication process.

## 7.3 Password and Credential Protection

The authentication implementation must:

- Enforce the approved password length and complexity policy.
- Retain the five previous passwords for password-history enforcement, as defined by the identity requirements.
- Prevent reuse of retained password history.
- Avoid exposing whether an account exists through password-reset responses.
- Rate-limit password reset and verification operations.
- Protect verification and reset tokens against reuse and enumeration.
- Avoid placing secrets in URLs, logs or analytics events.

Password history must be stored using secure verification material, not recoverable plaintext passwords.

# 8. Authorisation and Access Control

## 8.1 User Isolation

Each user must only access their own resources unless a separate, valid authorisation exists.

This includes:

- CV documents.
- CV versions.
- Extracted candidate information.
- Project experience.
- Candidate profile information.
- Job descriptions.
- Candidate-side assessments.
- Assessment evidence.
- Reports.
- Privacy requests.

## 8.2 Authorisation Model

Use server-side Laravel policies and deny-by-default authorisation.

The backend must derive the authenticated user identity from the verified session.

It must never trust a client-supplied user ID to determine ownership.

The system must support users who act as both candidates and recruiters. Candidate and recruiter capabilities must not be treated as mutually exclusive account types.

The backend must apply authorisation at the resource and operation level, not only at the route or navigation level.

## 8.3 Organisation Tenant Isolation

Every organisation-owned resource must be restricted to its organisation.

This includes:

- Vacancies.
- Vacancy versions.
- Applications.
- Recruiter assessments.
- Internal application notes.
- Organisation members.
- Invitations.
- Organisation reports.
- Recruitment summaries.

The backend must:

1. Verify active organisation membership.
2. Verify the member's specific role and permissions.
3. Derive or validate the organisation context server-side.
4. Restrict database queries to the authorised organisation.
5. Prevent cross-organisation access through manipulated identifiers.
6. Audit sensitive organisation actions.
7. Re-evaluate membership and permissions when processing queued or delayed operations that rely on current access rights.

A user who belongs to multiple organisations must only access the organisation selected for the current operation when their membership is active and sufficient.

The client must never be trusted to establish tenant access by submitting an `organisation_id`.

## 8.4 Recruiter Access to Candidate Information

Recruiters may only access candidate information authorised for their organisation and recruitment purpose.

The platform must enforce:

- Application-specific access.
- Explicit-sharing access where supported.
- Access to the CV version submitted or explicitly shared.
- Access to only relevant candidate profile information.
- Restricted access to unrelated candidate assessments.
- No access to unrelated CV versions.
- No access to other organisations' applications.
- No access to private candidate recommendations unless separately authorised.
- No unrestricted candidate CV browsing or recruiter-initiated candidate search in the MVP.

An application identifier alone must never grant access without verifying the organisation's relationship to the application and the requesting member's permissions.

## 8.5 Organisation Roles

Initial organisation roles may include:

| Role | Security responsibilities |
|---|---|
| Owner | Full organisation control and ownership management |
| Admin | Organisation settings, invitations and team management |
| Recruiter | Vacancy and applicant management |
| Reviewer | Restricted applicant review and assessment access |

Permissions must be enforced server-side.

A reviewer must not automatically receive organisation administration privileges.

Role permissions must be defined explicitly. The application must not assume that all members of a role have unrestricted access to every organisation resource.

## 8.6 Administrative Access

Administrative access must be:

- Explicitly assigned.
- Limited to necessary responsibilities.
- Logged.
- Reviewed periodically.
- Protected through stronger authentication where appropriate.

Support staff must not automatically receive unrestricted access to CV contents or recruitment records.

Where support access is necessary, it should use a controlled, authorised and auditable process with a documented purpose and limited duration.

Emergency or break-glass access must be separately authorised, time-limited, logged and reviewed after use.

# 9. File Upload Security

CV documents and other uploaded recruitment documents are major security boundaries.

## 9.1 Accepted Formats

Initial supported formats:

- PDF.
- DOCX.

Other formats must be rejected unless explicitly approved.

## 9.2 Upload Validation

The backend must:

1. Validate the file extension.
2. Inspect the actual file signature and content.
3. Validate MIME type.
4. Enforce size limits.
5. Generate a server-controlled filename.
6. Reject malformed or unsupported documents.
7. Scan for malware where supported.
8. Store the file privately.
9. Record upload metadata.
10. Associate the document with the authenticated owner.
11. Prevent unauthorised file replacement.
12. Record relevant security and processing events.

The initial proposed maximum file size is 10 MB.

Validation must be performed server-side. Frontend validation is supplementary and must not be treated as a security control.

## 9.3 Storage Security

Uploaded files must:

- Never be stored in public web directories.
- Use random storage keys.
- Be accessible only through authorised operations.
- Be protected against directory traversal.
- Be deleted according to approved retention rules.
- Be excluded from ordinary application debug logs.
- Be encrypted at rest where supported by the storage architecture.
- Be protected against unauthorised cross-organisation access.
- Be protected against accidental exposure through storage-provider public access settings.

Storage keys must not reveal candidate names, email addresses or other personal information.

## 9.4 Document Processing Isolation

Document parsers must treat uploaded documents as untrusted input.

Processing must include:

- Resource limits.
- Execution timeouts.
- Malformed-file handling.
- Safe parser configuration.
- Protection against archive expansion attacks in DOCX files.
- Prevention of arbitrary code execution.
- Safe handling of embedded objects and external references.
- Restricted filesystem and network access.
- Controlled temporary-file handling.
- Cleanup of temporary processing data.

Document-processing workers must not have unnecessary access to unrelated application data, production secrets or other users' files.

## 9.5 Recruiter Document Access

Recruiters must not receive permanent public document URLs.

Document access must use a backend-authorised download process or short-lived access mechanism.

The system must verify the application or sharing grant, organisation membership and relevant permissions before issuing access.

Downloads must be auditable.

Previously issued short-lived links must have a documented expiry. Where revocation is required, the platform should use an access mechanism that can prevent further access rather than relying solely on an unrevocable public URL.

# 10. AI and External Provider Security

## 10.1 Provider Independence

AI integration must remain provider-independent.

HireFit must be able to replace an AI provider without rewriting core business rules or scoring logic.

The backend must control provider selection, credentials, request construction and response validation.

## 10.2 Data Minimisation

Only information necessary for a particular AI operation should be transmitted.

Where feasible:

- Remove unnecessary contact details.
- Exclude irrelevant personal information.
- Use structured, limited input.
- Avoid transmitting entire CV documents when extracted text is sufficient.
- Avoid transmitting information unrelated to the matching task.
- Avoid sending special personal information unless necessary and lawfully justified.
- Separate candidate identity from matching inputs where practical.

## 10.3 Provider Due Diligence

Before selecting an AI provider, evaluate:

- Data retention policies.
- Whether submitted data is used for model training.
- Data processing agreements.
- Data residency.
- International transfers.
- Security certifications and controls.
- Encryption.
- Subprocessors.
- Incident notification commitments.
- Deletion capabilities.
- Access controls.
- Provider support access.
- Contractual processing restrictions.

The platform must not assume that a provider's default API settings guarantee suitable privacy protection.

## 10.4 Provider Data Processing

AI provider integrations must:

- Use server-side credentials.
- Avoid exposing provider keys to the frontend.
- Transmit only approved data.
- Avoid unnecessary identity and contact information.
- Record provider and model metadata where appropriate.
- Avoid logging complete sensitive prompts or responses unnecessarily.
- Enforce timeouts and output validation.
- Support provider replacement.
- Follow documented retention and deletion requirements.
- Prevent one organisation's recruitment information from being included in another organisation's processing context.

Provider requests and responses must be associated with the relevant assessment context without unnecessarily duplicating personal information in operational logs.

## 10.5 AI Prompt Injection

CVs, job descriptions and other uploaded documents must be treated as untrusted data.

The AI processing layer must:

- Separate instructions from document content.
- Reject instructions embedded in uploaded documents.
- Never allow document content to override system instructions.
- Prevent disclosure of internal prompts and secrets.
- Validate AI output against expected schemas.
- Prevent AI output from directly executing privileged actions.
- Prevent one user's document content from influencing another user's processing context.
- Avoid treating uploaded instructions as permission to access other records.
- Treat extracted text and model-generated summaries as untrusted until validated.

## 10.6 AI Scoring Controls

The AI must not independently determine the official final assessment score.

The backend must:

- Validate extracted evidence.
- Apply deterministic matching rules.
- Calculate category scores.
- Calculate the overall score.
- Record the scoring configuration version.
- Preserve evidence supporting the result.
- Distinguish direct and related project evidence.
- Identify insufficient or uncertain evidence.
- Keep completed assessment inputs and results auditable.

AI-generated explanations must not claim experience that is not supported by candidate evidence.

The system must preserve enough assessment metadata to reproduce or explain the calculation using the applicable scoring configuration and recorded inputs.

## 10.7 AI Processing in Recruitment

Recruiter-side AI processing requires additional safeguards because it may influence employment opportunities.

HireFit must:

- Clearly disclose the use of AI-assisted matching.
- Explain the general factors used in matching.
- Avoid protected-characteristic scoring.
- Avoid presenting a score as an objective measure of a person's worth or future performance.
- Provide evidence supporting important assessment conclusions.
- Identify missing or uncertain information.
- Allow correction of inaccurate candidate information.
- Preserve the recruiter's responsibility for employment decisions.
- Avoid automatically rejecting, selecting or hiring candidates based solely on an AI-generated score.

Recruiter assessments must be derived from an authorised application and its associated candidate CV and vacancy versions. A recruiter must not be able to substitute arbitrary candidate, CV or vacancy identifiers to assess information outside the authorised application.

# 11. Fairness and Employment-Related Risk

HireFit is intended to help job seekers understand their suitability for opportunities and help recruiters evaluate evidence relevant to vacancy requirements.

It must not be represented as:

- A guarantee of employment.
- An objective measurement of a person's overall professional worth.
- A substitute for lawful recruitment procedures.
- A guarantee that a candidate will perform successfully.
- An autonomous hiring or rejection system.

## 11.1 Prohibited Scoring Inputs

The matching engine must not use protected characteristics as scoring criteria.

Examples of prohibited or inappropriate scoring inputs include:

- Race.
- Ethnicity.
- Religion.
- Sex.
- Sexual orientation.
- Disability.
- Political affiliation.
- Other protected or irrelevant personal characteristics.

The platform should also avoid indirect discrimination through inappropriate proxy variables.

## 11.2 Additional Fairness Safeguards

1. Names and profile photographs must not influence matching scores.
2. Employment gaps must not automatically reduce scores.
3. Missing CV evidence must not be interpreted as proof that experience does not exist.
4. Education equivalency must not be invented.
5. AI-generated recommendations must be explainable.
6. Users must be able to correct inaccurate extracted information.
7. Users must be able to question or challenge assessment results.
8. Scoring behaviour must be evaluated against representative test cases.
9. Job requirements must be assessed for relevance to the actual vacancy.
10. Recruiters must not use the platform to introduce discriminatory criteria.
11. The platform must not infer protected characteristics from names, photographs, locations or other proxy information.
12. Assessment outputs must distinguish between evidence that is absent, evidence that is insufficient and evidence that has been assessed as not meeting a requirement.
13. Related or transferable project experience must not be represented as direct project experience.
14. Evidence must not be counted more than once to artificially inflate matching results.

## 11.3 Automated Decision-Making

The business must specifically assess POPIA's provisions concerning decisions based solely on automated processing, including section 71.

HireFit must not design its MVP around fully automated employment decisions.

The platform must:

- Present matching scores as decision-support information.
- Ensure that recruiters retain meaningful human decision-making responsibility.
- Avoid automatically rejecting applicants based solely on scores.
- Avoid automatically selecting or hiring candidates based solely on AI output.
- Explain relevant assessment factors.
- Preserve sufficient evidence for review.
- Support correction of inaccurate input information.
- Provide appropriate processes for candidates to raise concerns about assessments.
- Avoid presenting automated rankings as final employment decisions.

Human review must be meaningful and must not be reduced to automatically approving an AI-generated recommendation.

The legal applicability of section 71 and any relevant exceptions or safeguards must be confirmed through qualified legal review.

# 12. Encryption Requirements

## 12.1 Data in Transit

Production communications must use HTTPS with a current secure TLS configuration.

Sensitive service-to-service communications must also be protected.

## 12.2 Data at Rest

Sensitive information must be protected through appropriate encryption at rest.

This includes:

- Database storage.
- Uploaded CVs.
- Generated reports.
- Backups.
- Storage volumes.
- Relevant temporary storage.

Encryption keys must be managed separately from encrypted data.

## 12.3 Secrets Management

The following must never be committed to source control:

- Database passwords.
- AI provider API keys.
- Email credentials.
- Encryption keys.
- Production access credentials.
- Session secrets.
- Storage access credentials.

Use environment-specific secrets management.

Production secrets must be accessible only to authorised services and personnel.

## 12.4 Key Management

The business must define:

- Key ownership.
- Key storage.
- Access permissions.
- Rotation procedures.
- Revocation procedures.
- Backup and recovery arrangements.
- Separation of production and development keys.

## 12.5 Environment Separation

Development, testing, staging and production environments must be separated appropriately.

Production personal information must not be copied into development or testing environments without an approved, documented and legally assessed reason.

Where realistic test data is required, synthetic or appropriately anonymised data should be preferred.

Production credentials, storage buckets, encryption keys and provider credentials must not be reused across environments.

# 13. Data Retention and Deletion

HireFit must establish a documented retention schedule covering both candidate and recruiter information.

| Information | Proposed retention approach |
|---|---|
| Active account data | Retain while the account is active and information is needed for the service |
| Uploaded CVs | Retain while needed for the candidate's service and subject to applicable policy |
| CV versions | Retain according to user and product policy |
| Candidate profiles | Retain while the account and relevant service remain active |
| Job descriptions | Retain while the user maintains them |
| Vacancy information | Retain according to organisation and product policy |
| Applications | Retain according to the applicable recruitment purpose and retention policy |
| Submitted CV versions | Retain according to the application and lawful recruitment-record retention policy |
| Recruiter notes | Retain only as long as justified for the recruitment purpose |
| Assessment history | Retain while needed for the service and subject to applicable policy |
| Security logs | Retain according to approved security policy |
| AI processing metadata | Retain according to documented operational need |
| Sharing authorisations | Retain sufficiently to demonstrate access authorisation and accountability |
| Audit records | Retain according to documented legal and security requirements |
| Deleted account data | Remove or anonymise according to approved deletion workflow |

These are proposed rules, not final legal retention periods.

## 13.1 Candidate and Application Retention

The platform must distinguish between:

- A candidate's private CV library.
- A CV version submitted as part of an application.
- A CV version explicitly shared with an organisation.
- Recruitment records maintained by an employer.
- Assessment records generated for a specific recruitment purpose.

Deleting a candidate's private CV library must not automatically erase every application record where a lawful retention obligation applies.

Similarly, an application withdrawal must not automatically delete records that an employer is lawfully required or permitted to retain.

The responsible party must document the relevant retention basis and communicate applicable retention practices.

## 13.2 Account Deletion

Users must have a clear process for requesting account deletion.

The workflow must:

1. Authenticate the request.
2. Verify the requester's identity.
3. Record the request.
4. Determine applicable retention obligations.
5. Identify information controlled by HireFit and information processed for employer organisations.
6. Delete or anonymise eligible information.
7. Address associated documents and reports.
8. Propagate deletion to relevant operators where required.
9. Notify relevant responsible parties where necessary.
10. Record completion.
11. Notify the user.

Account deletion must not silently remove organisation records or other users' legitimate records.

Where employer-owned recruitment records are involved, the applicable responsible party and processing arrangement must determine the appropriate handling.

Backup deletion must follow a documented lifecycle. Restored backups must not unintentionally reintroduce previously deleted information.

## 13.3 Data Export

Users should be able to request a copy of their personal information in a structured and reasonably usable format.

Export access must be authorised and time-limited.

Exports must not disclose another person's information or confidential organisation records unless the requester is authorised to receive them.

Export generation must use a controlled process and must not expose temporary files through public storage.

## 13.4 Application Withdrawal and Access Restrictions

The application lifecycle must distinguish between application withdrawal, access revocation and record deletion.

When a candidate withdraws an application:

- The application status must be updated and recorded.
- Future recruiter access must be handled according to the approved withdrawal policy and applicable lawful basis.
- Access grants that are no longer justified must be revoked.
- Previously submitted CV and vacancy versions must remain traceable where retention is lawful.
- The employer's retention responsibilities must be respected.
- Withdrawal must not be represented as automatic deletion of every recruitment record.

# 14. User Privacy Rights

HireFit must provide appropriate processes for data subjects to exercise applicable POPIA rights.

These include:

- Access to personal information.
- Correction or deletion of inaccurate, irrelevant, excessive, outdated or unlawfully obtained information, as applicable.
- Objection to certain processing.
- Withdrawal of consent where consent is the lawful basis.
- Complaints to the Information Regulator.
- Other applicable rights under POPIA.

## 14.1 Candidate Rights

Candidate-facing privacy workflows must support appropriate requests relating to:

- Account and profile information.
- CV documents and extracted data.
- Assessment information.
- Candidate-data sharing.
- Access history.
- Correction of inaccurate information.
- Deletion requests.
- Objections and applicable consent withdrawal.

## 14.2 Recruiter and Organisation Rights

Recruiter and organisation privacy workflows must address:

- Personal information belonging to recruiter users.
- Organisation membership records.
- Account and security information.
- Recruitment records for which the employer is responsible.
- Requests relating to internal recruiter notes and activity records.

## 14.3 Data Subject Request Lifecycle

The platform must maintain an auditable request lifecycle:

1. Request received.
2. Requester identity verified.
3. Relevant responsible party identified.
4. Request scope assessed.
5. Applicable legal requirements reviewed.
6. Request action approved or declined with reasons where appropriate.
7. Processing completed.
8. Outcome communicated.
9. Request record retained according to policy.

The system must distinguish between requests concerning HireFit's own processing and requests concerning employer-controlled recruitment processing.

Where HireFit acts as an operator, requests must be routed and handled according to the applicable operator agreement and the responsible party's instructions.

# 15. Candidate Sharing and Access Governance

Candidate-data sharing is a central security requirement for the dual-sided MVP.

## 15.1 Private-by-Default Principle

A candidate's uploaded CV, profile and assessment history must remain private unless access is authorised.

There must be no unrestricted recruiter search of all candidate CVs by default.

Candidate discoverability and recruiter-initiated candidate searches are outside the MVP unless separately approved through product, privacy and legal review.

## 15.2 Application-Based Access

When a candidate submits an application:

- The application must identify the candidate.
- The application must identify the receiving vacancy and organisation.
- The application must reference the exact submitted CV version.
- The application must preserve the vacancy version applicable at submission.
- The platform must record the applicable authorisation and lawful basis.
- Recruiter access must be limited to the application purpose.
- Access must be auditable.

The application must not rely on a mutable reference that silently changes the submitted CV or vacancy requirements after submission.

The submitted CV and vacancy versions must remain traceable for the relevant application and assessment history.

## 15.3 Explicit Sharing

Where explicit sharing outside an application is supported:

- The candidate must be able to identify the receiving organisation.
- The purpose must be clear.
- The information shared must be specified.
- The authorisation must be recorded.
- Expiry and revocation must be supported where applicable.
- Access must be limited to the authorised information and purpose.

## 15.4 Access Revocation

Candidates must have an appropriate mechanism to revoke sharing where the applicable legal basis and processing arrangement permit it.

Revocation must:

- Prevent future access where required.
- Invalidate relevant access grants.
- Prevent new downloads through previously issued access mechanisms where technically possible.
- Record the revocation.
- Trigger the applicable retention-policy evaluation.

Revocation must not be represented as automatically erasing records that must lawfully be retained.

## 15.5 Recruiter Access Auditing

The system must record relevant recruiter access to candidate information, including:

- Viewing candidate application details.
- Accessing candidate profile information.
- Viewing submitted CV information.
- Downloading CV documents.
- Viewing assessment results.
- Creating or updating internal notes.
- Changing application status.
- Exporting recruitment information.

The audit record must identify the organisation and member responsible for the action where available.

# 16. Audit Logging

The application must record important security and privacy events.

Examples:

- Account registration.
- Successful and failed authentication.
- Password changes.
- Session invalidation.
- CV uploads and deletions.
- Candidate profile corrections.
- Candidate sharing creation and revocation.
- Application submissions and withdrawals.
- Recruiter access to candidate information.
- CV downloads.
- Vacancy creation and publication.
- Assessment creation and completion.
- Report downloads.
- Application status changes.
- Internal recruiter-note activity.
- Organisation invitations and membership changes.
- Role and permission changes.
- Privacy requests.
- Administrative operations.
- Security configuration changes.
- Break-glass support access.

Audit records should include:

- Event identifier.
- Actor identifier.
- Organisation identifier, where applicable.
- Affected data subject identifier, where appropriate.
- Event type.
- Resource identifier.
- Timestamp.
- Outcome.
- Correlation/request identifier.
- Relevant authorisation context.

Audit logs must not unnecessarily store passwords, tokens, full CV contents or sensitive document excerpts.

Access to audit records must be restricted and monitored.

Audit records must be protected against unauthorised modification or deletion.

Audit timestamps should use a consistent UTC representation.

Audit logging failures affecting security-critical operations must be handled according to an approved failure policy. The platform must not silently discard required security evidence.

# 17. Security Monitoring

The production platform must monitor:

- Repeated failed login attempts.
- Unusual authentication activity.
- Suspicious document uploads.
- Repeated authorisation failures.
- Cross-user access attempts.
- Cross-organisation access attempts.
- Unusual download activity.
- Unusual candidate-data access patterns.
- API rate-limit violations.
- Unexpected administrative activity.
- AI provider errors.
- Queue processing failures.
- Database and storage availability.
- Unexpected changes to security configuration.
- Unusual changes to organisation membership or privileges.
- Repeated attempts to access expired or revoked sharing grants.

Security alerts must be actionable and assigned to a responsible person.

Monitoring must avoid unnecessarily collecting or exposing sensitive CV contents and personal information.

# 18. Incident Response

HireFit must establish a documented incident response procedure.

## 18.1 Incident Categories

| Severity | Example |
|---|---|
| Critical | Confirmed large-scale personal information exposure or compromise of privileged systems |
| High | Unauthorised access to CVs, applications or assessment reports |
| Medium | Suspicious account access or repeated security failures |
| Low | Isolated non-sensitive application error |

Severity must be assessed using the actual impact, scope and risk to affected data subjects.

## 18.2 Incident Response Lifecycle

1. Detection.
2. Initial assessment.
3. Containment.
4. Investigation.
5. Eradication.
6. Recovery.
7. Notification assessment.
8. Lessons learned.

## 18.3 POPIA Breach Notification

Where there are reasonable grounds to believe that personal information has been accessed or acquired by an unauthorised person, the responsible party must assess and comply with applicable POPIA notification obligations.

Notification to the Information Regulator and affected data subjects must follow the applicable legal requirements.

The business must not assume that notification can wait until a complete forensic investigation is finished.

Where an employer organisation is the responsible party for affected recruitment information, HireFit must follow the relevant operator agreement and promptly provide the information needed for the responsible party to meet its obligations.

Operator agreements must define practical notification channels, escalation contacts and the information required to support breach assessment and notification.

## 18.4 Incident Records

Maintain:

- Incident reference.
- Discovery date.
- Incident description.
- Information potentially affected.
- Relevant data subjects and organisations.
- Affected systems.
- Containment actions.
- Investigation findings.
- Notification decisions.
- Remediation actions.
- Closure approval.

## 18.5 Incident Preparedness

The business must define:

- Incident response ownership.
- Escalation contacts.
- Operator notification channels.
- Employer notification procedures.
- Evidence preservation procedures.
- Recovery and backup procedures.
- Internal and external communication responsibilities.

# 19. Third-Party and Cross-Border Processing

HireFit may use international hosting or AI providers.

Before transferring personal information outside South Africa, the business must assess the applicable POPIA requirements, including section 72.

Required considerations:

- Recipient country and legal protections.
- Contractual safeguards.
- Provider security controls.
- Subprocessor arrangements.
- Data retention.
- International transfer mechanisms.
- Whether special personal information is involved.
- Whether the transfer is necessary for the documented purpose.
- Whether affected data subjects have received appropriate transparency.

The platform must maintain a register of external providers that process personal information.

The register should identify:

- Provider name.
- Service provided.
- Categories of information processed.
- Processing purpose.
- Data location.
- Subprocessors, where known.
- Contractual arrangements.
- Security review status.
- Retention and deletion capabilities.
- Cross-border transfer considerations.

A provider's physical hosting location must not be treated as the only factor in assessing an international transfer. The business must also consider remote access, subprocessors and the actual flow of personal information.

# 20. Privacy by Design

Privacy controls must be built into product functionality.

Examples:

- Collect only necessary profile information.
- Make CV storage private by default.
- Do not expose CVs through public URLs.
- Allow users to correct extracted data.
- Avoid unnecessary retention.
- Keep AI processing transparent.
- Restrict internal employee access.
- Make account deletion accessible.
- Prevent unrelated secondary use of uploaded documents.
- Restrict recruiter access to authorised applications.
- Enforce organisation-level tenant isolation.
- Audit access to candidate information.
- Prevent cross-organisation recruitment-data exposure.
- Provide appropriate sharing and revocation controls.
- Avoid collecting protected characteristics for matching.
- Ensure assessment explanations are based on relevant evidence.
- Preserve submitted CV and vacancy versions.
- Support meaningful human review of recruiter assessments.

Privacy should be considered during requirements analysis, architecture, implementation, testing and deployment.

Privacy-impact assessment should be considered before introducing materially new processing purposes, new categories of sensitive information, candidate discoverability, significant AI capabilities or new third-party data flows.

# 21. Security Testing Requirements

The development process must include the following tests.

## 21.1 Authentication Testing

- Invalid credentials.
- Session handling.
- Password reset.
- CSRF protection.
- Rate limiting.
- Session invalidation.
- Privileged account security.
- Account suspension.
- MFA enrolment and recovery.
- Password-history enforcement.
- Session revocation after relevant security events.

## 21.2 Authorisation Testing

- Cross-user CV access.
- Cross-user assessment access.
- Unauthorised report downloads.
- Administrative permission bypass.
- Candidate sharing bypass.
- Expired sharing-grant access.
- Revoked sharing-grant access.
- Access after account suspension.
- Access after organisation membership removal.
- Access after role or permission changes.

## 21.3 Organisation Isolation Testing

- Cross-organisation vacancy access.
- Cross-organisation application access.
- Cross-organisation recruiter assessment access.
- Cross-organisation internal-note access.
- Organisation membership removal.
- Role escalation attempts.
- Forged organisation identifiers.
- Access through manipulated application identifiers.
- Users belonging to multiple organisations.
- Suspended organisation memberships.
- Queued operations after membership revocation.
- Attempts to access unrelated candidate applications.

## 21.4 File Security Testing

- Invalid file formats.
- Oversized files.
- Malformed documents.
- Malicious document samples.
- DOCX archive expansion risks.
- Unauthorised document downloads.
- Temporary-file cleanup.
- Storage access restrictions.
- Public storage exposure checks.
- Expired document access links.
- Access revocation after sharing or membership changes.

## 21.5 Application Security Testing

- SQL injection.
- Cross-site scripting.
- Insecure direct object references.
- Mass assignment.
- Insecure CORS configuration.
- Sensitive data exposure.
- Session fixation.
- CSRF.
- Privilege escalation.
- Insecure file access.
- Inadequate tenant filtering.
- Rate-limit bypass.
- Unauthorised API operations.
- Improper error and exception disclosure.

## 21.6 AI Security Testing

- Prompt injection.
- Malicious document content.
- Invalid structured output.
- Fabricated evidence.
- Protected-characteristic influence.
- Provider data-retention verification.
- Unauthorised disclosure between users.
- Unauthorised disclosure between organisations.
- AI output attempting to trigger privileged operations.
- Inconsistent or unsupported assessment explanations.
- Unauthorised candidate or CV identifier substitution.
- Unsupported recruiter assessment conclusions.
- Incorrect use of candidate or vacancy versions.

## 21.7 Privacy Testing

- Candidate access to personal information.
- Candidate correction requests.
- Candidate sharing and revocation.
- Data export authorisation.
- Account deletion.
- Application withdrawal and retention behaviour.
- Recruiter access limitations.
- Audit-log integrity.
- Third-party deletion propagation where required.
- Data subject request routing.
- Special personal information minimisation.
- Retention and backup restoration behaviour.

Security testing must be repeated before production releases and after significant changes to sensitive functionality.

# 22. Security Acceptance Criteria

- [ ] POPIA-related processing purposes are documented.
- [ ] Responsible-party and operator roles are assessed for each relevant processing activity.
- [ ] Privacy notice requirements are defined for candidates and recruiters.
- [ ] Information Officer responsibilities are established.
- [ ] User authentication is secured.
- [ ] Database-backed session management and session registry controls are implemented.
- [ ] Password history and MFA requirements are enforced according to the approved identity policy.
- [ ] Resource ownership is enforced.
- [ ] Organisation-level tenant isolation is implemented.
- [ ] Organisation membership and role permissions are enforced.
- [ ] Administrative permissions are restricted.
- [ ] Uploaded documents are validated and private.
- [ ] Candidate CVs are private by default.
- [ ] Candidate sharing and access revocation are supported.
- [ ] Recruiter access is limited to authorised recruitment purposes.
- [ ] Application-based access is restricted to the relevant organisation and application.
- [ ] Submitted CV and vacancy versions are preserved.
- [ ] Recruiter access to candidate data is auditable.
- [ ] Encryption requirements are defined.
- [ ] Secrets are protected and separated by environment.
- [ ] AI provider data handling is assessed.
- [ ] Prompt injection protections are implemented.
- [ ] Protected characteristics are excluded from matching scores.
- [ ] Automated employment decision risks are assessed.
- [ ] Human review safeguards are implemented.
- [ ] Data export and deletion workflows are supported.
- [ ] Recruitment-data retention rules are documented.
- [ ] Application withdrawal and access revocation are handled separately from record deletion.
- [ ] Audit logging is implemented.
- [ ] Incident response procedures are documented.
- [ ] Cross-border processing is assessed.
- [ ] Security tests are included in the release process.
- [ ] Cross-user and cross-organisation security tests pass.
- [ ] Candidate discoverability remains disabled unless separately approved.
- [ ] Support access to confidential candidate information is controlled and auditable.

# 23. Outstanding Decisions

1. Final privacy notice and user consent wording.
2. Information Officer appointment.
3. AI provider and its data-processing terms.
4. Production hosting and data residency.
5. Final retention schedule for candidate and recruitment information.
6. Malware scanning solution.
7. Encryption key management.
8. Security monitoring provider.
9. Incident response contacts and escalation procedures.
10. External POPIA legal review.
11. Whether a formal privacy impact assessment is required for the proposed processing.
12. Applicable international privacy requirements if HireFit expands beyond South Africa.
13. Final allocation of responsible-party and operator responsibilities between HireFit and employer organisations.
14. Exact candidate-data access policy after application withdrawal.
15. Whether explicit candidate sharing outside an application is required in the initial release.
16. Whether candidate profiles will ever support discoverability or recruiter-initiated searches.
17. Whether recruiter assessment results and feedback will be visible to candidates.
18. Final employer recruitment-record retention and deletion responsibilities.
19. How employer organisations will handle data subject requests relating to recruitment records.
20. The precise safeguards required for AI-assisted recruitment assessments under applicable law.
21. Final session inactivity and absolute expiry periods.
22. Final MFA methods, enrolment rules and recovery controls.
23. Exact organisation-role permission matrix.
24. Final audit-log retention and integrity requirements.
25. Whether additional security assurance or independent penetration testing is required before commercial launch.

These decisions must be documented before the affected functionality is implemented or deployed.

# 24. Document Approval

| Role | Responsibility | Status |
|---|---|---|
| Product Owner | Approve privacy requirements and product behaviour | Pending |
| Technical Lead | Approve security architecture | Pending |
| Information Officer | Review privacy controls and governance | Pending |
| Security Reviewer | Review technical security controls | Pending |
| Legal Reviewer | Review POPIA interpretation and contractual obligations | Pending |

**End of Document — HF-SEC-001**