# HF-MVP-023-R1 baseline addendum

21 December 2026 · Static repository inspection

Branch main. Initial working tree contained 27 modified entries and 135 untracked entries, including pre-existing reports and prototype files. No AGENTS.md was found in the workspace outside dependency directories. Existing changes were preserved.

The four HF-MVP-023 reports establish the previous blocked state. The current selector in `web/src/MvpAccountAccess.tsx` queries the environment-gated endpoint. `mvpAccess.ts` accepts only server-provided workspace roles. `backend/app/Services/AccountWorkspacePolicy.php` returns no workspace grants. Laravel session routes in `backend/routes/web.php` handle registration, verification, login, logout, recovery and account profile updates. No Sanctum package or platform grant model is present. The current R1 change requires logout before a new login.

Runtime migration sources define integer users and separate demo actors, organisations and records. Candidate profile storage is keyed to demo actors. DemoIdentity is restricted to explicit local/testing enablement. No trusted real-account candidate link or organisation membership is implemented in runtime migrations. The working HF-DB-002 v1.5 §§6–8 describes UUID users, candidate profiles and organisation-scoped memberships. Runtime database state was not inspected.

The approved SRS §3.5, §4.14 and User Stories US-035–039, US-027/028/072 distinguish platform operations, organisation permissions and unresolved creation/ownership. DB2-OD-017 establishes organisation-level membership and DB2-OD-027 defers verification. PO-PACK-06–09 remain open. No proposed decision is approved by this analysis.

See the R1 QA/Platform, Database, Security and Technical/Independent reviews for scope and conditions. Tests cover policy logic and frontend routing. Live persistence, grants, browser walkthroughs and tenant isolation remain unverified.
