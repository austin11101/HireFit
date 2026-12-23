$ErrorActionPreference = 'Stop'
$source = 'hirefit-r11-postgres'
$expectedId = 'e177fd5011add4043b91ab2e358012a808eca7904a95eb10fe1bc874160933c0'
$image = 'postgres@sha256:bd5dfa494a5a259704365813dbfa5fa6b3e69be7348d43b547f540c730478583'
$id = & docker inspect $source --format '{{.Id}}'
$imageId = & docker inspect $source --format '{{.Image}}'
$volume = & docker inspect $source --format '{{range .Mounts}}{{.Name}}{{end}}'
if ($LASTEXITCODE -ne 0 -or $id -ne $expectedId -or $imageId -ne $image.Split('@')[1] -or $volume -ne 'hirefit-r11-pgdata') { throw 'Source identity mismatch.' }
$evidence = Join-Path $PSScriptRoot '.r13-evidence'
New-Item -ItemType Directory -Path $evidence -Force | Out-Null
$dump = Join-Path $evidence ('r11-'+[guid]::NewGuid().ToString()+'.dump')
$target = 'hirefit-r13-restore-'+[guid]::NewGuid().ToString('N').Substring(0,12)
$createdId = $null
$env:POSTGRES_PASSWORD = [Convert]::ToHexString([Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
try {
    & docker exec $source pg_dump -U hirefit_r11_provisioner -d hirefit_r11_dev -Fc --no-owner --no-privileges > $dump
    if ($LASTEXITCODE -ne 0) { throw 'Source backup failed.' }
    $hash = (Get-FileHash -LiteralPath $dump -Algorithm SHA256).Hash
    $createdId = & docker run -d --name $target --network none --tmpfs /var/lib/postgresql -e POSTGRES_PASSWORD -e POSTGRES_USER=hirefit_r11_provisioner -e POSTGRES_DB=hirefit_restore_r13 $image
    if ($LASTEXITCODE -ne 0 -or -not $createdId) { throw 'Disposable target creation failed.' }
    $ready = $false
    for ($i=0; $i -lt 60; $i++) {
        & docker exec $createdId pg_isready -U hirefit_r11_provisioner -d hirefit_restore_r13 *> $null
        if ($LASTEXITCODE -eq 0) { $ready=$true; break }
        Start-Sleep -Seconds 1
    }
    if (-not $ready) { throw 'Restore target not ready.' }
    & docker cp $dump "${createdId}:/tmp/r13.dump" *> $null
    if ($LASTEXITCODE -ne 0) { throw 'Backup copy failed.' }
    $targetHash = (& docker exec $createdId sha256sum /tmp/r13.dump).Split(' ')[0]
    if ($LASTEXITCODE -ne 0 -or $targetHash -ne $hash.ToLowerInvariant()) { throw 'Backup integrity mismatch.' }
    & docker exec $createdId pg_restore --list /tmp/r13.dump *> $null
    if ($LASTEXITCODE -ne 0) { throw 'Archive listing failed.' }
    & docker exec $createdId pg_restore -U hirefit_r11_provisioner -d hirefit_restore_r13 --exit-on-error --single-transaction --no-owner --no-privileges /tmp/r13.dump *> $null
    if ($LASTEXITCODE -ne 0) { throw 'Restore failed.' }
    $query = "SELECT current_database(),current_setting('server_version'),(SELECT count(*) FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='public' AND c.relkind IN ('r','p','v','m','S','f'));"
    $sourceState = & docker exec $source psql -X -At -U hirefit_r11_provisioner -d hirefit_r11_dev -c $query
    if ($LASTEXITCODE -ne 0) { throw 'Source metadata check failed.' }
    $targetState = & docker exec $createdId psql -X -At -U hirefit_r11_provisioner -d hirefit_restore_r13 -c $query
    if ($LASTEXITCODE -ne 0) { throw 'Restore metadata check failed.' }
    Write-Output "SHA256=$hash"
    Write-Output "Source=$sourceState"
    Write-Output "Restore=$targetState"
    Write-Output "Target=$target ID=$createdId archive-list=passed restore=passed"
} finally {
    Remove-Item Env:POSTGRES_PASSWORD -ErrorAction SilentlyContinue
    if ($createdId) {
        $actual = & docker inspect $createdId --format '{{.Id}} {{.Name}}'
        if ($LASTEXITCODE -eq 0 -and $actual -eq "$createdId /$target") {
            & docker rm -f -v $createdId *> $null
            if ($LASTEXITCODE -ne 0) { throw 'Disposable target cleanup failed.' }
            Write-Output 'Disposable target removed.'
        } else { throw 'Target identity changed; cleanup stopped.' }
    }
}
