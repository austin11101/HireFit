<?php

namespace Tests\Feature;

use Database\Seeders\DemoSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class RecruitmentWorkflowsTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        config(['app.demo_enabled' => true]);
        config(['app.candidate_profile_path' => sys_get_temp_dir().'/hirefit-profile-test-'.bin2hex(random_bytes(12))]);
        $this->seed(DemoSeeder::class);
    }

    protected function tearDown(): void
    {
        $path = config('app.candidate_profile_path');
        if (is_string($path) && str_starts_with($path, sys_get_temp_dir().'/hirefit-profile-test-') && is_dir($path)) {
            foreach (glob($path.'/*') ?: [] as $file) if (is_file($file)) unlink($file);
            rmdir($path);
        }
        parent::tearDown();
    }

    private function vacancyData(): array
    {
        return ['title' => 'QA Engineer', 'description' => 'Test services', 'confirmed' => false,
            'requirements' => [['id' => 'testing', 'label' => 'Testing', 'category' => 'skills', 'priority' => 'mandatory']]];
    }

    public function test_candidate_timeline_is_owner_scoped_and_omits_internal_reasons(): void
    {
        $id = DB::table('demo_applications')->value('id');
        $this->withToken('demo-sam')->getJson("/api/v1/applications/{$id}/candidate-history")->assertNotFound();
        $this->withToken('demo-riley')->getJson("/api/v1/applications/{$id}/candidate-history")->assertForbidden();
        $this->withToken('demo-riley')->postJson("/api/v1/applications/{$id}/review", ['status' => 'under_review', 'reason' => 'Internal note'])->assertOk();
        $events = $this->withToken('demo-alex')->getJson("/api/v1/applications/{$id}/candidate-history")->assertOk()->json();
        self::assertNotEmpty($events);
        foreach ($events as $event) { self::assertArrayNotHasKey('reason', $event); self::assertArrayNotHasKey('actor_id', $event); }
    }

    public function test_candidate_profile_is_scoped_validated_and_rejects_stale_edits(): void
    {
        $profile = $this->withToken('demo-alex')->getJson('/api/v1/candidate-profile')->assertOk()->json();
        $this->withToken('demo-riley')->getJson('/api/v1/candidate-profile')->assertForbidden();
        $this->withToken('demo-alex')->putJson('/api/v1/candidate-profile', [
            'section' => 'skills', 'operation' => 'save', 'value' => ['name' => '   '], 'revision' => $profile['revision'],
        ])->assertUnprocessable();
        $other = DB::table('demo_actors')->where('token_hash', hash('sha256', 'demo-sam'))->first();
        $this->withToken('demo-alex')->putJson('/api/v1/candidate-profile', [
            'section' => 'skills', 'operation' => 'save', 'value' => ['name' => '  Testing  '], 'revision' => $profile['revision'], 'candidate_id' => $other->id,
        ])->assertOk()->assertJsonPath('skills.0.name', 'Testing');
        $this->withToken('demo-alex')->putJson('/api/v1/candidate-profile', [
            'section' => 'summary', 'operation' => 'save', 'value' => ['headline' => 'Stale'], 'revision' => $profile['revision'],
        ])->assertConflict();
        self::assertSame($other->name, DB::table('demo_actors')->where('id', $other->id)->value('name'));
        $this->withToken('demo-alex')->getJson('/api/v1/candidate-profile')->assertJsonPath('skills.0.name', 'Testing');
        $this->withToken('demo-sam')->getJson('/api/v1/candidate-profile')->assertJsonCount(0, 'skills');
    }

    public function test_profile_collections_do_not_mutate_cv_or_application_history(): void
    {
        $cvBefore = DB::table('demo_cv_versions')->orderBy('id')->get()->toJson();
        $applicationsBefore = DB::table('demo_applications')->orderBy('id')->get()->toJson();
        $assessmentsBefore = DB::table('demo_assessments')->orderBy('id')->get()->toJson();
        $profile = $this->withToken('demo-alex')->getJson('/api/v1/candidate-profile')->assertOk()->json();
        foreach ([
            'experience' => ['employer' => 'Example', 'title' => 'Engineer', 'current' => false],
            'education' => ['institution' => 'Example', 'qualification' => 'Degree', 'current' => false],
            'skills' => ['name' => 'Testing'], 'projects' => ['contribution' => 'Built a service'],
        ] as $section => $value) {
            $profile = $this->withToken('demo-alex')->putJson('/api/v1/candidate-profile', [
                'section' => $section, 'operation' => 'save', 'value' => $value, 'revision' => $profile['revision'],
            ])->assertOk()->json();
            $id = $profile[$section][0]['id'];
            $profile = $this->withToken('demo-alex')->putJson('/api/v1/candidate-profile', [
                'section' => $section, 'operation' => 'save', 'entryId' => $id, 'value' => $value, 'revision' => $profile['revision'],
            ])->assertOk()->json();
            $profile = $this->withToken('demo-alex')->putJson('/api/v1/candidate-profile', [
                'section' => $section, 'operation' => 'remove', 'entryId' => $id, 'value' => [], 'revision' => $profile['revision'],
            ])->assertOk()->json();
            self::assertSame([], $profile[$section]);
        }
        self::assertSame($cvBefore, DB::table('demo_cv_versions')->orderBy('id')->get()->toJson());
        self::assertSame($applicationsBefore, DB::table('demo_applications')->orderBy('id')->get()->toJson());
        self::assertSame($assessmentsBefore, DB::table('demo_assessments')->orderBy('id')->get()->toJson());
    }

    public function test_vacancy_draft_review_publish_close_and_tenant_boundaries(): void
    {
        $data = $this->vacancyData();
        $this->withToken('demo-alex')->postJson('/api/v1/vacancies', $data)->assertForbidden();
        $id = $this->withToken('demo-riley')->postJson('/api/v1/vacancies', $data)->assertCreated()->json('id');
        $this->withToken('demo-jordan')->putJson("/api/v1/vacancies/{$id}", $data)->assertNotFound();
        $this->withToken('demo-alex')->postJson('/api/v1/applications', ['vacancyId' => $id])->assertConflict();
        $this->withToken('demo-riley')->postJson("/api/v1/vacancies/{$id}/status", ['status' => 'published'])->assertUnprocessable();
        $data['confirmed'] = true;
        $this->withToken('demo-riley')->putJson("/api/v1/vacancies/{$id}", $data)->assertOk();
        $this->assertDatabaseHas('demo_vacancy_versions', ['vacancy_id' => $id, 'version' => 2]);
        $this->withToken('demo-riley')->postJson("/api/v1/vacancies/{$id}/status", ['status' => 'published'])->assertOk();
        $app = $this->withToken('demo-alex')->postJson('/api/v1/applications', ['vacancyId' => $id])->assertCreated()->json('id');
        $this->withToken('demo-riley')->postJson("/api/v1/vacancies/{$id}/status", ['status' => 'closed'])->assertOk();
        $this->withToken('demo-sam')->postJson('/api/v1/applications', ['vacancyId' => $id])->assertConflict();
        $this->withToken('demo-riley')->postJson("/api/v1/applications/{$app}/review", ['status' => 'under_review'])->assertOk();
    }

    public function test_shortlist_is_independent_and_status_events_are_scoped(): void
    {
        $id = DB::table('demo_applications')->value('id');
        $this->withToken('demo-jordan')->postJson("/api/v1/applications/{$id}/shortlist")->assertNotFound();
        $this->withToken('demo-riley')->postJson("/api/v1/applications/{$id}/shortlist")->assertOk();
        $this->assertDatabaseHas('demo_applications', ['id' => $id, 'status' => 'submitted']);
        $this->withToken('demo-riley')->postJson("/api/v1/applications/{$id}/shortlist")->assertConflict();
        $this->withToken('demo-riley')->postJson("/api/v1/applications/{$id}/shortlist", ['remove' => true])->assertOk();
        $this->assertDatabaseHas('demo_applications', ['id' => $id, 'status' => 'submitted']);
        $this->withToken('demo-riley')->postJson("/api/v1/applications/{$id}/review", ['status' => 'under_review'])->assertOk();
        $this->withToken('demo-riley')->postJson("/api/v1/applications/{$id}/review", ['status' => 'shortlisted'])->assertOk();
        $this->withToken('demo-riley')->postJson("/api/v1/applications/{$id}/review", ['status' => 'under_review'])->assertUnprocessable();
        $this->withToken('demo-riley')->postJson("/api/v1/applications/{$id}/review", ['status' => 'under_review', 'reason' => 'Further review'])->assertOk();
        $this->assertDatabaseHas('demo_events', ['application_id' => $id, 'previous' => 'shortlisted', 'new_value' => 'under_review', 'reason' => 'Further review']);
        $this->withToken('demo-riley')->getJson("/api/v1/applications/{$id}/evidence")->assertOk();
        $this->assertDatabaseHas('demo_events', ['application_id' => $id, 'kind' => 'evidence_viewed']);
        $this->withToken('demo-jordan')->getJson("/api/v1/applications/{$id}/history")->assertNotFound();
        $this->withToken('demo-riley')->getJson("/api/v1/applications/{$id}/history")->assertOk();
        $this->withToken('demo-alex')->getJson('/api/v1/notifications')->assertOk()->assertJsonCount(3);
        $this->withToken('demo-jordan')->getJson('/api/v1/notifications')->assertOk()->assertJsonCount(0);
        $event = DB::table('demo_notifications')->value('event_id');
        $this->withToken('demo-jordan')->postJson("/api/v1/notifications/{$event}/read")->assertNotFound();
    }

    public function test_offer_deadline_and_terminal_response_are_enforced(): void
    {
        $id = DB::table('demo_applications')->value('id');
        $this->withToken('demo-riley')->postJson("/api/v1/applications/{$id}/review", ['status' => 'under_review'])->assertOk();
        $this->withToken('demo-riley')->postJson("/api/v1/applications/{$id}/review", ['status' => 'shortlisted'])->assertOk();
        $this->withToken('demo-riley')->postJson("/api/v1/applications/{$id}/review", ['status' => 'offered'])->assertUnprocessable();
        $this->withToken('demo-riley')->postJson("/api/v1/applications/{$id}/review",
            ['status' => 'offered', 'deadline' => now()->addDays(2)->toIso8601String()])->assertOk();
        $this->withToken('demo-riley')->postJson("/api/v1/applications/{$id}/offer-extension",
            ['deadline' => now()->addDays(3)->toIso8601String(), 'reason' => 'Candidate requested more time'])->assertOk();
        $this->withToken('demo-sam')->postJson("/api/v1/applications/{$id}/offer-response", ['response' => 'accepted'])->assertNotFound();
        $this->withToken('demo-alex')->postJson("/api/v1/applications/{$id}/offer-response", ['response' => 'accepted'])->assertOk();
        $this->withToken('demo-alex')->postJson("/api/v1/applications/{$id}/withdraw", ['confirmed' => true])->assertConflict();
    }

    public function test_expiry_and_withdrawal_reapplication_preserve_history(): void
    {
        $id = DB::table('demo_applications')->value('id');
        DB::table('demo_applications')->where('id', $id)->update(['status' => 'offered', 'offer_deadline' => now()->subMinute()]);
        $this->withToken('demo-alex')->getJson('/api/v1/workspace')->assertOk();
        $this->assertDatabaseHas('demo_applications', ['id' => $id, 'status' => 'offer_expired']);
        $vacancy = DB::table('demo_vacancies')->value('id');
        $second = $this->withToken('demo-sam')->postJson('/api/v1/applications', ['vacancyId' => $vacancy])->assertCreated()->json('id');
        $this->withToken('demo-sam')->postJson("/api/v1/applications/{$second}/withdraw")->assertUnprocessable();
        $this->withToken('demo-sam')->postJson("/api/v1/applications/{$second}/withdraw", ['confirmed' => true])->assertOk();
        $third = $this->withToken('demo-sam')->postJson('/api/v1/applications', ['vacancyId' => $vacancy])->assertCreated()->json('id');
        $this->assertDatabaseHas('demo_applications', ['id' => $third, 'previous_application_id' => $second]);
        $this->assertDatabaseHas('demo_applications', ['id' => $second, 'status' => 'withdrawn']);
        $this->withToken('demo-riley')->getJson("/api/v1/applications/{$second}/evidence")->assertNotFound();
    }

    public function test_management_and_consent_require_correct_actor_and_are_audited(): void
    {
        $this->withToken('demo-alex')->putJson('/api/v1/organisation', ['name' => 'No'])->assertForbidden();
        $this->withToken('demo-riley')->putJson('/api/v1/organisation', ['name' => 'Northstar Research'])->assertOk();
        $this->assertDatabaseHas('demo_organisation_audit', ['previous_name' => 'Northstar Labs', 'new_name' => 'Northstar Research']);
        $this->withToken('demo-riley')->putJson('/api/v1/discovery-consent', ['optedIn' => true])->assertForbidden();
        $this->withToken('demo-alex')->getJson('/api/v1/discovery-consent')->assertJsonPath('optedIn', false);
        $this->withToken('demo-alex')->putJson('/api/v1/discovery-consent', ['optedIn' => true])->assertOk();
        $this->withToken('demo-alex')->getJson('/api/v1/discovery-consent')->assertJsonPath('optedIn', true);
        $this->assertDatabaseHas('demo_consent_events', ['opted_in' => true]);
    }

    public function test_extraction_is_unconfirmed_and_cancellation_requires_exception_permission(): void
    {
        $this->withToken('demo-riley')->postJson('/api/v1/vacancies/extract',
            ['description' => "PHP required\nDegree preferred"])->assertOk()
            ->assertJsonPath('confirmed', false)->assertJsonPath('suggestions.0.priority', 'mandatory');
        $id = DB::table('demo_applications')->value('id');
        $this->withToken('demo-riley')->postJson("/api/v1/applications/{$id}/cancel", ['reason' => 'Administrative issue'])->assertForbidden();
        DB::table('demo_actors')->where('token_hash', hash('sha256', 'demo-riley'))->update(['can_manage_lifecycle_exceptions' => true]);
        $this->withToken('demo-riley')->postJson("/api/v1/applications/{$id}/cancel", ['reason' => 'Administrative issue'])->assertOk();
        $this->withToken('demo-riley')->getJson("/api/v1/applications/{$id}/evidence")->assertNotFound();
    }

    public function test_reconsideration_creates_a_link_without_reopening_rejected_record(): void
    {
        $id = DB::table('demo_applications')->value('id');
        $this->withToken('demo-riley')->postJson("/api/v1/applications/{$id}/review", ['status' => 'under_review'])->assertOk();
        $this->withToken('demo-riley')->postJson("/api/v1/applications/{$id}/reject")->assertOk();
        $this->withToken('demo-riley')->postJson("/api/v1/applications/{$id}/reconsider", ['reason' => 'Correction'])->assertForbidden();
        DB::table('demo_actors')->where('token_hash', hash('sha256', 'demo-riley'))->update(['can_manage_lifecycle_exceptions' => true]);
        $new = $this->withToken('demo-riley')->postJson("/api/v1/applications/{$id}/reconsider", ['reason' => 'Correction'])
            ->assertCreated()->json('id');
        $this->assertDatabaseHas('demo_applications', ['id' => $id, 'status' => 'rejected']);
        $this->assertDatabaseHas('demo_applications', ['id' => $new, 'previous_application_id' => $id, 'status' => 'submitted']);
        $this->withToken('demo-riley')->getJson("/api/v1/applications/{$id}/evidence")->assertNotFound();
    }
}
