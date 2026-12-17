<?php

namespace Tests\Unit;

use App\Services\MatchCalculator;
use PHPUnit\Framework\TestCase;

class MatchCalculatorTest extends TestCase
{
    public function test_reference_calculation_and_coverage(): void
    {
        $requirements = [
            ['id' => 'a', 'category' => 'skills', 'priority' => 'mandatory', 'label' => 'A'],
            ['id' => 'b', 'category' => 'skills', 'priority' => 'preferred', 'label' => 'B'],
            ['id' => 'c', 'category' => 'skills', 'priority' => 'optional', 'label' => 'C'],
        ];
        $result = (new MatchCalculator)->calculate($requirements, [
            'a' => ['status' => 'full'], 'b' => ['status' => 'partial'],
        ]);
        $this->assertEquals(80, $result['categories']['skills']['score']);
        $this->assertEqualsWithDelta(83.333333, $result['categories']['skills']['coverage'], 0.0001);
        $this->assertNull($result['overall']);
        $this->assertNull($result['categories']['education']['coverage']);
    }

    public function test_complete_weighted_result_and_mandatory_gaps(): void
    {
        $requirements = [];
        $evidence = [];
        foreach (array_keys(MatchCalculator::WEIGHTS) as $category) {
            $requirements[] = ['id' => $category, 'category' => $category, 'priority' => 'mandatory', 'label' => $category];
            $evidence[$category] = ['status' => 'full'];
        }
        $calculator = new MatchCalculator;
        $this->assertEquals(100, $calculator->calculate($requirements, $evidence)['overall']);
        $evidence['skills']['status'] = 'not_evidenced';
        $result = $calculator->calculate($requirements, $evidence);
        $this->assertEquals(70, $result['overall']);
        $this->assertEquals(100, $result['categories']['skills']['coverage']);
        $this->assertCount(1, $result['mandatoryGaps']);
    }

    public function test_no_evaluable_requirements_has_no_score(): void
    {
        $result = (new MatchCalculator)->calculate([
            ['id' => 'a', 'category' => 'skills', 'priority' => 'mandatory', 'label' => 'A'],
        ], []);
        $this->assertNull($result['categories']['skills']['score']);
        $this->assertEquals(0, $result['categories']['skills']['coverage']);
        $this->assertFalse($result['complete']);
    }

    public function test_reference_weighted_overall_is_82(): void
    {
        $requirements = $evidence = [];
        foreach (array_keys(MatchCalculator::WEIGHTS) as $i => $category) {
            // Ten equal requirements provide exact category scores for CAL-04.
            $scores = [9, 8, 10, 7, 6];
            for ($j = 0; $j < 10; $j++) {
                $id = $category.'-'.$j;
                $requirements[] = ['id' => $id, 'category' => $category, 'priority' => 'optional', 'label' => $id];
                $evidence[$id] = ['status' => $j < $scores[$i] ? 'full' : 'not_evidenced'];
            }
        }
        $this->assertEqualsWithDelta(82, (new MatchCalculator)->calculate($requirements, $evidence)['overall'], 0.00001);
    }

    public function test_evaluated_gaps_count_toward_coverage(): void
    {
        $requirements = [
            ['id' => 'a', 'category' => 'skills', 'priority' => 'mandatory', 'label' => 'A'],
            ['id' => 'b', 'category' => 'skills', 'priority' => 'preferred', 'label' => 'B'],
        ];
        $calculator = new MatchCalculator;
        $result = $calculator->calculate($requirements, ['a' => ['status' => 'full'], 'b' => ['status' => 'not_evidenced']]);
        $this->assertEquals(60, $result['categories']['skills']['score']);
        $this->assertEquals(100, $result['categories']['skills']['coverage']);
        $result = $calculator->calculate($requirements, ['a' => ['status' => 'not_evidenced'], 'b' => ['status' => 'full']]);
        $this->assertEquals(40, $result['categories']['skills']['score']);
        $this->assertCount(1, $result['mandatoryGaps']);
    }

    public function test_duplicate_requirement_ids_are_rejected(): void
    {
        $this->expectException(\InvalidArgumentException::class);
        $requirement = ['id' => 'a', 'category' => 'skills', 'priority' => 'mandatory', 'label' => 'A'];
        (new MatchCalculator)->calculate([$requirement, $requirement], []);
    }
}
