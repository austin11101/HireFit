<?php

namespace Tests\Unit;

use App\Services\ApplicationLifecycle;
use PHPUnit\Framework\TestCase;

class ApplicationLifecycleTest extends TestCase
{
    public function test_all_active_states_and_terminal_states_are_distinguished(): void
    {
        self::assertSame(['submitted', 'under_review', 'shortlisted', 'offered'], ApplicationLifecycle::activeStates());
        foreach (['submitted', 'under_review', 'shortlisted', 'offered'] as $status) {
            self::assertTrue(ApplicationLifecycle::isActive($status), $status);
        }
        foreach (['withdrawn', 'rejected', 'accepted', 'declined', 'expired', 'unknown'] as $status) {
            self::assertFalse(ApplicationLifecycle::isActive($status), $status);
        }
    }

    public function test_terminal_records_cannot_be_reopened(): void
    {
        foreach (['withdrawn', 'rejected', 'accepted', 'declined', 'expired'] as $status) {
            self::assertFalse(ApplicationLifecycle::permits($status, 'submitted'));
            self::assertFalse(ApplicationLifecycle::permits($status, 'under_review'));
        }
    }

    public function test_approved_transition_edges_are_preserved(): void
    {
        self::assertTrue(ApplicationLifecycle::permits('submitted', 'withdrawn'));
        self::assertTrue(ApplicationLifecycle::permits('under_review', 'shortlisted'));
        self::assertTrue(ApplicationLifecycle::permits('shortlisted', 'under_review'));
        self::assertTrue(ApplicationLifecycle::permits('offered', 'accepted'));
        self::assertFalse(ApplicationLifecycle::permits('submitted', 'offered'));
        self::assertFalse(ApplicationLifecycle::permits('unknown', 'withdrawn'));
    }
}
