# R11 PostgreSQL provisioning

**DATABASE PROVISIONED AND CONNECTION VERIFIED** for the dedicated local development instance only.

| Property | Observed |
| --- | --- |
| Container | `hirefit-r11-postgres`, ID `e177fd5011add4043b91ab2e358012a808eca7904a95eb10fe1bc874160933c0` |
| Image | Official-name `postgres@sha256:bd5dfa494a5a259704365813dbfa5fa6b3e69be7348d43b547f540c730478583`, linux/amd64 |
| Server | PostgreSQL 18.6 |
| Database | `hirefit_r11_dev` |
| Network | `hirefit-r11-internal`, dedicated bridge, one attached container |
| Host binding | `127.0.0.1:61398` to container port 5432 |
| Volume | `hirefit-r11-pgdata`, mounted at `/var/lib/postgresql` |

The image digest matched the local image repository digest and container image ID. The initial internal-only bridge prevented host port forwarding on Docker Desktop. Only the newly created R11 container and network were recreated on a dedicated bridge, retaining the R11 volume. The bridge is not Docker internal mode and may permit outbound traffic. No unrelated network was attached. Host firewall and egress restrictions need separate operational validation.

The [provisioning script](r11/provision.ps1) creates fresh secrets and refuses existing R11 names and secret files. The [port repair script](r11/repair-local-port.ps1) records the initial bridge correction. Local ignored files `backend/.env.r11` and `backend/.env.r11-admin` hold application and provisioning secrets separately. Limit filesystem access and Docker daemon access to trusted operators. Docker stores the initial provisioning environment in container metadata. No secrets are included here.

Provisioning created a database and restricted login, and adjusted privileges only on this new instance. PostgreSQL's own initialization created its system objects. No application migrations, seeders or business tables were run. Existing prototype and unrelated containers and volumes were left unchanged.

For local lifecycle operations use `docker stop hirefit-r11-postgres` and `docker start hirefit-r11-postgres` after verifying the resource identity. The persistent volume survives a restart. Removal of the volume destroys data and requires separate authorization.
