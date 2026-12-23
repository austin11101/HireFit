<?php

namespace Tests\Feature;

use App\Services\RecruiterDisclosure;
use Database\Seeders\DemoSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class RecruiterDisclosureTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        config(['app.demo_enabled' => true]);
        $this->seed(DemoSeeder::class);
    }

    public function test_nested_evidence_fields_are_filtered(): void
    {
        $filtered = app(RecruiterDisclosure::class)->evidence([
            'php' => ['status' => 'full', 'references' => ['Project A'], 'private' => 'secret'],
            'other' => ['status' => 'unknown', 'references' => ['secret']],
        ]);
        $this->assertSame(['php' => ['status' => 'full', 'references' => ['Project A']]], $filtered);
    }

    public function test_revoked_review_capability_removes_notification_and_application_access(): void
    {
        $vacancy = DB::table('demo_vacancies')->value('id');
        $id = $this->withToken('demo-sam')->postJson('/api/v1/applications', ['vacancyId' => $vacancy])->assertCreated()->json('id');
        $event = DB::table('demo_events')->where('application_id', $id)->value('id');
        $this->withToken('demo-riley')->getJson('/api/v1/notifications')->assertOk()->assertJsonCount(1);
        DB::table('demo_actors')->where('token_hash', hash('sha256', 'demo-riley'))->update(['can_review_applications' => false]);
        $this->withToken('demo-riley')->getJson('/api/v1/notifications')->assertOk()->assertJsonCount(0);
        $this->withToken('demo-riley')->postJson("/api/v1/notifications/{$event}/read")->assertNotFound();
        $this->withToken('demo-riley')->getJson("/api/v1/applications/{$id}/evidence")->assertNotFound();
        $this->withToken('demo-riley')->getJson("/api/v1/applications/{$id}/history")->assertForbidden();
        $this->withToken('demo-riley')->postJson("/api/v1/applications/{$id}/assess")->assertForbidden();
        $this->withToken('demo-riley')->getJson('/api/v1/recruiter-report')->assertForbidden();
    }

    public function test_reporting_and_version_history_are_tenant_scoped(): void
    {
        $vacancy = DB::table('demo_vacancies')->value('id');
        $this->withToken('demo-jordan')->getJson("/api/v1/vacancies/{$vacancy}/versions")->assertNotFound();
        $this->withToken('demo-riley')->getJson('/api/v1/recruiter-report')->assertOk()
            ->assertJsonPath('0.title', 'Backend Engineer');
        $this->withToken('demo-riley')->postJson("/api/v1/applications/".DB::table('demo_applications')->value('id')."/assess")->assertCreated();
        $this->assertDatabaseHas('demo_events', ['kind' => 'assessment_created']);
    }
}
