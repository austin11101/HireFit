<?php

namespace App\Http\Controllers;

use App\Services\MatchCalculator;
use App\Services\EvidenceMetrics;
use Database\Seeders\DemoSeeder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DemoController extends Controller
{
    public function health()
    {
        DB::select('select 1');
        return response()->json(['status' => 'ok', 'service' => 'hirefit-prototype', 'database' => 'connected']);
    }

    private function actor(Request $request)
    {
        return $request->attributes->get('demo_actor');
    }

    private function application(Request $request, int $id, bool $lock = false)
    {
        $query = DB::table('demo_applications as a')
            ->join('demo_vacancies as v', 'v.id', '=', 'a.vacancy_id')
            ->where('a.id', $id)->select('a.*', 'v.organisation_id', 'v.title', 'v.requirements');
        if ($lock) {
            $query->lockForUpdate();
        }
        $app = $query->first();
        $actor = $this->actor($request);
        abort_unless($app && (($actor->role === 'candidate' && $app->candidate_id == $actor->id)
            || ($actor->role === 'recruiter' && $app->organisation_id == $actor->organisation_id
                && ! in_array($app->status, ['withdrawn', 'rejected'], true))), 404);
        return $app;
    }

    public function workspace(Request $request)
    {
        $actor = $this->actor($request);
        $query = DB::table('demo_applications as a')->join('demo_vacancies as v', 'v.id', '=', 'a.vacancy_id')
            ->join('demo_actors as c', 'c.id', '=', 'a.candidate_id')
            ->leftJoin('demo_cv_versions as cv', 'cv.id', '=', 'a.cv_version_id')
            ->select('a.id', 'a.vacancy_id', 'a.status', 'a.cv_version_id', 'cv.version as cv_version',
                'cv.validated', 'v.title', 'c.name as candidate');
        if ($actor->role === 'candidate') {
            $query->where('a.candidate_id', $actor->id);
        } else {
            $query->where('v.organisation_id', $actor->organisation_id)
                ->whereNotIn('a.status', ['withdrawn', 'rejected']);
        }
        $applications = $query->orderBy('a.id')->get()->map(function ($app) use ($actor) {
            $assessments = DB::table('demo_assessments')->where('application_id', $app->id)->orderBy('id')->get()
                ->map(function ($row) use ($actor) {
                    $result = json_decode($row->result, true);
                    return [
                        'id' => $row->id, 'cvVersionId' => $row->cv_version_id,
                        'createdAt' => $row->created_at, 'configurationVersion' => $row->configuration_version,
                        'result' => $actor->role === 'candidate'
                            ? ['overall' => $result['overall'], 'complete' => $result['complete'],
                                'categories' => array_map(fn ($c) => ['score' => $c['score'], 'coverage' => $c['coverage']], $result['categories'])]
                            : $result,
                    ];
                });
            $app->assessments = $assessments;
            return $app;
        });
        $vacancyQuery = DB::table('demo_vacancies')->select('id', 'title')->orderBy('id');
        if ($actor->role === 'recruiter') {
            $vacancyQuery->where('organisation_id', $actor->organisation_id);
        }
        $vacancies = $vacancyQuery->get();
        return response()->json([
            'actor' => ['name' => $actor->name, 'role' => $actor->role],
            'applications' => $applications, 'vacancies' => $vacancies,
            'cvVersions' => $actor->role === 'candidate'
                ? DB::table('demo_cv_versions')->where('candidate_id', $actor->id)
                    ->select('id', 'version', 'validated')->orderByDesc('version')->get()
                : [],
        ]);
    }

    public function submit(Request $request)
    {
        $actor = $this->actor($request);
        abort_unless($actor->role === 'candidate', 403);
        $data = $request->validate(['vacancyId' => 'required|integer|exists:demo_vacancies,id']);
        return DB::transaction(function () use ($actor, $data) {
            DB::table('demo_actors')->where('id', $actor->id)->lockForUpdate()->first();
            abort_if(DB::table('demo_applications')->where('candidate_id', $actor->id)->where('vacancy_id', $data['vacancyId'])->exists(), 409, 'Application already exists.');
            $id = DB::table('demo_applications')->insertGetId([
                'candidate_id' => $actor->id, 'vacancy_id' => $data['vacancyId'],
                'status' => 'submitted', 'cv_version_id' => null, 'created_at' => now(), 'updated_at' => now(),
            ]);
            return response()->json(['id' => $id, 'message' => 'Submitted, awaiting CV evidence.'], 201);
        });
    }

    public function attach(Request $request, int $id)
    {
        abort_unless($this->actor($request)->role === 'candidate', 403);
        return DB::transaction(function () use ($request, $id) {
            $app = $this->application($request, $id, true);
            abort_unless(in_array($app->status, ['submitted', 'under_review', 'shortlisted', 'offered'], true), 409, 'Application is no longer active.');
            DB::table('demo_actors')->where('id', $app->candidate_id)->lockForUpdate()->first();
            $version = 1 + (int) DB::table('demo_cv_versions')->where('candidate_id', $app->candidate_id)->max('version');
            $cv = DB::table('demo_cv_versions')->insertGetId([
                'candidate_id' => $app->candidate_id, 'version' => $version, 'validated' => true,
                'evidence' => json_encode(DemoSeeder::evidence()),
            ]);
            DB::table('demo_applications')->where('id', $id)->update(['cv_version_id' => $cv, 'updated_at' => now()]);
            return response()->json(['message' => 'Synthetic CV version attached.', 'version' => $version]);
        });
    }

    public function assess(Request $request, int $id, MatchCalculator $calculator, EvidenceMetrics $metrics)
    {
        abort_unless($this->actor($request)->role === 'recruiter', 403);
        return DB::transaction(function () use ($request, $id, $calculator, $metrics) {
            $app = $this->application($request, $id, true);
            abort_unless(in_array($app->status, ['submitted', 'under_review', 'shortlisted', 'offered'], true), 409, 'Application is no longer active.');
            $cv = $app->cv_version_id ? DB::table('demo_cv_versions')->where('id', $app->cv_version_id)
                ->where('candidate_id', $app->candidate_id)->first() : null;
            abort_unless($cv && $cv->validated, 409, 'A validated CV is required before assessment.');
            $requirements = json_decode($app->requirements, true);
            $evidence = json_decode($cv->evidence, true);
            $result = $calculator->calculate($requirements, $evidence);
            if (isset($evidence['_metrics'])) {
                $input = $evidence['_metrics'];
                $result['projectMetrics'] = $metrics->projects($input['projects'], $input['minimumProjects']);
                $result['relevantDurationDays'] = $metrics->durationDays($input['periods']);
            }
            $assessment = DB::table('demo_assessments')->insertGetId([
                'application_id' => $id, 'candidate_id' => $app->candidate_id, 'cv_version_id' => $cv->id,
                'configuration_version' => MatchCalculator::VERSION,
                'snapshot' => json_encode(['requirements' => $requirements, 'evidence' => $evidence, 'cvVersion' => $cv->version]),
                'result' => json_encode($result), 'created_at' => now(),
            ]);
            return response()->json(['id' => $assessment, 'message' => 'Assessment saved.'], 201);
        });
    }

    public function reject(Request $request, int $id)
    {
        abort_unless($this->actor($request)->role === 'recruiter', 403);
        return $this->transition($request, $id, 'rejected');
    }

    public function review(Request $request, int $id)
    {
        abort_unless($this->actor($request)->role === 'recruiter', 403);
        $data = $request->validate(['status' => 'required|in:under_review,shortlisted,rejected']);
        return $this->transition($request, $id, $data['status']);
    }

    public function withdraw(Request $request, int $id)
    {
        abort_unless($this->actor($request)->role === 'candidate', 403);
        return $this->transition($request, $id, 'withdrawn');
    }

    private function transition(Request $request, int $id, string $status)
    {
        return DB::transaction(function () use ($request, $id, $status) {
            $app = $this->application($request, $id, true);
            $allowed = [
                'submitted' => ['under_review', 'withdrawn'],
                'under_review' => ['shortlisted', 'rejected', 'withdrawn'],
                'shortlisted' => ['rejected', 'withdrawn'],
                'offered' => ['withdrawn', 'rejected'],
            ];
            abort_unless(in_array($status, $allowed[$app->status] ?? [], true), 409, 'Transition is not permitted.');
            DB::table('demo_applications')->where('id', $id)->update(['status' => $status, 'updated_at' => now()]);
            return response()->json(['message' => "Application {$status}."]);
        });
    }
}
