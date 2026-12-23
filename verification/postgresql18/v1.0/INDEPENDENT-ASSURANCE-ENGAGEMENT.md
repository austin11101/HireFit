# Independent assurance engagement — PostgreSQL 18 Round 2

## Disposition

**External independent reviewer required** unless an internal Security/Privacy operator is subsequently named and demonstrates the required independent access. No such operator is established by the available records. This is a capability finding, not proof that no suitable employee exists. The prior static reviewers were not assigned live execution and the parent’s inspection cannot substitute for independent evidence. The original live reviewer nonresponse remains unexplained. No security verification or finding closure is claimed.

## Scope and independence

The reviewer independently inspects the exact disposable instance and the eight safeguards in [the preserved procedure](SECURITY-VERIFICATION-PROCEDURE.md). Platform operates the environment. The reviewer must not provision, configure or operate the instance, and must disclose any involvement or conflict. The reviewer must be able to withhold execution and record failures directly. No database or container activity is authorised by this engagement document.

Before any execution request, record the named reviewer, employing organisation, independence declaration, separate execution identity, approved access route, and evidence of ability to inspect the same daemon and perform authorised read-only local checks when permitted. A named owner without demonstrated access is insufficient. Any access demonstration requires separate permission if it would provision a container or connect to a database.

## Mandatory safeguards

| Safeguard | Direct evidence required from reviewer |
|---|---|
| Container identity | Full new container ID, name, state and image ID compared to Platform record |
| Immutable image | Repo digest, image ID and PostgreSQL image metadata matching the pinned reference in the procedure |
| Network and mounts | Network none, no published ports, host access or unapproved mounts, restricted runtime configuration |
| Credential provenance | Protected review of provisioning inputs and environment; synthetic credentials only, no protected secrets or mounts |
| Database identity and freshness | Authorised local read-only identity, version, socket and initial inventory results for the new instance |
| Effective privileges | Authorised role, membership, database/schema privileges and authentication checks per procedure |
| Schema checksum | SHA-256 of schema.sql compared with REVIEW.md and the reviewed value |
| Cleanup | Exact disposable ID removal and subsequent absence, with no shared resource removal |

## Access and evidence

Require independent command execution against the intended Docker daemon, read access to reviewed artifacts, a protected synthetic credential channel, and separately authorised local read-only database inspection. Platform supplies the provisioning record without disclosing credentials in the report. The reviewer retains UTC timestamps, identity, exact resource IDs, commands, redacted output, exit codes and a pass/fail or blocked result for each check. Retain the reviewer’s own evidence separately from Platform’s. Do not record passwords or full environment values. Record disagreements and missing evidence explicitly.

## Stop conditions and exclusions

Stop on identity mismatch, inaccessible tooling, missing evidence, unexpected credentials, connectivity, mounts or privileges, checksum mismatch, or absent independent sign-off. Do not release fixture execution until all applicable pre-execution checks pass under separate authorization. Escalate cleanup identity mismatches without broad deletion. Exclude protected databases, real data, application migrations, schema changes, production approval, application-level security claims and finding closure. Do not request another Round 2 execution until reviewer access is established.

## Internal availability and external engagement specification

The available procedure and Round 2 records identify only offline reviewers and the provisioning operator. They contain no independent live operator acceptance, access demonstration or separate execution identity. Platform and Security/Privacy leads should first identify an internal candidate and collect the independence and access evidence above. If unavailable, the assurance owner must engage an external Security/Privacy reviewer with Docker inspection and PostgreSQL privilege-review competence, a separately controlled execution identity, approved access to the intended isolated environment and a secure evidence channel. The external reviewer must deliver a signed per-safeguard evidence record and disclose conflicts. Agree access boundaries, evidence redaction and escalation contacts before granting access. If neither route can demonstrate access, keep the gate blocked.
