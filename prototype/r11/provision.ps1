$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$backend = Join-Path $root 'backend'
$appEnv = Join-Path $backend '.env.r11'
$adminEnv = Join-Path $backend '.env.r11-admin'
$container = 'hirefit-r11-postgres'
$network = 'hirefit-r11-internal'
$volume = 'hirefit-r11-pgdata'
$image = 'postgres@sha256:bd5dfa494a5a259704365813dbfa5fa6b3e69be7348d43b547f540c730478583'
function New-HireFitSecret {
    return [Convert]::ToHexString([Security.Cryptography.RandomNumberGenerator]::GetBytes(32)).ToLowerInvariant()
}
function Invoke-HireFitDocker {
    param([string[]]$Arguments)
    $result = & docker @Arguments
    if ($LASTEXITCODE -ne 0) { throw 'Docker operation failed. Inspect the dedicated R11 resources before retrying.' }
    return $result
}
if ((Test-Path $appEnv) -or (Test-Path $adminEnv)) { throw 'R11 secret files already exist. Refusing to overwrite.' }
if ((Invoke-HireFitDocker @('ps','-a','--filter',"name=^/$container$",'--format','{{.Names}}')) -or
    (Invoke-HireFitDocker @('network','ls','--filter',"name=^$network$",'--format','{{.Name}}')) -or
    (Invoke-HireFitDocker @('volume','ls','--filter',"name=^$volume$",'--format','{{.Name}}'))) {
    throw 'R11 resource name collision. Refusing to reuse existing resources.'
}
$null = Invoke-HireFitDocker @('image','inspect',$image)
$listener = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback,0)
$listener.Start()
$port = $listener.LocalEndpoint.Port
$listener.Stop()
$adminPassword = New-HireFitSecret
$appPassword = New-HireFitSecret
$appKey = 'base64:' + [Convert]::ToBase64String([Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
@(
    'APP_ENV=r11','APP_DEBUG=false',"APP_KEY=$appKey",'APP_URL=http://127.0.0.1:18081',
    'DB_CONNECTION=pgsql','DB_HOST=127.0.0.1',"DB_PORT=$port",'DB_DATABASE=hirefit_r11_dev',
    'DB_USERNAME=hirefit_r11_app',"DB_PASSWORD=$appPassword",'DB_SSLMODE=disable',
    'SESSION_DRIVER=file','CACHE_STORE=file','QUEUE_CONNECTION=sync',
    'HIREFIT_DEMO_ENABLED=false','HIREFIT_MVP_ACCESS_ENABLED=false','LOG_CHANNEL=stderr'
) | Set-Content -LiteralPath $appEnv -Encoding utf8NoBOM
@('POSTGRES_USER=hirefit_r11_provisioner',"POSTGRES_PASSWORD=$adminPassword") |
    Set-Content -LiteralPath $adminEnv -Encoding utf8NoBOM
$null = Invoke-HireFitDocker @('network','create',$network)
$null = Invoke-HireFitDocker @('volume','create',$volume)
$env:POSTGRES_PASSWORD = $adminPassword
try {
    $null = Invoke-HireFitDocker @('run','-d','--name',$container,'--network',$network,
        '-p',"127.0.0.1:${port}:5432",'-v',"${volume}:/var/lib/postgresql",
        '-e','POSTGRES_USER=hirefit_r11_provisioner','-e','POSTGRES_PASSWORD',
        '-e','POSTGRES_DB=hirefit_r11_dev',$image)
} finally { Remove-Item Env:POSTGRES_PASSWORD -ErrorAction SilentlyContinue }
$ready = $false
for ($i=0; $i -lt 60; $i++) {
    & docker exec $container pg_isready -U hirefit_r11_provisioner -d hirefit_r11_dev *> $null
    if ($LASTEXITCODE -eq 0) { $ready=$true; break }
    Start-Sleep -Seconds 1
}
if (-not $ready) { throw 'Dedicated PostgreSQL did not become ready.' }
$sql = "CREATE ROLE hirefit_r11_app LOGIN PASSWORD '$appPassword' NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS;`nREVOKE CONNECT, TEMPORARY ON DATABASE hirefit_r11_dev FROM PUBLIC;`nGRANT CONNECT ON DATABASE hirefit_r11_dev TO hirefit_r11_app;`nREVOKE CONNECT ON DATABASE postgres FROM PUBLIC;`nREVOKE CONNECT ON DATABASE template1 FROM PUBLIC;`nREVOKE CREATE ON SCHEMA public FROM PUBLIC;"
$sql | & docker exec -i $container psql -X -q -v ON_ERROR_STOP=1 -U hirefit_r11_provisioner -d hirefit_r11_dev *> $null
if ($LASTEXITCODE -ne 0) { throw 'Dedicated role provisioning failed.' }
Write-Output "R11 dedicated PostgreSQL provisioned on 127.0.0.1:$port. Secrets stored in ignored local files."
