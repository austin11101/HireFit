# R18 disposable environment

22 December 2026. PostgreSQL 18.6, cluster 7722025843801509908. Local Docker 29.8.2. Cached pinned postgres digest sha256:bd5dfa494a5a259704365813dbfa5fa6b3e69be7348d43b547f540c730478583.

- Container hirefit-r18-container, 2f064e15cc742c45d0649d843865e4a6113947e8e130ae493f2e9c0e2bc0b25c. Non-root postgres process, no published ports, no Docker socket.
- Dedicated volume hirefit-r18-volume mounted at /var/lib/postgresql. Fresh initdb in r18 subdirectory. Bootstrap owner postgres owns both databases, both synthetic schemas and both fixture tables. No workspace mount.
- Dedicated bridge hirefit-r18-network, c723a1064d4c36147eb1e32be708d4e80d63c02fe7086caa6d9f74d9a730b38e. Internal=true, IPv4 gateway mode isolated, IPv6 disabled. One endpoint. Route table showed only directly attached eth0. TCP to 192.0.2.1:443 returned Network is unreachable.
- Target hirefit_r18_verify. Synthetic read-denial control database hirefit_r18_denied. R11, R17 and unrelated endpoints were not contacted.
- Initial container creation failed on a mount argument. The corrected invocation used one quoted mount argument. Successful bootstrap used initdb -A peer --no-locale and pg_ctl with empty listen_addresses.

[Bounded metadata inspection](verification/r18/inspect.py) captured all three checks with exit zero in the approved host context. Sandbox daemon access returned exit one and a named-pipe permission denial. The eight-second process timeout applies after shell access is granted.
23 December cleanup verified cluster ID and volume label, stopped PostgreSQL with pg_ctl, stopped and removed the container, removed the named volume and network, then observed empty filtered inventories.
