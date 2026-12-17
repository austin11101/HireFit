<?php

namespace Tests\Unit;

use App\Services\EvidenceMetrics;
use PHPUnit\Framework\TestCase;

class EvidenceMetricsTest extends TestCase
{
    public function test_projects_are_deduplicated_and_related_do_not_inflate_coverage(): void
    {
        $result = (new EvidenceMetrics)->projects([
            ['projectId' => 'a', 'kind' => 'direct', 'reference' => 'CV'],
            ['projectId' => 'a', 'kind' => 'direct', 'reference' => 'Portfolio'],
            ['projectId' => 'b', 'kind' => 'direct', 'reference' => 'CV'],
            ['projectId' => 'c', 'kind' => 'related', 'reference' => 'CV'],
        ], 3);
        $this->assertSame(2, $result['direct']);
        $this->assertSame(1, $result['related']);
        $this->assertEqualsWithDelta(66.66667, $result['coverage'], 0.0001);
        $this->assertCount(2, $result['projects']['a']['references']);
        $this->assertNull((new EvidenceMetrics)->projects([], null)['coverage']);
    }

    public function test_overlapping_periods_are_counted_once(): void
    {
        $this->assertSame(1096, (new EvidenceMetrics)->durationDays([
            ['2023-01-01', '2024-12-31'],
            ['2024-01-01', '2025-12-31'],
        ]));
    }
}
