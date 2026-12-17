<?php

namespace App\Services;

use InvalidArgumentException;

final class MatchCalculator
{
    public const VERSION = 'prototype-1';
    public const WEIGHTS = [
        'skills' => 0.30,
        'experience' => 0.25,
        'education' => 0.15,
        'responsibilities' => 0.20,
        'additional' => 0.10,
    ];
    private const PRIORITIES = ['mandatory' => 3, 'preferred' => 2, 'optional' => 1];
    private const SCORES = ['full' => 1.0, 'partial' => 0.5, 'not_evidenced' => 0.0];

    public function calculate(array $requirements, array $evidence): array
    {
        $ids = [];
        foreach ($requirements as $requirement) {
            if (! isset(self::WEIGHTS[$requirement['category']]) || isset($ids[$requirement['id']])) {
                throw new InvalidArgumentException('Unknown category or duplicate requirement ID');
            }
            $ids[$requirement['id']] = true;
        }
        $categories = [];
        $gaps = [];
        $overall = 0.0;
        $complete = true;
        foreach (self::WEIGHTS as $category => $weight) {
            $total = $evaluated = $points = 0;
            $details = [];
            foreach ($requirements as $requirement) {
                if ($requirement['category'] !== $category) {
                    continue;
                }
                $importance = self::PRIORITIES[$requirement['priority']] ?? throw new InvalidArgumentException('Unknown priority');
                $item = $evidence[$requirement['id']] ?? ['status' => 'not_assessable', 'references' => []];
                $status = $item['status'];
                if ($status !== 'not_assessable' && !array_key_exists($status, self::SCORES)) {
                    throw new InvalidArgumentException('Unknown evidence status');
                }
                $total += $importance;
                if ($status !== 'not_assessable') {
                    $evaluated += $importance;
                    $points += $importance * self::SCORES[$status];
                }
                $detail = [
                    'id' => $requirement['id'],
                    'label' => $requirement['label'],
                    'priority' => $requirement['priority'],
                    'status' => $status,
                    'references' => $item['references'] ?? [],
                ];
                $details[] = $detail;
                if ($requirement['priority'] === 'mandatory' && $status !== 'full') {
                    $gaps[] = $detail;
                }
            }
            $score = $evaluated ? 100 * $points / $evaluated : null;
            $categories[$category] = [
                'weight' => $weight,
                'score' => $score,
                'coverage' => $total ? 100 * $evaluated / $total : null,
                'evaluatedWeight' => $evaluated,
                'applicableWeight' => $total,
                'requirements' => $details,
            ];
            if ($score === null) {
                $complete = false;
            } else {
                $overall += $weight * $score;
            }
        }

        return [
            'configurationVersion' => self::VERSION,
            'overall' => $complete ? $overall : null,
            'complete' => $complete,
            'categories' => $categories,
            'mandatoryGaps' => $gaps,
        ];
    }
}
