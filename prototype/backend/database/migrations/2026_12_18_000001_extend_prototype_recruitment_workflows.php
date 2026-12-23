<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('demo_actors', function (Blueprint $t) {
            $t->boolean('can_manage_organisation')->default(false);
            $t->boolean('can_manage_vacancies')->default(false);
            $t->boolean('can_review_applications')->default(false);
            $t->boolean('can_manage_lifecycle_exceptions')->default(false);
        });
        // Explicit capability for the existing fictional recruiter identities only.
        DB::table('demo_actors')->where('role', 'recruiter')->update(['can_manage_organisation' => true,
            'can_manage_vacancies' => true, 'can_review_applications' => true]);
        Schema::table('demo_vacancies', function (Blueprint $t) {
            // Existing fictional vacancies are published by the original demo.
            $t->string('status')->default('published');
            $t->text('description')->nullable();
            $t->boolean('requirements_confirmed')->default(false);
            $t->unsignedInteger('version')->default(1);
            $t->timestamp('reopened_at')->nullable();
        });
        // Existing demo fixtures contain manually confirmed requirements.
        DB::table('demo_vacancies')->update(['requirements_confirmed' => true]);
        Schema::create('demo_vacancy_versions', function (Blueprint $t) {
            $t->id();
            $t->foreignId('vacancy_id')->constrained('demo_vacancies');
            $t->unsignedInteger('version');
            $t->json('snapshot');
            $t->timestamp('created_at');
            $t->unique(['vacancy_id', 'version']);
        });
        foreach (DB::table('demo_vacancies')->get() as $vacancy) {
            DB::table('demo_vacancy_versions')->insert([
                'vacancy_id' => $vacancy->id, 'version' => 1, 'created_at' => now(),
                'snapshot' => json_encode(['title' => $vacancy->title, 'description' => $vacancy->description,
                    'requirements' => json_decode($vacancy->requirements, true), 'confirmed' => true]),
            ]);
        }
        Schema::create('demo_shortlists', function (Blueprint $t) {
            $t->id();
            $t->foreignId('vacancy_id')->constrained('demo_vacancies');
            $t->foreignId('candidate_id')->constrained('demo_actors');
            $t->foreignId('recruiter_id')->constrained('demo_actors');
            $t->timestamp('removed_at')->nullable();
            $t->foreignId('removed_by')->nullable()->constrained('demo_actors');
            $t->timestamp('created_at');
        });
        DB::statement('CREATE UNIQUE INDEX demo_shortlists_active_unique ON demo_shortlists (vacancy_id, candidate_id) WHERE removed_at IS NULL');
        Schema::create('demo_events', function (Blueprint $t) {
            $t->id();
            $t->foreignId('actor_id')->nullable()->constrained('demo_actors');
            $t->foreignId('application_id')->nullable()->constrained('demo_applications');
            $t->foreignId('vacancy_id')->constrained('demo_vacancies');
            $t->string('kind');
            $t->string('previous')->nullable();
            $t->string('new_value')->nullable();
            $t->text('reason')->nullable();
            $t->timestamp('created_at');
        });
        Schema::table('demo_applications', function (Blueprint $t) {
            $t->timestamp('offer_deadline')->nullable();
            $t->foreignId('previous_application_id')->nullable()->unique()->constrained('demo_applications');
            $t->text('reconsideration_reason')->nullable();
            $t->foreignId('reconsidered_by')->nullable()->constrained('demo_actors');
            $t->dropUnique(['vacancy_id', 'candidate_id']);
        });
        DB::statement("CREATE UNIQUE INDEX demo_applications_active_unique ON demo_applications (vacancy_id, candidate_id) WHERE status IN ('submitted', 'under_review', 'shortlisted', 'offered')");
        Schema::create('demo_notifications', function (Blueprint $t) {
            $t->id();
            $t->foreignId('event_id')->constrained('demo_events');
            $t->foreignId('recipient_id')->constrained('demo_actors');
            $t->timestamp('read_at')->nullable();
            $t->unique(['event_id', 'recipient_id']);
        });
        Schema::create('demo_organisation_audit', function (Blueprint $t) {
            $t->id();
            $t->foreignId('organisation_id')->constrained('demo_organisations');
            $t->foreignId('actor_id')->constrained('demo_actors');
            $t->string('previous_name');
            $t->string('new_name');
            $t->timestamp('created_at');
        });
        Schema::create('demo_discovery_profiles', function (Blueprint $t) {
            $t->foreignId('candidate_id')->primary()->constrained('demo_actors');
            $t->boolean('opted_in')->default(false);
            $t->string('headline', 160)->nullable();
            $t->json('skills');
            $t->json('qualifications');
            $t->json('project_types');
            $t->unsignedInteger('experience_years')->nullable();
            $t->timestamp('updated_at');
        });
        Schema::create('demo_consent_events', function (Blueprint $t) {
            $t->id();
            $t->foreignId('candidate_id')->constrained('demo_actors');
            $t->boolean('opted_in');
            $t->json('snapshot');
            $t->timestamp('created_at');
        });
    }

    public function down(): void
    {
        foreach (['demo_consent_events', 'demo_discovery_profiles', 'demo_organisation_audit', 'demo_notifications', 'demo_events', 'demo_shortlists', 'demo_vacancy_versions'] as $table) {
            Schema::dropIfExists($table);
        }
        Schema::table('demo_vacancies', function (Blueprint $t) {
            $t->dropColumn(['status', 'description', 'requirements_confirmed', 'version', 'reopened_at']);
        });
        Schema::table('demo_applications', function (Blueprint $t) {
            $t->dropConstrainedForeignId('previous_application_id');
            $t->dropConstrainedForeignId('reconsidered_by');
            $t->dropColumn(['offer_deadline', 'reconsideration_reason']);
        });
        DB::statement('DROP INDEX IF EXISTS demo_applications_active_unique');
        Schema::table('demo_applications', function (Blueprint $t) {
            $t->unique(['vacancy_id', 'candidate_id']);
        });
        Schema::table('demo_actors', function (Blueprint $t) {
            $t->dropColumn(['can_manage_organisation', 'can_manage_vacancies', 'can_review_applications', 'can_manage_lifecycle_exceptions']);
        });
    }
};
