<?php

namespace Tests\Unit;

use App\Services\EvidenceMetrics;
use InvalidArgumentException;
use PHPUnit\Framework\TestCase;

final class EvidenceMetricsBoundaryTest extends TestCase
{
    public function test_conflicting_project_classification_requires_review(): void
    {
        $this->expectException(InvalidArgumentException::class);
        (new EvidenceMetrics)->projects([
            ['projectId' => 'p1', 'kind' => 'direct', 'reference' => 'a'],
            ['projectId' => 'p1', 'kind' => 'related', 'reference' => 'b'],
        ], 1);
    }

    public function test_project_coverage_does_not_exceed_one_hundred(): void
    {
        $result = (new EvidenceMetrics)->projects([
            ['projectId' => 'p1', 'kind' => 'direct', 'reference' => 'a'],
            ['projectId' => 'p2', 'kind' => 'direct', 'reference' => 'b'],
        ], 1);
        $this->assertEquals(100, $result['coverage']);
    }

    public function test_nonpositive_project_minimum_is_rejected(): void
    {
        $this->expectException(InvalidArgumentException::class);
        (new EvidenceMetrics)->projects([], 0);
    }

    public function test_disjoint_and_adjacent_periods_count_inclusive_days(): void
    {
        $this->assertSame(4, (new EvidenceMetrics)->durationDays([
            ['2024-03-01', '2024-03-01'],
            ['2024-02-28', '2024-02-29'],
            ['2024-03-04', '2024-03-04'],
        ]));
        $this->assertSame(0, (new EvidenceMetrics)->durationDays([]));
    }

    public function test_invalid_calendar_date_is_rejected(): void
    {
        $this->expectException(InvalidArgumentException::class);
        (new EvidenceMetrics)->durationDays([['2025-02-29', '2025-03-01']]);
    }

    public function test_reversed_period_is_rejected(): void
    {
        $this->expectException(InvalidArgumentException::class);
        (new EvidenceMetrics)->durationDays([['2025-03-02', '2025-03-01']]);
    }
}
