# HF-MVP-023 Recruiter decision

Version 1.1 · 21 December 2026 · Product Owner policy approved with conditions

Decision HF-MVP-023-PO-DEC-001 approves controlled organisation creation and explicitly authorised membership. Detailed grant and recovery design and implementation remain gated. See [decision record](HF-MVP-023-PO-DEC-001-RECORD.md).

## Existing implementation

SRS FR-082–091, US-035–038 and DB2-OD-017 establish organisation-scoped membership and permissions. The controlled creation direction is now approved with conditions under HF-MVP-023-PO-DEC-001. Detailed grant and recovery controls require review. PO-PACK-08 and PO-PACK-09 restrictions remain in force. DB2-OD-027 defers verification. HF-DB-002 §§8.1–8.6 describes organisations, roles, permissions, memberships and invitations. Runtime migrations contain demo_organisations and demo_actors only. Demo access does not establish real membership. ApplicationAccess enforces organisation checks for demo records.

## Recommended controlled MVP

Allow a designated, separately authorised operator to create one synthetic organisation in an isolated MVP environment after approval. Require explicit assignment of an initial organisation administrator by that operator. Do not grant creator ownership automatically. Record approval and reason. Defer public organisation creation and self-service membership requests. Organisation verification remains deferred. Restrict inactive or suspended organisations from protected operations.

The approved organisation administrator may invite an eligible recruiter with a predefined, least-privilege role. Use expiring single-use invitations bound to the intended verified account. Pending invitations confer no access. Check active membership, current organisation status, scoped role and operation permission on each request. Prevent self-escalation. Record invitations, activation, role changes and revocation. Revoke access immediately while retaining history.

Require a separately authorised recovery or transfer process for initial ownership changes. Users may belong to multiple organisations only through independent approved memberships. Explicitly select the active organisation and verify it on every request.

## Alternatives

Public self-creation offers simpler onboarding and increases ownership abuse risk. Existing authorised organisation invitations avoid new organisation creation but require a verified existing owner. Defer recruiter access if no approved authority exists.

## Restrictions

No candidate discovery, comparison, ranking, unrestricted CV access, unapproved visibility or messaging. Application access requires the approved relationship and permitted state. PO-PACK-08 and PO-PACK-09 restrictions remain in force.

## Product Owner decision

Controlled creation and explicit initial ownership were approved with conditions on 21 December 2026. Confirm creation authority, allowed initial permissions, invitation acceptance and ownership recovery through technical and security review. Database implementation and isolated test provisioning require separate authorization. This decision authorizes no organisation or membership creation.
