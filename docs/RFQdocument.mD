# REQUEST FOR QUOTATION (RFQ)

## HireFit — AI-Powered CV & Job Matching Platform

**RFQ Reference:** HF-RFQ-001  
**Document Version:** 1.0  
**Document Status:** Draft  
**Project Name:** HireFit  
**Procurement Category:** Software Design, Development and Implementation  
**Buyer:** [Organisation / Client Name]  
**Issue Date:** [To be confirmed]  
**Quotation Submission Deadline:** [To be confirmed]

---

## 1. Introduction

The buyer invites suitably qualified software development companies or independent software development suppliers to submit quotations for the design, development, testing and deployment of HireFit.

HireFit is an AI-powered web-based platform intended to help job seekers evaluate the compatibility of their CVs against advertised job opportunities.

The platform will analyse candidate qualifications, skills, professional experience and other relevant information against job-specific requirements to produce an explainable candidate suitability assessment.

The solution should provide actionable insights that help candidates understand their strengths, identify qualification gaps and improve their applications.

## 2. Project Background

Job seekers frequently struggle to determine whether their qualifications and professional experience meet the requirements of advertised positions.

Recruiters also spend considerable time manually reviewing CVs and comparing candidate profiles against job specifications.

HireFit aims to address these challenges through automated document processing, structured requirement extraction, AI-assisted analysis and explainable matching algorithms.

The initial release will prioritise the job-seeker experience, with the architecture designed to accommodate future recruiter functionality.

## 3. Project Objectives

The successful supplier must deliver a platform capable of:

1. Allowing users to register and securely manage their accounts.
2. Supporting CV uploads in PDF and DOCX formats.
3. Extracting relevant information from uploaded CVs.
4. Allowing users to submit job descriptions.
5. Identifying skills, qualifications, experience and responsibilities required by a job.
6. Comparing CV information against job requirements.
7. Generating a weighted candidate suitability score.
8. Identifying matching, partially matching and missing requirements.
9. Providing AI-generated explanations and recommendations.
10. Maintaining historical assessment records.
11. Providing an intuitive, responsive web interface.

## 4. Scope of Work

### 4.1 User Management

- User registration and authentication.
- Secure login and logout.
- User profile management.
- Password recovery.
- Role-based access control.

### 4.2 CV Management

- Upload CV documents.
- Validate document formats and file sizes.
- Securely store uploaded documents.
- Extract CV text.
- Identify skills, qualifications, employment history and experience.
- Allow users to manage their CV records.

### 4.3 Job Description Management

- Submit job descriptions through text input.
- Support job description document uploads where applicable.
- Extract job requirements.
- Categorise mandatory and preferred requirements.
- Store job descriptions for future assessments.

### 4.4 Candidate Matching Engine

The system must compare structured CV information against extracted job requirements.

The matching engine must support:

- Exact skills matching.
- Semantic skills matching.
- Relevant work experience evaluation.
- Qualification alignment.
- Job responsibility alignment.
- Mandatory and preferred requirement differentiation.
- Evidence-based scoring.
- Identification of missing or insufficiently documented requirements.

### 4.5 AI Assessment and Reporting

The platform must generate an assessment report containing:

- Overall CV-to-job compatibility score.
- Skills matching breakdown.
- Experience alignment.
- Qualification alignment.
- Matching requirements.
- Partially matching requirements.
- Missing requirements.
- Evidence supporting assessment findings.
- Recommendations for improving CV alignment.

The system must not present its compatibility score as a guaranteed probability of employment.

### 4.6 User Dashboard

The dashboard should provide:

- CV management.
- Previous job assessments.
- Assessment summaries.
- Match score history.
- Access to detailed assessment reports.
- CV improvement recommendations.

### 4.7 Future Expansion

The architecture should accommodate future recruiter capabilities, including:

- Recruiter registration and organisation management.
- Job vacancy management.
- Bulk CV processing.
- Candidate ranking.
- Candidate comparison.
- Recruitment assessment reports.

These capabilities are outside the initial MVP implementation unless separately agreed.

## 5. Technical Requirements

The proposed technology stack is:

