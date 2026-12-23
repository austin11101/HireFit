<?php

namespace App\Services;

use DomainException;

/** Computes a private assessment from server-loaded records without creating an application. */
final class CandidateJobFitPreview
{
    public function __construct(private readonly MatchCalculator $calculator) {}

    /** Evaluate a server-loaded, candidate-owned immutable description. */
    public function evaluateOwned(int $candidateId, object $cv, array $description, array $mapping = []): array
    {
        if ($candidateId < 1 || (int) $cv->candidate_id !== $candidateId || ! $cv->validated || empty($description['id'])) {
            throw new DomainException('An owned validated CV and job description are required.');
        }
        $source = json_decode($cv->evidence, true, 512, JSON_THROW_ON_ERROR);
        $requirements = $description['requirements'];
        $ids = array_column($requirements, 'id');
        $evidence = [];
        foreach ($mapping as $requirementId => $sourceKey) {
            if (! in_array($requirementId, $ids, true) || ! is_string($sourceKey) || ! isset($source[$sourceKey])
                || ! is_array($source[$sourceKey]) || ! in_array($source[$sourceKey]['status'] ?? '', ['full', 'partial', 'not_evidenced', 'not_assessable'], true)) {
                throw new DomainException('Invalid evidence reference.');
            }
            $references = $source[$sourceKey]['references'] ?? [];
            if (! is_array($references) || array_filter($references, fn ($ref) => ! is_string($ref) || trim($ref) === '')
                || (in_array($source[$sourceKey]['status'], ['full', 'partial'], true) && count($references) === 0)) {
                throw new DomainException('Evidence must include valid CV references.');
            }
            $evidence[$requirementId] = ['status' => $source[$sourceKey]['status'], 'references' => $source[$sourceKey]['references'] ?? []];
        }
        return [
            'inputs' => ['requirements' => $requirements, 'evidence' => $evidence, 'cvVersionId' => (int) $cv->id,
                'cvVersion' => (int) $cv->version, 'jobDescriptionId' => $description['id'],
                'jobDescriptionVersion' => $description['version'], 'jobTitle' => $description['title'] ?? '',
                'jobDescription' => $description['description'] ?? '', 'configurationVersion' => MatchCalculator::VERSION,
                'engineVersion' => AssessmentInputSnapshot::ENGINE_VERSION, 'evidenceMap' => $mapping],
            'result' => $this->calculator->calculate($requirements, $evidence),
        ];
    }

    public function evaluate(int $candidateId, object $cv, object $vacancy, bool $jobDescriptionAuthorised = false): array
    {
        // Publication is not an ownership or explicit shared-JD grant (FR-032).
        if (! $jobDescriptionAuthorised) {
            throw new DomainException('An owned or explicitly authorised job description is required.');
        }
        if ($candidateId < 1 || (int) $cv->candidate_id !== $candidateId || ! $cv->validated) {
            throw new DomainException('A validated CV owned by the candidate is required.');
        }
        if ($vacancy->status !== 'published' || ! $vacancy->requirements_confirmed) {
            throw new DomainException('A published vacancy with confirmed requirements is required.');
        }
        $requirements = json_decode($vacancy->requirements, true, 512, JSON_THROW_ON_ERROR);
        $evidence = json_decode($cv->evidence, true, 512, JSON_THROW_ON_ERROR);

        return [
            'inputs' => AssessmentInputSnapshot::capture($requirements, $evidence, (int) $cv->id,
                (int) $cv->version, (int) $vacancy->id, (int) $vacancy->version),
            'result' => $this->calculator->calculate($requirements, $evidence),
        ];
    }
}
