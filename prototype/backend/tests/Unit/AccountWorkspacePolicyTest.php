<?php

namespace Tests\Unit;

use App\Services\AccountWorkspacePolicy;
use PHPUnit\Framework\TestCase;

class AccountWorkspacePolicyTest extends TestCase
{
    public function test_verified_accounts_do_not_gain_workspace_access(): void
    {
        $policy = new AccountWorkspacePolicy;
        foreach ([true, false] as $verified) {
            $this->assertFalse($policy->permitsWorkspace($verified, 'recruiter'));
            $this->assertFalse($policy->permitsWorkspace($verified, 'organisation_admin'));
            $this->assertNull($policy->identity($verified)['role']);
            $this->assertFalse($policy->identity($verified)['workspaceEligible']);
            $this->assertSame([], $policy->identity($verified)['workspaceRoles']);
        }
    }

    public function test_public_provisioning_never_grants_privileged_roles(): void
    {
        $policy = new AccountWorkspacePolicy;
        $this->assertTrue($policy->permitsPublicProvisioning('candidate'));
        foreach (['recruiter', 'organisation_admin', 'admin', ''] as $role) {
            $this->assertFalse($policy->permitsPublicProvisioning($role));
        }
    }

    public function test_demo_access_requires_explicit_local_or_testing_enablement(): void
    {
        $policy = new AccountWorkspacePolicy;
        $this->assertTrue($policy->permitsDemoIdentity('local', true));
        $this->assertTrue($policy->permitsDemoIdentity('testing', true));
        $this->assertFalse($policy->permitsDemoIdentity('production', true));
        $this->assertFalse($policy->permitsDemoIdentity('local', false));
    }

    public function test_switching_accounts_requires_logout(): void
    {
        $policy = new AccountWorkspacePolicy;
        $this->assertTrue($policy->permitsLoginAttempt(false));
        $this->assertFalse($policy->permitsLoginAttempt(true));
    }
}
