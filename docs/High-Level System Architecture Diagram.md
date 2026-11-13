Architecture principles:
1. The React application never accesses PostgreSQL directly.
2. All application data access passes through the Laravel backend.
3. Private documents are accessed through authorised backend workflows.
4. Background workers handle long-running CV extraction and assessment tasks.
5. AI integrations are isolated behind an adapter so providers can be changed.
6. Candidate and recruiter functionality share the same business platform.