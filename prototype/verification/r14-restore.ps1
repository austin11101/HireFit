$ErrorActionPreference='Stop'
$image='postgres@sha256:bd5dfa494a5a259704365813dbfa5fa6b3e69be7348d43b547f540c730478583'
$ids=@()
function Invoke-FixtureDocker {
    $result = docker @args
    if ($LASTEXITCODE) { throw 'Fixture command failed' }
    $result
}
try {
    foreach ($db in 'fixture_origin','fixture_copy') {
        $id=Invoke-FixtureDocker run -d --network none --tmpfs /var/lib/postgresql -e POSTGRES_HOST_AUTH_METHOD=trust -e "POSTGRES_DB=$db" $image
        if ($id -notmatch '^[a-f0-9]{64}$') {throw 'Invalid ID'}
        $ids+=$id
        Write-Output "$db $id"
        for ($i=0;$i -lt 45;$i++) {
            docker exec $id pg_isready -h 127.0.0.1 -U postgres -d $db *> $null
            if (!$LASTEXITCODE) {break}
            Start-Sleep 1
        }
        Invoke-FixtureDocker exec $id psql -X -v ON_ERROR_STOP=1 -U postgres -d $db -c 'CREATE ROLE fx_owner NOLOGIN; CREATE ROLE fx_reader NOLOGIN;'
    }
    Invoke-FixtureDocker exec $ids[0] psql -X -v ON_ERROR_STOP=1 -U postgres -d fixture_origin -c "CREATE TABLE fx_probe(k integer PRIMARY KEY, v text NOT NULL); INSERT INTO fx_probe SELECT i, 'synthetic-'||i FROM generate_series(1,100) i; ALTER TABLE fx_probe OWNER TO fx_owner; GRANT SELECT ON fx_probe TO fx_reader;"
    Invoke-FixtureDocker exec $ids[0] pg_dump -U postgres -Fc -f /tmp/fx.dump fixture_origin
    $hash=(Invoke-FixtureDocker exec $ids[0] sha256sum /tmp/fx.dump)
    docker cp "$($ids[0]):/tmp/fx.dump" - | docker cp - "$($ids[1]):/tmp/"
    if ($LASTEXITCODE -or $hash -ne (Invoke-FixtureDocker exec $ids[1] sha256sum /tmp/fx.dump)) {throw 'Copy failed'}
    $hash
    Invoke-FixtureDocker exec $ids[1] pg_restore -U postgres -d fixture_copy --single-transaction --exit-on-error /tmp/fx.dump
    foreach ($id in $ids) {
        $db=if ($id -eq $ids[0]) {'fixture_origin'} else {'fixture_copy'}
        $r=Invoke-FixtureDocker exec $id psql -XAtq -v ON_ERROR_STOP=1 -U postgres -d $db -c "SET ROLE fx_reader; SELECT current_database(),current_setting('server_version_num'),count(*),bool_and(v='synthetic-'||k),min(k),max(k),(SELECT pg_get_userbyid(relowner) FROM pg_class WHERE oid='fx_probe'::regclass),has_table_privilege('fx_probe','INSERT'),EXISTS(SELECT 1 FROM pg_constraint WHERE conrelid='fx_probe'::regclass AND contype='p') FROM fx_probe;"
        $r
        if ($r -ne "$db|180006|100|t|1|100|fx_owner|f|t") {throw 'Mismatch'}
    }
} finally {
    foreach ($id in $ids) {
        Invoke-FixtureDocker rm -fv $id
    }
}
