<?php

declare(strict_types=1);

if (! in_array('--env=r11', $argv, true)) {
    fwrite(STDERR, "Explicit R11 environment required.\n");
    exit(1);
}
$base = dirname(__DIR__).'/backend';
require $base.'/vendor/autoload.php';
$app = require $base.'/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();
$config = $app['config']->get('database.connections.pgsql');
if ($app->configurationIsCached() || ! $app->environment('r11') ||
    $app['config']->get('database.default') !== 'pgsql' || ! empty($config['url']) ||
    $config['host'] !== '127.0.0.1' || $config['database'] !== 'hirefit_r11_dev' ||
    $config['username'] !== 'hirefit_r11_app') {
    throw new RuntimeException('Unexpected R11 configuration.');
}
$connection = $app['db']->connection('pgsql');
$connection->beginTransaction();
try {
    $connection->statement('SET TRANSACTION READ ONLY');
    $identity = $connection->selectOne("SELECT current_database() AS db, current_user AS role, current_setting('server_version') AS version, r.rolsuper, r.rolcreatedb, r.rolcreaterole, r.rolreplication, r.rolbypassrls FROM pg_roles r WHERE r.rolname=current_user");
    if ($identity->db !== 'hirefit_r11_dev' || $identity->role !== 'hirefit_r11_app' ||
        ! str_starts_with($identity->version, '18.6 ') || $identity->rolsuper || $identity->rolcreatedb ||
        $identity->rolcreaterole || $identity->rolreplication || $identity->rolbypassrls) {
        throw new RuntimeException('Unexpected R11 identity.');
    }
    $schemas = $connection->select("SELECT nspname AS name FROM pg_namespace WHERE nspname NOT LIKE 'pg\\_%' ESCAPE '\\' AND nspname <> 'information_schema' ORDER BY nspname");
    $objects = $connection->select("SELECT n.nspname AS schema, c.relname AS name, c.relkind AS kind FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname NOT LIKE 'pg\\_%' ESCAPE '\\' AND n.nspname <> 'information_schema' ORDER BY n.nspname,c.relname");
    echo json_encode(['identity' => $identity, 'schemas' => $schemas, 'objects' => $objects, 'read_only' => true], JSON_PRETTY_PRINT | JSON_THROW_ON_ERROR)."\n";
} finally {
    $connection->rollBack();
    $app['db']->disconnect('pgsql');
}
