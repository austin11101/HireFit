<?php

namespace App\Services;

use InvalidArgumentException;

final class AssessmentInputSnapshot
{
    public const ENGINE_VERSION = 'hirefit-match-calculator-1';

    public static function capture(array $requirements, array $evidence, int $cvId, int $cvVersion, int $vacancyId, int $vacancyVersion): array
    {
        if ($cvId < 1 || $cvVersion < 1 || $vacancyId < 1 || $vacancyVersion < 1) {
            throw new InvalidArgumentException('Assessment version identifiers must be positive.');
        }

        return [
            'requirements' => $requirements,
            'evidence' => $evidence,
            'cvVersion' => $cvVersion,
            'vacancyId' => $vacancyId,
            'vacancyVersion' => $vacancyVersion,
            'cvVersionId' => $cvId,
            'configurationVersion' => MatchCalculator::VERSION,
            'engineVersion' => self::ENGINE_VERSION,
        ];
    }
}
