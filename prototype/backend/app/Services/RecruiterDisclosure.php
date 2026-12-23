<?php

namespace App\Services;

// Only the synthetic fields needed by the review interface may leave the API.
final class RecruiterDisclosure
{
    public function evidence(array $items): array
    {
        $out = [];
        foreach ($items as $id => $item) {
            if (!is_array($item) || !in_array($item['status'] ?? null, ['full', 'partial', 'not_evidenced', 'not_assessable'], true)) continue;
            $out[$id] = ['status' => $item['status'], 'references' => $this->references($item['references'] ?? [])];
        }
        return $out;
    }

    private function references($references): array
    {
        return is_array($references) ? array_values(array_filter($references, 'is_string')) : [];
    }

    public function result(array $result): array
    {
        $categories = [];
        foreach (MatchCalculator::WEIGHTS as $name => $weight) {
            $category = $result['categories'][$name] ?? [];
            $requirements = [];
            foreach ($category['requirements'] ?? [] as $r) {
                $requirements[] = $this->requirement($r);
            }
            $categories[$name] = array_intersect_key($category, array_flip(['weight', 'score', 'coverage', 'evaluatedWeight', 'applicableWeight']));
            $categories[$name]['requirements'] = $requirements;
        }
        $out = array_intersect_key($result, array_flip(['configurationVersion', 'overall', 'complete', 'relevantDurationDays']));
        $out['categories'] = $categories;
        $out['mandatoryGaps'] = array_map(fn ($r) => $this->requirement($r), $result['mandatoryGaps'] ?? []);
        if (isset($result['projectMetrics']) && is_array($result['projectMetrics'])) {
            $metrics = $result['projectMetrics'];
            $out['projectMetrics'] = array_intersect_key($metrics, array_flip(['direct', 'related', 'coverage']));
            $out['projectMetrics']['projects'] = [];
            foreach ($metrics['projects'] ?? [] as $id => $project) {
                $out['projectMetrics']['projects'][$id] = ['kind' => $project['kind'] ?? '',
                    'references' => $this->references($project['references'] ?? [])];
            }
        }
        return $out;
    }

    private function requirement(array $r): array
    {
        return array_merge(array_intersect_key($r, array_flip(['id', 'label', 'priority', 'status'])),
            ['references' => $this->references($r['references'] ?? [])]);
    }
}
