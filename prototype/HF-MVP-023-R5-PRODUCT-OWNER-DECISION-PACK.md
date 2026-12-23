# HF-MVP-023 R5 Product Owner decision pack

**Decision status — D1–D6 approved on 21 December 2026.** See [PO-DEC-002](HF-MVP-023-PO-DEC-002-RECORD.md) for the controlling outcomes and conditions. PO-DEC-001 remains approved with conditions. The recommendations below are preserved as historical decision preparation. Technical implementation and provisioning require separate approvals.

| Decision | Current outcome |
| --- | --- |
| D1 | Dual independent approval for issuance and renewal. Appointments and emergency revoker pending. |
| D2 | Maximum 60 minutes, exclusive server expiry, fresh dual approval for renewal. |
| D3 | Option B. Administrative mutations deferred, individually approved read scopes only. Exact permissions remain pending. |
| D4 | Dual independent exceptional recovery, ordinary transfer by eligible same-organisation owners. Unresolved disputes remain suspended. |
| D5 | Option A. Derived labels, explicit verified classification and fresh authentication after reactivation. |
| D6 | Purpose-based retention direction. Durations, automated disposal and legal certification remain unapproved. |

## D1 — Independent operator authority

Who may authorize platform grants, and how is independence established? A named independently appointed operator is simpler but concentrates authority. Dual independent approval reduces misuse but requires staffing. Recommend dual approval where available and deny issuance otherwise. Neither a platform administrator, organisation owner, technical operator nor independent reviewer implicitly becomes a grantor. Prohibit self and circular approval. Emergency revocation may be delegated to an independently appointed responder. Emergency issuance remains denied.

Proposed decision — I appoint [authority and independent reviewer], require [single/dual approval], and designate [emergency revoker]. No grant may be issued without verifiable independent approval.

Affected components are operator authority, grant services, access policies and audit. Grant issuance and renewal remain blocked.

## D2 — Maximum grant duration

What maximum duration and renewal process should apply? Session-bound grants minimize exposure but interrupt work. Time-limited grants with a fixed maximum reduce interruptions but increase exposure. Recommend the shortest workable fixed maximum chosen by the PO, with fresh independent authorization on each renewal. Expiry is exclusive at server time. Revocation takes effect on future requests immediately.

Proposed decision — Maximum duration is [value and unit]. Each renewal requires fresh independent approval. [Authority] may revoke immediately. No default duration is approved.

Affected components are grants, authorization, session revalidation and audit. Issuance remains blocked until a maximum is selected.

## D3 — Role permission catalogue

Which minimal permissions and scopes may be enabled? Option A approves the narrowly scoped proposed matrix after role and purpose review. Option B defers administrative mutations and enables only individually approved read scopes. Recommend A with explicit exclusions and independently authorized operators. B reduces immediate risk and delays controlled onboarding. Neither grants Super Admin or private candidate access.

Proposed decision — I approve [identifiers, roles, scopes and conditions] from the [permission matrix]. All other operations remain denied. Existing PO-PACK-08/09 restrictions remain.

Affected components are role catalogue, grant and membership policies, APIs and QA. Unapproved identifiers remain disabled.

## D4 — Ownership recovery

Who may recover an ownerless organisation or resolve a dispute? A single independent recovery operator is faster and concentrates authority. Dual independent approval for ownerless or disputed cases reduces abuse and delays recovery. Recommend dual approval for exceptional recovery. Ordinary transfer requires a current eligible owner and eligible same-tenant successor. Suspend access when the last owner leaves or loses eligibility. Do not block account suspension or automatically promote a creator.

Proposed decision — I authorize [recovery authority and approval model] using [evidence and dispute criteria]. Unresolved cases remain suspended. Record the decision and successor.

Affected components are ownership events, membership, organisation status and audit. Exceptional recovery remains blocked.

## D5 — Account classification and lifecycle

How should accounts be classified and existing accounts activated? A derives labels from current verified relationships. B stores navigation labels with live entitlement checks. Recommend A to avoid stale role labels. Authentication alone grants no workspace. Candidate onboarding, recruiter membership and admin grants remain independent. Production privilege is outside scope. Existing accounts require explicit classification rather than automatic activation.

Proposed decision — Use [derived/stored] labels. [Authority] may classify, suspend and reactivate accounts using [evidence]. Reactivation requires fresh authentication and does not restore revoked grants.

Affected components are account status, session generation, onboarding and workspace policies. Existing-account activation remains blocked.

## D6 — Audit retention and access

Which purposes and periods govern security records? A single bounded period is simpler but may overretain some events or lose investigation evidence. Purpose-based periods require more operations but improve minimisation. Recommend purpose-based schedules approved with Privacy and qualified legal input where required. Restrict redacted reads to designated reviewers, preserve necessary history on revocation, and apply holds and disposal rules to backups and restores.

Proposed decision — I approve [event classes, purposes, periods, review cadence, access authority, hold and disposal procedure]. No retention duration is assumed. No legal certification is claimed.

Affected components are audit sink, access projections, backups and disposal. Retention and automated deletion remain blocked pending approval.
