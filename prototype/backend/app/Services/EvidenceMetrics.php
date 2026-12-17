<?php

namespace App\Services;

use DateTimeImmutable;
use InvalidArgumentException;

final class EvidenceMetrics
{
    public function projects(array $records, ?int $minimum): array
    {
        if ($minimum !== null && $minimum < 1) {
            throw new InvalidArgumentException('Minimum must be positive.');
        }
        $distinct = [];
        foreach ($records as $record) {
            $id = $record['projectId'];
            $kind = $record['kind'];
            if (! in_array($kind, ['direct', 'related'], true)) {
                throw new InvalidArgumentException('Unknown project classification.');
            }
            if (isset($distinct[$id]) && $distinct[$id]['kind'] !== $kind) {
                throw new InvalidArgumentException('Conflicting project classification requires review.');
            }
            $distinct[$id] ??= ['kind' => $kind, 'references' => []];
            $distinct[$id]['references'][] = $record['reference'];
        }
        $direct = count(array_filter($distinct, fn ($p) => $p['kind'] === 'direct'));
        $related = count($distinct) - $direct;
        return [
            'direct' => $direct, 'related' => $related,
            'coverage' => $minimum === null ? null : min(100, 100 * $direct / $minimum),
            'projects' => $distinct,
        ];
    }

    public function durationDays(array $periods): int
    {
        $ranges = [];
        foreach ($periods as [$start, $end]) {
            $from = $this->date($start);
            $to = $this->date($end);
            if ($to < $from) {
                throw new InvalidArgumentException('End date precedes start date.');
            }
            $ranges[] = [$from, $to];
        }
        usort($ranges, fn ($a, $b) => $a[0] <=> $b[0]);
        $merged = [];
        foreach ($ranges as [$start, $end]) {
            $last = count($merged) - 1;
            if ($last < 0 || $start > $merged[$last][1]->modify('+1 day')) {
                $merged[] = [$start, $end];
            } elseif ($end > $merged[$last][1]) {
                $merged[$last][1] = $end;
            }
        }
        return array_sum(array_map(fn ($r) => $r[0]->diff($r[1])->days + 1, $merged));
    }

    private function date(string $value): DateTimeImmutable
    {
        $date = DateTimeImmutable::createFromFormat('!Y-m-d', $value);
        if (! $date || $date->format('Y-m-d') !== $value) {
            throw new InvalidArgumentException('Expected a valid ISO calendar date.');
        }
        return $date;
    }
}
