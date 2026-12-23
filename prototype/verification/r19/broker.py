"""Short-lived local evidence broker for one isolated synthetic fixture."""
import json
import subprocess
import time
from http.server import BaseHTTPRequestHandler, HTTPServer

CID = "6e35bf45bdd29ebd7cd2990d37e37694a5e20e5790b3434a736ad98fb0d5cbdb"
NET = "bb4e9173403b0580aa100eade072a962789c591332982f61a7a9992d9c53116b"


def docker(*args):
    proc = subprocess.run(["docker", *args], capture_output=True, text=True, timeout=8)
    return [proc.returncode, proc.stdout.strip(), proc.stderr.strip()]


def query(sql, user="r19runner", database="r19_verify", role="r19runner"):
    return docker("exec", "-u", user, CID, "psql", "-X", "-w", "-h", "/tmp/r19socket",
                  "-v", "ON_ERROR_STOP=1", "-v", "VERBOSITY=verbose",
                  "-U", role, "-d", database, "-Atc", sql)


def inspect():
    return {
        "container": docker("inspect", "--format", "{{.Id}} {{.Image}} {{.State.Status}} {{json .NetworkSettings.Networks}} {{json .HostConfig.PortBindings}} {{json .Mounts}}", CID),
        "network": docker("network", "inspect", "--format", "{{.Internal}} {{json .Options}} {{len .Containers}}", NET),
        "socket": docker("exec", CID, "stat", "-c", "%a %U %G", "/tmp/r19socket", "/tmp/r19socket/.s.PGSQL.5432"),
        "route": docker("exec", CID, "cat", "/proc/net/route"),
        "identity": query("""BEGIN READ ONLY;
            SELECT system_identifier,current_setting('server_version_num'),current_setting('listen_addresses') FROM pg_control_system();
            SELECT rolname,rolpassword IS NULL,rolsuper,rolcreatedb,rolcreaterole,rolreplication,rolbypassrls FROM pg_authid WHERE rolcanlogin;
            SELECT type,auth_method FROM pg_hba_file_rules;
            SELECT datname,has_database_privilege('r19runner',datname,'CONNECT') FROM pg_database;
            ROLLBACK""", user="postgres", role="postgres"),
        "read": query("SELECT current_user,current_database(),current_setting('search_path'),tag FROM evidence.probe")
    }


def negatives():
    probes = {
        "create": "CREATE TABLE evidence.denied(i int)",
        "schema": "CREATE SCHEMA denied",
        "temporary": "CREATE TEMP TABLE denied(i int)",
        "alter": "ALTER TABLE evidence.probe ADD COLUMN denied int",
        "drop": "DROP TABLE evidence.probe",
        "owner": "ALTER TABLE evidence.probe OWNER TO r19runner",
        "role": "CREATE ROLE denied",
        "switch": "SET ROLE postgres",
        "private": "SELECT * FROM restricted.probe",
        "grant": """GRANT SELECT ON evidence.probe TO PUBLIC;
            SELECT count(*) FROM information_schema.table_privileges
            WHERE table_schema='evidence' AND table_name='probe' AND grantee='PUBLIC'"""
    }
    results = {name: query(f"BEGIN; {sql}; ROLLBACK") for name, sql in probes.items()}
    results["wrong_peer"] = query("SELECT 1", user="postgres")
    results["wrong_database"] = query("SELECT 1", database="r19_denied")
    return results


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        action = self.server.actions.get(self.path)
        if action is None:
            self.send_error(403)
            return
        try:
            data = json.dumps(action()).encode()
        except subprocess.TimeoutExpired:
            self.send_error(504)
            return
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(data)


if __name__ == "__main__":
    import threading
    with HTTPServer(("127.0.0.1", 18491), Handler) as review, HTTPServer(("127.0.0.1", 18492), Handler) as qa:
        review.actions = {"/inspect": inspect}
        qa.actions = {"/negative": negatives}
        for server in (review, qa):
            threading.Thread(target=server.serve_forever, daemon=True).start()
        time.sleep(240)
        for server in (review, qa):
            server.shutdown()
