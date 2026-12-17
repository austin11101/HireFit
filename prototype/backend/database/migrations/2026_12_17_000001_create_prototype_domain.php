<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('demo_organisations', function (Blueprint $t) {
            $t->id();
            $t->string('name');
        });
        Schema::create('demo_actors', function (Blueprint $t) {
            $t->id();
            $t->string('name');
            $t->string('role');
            $t->string('token_hash', 64)->unique();
            $t->foreignId('organisation_id')->nullable()->constrained('demo_organisations');
        });
        Schema::create('demo_cv_versions', function (Blueprint $t) {
            $t->id();
            $t->foreignId('candidate_id')->constrained('demo_actors');
            $t->unsignedInteger('version');
            $t->boolean('validated');
            $t->json('evidence');
            $t->unique(['candidate_id', 'version']);
            $t->unique(['id', 'candidate_id']);
        });
        Schema::create('demo_vacancies', function (Blueprint $t) {
            $t->id();
            $t->foreignId('organisation_id')->constrained('demo_organisations');
            $t->string('title');
            $t->json('requirements');
        });
        Schema::create('demo_applications', function (Blueprint $t) {
            $t->id();
            $t->foreignId('vacancy_id')->constrained('demo_vacancies');
            $t->foreignId('candidate_id')->constrained('demo_actors');
            $t->unsignedBigInteger('cv_version_id')->nullable();
            $t->foreign(['cv_version_id', 'candidate_id'])->references(['id', 'candidate_id'])->on('demo_cv_versions');
            $t->string('status')->default('submitted');
            $t->timestamps();
            $t->unique(['vacancy_id', 'candidate_id']);
            $t->unique(['id', 'candidate_id']);
        });
        Schema::create('demo_assessments', function (Blueprint $t) {
            $t->id();
            $t->unsignedBigInteger('application_id');
            $t->unsignedBigInteger('candidate_id');
            $t->unsignedBigInteger('cv_version_id');
            $t->foreign(['application_id', 'candidate_id'])->references(['id', 'candidate_id'])->on('demo_applications');
            $t->foreign(['cv_version_id', 'candidate_id'])->references(['id', 'candidate_id'])->on('demo_cv_versions');
            $t->string('configuration_version');
            $t->json('snapshot');
            $t->json('result');
            $t->timestamp('created_at');
        });
    }

    public function down(): void
    {
        foreach (['demo_assessments', 'demo_applications', 'demo_vacancies', 'demo_cv_versions', 'demo_actors', 'demo_organisations'] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
