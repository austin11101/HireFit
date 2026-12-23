<?php

namespace Tests\Feature;

use Database\Seeders\DemoSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CandidateProfileAnalysisTest extends TestCase
{
    use RefreshDatabase;

    protected function beforeRefreshingDatabase(): void
    {
        if (config('database.default') !== 'sqlite' || config('database.connections.sqlite.database') !== ':memory:'
            || config('database.connections.sqlite.url')) {
            throw new \RuntimeException('Profile analysis tests require an authorized SQLite :memory: database.');
        }
    }

    protected function setUp(): void
    {
        parent::setUp();
        config(['app.demo_enabled' => true]);
        $this->seed(DemoSeeder::class);
    }

    public function test_provider_unavailable_without_disclosing_or_modifying_profile(): void
    {
        $this->withToken('demo-alex')->getJson('/api/v1/candidate-profile-analysis')
            ->assertOk()->assertJsonPath('available', false)->assertJsonPath('lastAnalysisAt', null);
        $this->withToken('demo-alex')->postJson('/api/v1/candidate-profile-analysis', ['profile' => 'untrusted'])
            ->assertStatus(503);
        $this->withToken('demo-riley')->getJson('/api/v1/candidate-profile-analysis')->assertForbidden();
        $this->withToken('demo-riley')->postJson('/api/v1/candidate-profile-analysis')->assertForbidden();
    }
}
