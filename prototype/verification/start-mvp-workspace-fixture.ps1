# Starts only the disposable local workspace fixture.
$ErrorActionPreference = 'Stop'
$prototype = Split-Path $PSScriptRoot
$fixture = Join-Path $PSScriptRoot 'mvp-workspace-local'
$database = Join-Path $fixture 'hirefit-mvp-workspace-fixture.sqlite'
$appKey = Join-Path $fixture 'app-key.txt'
foreach ($file in $database, $appKey) {
    if (-not (Test-Path -LiteralPath $file -PathType Leaf)) {
        throw 'The isolated MVP workspace fixture is missing.'
    }
}

$env:APP_ENV = 'local'
$env:APP_URL = 'http://127.0.0.1:15184'
$env:FRONTEND_URL = $env:APP_URL
$env:APP_KEY = (Get-Content -LiteralPath $appKey -Raw).Trim()
$env:APP_DEBUG = 'false'
$env:DB_CONNECTION = 'sqlite'
$env:DB_DATABASE = $database
$env:DB_URL = ''
$env:HIREFIT_MVP_WORKSPACE_FIXTURE = 'true'
$env:HIREFIT_DEMO_ENABLED = 'false'
$env:HIREFIT_PROFILE_PATH = Join-Path $fixture 'profiles'
$env:HIREFIT_ASSESSMENT_PATH = Join-Path $fixture 'assessments'
$env:HIREFIT_CV_PATH = Join-Path $fixture 'cvs'
$env:HIREFIT_INBOX_PATH = Join-Path $fixture 'inbox'
$env:SESSION_DRIVER = 'file'
$env:SESSION_FILES = Join-Path $fixture 'sessions'
$env:SESSION_COOKIE = 'hirefit_mvp_fixture'
$env:SESSION_DOMAIN = ''
$env:SESSION_SECURE_COOKIE = 'false'
$env:CACHE_STORE = 'array'
$env:LOG_CHANNEL = 'stderr'
$env:APP_CONFIG_CACHE = Join-Path $fixture 'unused-config-cache.php'
$php = Join-Path $prototype '.r10-tools/php/php.exe'
$extensions = Join-Path (Split-Path $php) 'ext'

Push-Location (Join-Path $prototype 'backend')
try {
    & $php -n -d "extension_dir=$extensions" -d extension=mbstring -d extension=openssl -d extension=pdo_sqlite -S 127.0.0.1:18080 -t public public/index.php
} finally {
    Pop-Location
}
