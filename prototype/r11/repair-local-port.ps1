$ErrorActionPreference = 'Stop'
$container = 'hirefit-r11-postgres'
$network = 'hirefit-r11-internal'
$volume = 'hirefit-r11-pgdata'
$image = 'postgres@sha256:bd5dfa494a5a259704365813dbfa5fa6b3e69be7348d43b547f540c730478583'
$id = & docker inspect $container --format '{{.Image}}'
if ($LASTEXITCODE -ne 0 -or $id -ne 'sha256:bd5dfa494a5a259704365813dbfa5fa6b3e69be7348d43b547f540c730478583') { throw 'Unexpected container image.' }
$mount = & docker inspect $container --format '{{range .Mounts}}{{.Name}}{{end}}'
$attached = & docker inspect $container --format '{{range $k, $v := .NetworkSettings.Networks}}{{$k}}{{end}}'
if ($mount -ne $volume -or $attached -ne $network) { throw 'Unexpected container resources.' }
$internal = & docker network inspect $network --format '{{.Internal}}'
if ($internal -ne 'true') { throw 'Expected R11 internal network.' }
$root = Split-Path -Parent $PSScriptRoot
$admin = Get-Content -LiteralPath (Join-Path $root 'backend/.env.r11-admin')
$password = ($admin | Where-Object { $_ -like 'POSTGRES_PASSWORD=*' }).Substring('POSTGRES_PASSWORD='.Length)
$app = Get-Content -LiteralPath (Join-Path $root 'backend/.env.r11')
$port = ($app | Where-Object { $_ -like 'DB_PORT=*' }).Substring('DB_PORT='.Length)
if ($password -notmatch '^[a-f0-9]{64}$' -or $port -notmatch '^\d+$') { throw 'Invalid local configuration.' }
& docker stop $container *> $null
if ($LASTEXITCODE -ne 0) { throw 'Stop failed.' }
& docker rm $container *> $null
if ($LASTEXITCODE -ne 0) { throw 'Container removal failed.' }
& docker network rm $network *> $null
if ($LASTEXITCODE -ne 0) { throw 'Network removal failed.' }
& docker network create $network *> $null
if ($LASTEXITCODE -ne 0) { throw 'Network creation failed.' }
$env:POSTGRES_PASSWORD = $password
try {
    & docker run -d --name $container --network $network -p "127.0.0.1:${port}:5432" -v "${volume}:/var/lib/postgresql" -e POSTGRES_USER=hirefit_r11_provisioner -e POSTGRES_PASSWORD -e POSTGRES_DB=hirefit_r11_dev $image *> $null
    if ($LASTEXITCODE -ne 0) { throw 'Container recreation failed.' }
} finally { Remove-Item Env:POSTGRES_PASSWORD -ErrorAction SilentlyContinue }
Write-Output 'R11 container recreated with dedicated bridge and loopback port mapping. Persistent volume preserved.'
