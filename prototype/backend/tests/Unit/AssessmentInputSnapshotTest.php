<?php

namespace Tests\Unit;

use App\Services\AssessmentInputSnapshot;
use App\Services\MatchCalculator;
use InvalidArgumentException;
use PHPUnit\Framework\TestCase;

class AssessmentInputSnapshotTest extends TestCase
{
    public function test_capture_preserves_exact_inputs_and_versions(): void
    {
        $requirements = [['id' => 'skill-1']];
        $evidence = ['skill-1' => ['status' => 'full']];
        $snapshot = AssessmentInputSnapshot::capture($requirements, $evidence, 8, 2, 12, 3);
        $requirements[0]['id'] = 'changed';
        $evidence['skill-1']['status'] = 'partial';
        self::assertSame('skill-1', $snapshot['requirements'][0]['id']);
        self::assertSame('full', $snapshot['evidence']['skill-1']['status']);
        self::assertSame(8, $snapshot['cvVersionId']);
        self::assertSame(2, $snapshot['cvVersion']);
        self::assertSame(12, $snapshot['vacancyId']);
        self::assertSame(3, $snapshot['vacancyVersion']);
        self::assertSame(MatchCalculator::VERSION, $snapshot['configurationVersion']);
        self::assertSame(AssessmentInputSnapshot::ENGINE_VERSION, $snapshot['engineVersion']);
    }

    public function test_invalid_version_identity_is_rejected(): void
    {
        $this->expectException(InvalidArgumentException::class);
        AssessmentInputSnapshot::capture([], [], 0, 1, 1, 1);
    }
}
