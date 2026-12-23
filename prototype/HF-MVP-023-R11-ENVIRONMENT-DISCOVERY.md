# R11 environment discovery

## Before provisioning

The existing Compose project in this repository has a healthy PostgreSQL 17 container, `hirefit-prototype-db-1`, on the `hirefit-prototype_default` network with the `hirefit-prototype_demo-data` volume. Compose labels identify this as the prototype service. It is not the PostgreSQL 18 dedicated R11 database. A stopped prototype test database and unrelated CommerceHub PostgreSQL containers also exist. No connection was made to any of these services.

Docker server version 29.8.2 was accessible through the approved host command route. The sandbox could not access the Docker pipe. Existing local images include official-name postgres:18 with repository digest `sha256:bd5dfa494a5a259704365813dbfa5fa6b3e69be7348d43b547f540c730478583`. Verify the pinned image and provenance before use.

Laravel's local .env selects SQLite. Its PostgreSQL configuration uses DB_HOST, DB_PORT, DB_DATABASE, DB_USERNAME and DB_PASSWORD, with DB_URL overriding when present. The local environment and existing Compose files remain untouched. The R11 connection will use a separate ignored environment file.

Existing migrations include Laravel users, cache and jobs, and prototype domain and recruitment extensions. Their presence establishes no physical-design approval. The prototype Compose configuration uses PostgreSQL 17, a shared application/provisioning role and development credentials, so it is unsuitable for the new dedicated R11 connection.

Repository status contained extensive pre-existing modified and untracked files. No staged changes were observed. No AGENTS.md was found in the inspected repository tree. R10's target-schema request remains unapproved. No existing database was queried during discovery.
