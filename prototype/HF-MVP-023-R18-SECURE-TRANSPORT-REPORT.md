# R18 secure transport

R18 used a container-local PostgreSQL Unix socket. Docker exec selected container UID nobody for the restricted client. The server mapped the kernel-authenticated user nobody to hirefit_r18_runner using peer authentication. The bootstrap role postgres required matching OS identity. PostgreSQL rejected postgres attempting to connect as the runner. No TCP listener, host publication, relay, password, secret file or injection step. Both roles had NULL password verifiers. Socket permissions permit local connection attempts and peer rules decide who may authenticate. Access to the Docker daemon can assume either container identity and remains privileged.

The R17 replacement and its credentials were outside this proof. R17 remains stopped. Its credential launch parent still allows Authenticated Users modification. Existing file permissions therefore do not establish launch integrity. No R17 secret was read or reused. R17 credential validity, rotation and rejection were not retested. Require a protected launch directory, fresh rotation and independent validation before any reuse. The R18 peer design does not provide host-side Laravel transport.

Sources for design review include [PostgreSQL privileges](https://www.postgresql.org/docs/18/ddl-priv.html) and [Docker isolated gateway mode](https://docs.docker.com/engine/network/port-publishing/).

## 23 December follow-up

Operator remediation supersedes the prior credential deferral. Both login passwords were rotated again on R17 using the pinned replacement ID and the local SCRAM socket through docker exec stdin. The internal bridge had one endpoint. Confirmed both original logins, random-password refusal, replacement login success, explicit old-password rejection and absence of each replacement in container metadata. PostgreSQL 180006, hirefit_r11_dev, cluster 7721766191847018539. Stopped the replacement after verification.

Use %LOCALAPPDATA%\HireFit-R18-Private for the two active environment files. Existing backend copies contain invalidated database passwords. The Laravel verifier now selects the private path. Never copy the replacements back to the shared tree. Scope covers PostgreSQL credentials only. The R18 container uses no R17 credential. Independent review of this follow-up remains outstanding.
Updated [Laravel verifier](r11/verify-connection.php). PHP lint and missing-private-path refusal passed. End-to-end Laravel transport remains unverified. Independent QA retry returned no live results. Operator confirmed disposable container, volume and network removal.
