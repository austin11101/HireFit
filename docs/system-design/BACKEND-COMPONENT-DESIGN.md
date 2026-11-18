# Backend Component Design

**Status:** Proposed modular-monolith boundaries · **Version:** 1.0

## Modules and ownership

| Module | Owns / responsibility | Depends on |
|---|---|---|
| Identity & Access | User identity integration, sessions, roles, organization membership policy, authorization context | Identity provider/framework; Organization read model |
| Candidate Profile | Candidate profile, skills, qualifications, experience and privacy preferences | Identity; CV/evidence application ports |
| Organization | Organizations, memberships and permissions | Identity |
| CV & Documents | CV aggregate/version metadata, upload lifecycle, private-file authorization, extraction provenance | Candidate Profile; Object storage port; queue |
| Ingestion & Extraction | Validate/scan, parse, normalize extracted facts, confidence/source lineage, candidate review/correction | CV & Documents; provider adapter; Candidate Profile; Audit |
| Project Evidence | Candidate projects, multiple source evidence, candidate/CV-version ownership integrity | Candidate Profile; CV & Documents |
| JD & Vacancy | Owned/shared JD authorization, JD versions, vacancy lifecycle and requirement versions | Organization; Identity & Access |
| Application | Draft/submission, immutable context snapshot, one-active rule, reapplication and reconsideration linkage | Candidate; Vacancy; authorization; Assessment command |
| Application Lifecycle & Offers | Approved transition policy, actor/reason checks, offer deadline/extension/expiry | Application; Organization; queue; Notification |
| Requirement Extraction | Normalize skills, qualifications, experience, project types/counts, responsibilities | JD & Vacancy; extraction adapter |
| Matching Engine | Comparable feature/evidence evaluation, similarity/recency/quality and no project double-count | Candidate evidence; requirements; config version |
| Assessment | Orchestrate evaluation, immutable result/context version, category aggregation and explanations | Matching Engine; Application; versioned configuration |
| Challenge & Correction | Candidate challenge, restricted review, resolution, new result link and notification command | Assessment; Application; authorization; Audit |
| Notification | Template/render/dispatch, delivery state, preference handling | Queue; Application lifecycle; provider adapter |
| Audit & Compliance | Security events, purpose-bound access events, data subject/retention workflows | All modules through append-only event interface |

## Dependency direction

Identity/Organization and foundational Candidate/JD modules sit below workflows. Ingestion writes candidate facts only through profile/evidence application APIs. Application may request an assessment; Assessment consumes immutable application context and evidence. Assessment does not mutate Application state. Challenge can request an assessment correction but cannot directly overwrite a completed result. Lifecycle emits notification intent; Notification never decides state. Audit is a sink/port used by modules; it must not create business dependency cycles.

`Application ↔ Assessment` is the main cycle risk. Break it with an application-submission event or explicit assessment command carrying immutable context; keep result IDs linked back by a result association/port. `Candidate Profile ↔ CV ingestion` is another risk; ingestion should emit proposed changes, and the profile module owns candidate acceptance. Cross-module DB access, if used in a modular monolith, must be mediated by transaction/application services and reviewed rather than assumed safe.

The D03 component diagram keeps Application Management separate from Lifecycle & Offer Management, as in the module inventory. CV ingestion proposes reviewed extraction facts to Candidate Profile; Project Evidence retains the candidate and CV-version context. Requirement Extraction supplies versioned criteria to Matching; Application submission requests an assessment with immutable context. Challenge/correction preserves prior result versions and cannot directly mutate lifecycle state. Lifecycle events may request notifications and publish audit/security events through one-way ports. These are module interactions inside the proposed backend application, not new services or deployment boundaries.

## Consistency and failure handling

Use transactions for submission invariants and state transition + history. Background work is at-least-once: handlers must be idempotent, use deduplication/correlation, reload current state and reauthorize. Persist provider request IDs and safe failure metadata; do not log CV/JD payloads. Failed extraction preserves the uploaded CV and status/reason; candidate can retry or correct data. Notification failure cannot roll back an accepted lifecycle transition. Queue/outbox and durable idempotency structure remain design choices.

## Diagram

See [D03](diagrams/rendered/D03-backend-components.svg). Module boundaries are proposals; current physical table ownership must be reconciled against HF-DB-002 v1.5 and approved only after Technical Lead follow-up validation.
