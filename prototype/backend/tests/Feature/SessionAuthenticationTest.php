<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Auth\Notifications\VerifyEmail;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\URL;
use App\Models\User;
use Tests\TestCase;

// Never refresh a configured database. This suite may only use an explicitly configured SQLite memory database.
final class SessionAuthenticationTest extends TestCase
{
    use RefreshDatabase;

    protected function beforeRefreshingDatabase(): void
    {
        if (! app()->environment('testing') || config('database.default') !== 'sqlite'
            || config('database.connections.sqlite.database') !== ':memory:'
            || config('database.connections.sqlite.url')) {
            throw new \RuntimeException('Session authentication tests require an isolated SQLite :memory: testing configuration.');
        }
    }

    public function test_registration_does_not_grant_recruiter_membership(): void
    {
        $this->postJson('/api/v1/auth/register', [
            'name' => 'Synthetic Recruiter', 'email' => 'recruiter@example.test',
            'password' => 'synthetic-password', 'password_confirmation' => 'synthetic-password',
            'role' => 'recruiter',
        ])->assertUnprocessable()->assertJsonValidationErrors('role');
        $this->postJson('/api/v1/auth/login', ['email' => 'recruiter@example.test', 'password' => 'synthetic-password'])
            ->assertUnauthorized();
        $this->postJson('/api/v1/auth/register', ['name' => 'Synthetic Candidate', 'email' => 'candidate@example.test',
            'password' => 'synthetic-password', 'password_confirmation' => 'synthetic-password', 'role' => 'candidate'])->assertAccepted();
        $candidate = User::where('email', 'candidate@example.test')->firstOrFail();
        self::assertNotSame('synthetic-password', $candidate->password);
        self::assertTrue(Hash::check('synthetic-password', $candidate->password));
        $this->postJson('/api/v1/auth/login', ['email' => 'candidate@example.test', 'password' => 'synthetic-password'])
            ->assertOk()->assertJsonPath('user.verified', false)->assertJsonPath('user.workspaceEligible', false)
            ->assertJsonPath('user.role', null);
        $this->getJson('/api/v1/auth/me')->assertOk()->assertJsonPath('user.email', 'candidate@example.test');
        $this->putJson('/api/v1/auth/profile', ['name' => 'Unverified'])->assertForbidden();
        $this->postJson('/api/v1/auth/logout')->assertOk();
        $this->getJson('/api/v1/auth/me')->assertUnauthorized();
    }

    public function test_invalid_login_is_generic_and_protected_profile_requires_session(): void
    {
        $this->postJson('/api/v1/auth/login', ['email' => 'missing@example.test', 'password' => 'wrong'])
            ->assertUnauthorized()->assertJsonPath('message', 'Invalid email or password.');
        $this->putJson('/api/v1/auth/profile', ['name' => 'Other'])->assertUnauthorized();
    }

    public function test_profile_updates_are_owned_validated_and_reject_stale_revisions(): void
    {
        $owner = User::factory()->create(['name' => 'Synthetic Owner']);
        $other = User::factory()->create(['name' => 'Synthetic Other']);
        $this->actingAs($owner);
        $revision = $this->getJson('/api/v1/auth/me')->assertOk()->json('user.profileRevision');
        $this->putJson('/api/v1/auth/profile', ['name' => '   ', 'profileRevision' => $revision])
            ->assertUnprocessable()->assertJsonValidationErrors('name');
        $this->putJson('/api/v1/auth/profile', ['name' => '  Updated Owner  ', 'profileRevision' => $revision, 'user_id' => $other->id])
            ->assertOk()->assertJsonPath('user.id', $owner->id)->assertJsonPath('user.name', 'Updated Owner');
        $this->putJson('/api/v1/auth/profile', ['name' => 'Stale change', 'profileRevision' => $revision])->assertConflict();
        self::assertSame('Updated Owner', $owner->fresh()->name);
        self::assertSame('Synthetic Other', $other->fresh()->name);
        $this->getJson('/api/v1/auth/me')->assertOk()->assertJsonPath('user.name', 'Updated Owner');
    }

    public function test_duplicate_registration_has_the_same_public_response(): void
    {
        $data = ['name' => 'Synthetic Candidate', 'email' => 'candidate@example.test',
            'password' => 'synthetic-password', 'password_confirmation' => 'synthetic-password', 'role' => 'candidate'];
        $first = $this->postJson('/api/v1/auth/register', $data)->assertAccepted();
        $second = $this->postJson('/api/v1/auth/register', $data)->assertAccepted();
        self::assertSame($first->json(), $second->json());
    }

    public function test_verification_requires_a_valid_signed_link(): void
    {
        Notification::fake();
        $this->postJson('/api/v1/auth/register', ['name' => 'Synthetic Candidate', 'email' => 'verify@example.test',
            'password' => 'synthetic-password', 'password_confirmation' => 'synthetic-password', 'role' => 'candidate'])->assertAccepted();
        $user = User::where('email', 'verify@example.test')->firstOrFail();
        Notification::assertSentTo($user, VerifyEmail::class);
        $parameters = ['id' => $user->id, 'hash' => sha1($user->email)];
        $this->getJson('/api/v1/auth/verify-email/'.$user->id.'/'.$parameters['hash'])->assertForbidden();
        $url = URL::temporarySignedRoute('verification.verify', now()->addMinutes(5), $parameters);
        $other = User::factory()->create();
        $this->actingAs($other)->getJson($url)->assertForbidden();
        self::assertFalse($user->fresh()->hasVerifiedEmail());
        $this->actingAs($user)->get($url)->assertRedirect();
        self::assertTrue($user->fresh()->hasVerifiedEmail());
        $this->get($url)->assertForbidden();
    }

    public function test_recovery_uses_a_reset_token_and_rejects_invalid_proof(): void
    {
        Notification::fake();
        $user = User::factory()->create(['email' => 'reset@example.test']);
        $this->postJson('/api/v1/auth/forgot-password', ['email' => $user->email])->assertOk();
        Notification::assertSentTo($user, ResetPassword::class);
        $this->postJson('/api/v1/auth/reset-password', ['email' => $user->email, 'token' => 'invalid',
            'password' => 'new-synthetic-password', 'password_confirmation' => 'new-synthetic-password'])->assertUnprocessable();
    }
}
