# Deployment Architecture

**Status:** Proposed MVP topology; provider-neutral · **Version:** 1.0

## Proposed topology

Serve the single compiled web client, containing distinct candidate and recruiter route shells, from a managed static/web frontend tier. Run the backend API from a managed application runtime and asynchronous workers as a separate deployment using the same backend image/artifact. Use managed PostgreSQL with private network access, private object storage, and a managed durable queue in the provider-managed services boundary, separate from the private application network. The API/runtime securely produces durable asynchronous work; the worker securely consumes it using authenticated private service connections and least privilege. Queue messages carry minimized identifiers/context, not CV/JD payloads. Put secrets in a managed secret store; emit minimized structured logs/metrics/traces to an operations service. External email and extraction providers are adapters and are not selected. This is a conceptual deployment; product's SRS stack versions and hosting are not validated or treated as existing infrastructure.

## Network and operational boundaries

Public ingress reaches the web tier and API gateway/runtime over HTTPS. Database, managed queue and object store are reachable only by authorized application/worker identities over secure private service connections (or equivalently restricted authenticated provider endpoints). Browser never connects directly to PostgreSQL, queue or object store; it receives only an appropriately scoped short-lived upload/download instruction after backend authorization. Worker has least privilege and rechecks record state/access. Admin/support access is separated, time-limited and audited. Provider calls egress through controlled adapters with minimized data.

## MVP controls to design before production

Environment separation; TLS; secret rotation; encryption/key ownership; database backups/restore exercises; RPO/RTO and service levels; queue retry/dead-letter and duplicate handling; health checks/alert ownership; vulnerability and dependency patching; incident access; log redaction; object lifecycle and deletion; regional/data residency constraints; cost limits. No values/provider selections are approved here.

See [D12 deployment diagram](diagrams/rendered/D12-deployment-architecture.svg). Product Owner and Technical Lead review is needed for cost/availability choices; Security/Privacy review is required for storage, external processing, residency and access controls.
