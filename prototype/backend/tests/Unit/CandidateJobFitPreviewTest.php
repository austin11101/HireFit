<?php

namespace Tests\Unit;

use App\Services\CandidateJobFitPreview;
use App\Services\MatchCalculator;
use DomainException;
use PHPUnit\Framework\TestCase;

class CandidateJobFitPreviewTest extends TestCase
{
    private function cv(): object
    {
        return (object) ['id' => 3, 'candidate_id' => 7, 'version' => 2, 'validated' => true, 'evidence' => '{}'];
    }

    private function vacancy(): object
    {
        return (object) ['id' => 5, 'version' => 1, 'status' => 'published', 'requirements_confirmed' => true, 'requirements' => '[]'];
    }

    public function test_preview_preserves_version_identity_without_creating_application(): void
    {
        $preview = (new CandidateJobFitPreview(new MatchCalculator))->evaluate(7, $this->cv(), $this->vacancy(), true);
        self::assertSame(3, $preview['inputs']['cvVersionId']);
        self::assertSame(2, $preview['inputs']['cvVersion']);
        self::assertSame(5, $preview['inputs']['vacancyId']);
        self::assertNull($preview['result']['overall']);
    }

    public function test_foreign_cv_is_rejected(): void
    {
        $this->expectException(DomainException::class);
        (new CandidateJobFitPreview(new MatchCalculator))->evaluate(8, $this->cv(), $this->vacancy(), true);
    }

    public function test_unvalidated_cv_is_rejected(): void
    {
        $cv = $this->cv();
        $cv->validated = false;
        $this->expectException(DomainException::class);
        (new CandidateJobFitPreview(new MatchCalculator))->evaluate(7, $cv, $this->vacancy(), true);
    }

    public function test_unpublished_vacancy_is_rejected(): void
    {
        $vacancy = $this->vacancy();
        $vacancy->status = 'draft';
        $this->expectException(DomainException::class);
        (new CandidateJobFitPreview(new MatchCalculator))->evaluate(7, $this->cv(), $vacancy, true);
    }

    public function test_published_vacancy_does_not_grant_job_description_access(): void
    {
        $this->expectException(DomainException::class);
        (new CandidateJobFitPreview(new MatchCalculator))->evaluate(7, $this->cv(), $this->vacancy());
    }

    public function test_owned_description_maps_only_recorded_cv_evidence(): void
    {
        $cv = $this->cv();
        $cv->evidence = json_encode(['php' => ['status' => 'partial', 'references' => ['Project A']]]);
        $jd = ['id' => 'owned-jd', 'version' => 1, 'requirements' => [
            ['id' => 'r1', 'label' => 'PHP', 'category' => 'skills', 'priority' => 'mandatory'],
            ['id' => 'r2', 'label' => 'SQL', 'category' => 'skills', 'priority' => 'preferred'],
        ]];
        $engine = new CandidateJobFitPreview(new MatchCalculator);
        $result = $engine->evaluateOwned(7, $cv, $jd, ['r1' => 'php']);
        self::assertSame('partial', $result['result']['categories']['skills']['requirements'][0]['status']);
        self::assertSame('not_assessable', $result['result']['categories']['skills']['requirements'][1]['status']);
        self::assertSame(['r1' => 'php'], $result['inputs']['evidenceMap']);
        $this->expectException(DomainException::class);
        $engine->evaluateOwned(7, $cv, $jd, ['r1' => 'foreign']);
    }
}
