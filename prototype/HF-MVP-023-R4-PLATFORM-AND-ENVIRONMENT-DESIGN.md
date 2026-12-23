# R4 platform and environment design

Proposed operational controls only. No infrastructure provisioned.

## Isolation

Use a dedicated disposable synthetic MVP environment with unique identity, isolated network and no routes or credentials to protected databases. Platform specifies exact environment identity, image digest, network policy and scoped secret source. Security independently checks the live identity, connectivity denial and least-privilege role before any authorised execution. Abort on missing evidence or mismatch. Production must reject MVP provisioning routes even if an enable flag is set. No startup, deployment or login provisioning.

## Credentials and operations

Use separate short-lived operator and application credentials with minimum rights, approved secret delivery, rotation, expiry and revocation. Never log tokens or passwords. An independently authorised operator and explicit environment allowlist are required for each provisioning action. Keep platform grant authority separate from routine workspace permissions. No production identities or real personal data.

Monitor grant changes, denied operations, audit sink failure, status changes and revocation propagation. Restrict access to redacted logs and retain under approved policy. Platform owns alert response and cleanup evidence. Stop sensitive operations if durable success audit is unavailable.

## Recovery

Before separately authorised execution, record target identity, approved object inventory, bounded lock and statement budgets, verified backup and isolated restore evidence. Apply additive steps in dependency order. Disable application routes first on failure. Remove only confirmed unused empty additive objects under separate authority. Preserve populated records and use reviewed forward recovery. Test session invalidation and cleanup; revoke temporary secrets and remove only the identified disposable resources. Production deployment requires separate change control.

Exact environment identity, network controls, secret issuer, lock budgets and restore runbook remain outstanding. No live isolation or recovery evidence exists in R4.
