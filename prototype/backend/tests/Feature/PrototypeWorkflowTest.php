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

    public function test_no_cv_submission_then_assessment_and_version_pinning(): void
    {
        $vacancy = DB::table('demo_vacancies')->value('id');
        $id = $this->asActor('demo-sam')->postJson('/api/v1/applications', ['vacancyId' => $vacancy])->assertCreated()->json('id');
        $this->asActor('demo-riley')->postJson("/api/v1/applications/{$id}/assess")->assertConflict();
        $this->asActor('demo-sam')->postJson("/api/v1/applications/{$id}/cv")->assertOk();
        $assessment = $this->asActor('demo-riley')->postJson("/api/v1/applications/{$id}/assess")->assertCreated()->json('id');
        $original = DB::table('demo_assessments')->find($assessment);
        $result = json_decode($original->result, true);
        $this->assertEquals(2, $result['projectMetrics']['direct']);
        $this->assertEqualsWithDelta(66.66667, $result['projectMetrics']['coverage'], 0.0001);
        $this->assertEquals(1096, $result['relevantDurationDays']);
        $this->asActor('demo-sam')->postJson("/api/v1/applications/{$id}/cv")->assertOk();
        $this->assertEquals($original->cv_version_id, DB::table('demo_assessments')->find($assessment)->cv_version_id);
        $this->assertNotEquals($original->cv_version_id, DB::table('demo_applications')->find($id)->cv_version_id);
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
        $this->asActor('demo-sam')->postJson("/api/v1/applications/{$second}/withdraw")->assertOk();
        $this->asActor('demo-riley')->postJson("/api/v1/applications/{$second}/reject")->assertNotFound();
    }
}
