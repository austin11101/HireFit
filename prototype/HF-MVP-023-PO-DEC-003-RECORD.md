# HF-MVP-023 — R7 Product Owner Decisions

**Decision reference:** HF-MVP-023-PO-DEC-003

**Date:** 21 December 2026

**Scope:** R7 authority appointments, individual read permissions, ownership recovery evidence, audit retention and account identity verification.

## D1 — Authority appointment requirements

**Decision: APPROVED — APPOINTMENTS PENDING**

The R7 appointment, separation-of-duties and verification requirements are approved.

No individuals are appointed by this decision. The grant-authorizing authority, independent approver and emergency revoker remain unassigned.

No grant may be issued or renewed until the required individuals have been explicitly appointed, their identities and mandates independently verified, and their eligibility and independence established.

The emergency revoker remains revoke-only.

## D2 — Individual platform read permissions

**Decision: CONDITIONALLY APPROVED — DISABLED**

1. `platform.health.read` is approved conditionally for the exact three-field aggregate service-health projection in R7.
2. `platform.audit.read_redacted` is approved conditionally for the exact restricted platform-security projection in R7.

Both permissions remain disabled until separately authorized implementation, verified server-side enforcement, independent review and required QA evidence are complete.

No wildcard access, raw logs, tenant events, private candidate information, CVs, assessment information or administrative mutations are authorized.

## D3 — Ownership recovery evidence

**Decision: APPROVED WITH CONDITIONS — NO RECOVERY AUTHORIZED**

The R7 deterministic gates, evidence provenance, immutable case binding, dual independent approval, ordered locking, atomic ownership event recording and fail-closed dispute handling are approved as the required technical direction.

Acceptable entitlement evidence sources, evidence freshness thresholds, dispute adjudication authority and appeal procedures remain pending explicit policy decisions.

No ownership transfer, recovery, adjudication or access restoration is authorized by this decision.

## D4 — Audit retention schedule

**Decision: FRAMEWORK APPROVED — PERIODS AND DISPOSAL PENDING**

The R7 event classifications, purpose-based schedule structure, data-minimisation requirements, access restrictions, retention triggers, hold controls and backup-reconciliation requirements are approved as the design framework.

No numerical retention periods, automated deletion, disposal authority or legal compliance conclusion is approved.

Privacy and qualified legal input must inform the proposed periods and applicable obligations. Automated disposal remains disabled until the relevant decisions and operational safeguards are separately approved.

## D5 — Account identity and candidate ownership

**Decision: APPROVED WITH CONDITIONS — PHYSICAL IMPLEMENTATION NOT AUTHORIZED**

The proposed canonical authenticated-user ownership model, explicit candidate onboarding, private one-to-one profile ownership, pending classification default, server-side ownership checks and historical snapshot separation are approved as the target technical direction.

Email matching, demo identifiers and role labels must not establish candidate ownership.

The deployed canonical user-key type and target schema must be independently verified before final physical design approval.

Classification authority, acceptable classification evidence, existing-account classification, backfill and physical schema implementation remain separately gated.

## General restrictions

This decision does not authorize:

- Database schema changes, migrations or database execution.
- Account classification, activation or provisioning.
- Grant issuance, renewal or revocation.
- Organisation creation, membership provisioning or ownership recovery.
- Production deployment.
- Git staging, committing, pushing or history rewriting.

Existing PO-DEC-002 decisions D1–D6 remain in force. This record supplements them and does not weaken any existing restriction.

**Product Owner:** Decision supplied explicitly in the project conversation and recorded here.
