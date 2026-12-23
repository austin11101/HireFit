<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;

/**
 * The users table establishes account identity only. It has no independently
 * provisioned organisation membership or workspace capabilities.
 */
final class AccountWorkspacePolicy
{
    public function identity(bool $emailVerified, ?int $userId = null): array
    {
        $roles = [];
        if ($emailVerified && $userId !== null && $this->fixtureEnabled()) {
            $roles = DB::table('mvp_fixture_entitlements')->where('user_id', $userId)
                ->whereIn('role', ['candidate', 'recruiter'])->orderBy('role')->pluck('role')->all();
        }

        return ['verified' => $emailVerified, 'role' => $roles[0] ?? null,
            'workspaceEligible' => $roles !== [], 'workspaceRoles' => $roles];
    }

    public function permitsWorkspace(bool $emailVerified, string $workspace, ?int $userId = null): bool
    {
        return in_array($workspace, $this->identity($emailVerified, $userId)['workspaceRoles'], true);
    }

    public function fixtureEnabled(): bool
    {
        return app()->environment('local')
            && config('app.mvp_workspace_fixture')
            && config('database.default') === 'sqlite'
            && ! config('database.connections.sqlite.url')
            && basename((string) config('database.connections.sqlite.database')) === 'hirefit-mvp-workspace-fixture.sqlite';
    }

    public function permitsPublicProvisioning(string $role): bool
    {
        return $role === 'candidate';
    }

    public function permitsDemoIdentity(string $environment, bool $enabled): bool
    {
        return $enabled && in_array($environment, ['local', 'testing'], true);
    }

    public function permitsLoginAttempt(bool $alreadyAuthenticated): bool
    {
        // Switching identities requires an explicit logout and session invalidation.
        return ! $alreadyAuthenticated;
    }
}
