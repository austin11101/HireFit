<?php

namespace Tests\Unit;

use App\Services\CvProcessingState;
use DomainException;
use PHPUnit\Framework\TestCase;

final class CvProcessingStateTest extends TestCase
{
    public function test_only_validated_versions_are_eligible(): void
    {
        foreach (['uploaded', 'processing', 'validation_pending', 'rejected', 'failed', 'superseded', 'unknown'] as $state) {
            self::assertFalse(CvProcessingState::assessmentEligible($state));
        }
        self::assertTrue(CvProcessingState::assessmentEligible('validated'));
    }

    public function test_scan_is_required_before_processing(): void
    {
        $this->expectException(DomainException::class);
        CvProcessingState::transition('uploaded', 'processing', false, false);
    }

    public function test_validation_requires_candidate_confirmation(): void
    {
        $this->expectException(DomainException::class);
        CvProcessingState::transition('validation_pending', 'validated', true, false);
    }

    public function test_validated_history_cannot_be_reprocessed(): void
    {
        self::assertSame('superseded', CvProcessingState::transition('validated', 'superseded', true, true));
        $this->expectException(DomainException::class);
        CvProcessingState::transition('superseded', 'processing', true, true);
    }
}
