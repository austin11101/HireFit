<?php

declare(strict_types=1);

// Run only with --env=r11 against the separately provisioned R11 instance.
if (! in_array('--env=r11', $argv, true)) {
    fwrite(STDERR, "Explicit R11 environment required.\n");
    exit(1);
}

$base = dirname(__DIR__).'/backend';
foreach (array_keys(getenv()) as $key) {
    if (preg_match('/^(PG|DB_|DATABASE_|APP_CONFIG_CACHE|APP_ENV)/i', $key)) {
        fwrite(STDERR, "Connection overrides are prohibited.\n");
        exit(1);
    }
}
$local = getenv('LOCALAPPDATA');
if (! $local || ! is_readable($local.'/HireFit-R18-Private/.env.r11') || getenv('DB_PASSWORD') !== false) {
    fwrite(STDERR, "A private R18 credential file and clean database environment are required.\n");
    exit(1);
}
require $base.'/vendor/autoload.php';
$app = require $base.'/bootstrap/app.php';
$app->useEnvironmentPath($local.'/HireFit-R18-Private');
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();
if ($app->configurationIsCached() || ! $app->environment('r11')) {
    throw new RuntimeException('Unexpected environment or cached configuration.');
}
$config = $app['config']->get('database.connections.pgsql');
if ($app['config']->get('database.default') !== 'pgsql' ||
    ! empty($config['url']) || $config['host'] !== '127.0.0.1' ||
    (string) $config['port'] !== '61398' || !empty($config['read']) || !empty($config['write']) ||
    $config['database'] !== 'hirefit_r11_dev' || $config['username'] !== 'hirefit_r11_app') {
    throw new RuntimeException('Unexpected connection configuration.');
}
$connection = $app['db']->connection('pgsql');
$connection->beginTransaction();
try {
    $connection->statement('SET TRANSACTION READ ONLY');
    $result = $connection->selectOne("SELECT current_database() AS database_name, current_user AS role_name, current_setting('server_version') AS server_version, inet_server_addr()::text AS server_address, inet_server_port() AS server_port, r.rolsuper, r.rolcreatedb, r.rolcreaterole, r.rolreplication, r.rolbypassrls, has_database_privilege(current_user, current_database(), 'CONNECT') AS can_connect, has_database_privilege(current_user, current_database(), 'CREATE') AS can_create, has_database_privilege(current_user, current_database(), 'TEMPORARY') AS can_create_temp, has_schema_privilege(current_user, 'public', 'CREATE') AS can_create_in_public FROM pg_roles r WHERE r.rolname = current_user");
    if ($result->database_name !== 'hirefit_r11_dev' || $result->role_name !== 'hirefit_r11_app' ||
        ! str_starts_with($result->server_version, '18.') || ! $result->can_connect ||
        $result->rolsuper || $result->rolcreatedb || $result->rolcreaterole ||
        $result->rolreplication || $result->rolbypassrls || $result->can_create || $result->can_create_temp || $result->can_create_in_public) {
        throw new RuntimeException('R11 identity or privilege check failed.');
    }
    echo json_encode(['laravel' => $app->version(), 'connection' => $result, 'read_only' => true], JSON_PRETTY_PRINT | JSON_THROW_ON_ERROR)."\n";
} finally {
    $connection->rollBack();
    $app['db']->disconnect('pgsql');
}
