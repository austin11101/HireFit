<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration {
    public function up(): void
    {
        DB::statement("ALTER TABLE users ADD COLUMN account_status varchar(20) NOT NULL DEFAULT 'pending',
            ADD COLUMN session_generation bigint NOT NULL DEFAULT 0 CHECK (session_generation >= 0),
            ADD CONSTRAINT users_status_check CHECK (account_status IN ('pending','active','suspended','closed'))");
    }

    public function down(): void
    {
        throw new LogicException('Destructive rollback requires separate authorization.');
    }
};
