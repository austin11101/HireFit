<?php

namespace Tests\Unit;

use App\Services\ApplicationAccess;
use PHPUnit\Framework\TestCase;

final class ApplicationAccessTest extends TestCase
{
    public function test_candidate_ownership_does_not_grant_recruiter_review(): void
    {
        $application = (object) ['candidate_id' => 1, 'organisation_id' => 10, 'status' => 'submitted'];
        self::assertTrue(ApplicationAccess::mayReadOwned((object) ['id' => 1, 'role' => 'candidate'], $application));
        self::assertFalse(ApplicationAccess::mayReadOwned((object) ['id' => 2, 'role' => 'candidate'], $application));
        self::assertFalse(ApplicationAccess::mayReview((object) ['id' => 1, 'role' => 'candidate'], $application));
    }

    public function test_review_requires_current_capability_and_same_organisation(): void
    {
        $application = (object) ['candidate_id' => 1, 'organisation_id' => 10, 'status' => 'under_review'];
        $actor = (object) ['role' => 'recruiter', 'organisation_id' => 10, 'can_review_applications' => true];
        self::assertTrue(ApplicationAccess::mayReview($actor, $application));
        $actor->can_review_applications = false;
        self::assertFalse(ApplicationAccess::mayReview($actor, $application));
        $actor->can_review_applications = true;
        $actor->organisation_id = 20;
        self::assertFalse(ApplicationAccess::mayReview($actor, $application));
        $actor->organisation_id = null;
        self::assertFalse(ApplicationAccess::mayReview($actor, $application));
    }

    public function test_terminal_review_is_denied_in_the_demo_without_granting_file_access(): void
    {
        $actor = (object) ['role' => 'recruiter', 'organisation_id' => 10, 'can_review_applications' => true];
        $application = (object) ['organisation_id' => 10, 'status' => 'submitted'];
        foreach (['withdrawn', 'rejected', 'cancelled'] as $status) {
            $application->status = $status;
            self::assertFalse(ApplicationAccess::mayReview($actor, $application));
        }
    }

    public function test_unknown_or_missing_status_does_not_grant_review(): void
    {
        $actor = (object) ['role' => 'recruiter', 'organisation_id' => 10, 'can_review_applications' => true];
        foreach ([null, '', 'unknown'] as $status) {
            $application = (object) ['organisation_id' => 10, 'status' => $status];
            self::assertFalse(ApplicationAccess::mayReview($actor, $application));
        }
        self::assertFalse(ApplicationAccess::mayReview($actor, (object) ['organisation_id' => 10]));
    }
}
