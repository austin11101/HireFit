<?php

namespace Tests\Feature;

use Database\Seeders\DemoSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class CandidateCvLibraryTest extends TestCase
{
    use RefreshDatabase;

    protected function beforeRefreshingDatabase(): void
    {
        if (config('database.default') !== 'sqlite' || config('database.connections.sqlite.database') !== ':memory:') {
            throw new \RuntimeException('CV library tests require explicitly authorized SQLite :memory:.');
        }
    }

    protected function setUp(): void
    {
        parent::setUp();
        config(['app.demo_enabled' => true, 'app.candidate_cv_library_path' => sys_get_temp_dir().'/hirefit-cv-test-'.bin2hex(random_bytes(12))]);
        $this->seed(DemoSeeder::class);
    }

    protected function tearDown(): void
    {
        $path = config('app.candidate_cv_library_path');
        if (is_string($path) && str_starts_with($path, sys_get_temp_dir().'/hirefit-cv-test-') && is_dir($path)) {
            foreach (glob($path.'/*') ?: [] as $file) if (is_file($file)) unlink($file);
            rmdir($path);
        }
        parent::tearDown();
    }

    public function test_selection_is_owned_persistent_and_rejects_stale_revisions(): void
    {
        $library = $this->withToken('demo-alex')->getJson('/api/v1/candidate-cvs')->assertOk()->json();
        $entry = $library['entries'][0];
        $this->withToken('demo-alex')->putJson('/api/v1/candidate-cvs/current', [
            'key' => $entry['key'], 'revision' => $library['revision'],
        ])->assertOk();
        $this->withToken('demo-alex')->getJson('/api/v1/candidate-cvs')->assertJsonPath('currentVersionId', $entry['versionId']);
        $this->withToken('demo-alex')->getJson('/api/v1/workspace')->assertJsonPath('currentCvId', $entry['versionId']);
        $this->withToken('demo-alex')->putJson('/api/v1/candidate-cvs/current', [
            'key' => $entry['key'], 'revision' => $library['revision'],
        ])->assertConflict();
        $this->withToken('demo-sam')->putJson('/api/v1/candidate-cvs/current', [
            'key' => $entry['key'], 'revision' => 'initial',
        ])->assertNotFound();
        $sam = $this->withToken('demo-sam')->getJson('/api/v1/candidate-cvs')->assertOk()->json();
        $this->withToken('demo-sam')->putJson('/api/v1/candidate-cvs/current', [
            'key' => $sam['entries'][0]['key'], 'revision' => $sam['revision'],
        ])->assertConflict();
        $this->withToken('demo-riley')->getJson('/api/v1/candidate-cvs')->assertForbidden();
    }

    public function test_upload_is_quarantined_and_never_changes_current_or_application_evidence(): void
    {
        $before = DB::table('demo_applications')->orderBy('id')->get()->toJson();
        $library = $this->withToken('demo-alex')->getJson('/api/v1/candidate-cvs')->assertOk()->json();
        $upload = $this->withToken('demo-alex')->post('/api/v1/candidate-cvs', [
            'file' => UploadedFile::fake()->createWithContent('synthetic.pdf', "%PDF-1.4\nSynthetic test document"),
            'label' => 'Synthetic CV', 'revision' => $library['revision'],
        ], ['Accept' => 'application/json'])->assertCreated()->json();
        $updated = $this->withToken('demo-alex')->getJson('/api/v1/candidate-cvs')->assertOk()->json();
        self::assertNull($updated['currentVersionId']);
        $this->withToken('demo-alex')->putJson('/api/v1/candidate-cvs/current', [
            'key' => $upload['key'], 'revision' => $updated['revision'],
        ])->assertConflict();
        self::assertSame($before, DB::table('demo_applications')->orderBy('id')->get()->toJson());
    }
}
