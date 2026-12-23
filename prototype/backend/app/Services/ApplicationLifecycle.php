<?php

namespace App\Services;

final class ApplicationLifecycle
{
    private const ACTIVE = ['submitted', 'under_review', 'shortlisted', 'offered'];

    private const TRANSITIONS = [
        'submitted' => ['under_review', 'withdrawn'],
        'under_review' => ['shortlisted', 'rejected', 'withdrawn'],
        'shortlisted' => ['under_review', 'offered', 'rejected', 'withdrawn'],
        'offered' => ['withdrawn', 'rejected', 'accepted', 'declined'],
    ];

    public static function isActive(string $status): bool
    {
        return in_array($status, self::ACTIVE, true);
    }

    public static function activeStates(): array
    {
        return self::ACTIVE;
    }

    public static function permits(string $from, string $to): bool
    {
        return in_array($to, self::TRANSITIONS[$from] ?? [], true);
    }
}
