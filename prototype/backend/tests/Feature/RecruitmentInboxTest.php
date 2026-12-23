<?php

namespace Tests\Feature;

use Database\Seeders\DemoSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Tests\TestCase;

class RecruitmentInboxTest extends TestCase
{
    use RefreshDatabase;

    protected function beforeRefreshingDatabase(): void
    {
        if (config('database.default') !== 'sqlite' || config('database.connections.sqlite.database') !== ':memory:'
            || config('database.connections.sqlite.url')) {
            throw new \RuntimeException('Inbox tests require an explicitly authorized SQLite :memory: database.');
        }
    }

    protected function setUp(): void
    {
        parent::setUp();
        config(['app.demo_enabled' => true, 'app.messaging_path' => sys_get_temp_dir().'/hirefit-inbox-test-'.bin2hex(random_bytes(12))]);
        $this->seed(DemoSeeder::class);
    }

    protected function tearDown(): void
    {
        $path = config('app.messaging_path');
        if (is_string($path) && str_starts_with($path, sys_get_temp_dir().'/hirefit-inbox-test-') && is_dir($path)) {
            foreach (glob($path.'/*') ?: [] as $file) if (is_file($file)) unlink($file);
            rmdir($path);
        }
        parent::tearDown();
    }

    private function application(): int
    {
        return (int) DB::table('demo_applications')->value('id');
    }

    private function payload(string $body): array
    {
        return ['body' => $body, 'requestId' => (string) Str::uuid()];
    }

    public function test_recruiter_initiates_candidate_replies_and_retries_are_idempotent(): void
    {
        $app = $this->application();
        $payload = $this->payload('<script>synthetic</script>');
        $thread = $this->withToken('demo-riley')->postJson("/api/v1/inbox/application/{$app}", $payload)->assertOk()->json();
        $id = $thread['conversation']['id'];
        self::assertSame('<script>synthetic</script>', $thread['messages'][0]['body']);
        $this->withToken('demo-riley')->postJson("/api/v1/inbox/application/{$app}", $payload)->assertOk()->assertJsonCount(1, 'messages');
        $this->withToken('demo-riley')->postJson("/api/v1/inbox/{$id}/messages", [...$payload, 'body' => 'Changed'])->assertConflict();
        $this->withToken('demo-alex')->getJson('/api/v1/inbox')->assertJsonPath('conversations.0.unread', 1);
        $this->withToken('demo-alex')->getJson('/api/v1/inbox/notifications')->assertJsonCount(1, 'notifications');
        $this->withToken('demo-alex')->postJson("/api/v1/inbox/{$id}/read", ['throughId' => $thread['messages'][0]['id']])
            ->assertOk()->assertJsonPath('conversation.unread', 0);
        $this->withToken('demo-alex')->postJson("/api/v1/inbox/{$id}/messages", $this->payload('Reply'))->assertOk()->assertJsonCount(2, 'messages');
        $this->withToken('demo-riley')->getJson('/api/v1/inbox')->assertJsonPath('conversations.0.unread', 1);
        $this->withToken('demo-riley')->getJson("/api/v1/inbox/{$id}")->assertOk()->assertJsonCount(2, 'messages');
    }

    public function test_cross_actor_and_lifecycle_revocation_are_denied(): void
    {
        $app = $this->application();
        $this->withToken('demo-alex')->postJson("/api/v1/inbox/application/{$app}", $this->payload('Start'))->assertForbidden();
        $this->withToken('demo-jordan')->postJson("/api/v1/inbox/application/{$app}", $this->payload('Start'))->assertNotFound();
        $thread = $this->withToken('demo-riley')->postJson("/api/v1/inbox/application/{$app}", $this->payload('Start'))->assertOk()->json();
        $id = $thread['conversation']['id'];
        $this->withToken('demo-sam')->getJson("/api/v1/inbox/{$id}")->assertNotFound();
        $this->withToken('demo-jordan')->postJson("/api/v1/inbox/{$id}/messages", $this->payload('No'))->assertNotFound();
        DB::table('demo_applications')->where('id', $app)->update(['status' => 'withdrawn']);
        $this->withToken('demo-riley')->getJson("/api/v1/inbox/{$id}")->assertNotFound();
        $this->withToken('demo-alex')->postJson("/api/v1/inbox/{$id}/messages", $this->payload('No'))->assertNotFound();
        $this->withToken('demo-alex')->getJson('/api/v1/inbox/notifications')->assertJsonCount(0, 'notifications');
    }

    public function test_permission_revocation_is_checked_on_existing_threads(): void
    {
        $app = $this->application();
        $thread = $this->withToken('demo-riley')->postJson("/api/v1/inbox/application/{$app}", $this->payload('Start'))->assertOk()->json();
        DB::table('demo_actors')->where('token_hash', hash('sha256', 'demo-riley'))->update(['can_review_applications' => false]);
        $id = $thread['conversation']['id'];
        $this->withToken('demo-riley')->getJson("/api/v1/inbox/{$id}")->assertNotFound();
        $this->withToken('demo-alex')->getJson("/api/v1/inbox/{$id}")->assertNotFound();
    }
}
