<?php

namespace Tests\Feature;

use App\Services\MatchCalculator;
use Database\Seeders\DemoSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class CandidateAssessmentTest extends TestCase
{
    use RefreshDatabase;

    // The test suite must be explicitly pointed at a disposable in-memory database.
    protected function beforeRefreshingDatabase(): void
    {
        if (config('database.default') !== 'sqlite' || config('database.connections.sqlite.database') !== ':memory:') {
            throw new \RuntimeException('Candidate assessment tests require SQLite :memory:.');
        }
    }

    protected function setUp(): void
    {
        parent::setUp();
        config(['app.demo_enabled' => true, 'app.candidate_assessment_path' => sys_get_temp_dir().'/hirefit-assessment-test-'.bin2hex(random_bytes(12))]);
        $this->seed(DemoSeeder::class);
    }

    protected function tearDown(): void
    {
        $path = config('app.candidate_assessment_path');
        if (is_string($path) && str_starts_with($path, sys_get_temp_dir().'/hirefit-assessment-test-') && is_dir($path)) {
            foreach (glob($path.'/*') ?: [] as $file) if (is_file($file)) unlink($file);
            rmdir($path);
        }
        parent::tearDown();
    }

    private function description(): array
    {
        $requirements = [];
        foreach (['skills' => 'PHP', 'experience' => 'Delivery', 'education' => 'Qualification',
            'responsibilities' => 'Reviews', 'additional' => 'Cloud'] as $category => $label) {
            $requirements[] = ['label' => $label, 'category' => $category, 'priority' => 'preferred'];
        }
        return ['title' => 'Synthetic engineer', 'description' => 'Build and maintain services and review project delivery.',
            'requirements' => $requirements];
    }

    public function test_owned_assessment_is_reproducible_private_and_immutable(): void
    {
        $cv = DB::table('demo_cv_versions')->where('validated', true)->first();
        $before = DB::table('demo_applications')->orderBy('id')->get()->toJson();
        $job = $this->withToken('demo-alex')->postJson('/api/v1/candidate-job-descriptions', $this->description())->assertCreated()->json();
        $map = array_combine(array_column($job['requirements'], 'id'), ['php', 'delivery', 'degree', 'review', 'cloud']);
        $payload = ['cvVersionId' => $cv->id, 'jobDescriptionId' => $job['id'], 'evidenceMap' => $map];
        $report = $this->withToken('demo-alex')->postJson('/api/v1/candidate-assessments', $payload)->assertCreated()->json();
        self::assertEquals(80, $report['result']['overall']);
        self::assertEquals($report['result'], (new MatchCalculator)->calculate($report['inputs']['requirements'], $report['inputs']['evidence']));
        $this->withToken('demo-sam')->getJson('/api/v1/candidate-assessments/'.$report['id'])->assertNotFound();
        $this->withToken('demo-riley')->getJson('/api/v1/candidate-assessments/'.$report['id'])->assertForbidden();
        $second = $this->withToken('demo-alex')->postJson('/api/v1/candidate-assessments', $payload)->assertCreated()->json();
        self::assertNotSame($report['id'], $second['id']);
        $this->withToken('demo-alex')->getJson('/api/v1/candidate-assessments/'.$report['id'])->assertOk()->assertExactJson($report);
        self::assertSame($before, DB::table('demo_applications')->orderBy('id')->get()->toJson());
    }

    public function test_foreign_and_unvalidated_references_fail_closed(): void
    {
        $cv = DB::table('demo_cv_versions')->where('validated', true)->first();
        $job = $this->withToken('demo-alex')->postJson('/api/v1/candidate-job-descriptions', $this->description())->assertCreated()->json();
        $payload = ['cvVersionId' => $cv->id, 'jobDescriptionId' => $job['id']];
        $this->withToken('demo-sam')->postJson('/api/v1/candidate-assessments', $payload)->assertNotFound();
        $sam = DB::table('demo_actors')->where('token_hash', hash('sha256', 'demo-sam'))->first();
        $unvalidated = DB::table('demo_cv_versions')->where('candidate_id', $sam->id)->first();
        $samJob = $this->withToken('demo-sam')->postJson('/api/v1/candidate-job-descriptions', $this->description())->assertCreated()->json();
        $this->withToken('demo-sam')->postJson('/api/v1/candidate-assessments', [
            'cvVersionId' => $unvalidated->id, 'jobDescriptionId' => $samJob['id'],
        ])->assertConflict();
        $this->withToken('demo-alex')->postJson('/api/v1/candidate-assessments', [
            ...$payload, 'evidenceMap' => [$job['requirements'][0]['id'] => 'unknown'],
        ])->assertUnprocessable();
        $this->withToken('demo-riley')->postJson('/api/v1/candidate-assessments', $payload)->assertForbidden();
        $this->withToken('demo-alex')->getJson('/api/v1/candidate-assessments')->assertExactJson([]);
    }
}
