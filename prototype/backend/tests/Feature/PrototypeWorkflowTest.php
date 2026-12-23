<?php

namespace Tests\Feature;

use Database\Seeders\DemoSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class PrototypeWorkflowTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        config(['app.demo_enabled' => true]);
        $this->seed(DemoSeeder::class);
    }

    private function asActor(string $token): self
    {
        return $this->withToken($token);
    }

    public function test_access_is_scoped_and_demo_access_can_be_disabled(): void
    {
        $id = DB::table('demo_applications')->value('id');
        $this->getJson('/api/v1/workspace')->assertUnauthorized();
        $this->asActor('demo-jordan')->getJson('/api/v1/workspace')->assertOk()->assertJsonCount(0, 'applications');
        $this->asActor('demo-jordan')->getJson('/api/v1/workspace')->assertJsonCount(1, 'vacancies')
            ->assertJsonPath('vacancies.0.title', 'Platform Engineer');
        $this->asActor('demo-jordan')->postJson("/api/v1/applications/{$id}/assess")->assertNotFound();
        $this->asActor('demo-sam')->postJson("/api/v1/applications/{$id}/cv")->assertNotFound();
        config(['app.demo_enabled' => false]);
        $this->asActor('demo-alex')->getJson('/api/v1/workspace')->assertStatus(503);
    }

    public function test_organisation_directory_is_recruiter_only_and_scoped(): void
    {
        $this->getJson('/api/v1/organisation')->assertUnauthorized();
        $this->asActor('demo-alex')->getJson('/api/v1/organisation')->assertForbidden();
        $this->asActor('demo-riley')->getJson('/api/v1/organisation')->assertOk()
            ->assertJsonPath('organisation.name', 'Northstar Labs')
            ->assertJsonCount(1, 'members')->assertJsonPath('members.0.name', 'Riley Brooks')
            ->assertJsonMissingPath('members.0.token_hash');
        $this->asActor('demo-jordan')->getJson('/api/v1/organisation')->assertOk()
            ->assertJsonPath('organisation.name', 'Harbour Systems')
            ->assertJsonCount(1, 'members')->assertJsonPath('members.0.name', 'Jordan Lee');
    }

    public function test_evidence_is_limited_to_active_organisation_applications(): void
    {
        $id = DB::table('demo_applications')->value('id');
        $this->asActor('demo-alex')->getJson("/api/v1/applications/{$id}/evidence")->assertForbidden();
        $this->asActor('demo-jordan')->getJson("/api/v1/applications/{$id}/evidence")->assertNotFound();
        $this->asActor('demo-riley')->getJson("/api/v1/applications/{$id}/evidence")
            ->assertOk()->assertJsonPath('cv.validated', true)
            ->assertJsonPath('evidence.php.status', 'full')->assertJsonMissingPath('evidence._metrics');
        $this->asActor('demo-riley')->postJson("/api/v1/applications/{$id}/review", ['status' => 'under_review'])->assertOk();
        $this->asActor('demo-riley')->postJson("/api/v1/applications/{$id}/reject")->assertOk();
        $this->asActor('demo-riley')->getJson("/api/v1/applications/{$id}/evidence")->assertNotFound();
        $vacancy = DB::table('demo_vacancies')->value('id');
        $second = $this->asActor('demo-sam')->postJson('/api/v1/applications', ['vacancyId' => $vacancy])->assertCreated()->json('id');
        $this->asActor('demo-riley')->getJson("/api/v1/applications/{$second}/evidence")->assertOk()->assertJsonPath('cv', null);
        $this->asActor('demo-sam')->postJson("/api/v1/applications/{$second}/withdraw", ['confirmed' => true])->assertOk();
        $this->asActor('demo-riley')->getJson("/api/v1/applications/{$second}/evidence")->assertNotFound();
    }

    public function test_unvalidated_and_unrelated_evidence_is_not_shared(): void
    {
        $app = DB::table('demo_applications')->first();
        $this->asActor('demo-riley')->getJson("/api/v1/applications/{$app->id}/evidence")
            ->assertOk()->assertJsonMissingPath('evidence._metrics');
        DB::table('demo_cv_versions')->where('id', $app->cv_version_id)->update(['validated' => false]);
        $this->asActor('demo-riley')->getJson("/api/v1/applications/{$app->id}/evidence")
            ->assertOk()->assertJsonCount(0, 'evidence');
    }

    public function test_no_cv_submission_then_assessment_and_version_pinning(): void
    {
        $vacancy = DB::table('demo_vacancies')->value('id');
        $cv = DB::table('demo_cv_versions')->insertGetId(['candidate_id' => DB::table('demo_actors')
            ->where('token_hash', hash('sha256', 'demo-sam'))->value('id'), 'version' => 2,
            'validated' => true, 'evidence' => json_encode(DemoSeeder::evidence())]);
        $id = $this->asActor('demo-sam')->postJson('/api/v1/applications', ['vacancyId' => $vacancy])->assertCreated()->json('id');
        $this->asActor('demo-riley')->postJson("/api/v1/applications/{$id}/assess")->assertConflict();
        $this->asActor('demo-sam')->postJson("/api/v1/applications/{$id}/cv", ['cvVersionId' => $cv])->assertOk();
        $assessment = $this->asActor('demo-riley')->postJson("/api/v1/applications/{$id}/assess")->assertCreated()->json('id');
        $original = DB::table('demo_assessments')->find($assessment);
        $result = json_decode($original->result, true);
        $this->assertEquals(2, $result['projectMetrics']['direct']);
        $this->assertEqualsWithDelta(66.66667, $result['projectMetrics']['coverage'], 0.0001);
        $this->assertEquals(1096, $result['relevantDurationDays']);
        $next = DB::table('demo_cv_versions')->insertGetId(['candidate_id' => DB::table('demo_actors')
            ->where('token_hash', hash('sha256', 'demo-sam'))->value('id'), 'version' => 3,
            'validated' => true, 'evidence' => json_encode(DemoSeeder::evidence())]);
        $this->asActor('demo-sam')->postJson("/api/v1/applications/{$id}/cv", ['cvVersionId' => $next])->assertOk();
        $this->assertEquals($original->cv_version_id, DB::table('demo_assessments')->find($assessment)->cv_version_id);
        $this->assertNotEquals($original->cv_version_id, DB::table('demo_applications')->find($id)->cv_version_id);
    }

    public function test_candidate_opportunity_visibility_and_private_jd_boundary(): void
    {
        $vacancy = DB::table('demo_vacancies')->where('status', 'published')->value('id');
        $this->asActor('demo-alex')->getJson('/api/v1/opportunities?q=Backend&category=skills')
            ->assertOk()->assertJsonCount(1, 'items')->assertJsonPath('items.0.id', $vacancy);
        $this->asActor('demo-riley')->getJson('/api/v1/opportunities')->assertForbidden();
        $this->asActor('demo-alex')->getJson("/api/v1/opportunities/{$vacancy}")
            ->assertOk()->assertJsonPath('assessmentAvailable', false)->assertJsonMissingPath('organisation_id');
        $this->asActor('demo-riley')->getJson("/api/v1/opportunities/{$vacancy}")->assertForbidden();
        $this->asActor('demo-alex')->postJson("/api/v1/opportunities/{$vacancy}/preview", ['cvVersionId' => 1])
            ->assertForbidden();
        DB::table('demo_vacancies')->where('id', $vacancy)->update(['status' => 'draft']);
        $this->asActor('demo-alex')->getJson("/api/v1/opportunities/{$vacancy}")->assertNotFound();
        $this->asActor('demo-alex')->getJson('/api/v1/opportunities?q=Backend')->assertOk()->assertJsonCount(0, 'items');
    }

    public function test_selected_cv_must_be_owned_and_validated(): void
    {
        $vacancy = DB::table('demo_vacancies')->value('id');
        $foreign = DB::table('demo_cv_versions')->where('validated', true)->value('id');
        $this->asActor('demo-sam')->postJson('/api/v1/applications', ['vacancyId' => $vacancy, 'cvVersionId' => $foreign])
            ->assertNotFound();
        $id = $this->asActor('demo-sam')->postJson('/api/v1/applications', ['vacancyId' => $vacancy])->assertCreated()->json('id');
        $this->asActor('demo-sam')->postJson("/api/v1/applications/{$id}/cv", ['cvVersionId' => $foreign])->assertNotFound();
        $unvalidated = DB::table('demo_cv_versions')->where('validated', false)->value('id');
        $this->asActor('demo-sam')->postJson("/api/v1/applications/{$id}/cv", ['cvVersionId' => $unvalidated])->assertConflict();
    }

    public function test_rejection_and_withdrawal_revoke_recruiter_access(): void
    {
        $id = DB::table('demo_applications')->value('id');
        $this->asActor('demo-riley')->postJson("/api/v1/applications/{$id}/assess")->assertCreated();
        $this->asActor('demo-riley')->postJson("/api/v1/applications/{$id}/reject")->assertConflict();
        $this->asActor('demo-riley')->postJson("/api/v1/applications/{$id}/review", ['status' => 'under_review'])->assertOk();
        $this->asActor('demo-riley')->postJson("/api/v1/applications/{$id}/reject")->assertOk();
        $this->asActor('demo-riley')->postJson("/api/v1/applications/{$id}/assess")->assertNotFound();
        $this->asActor('demo-riley')->getJson('/api/v1/workspace')->assertJsonCount(0, 'applications');
        $this->asActor('demo-alex')->getJson('/api/v1/workspace')->assertOk()->assertJsonCount(1, 'applications');

        $vacancy = DB::table('demo_vacancies')->value('id');
        $second = $this->asActor('demo-sam')->postJson('/api/v1/applications', ['vacancyId' => $vacancy])->assertCreated()->json('id');
        $this->asActor('demo-sam')->postJson("/api/v1/applications/{$second}/withdraw", ['confirmed' => true])->assertOk();
        $this->asActor('demo-riley')->postJson("/api/v1/applications/{$second}/reject")->assertNotFound();
    }
}
