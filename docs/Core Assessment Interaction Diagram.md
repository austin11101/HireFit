Architecture Boundaries and Security Rules
These are essential design constraints for implementation.
Boundary	Rule
Browser to backend	HTTPS, Sanctum stateful sessions and CSRF protection
Backend to database	Server-side access only
Backend to file storage	Private storage; authorised access only
Candidate to recruiter	No unrestricted candidate-data browsing
Recruiter to organisation	Active membership and permissions required
Recruiter to application	Access restricted to authorised organisation and vacancy scope
AI provider	Only necessary, permitted information may be transmitted
Matching engine	Deterministic scoring with traceable evidence
Support personnel	Approved, time-limited and audited access
Assessment results	Human decision-making remains essential