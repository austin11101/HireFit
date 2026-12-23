# R17 network verification • 22 December 2026

Old hirefit-r11-internal reported Internal=false, endpoints 0. A name never sets the Docker internal flag. The old container was exited with restart policy no and exclusive volume binding before replacement. Its historical create command was not established.

Docker network create --internal --driver bridge hirefit-r17-private returned 58bf7bfdf7837114cba9ae4b969a2b5ab3f08ae3997b95a9d99674840226d614. Runtime inspect returned Internal=true, one endpoint. Replacement hirefit-r17-postgres 09b83e77978b6fd805c62d6274223c5959625f49ce1097737ca17c811b337388 uses local image sha256:bd5dfa494a5a259704365813dbfa5fa6b3e69be7348d43b547f540c730478583, user postgres, entrypoint postgres -D /var/lib/postgresql/18/docker, no initialization, volume hirefit-r11-pgdata at /var/lib/postgresql. Never start both containers. Do not reuse the old configuration.

Container eth0 172.23.0.2 had only the directly connected IPv4 route and no usable IPv6 default. A TCP attempt to documentation address 192.0.2.1:443 returned Network is unreachable. This tests off-subnet routing, not all host gateway or DNS paths. No unrelated service probed. PostgreSQL 17 and unrelated services were outside all change commands.

Docker suppressed 127.0.0.1:61398 publication (5432/tcp empty). Direct host TCP refused. A one-connection Python listener bound only 127.0.0.1:61398 forwarded binary traffic through docker exec -i by full ID to Perl IO::Socket::INET on container 127.0.0.1:5432. Laravel verification succeeded. Listener absent afterward. No permanent application route or second bridge. Require authenticated local transport before reuse. A local listener alone cannot identify the connecting process.
