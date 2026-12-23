# R17 findings reconciliation

- R16 bridge defect addressed for replacement only. Platform must prevent legacy restart, retire stale metadata after preservation review and provide authenticated local delivery. Never run two servers on the shared volume.
- R16 credentials invalidated. Security must recheck protected launch directory, Docker access, daemon logs and secret injection before release. No trust fallback.
- R16 migration controls partially addressed by pinned reader only. Platform must demonstrate an OS-enforced environment without host secrets or daemon socket. DBA must verify a disposable identity, ownership model and negative permission tests. QA must witness denials and independently reproduce rehearsal once authorized.
- Technical Lead requires service enforcement, including current authority, tenant, challenge and CV evidence under lock. PO must decide reduced local scope separately. Historical decisions unchanged.
