<?php

namespace App\Services;

use DomainException;

/** Proposed CV processing contract. This does not change application lifecycle states. */
final class CvProcessingState
{
    private const NEXT = [
        'uploaded' => ['processing', 'failed'],
        'processing' => ['validation_pending', 'failed', 'rejected'],
        'validation_pending' => ['validated', 'rejected', 'failed'],
        'validated' => ['superseded'],
    ];

    public static function transition(string $from, string $to, bool $scanClean, bool $candidateConfirmed): string
    {
        if (! in_array($to, self::NEXT[$from] ?? [], true)) {
            throw new DomainException('CV processing transition is not permitted.');
        }
        if (in_array($to, ['processing', 'validation_pending', 'validated'], true) && ! $scanClean) {
            throw new DomainException('A clean malware scan is required.');
        }
        if ($to === 'validated' && ! $candidateConfirmed) {
            throw new DomainException('Candidate confirmation is required.');
        }
        return $to;
    }

    public static function assessmentEligible(string $state): bool
    {
        return $state === 'validated';
    }
}
