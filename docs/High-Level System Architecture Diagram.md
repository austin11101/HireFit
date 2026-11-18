> **Status — Historical explanatory reference; not the current architecture baseline.** Its diagram reflects unverified stack assumptions. Use the Phase 8B system-design proposal set for current architecture review; no architecture is approved for implementation.

Architecture principles:
1. The React application never accesses PostgreSQL directly.
2. All application data access passes through the Laravel backend.
3. Private documents are accessed through authorised backend workflows.
4. Background workers handle long-running CV extraction and assessment tasks.
5. AI integrations are isolated behind an adapter so providers can be changed.
6. Candidate and recruiter functionality share the same business platform.