| Component | Preferred Technology |
|---|---|
| Frontend | React 19 + TypeScript |
| Backend | Laravel 13 |
| Database | PostgreSQL 18 |
| API | REST API |
| Authentication | Laravel Sanctum |
| AI integration | LLM API and semantic matching |
| Document processing | PDF and DOCX extraction |
| Testing | Pest and Vitest |
| Infrastructure | Docker |
| Version control | Git |

Suppliers may propose alternative technologies but must explain their suitability, costs and architectural implications.

The solution should follow a modular architecture with clear separation between the frontend, backend, database and AI integration services.

## 6. Non-Functional Requirements

The proposed solution must address:

- Security and access control.
- Protection of personally identifiable information.
- Secure document storage.
- Data encryption in transit and at rest.
- Application performance.
- Scalability and maintainability.
- API reliability.
- Error handling and audit logging.
- Automated testing.
- Backup and recovery.
- Responsive browser compatibility.
- Data retention and deletion policies.

## 7. Required Deliverables

The supplier must provide:

1. Approved system requirements documentation.
2. Technical architecture documentation.
3. Database design and entity relationship diagrams.
4. UI/UX designs and prototypes.
5. Frontend implementation.
6. Backend REST API implementation.
7. Database implementation.
8. CV processing functionality.
9. Job description analysis functionality.
10. Matching and assessment engine.
11. AI integration.
12. Automated test suites.
13. Deployment configuration.
14. Technical documentation.
15. User documentation.
16. Source code and repository access.
17. Deployment and handover documentation.

## 8. Project Delivery and Milestones

The supplier must provide a proposed project schedule covering:

- Requirements analysis and planning.
- System architecture and design.
- Development environment setup.
- Authentication and user management.
- CV management.
- Job description management.
- Matching engine implementation.
- AI assessment and reporting.
- Dashboard development.
- Testing and quality assurance.
- Deployment and handover.

Each milestone must have defined deliverables and acceptance criteria.

## 9. Supplier Quotation Requirements

Suppliers must submit a quotation containing:

- Company or supplier profile.
- Relevant software development experience.
- Proposed technical approach.
- Proposed project team.
- Project implementation schedule.
- Detailed cost breakdown.
- Development and implementation costs.
- Third-party software and AI API costs.
- Hosting and infrastructure costs.
- Ongoing maintenance and support costs.
- Warranty and defect resolution terms.
- Payment milestones.
- Quotation validity period.
- Assumptions and exclusions.

All costs should clearly distinguish once-off expenses from recurring operational expenses.

## 10. Evaluation Criteria

Quotations will be assessed against the following proposed criteria:

| Evaluation category | Weight |
|---|---:|
| Technical solution and architecture | 25% |
| Relevant experience and capability | 20% |
| Understanding of project requirements | 20% |
| Project delivery approach and timeline | 15% |
| Cost and commercial proposal | 15% |
| Support and maintenance | 5% |
| **Total** | **100%** |

The buyer reserves the right to request clarification or conduct supplier demonstrations before making an award.

## 11. Security, Privacy and Intellectual Property

The supplier must demonstrate how the proposed solution will protect candidate information and uploaded CV documents.

The solution must:

- Restrict access to candidate information.
- Prevent unauthorised document access.
- Protect sensitive information transmitted to external AI providers.
- Provide appropriate data retention and deletion controls.
- Comply with applicable privacy legislation, including South Africa's Protection of Personal Information Act (POPIA), where applicable.

Ownership and licensing arrangements for source code, documentation, integrations and third-party components must be explicitly defined in the commercial agreement.

## 12. Acceptance and Sign-Off

Deliverables will be accepted following verification against approved requirements and acceptance criteria.

The buyer reserves the right to reject deliverables that do not meet agreed functional, technical, security or quality requirements.

Any outstanding defects must be documented and resolved according to agreed severity levels and timelines.

## 13. Submission Instructions

Suppliers must submit their quotations electronically to:

**Submission Contact:** [Contact Person]  
**Email:** [Procurement Email]  
**Submission Deadline:** [Date and Time]  
**Subject:** HireFit — RFQ HF-RFQ-001

Late submissions and incomplete quotations will be handled according to the buyer's procurement policies.

## 14. Disclaimer

This RFQ is an invitation to submit a quotation and does not constitute a binding contract or guarantee of project award.

The buyer reserves the right to amend, suspend or cancel the procurement process in accordance with applicable procurement policies.

---

**END OF REQUEST FOR QUOTATION**