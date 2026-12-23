<?php

namespace App\Http\Controllers;

use App\Services\CandidateProfileStore;
use App\Services\CandidateJobFitPreview;
use App\Services\DemoActor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use DomainException;
use Illuminate\Validation\ValidationException;

// Local synthetic prototype. Private records never enter the recruiter workspace.
final class CandidateAssessmentController extends Controller
{
    private function actor(Request $request): object
    {
        $actor = DemoActor::current($request);
        abort_unless($actor->role === 'candidate', 403);
        return $actor;
    }

    private function records(object $actor, callable $operation): mixed
    {
        $store = new CandidateProfileStore(config('app.candidate_assessment_path', storage_path('app/private/candidate-assessments')));
        return $store->transact((int) $actor->id, $actor->token_hash, function ($current) use ($operation) {
            return $operation($current ?? ['descriptions' => [], 'assessments' => []]);
        });
    }

    public function descriptions(Request $request)
    {
        $actor = $this->actor($request);
        return response()->json($this->records($actor, fn ($r) => [$r['descriptions'], null]))->header('Cache-Control', 'no-store');
    }

    public function createDescription(Request $request)
    {
        $actor = $this->actor($request);
        $data = $request->validate([
            'title' => 'required|string|max:180', 'description' => 'required|string|min:40|max:20000',
            'requirements' => 'required|array|min:1|max:100', 'requirements.*.label' => 'required|string|max:180',
            'requirements.*.category' => ['required', Rule::in(['skills', 'experience', 'education', 'responsibilities', 'additional'])],
            'requirements.*.priority' => ['required', Rule::in(['mandatory', 'preferred', 'optional'])],
        ]);
        if (mb_strlen(trim($data['description'])) < 40 || trim($data['title']) === '') {
            throw ValidationException::withMessages(['description' => 'Provide at least 40 non-padding characters and a title.']);
        }
        foreach ($data['requirements'] as $i => $requirement) {
            if (trim($requirement['label']) === '') throw ValidationException::withMessages(["requirements.$i.label" => 'Enter a requirement.']);
        }
        $requirements = array_map(fn ($r) => ['id' => (string) Str::uuid(), 'label' => trim($r['label']),
            'category' => $r['category'], 'priority' => $r['priority']], $data['requirements']);
        $entry = ['id' => (string) Str::uuid(), 'version' => 1, 'title' => trim($data['title']),
            'description' => trim($data['description']), 'requirements' => $requirements, 'createdAt' => now()->toIso8601String()];
        $result = $this->records($actor, function ($r) use ($entry) {
            abort_if(count($r['descriptions']) >= 100, 422, 'Description limit reached.');
            $r['descriptions'][] = $entry;
            return [$entry, $r];
        });
        return response()->json($result, 201)->header('Cache-Control', 'no-store');
    }

    public function index(Request $request)
    {
        $actor = $this->actor($request);
        return response()->json($this->records($actor, fn ($r) => [array_reverse($r['assessments']), null]))->header('Cache-Control', 'no-store');
    }

    public function cvEvidence(Request $request, int $id)
    {
        $actor = $this->actor($request);
        $cv = DB::table('demo_cv_versions')->where('id', $id)->where('candidate_id', $actor->id)->first();
        abort_unless($cv, 404);
        abort_unless($cv->validated, 409, 'A validated CV is required.');
        $source = json_decode($cv->evidence, true, 512, JSON_THROW_ON_ERROR);
        $rows = [];
        foreach ($source as $key => $item) {
            if (! is_array($item) || ! in_array($item['status'] ?? '', ['full', 'partial', 'not_evidenced', 'not_assessable'], true)) continue;
            $rows[] = ['key' => (string) $key, 'status' => $item['status'], 'references' => $item['references'] ?? []];
        }
        return response()->json($rows)->header('Cache-Control', 'no-store');
    }

    public function show(Request $request, string $id)
    {
        $actor = $this->actor($request);
        $result = $this->records($actor, function ($r) use ($id) {
            foreach ($r['assessments'] as $a) if ($a['id'] === $id) return [$a, null];
            abort(404);
        });
        return response()->json($result)->header('Cache-Control', 'no-store');
    }

    public function create(Request $request, CandidateJobFitPreview $engine)
    {
        $actor = $this->actor($request);
        $data = $request->validate(['cvVersionId' => 'required|integer|min:1', 'jobDescriptionId' => 'required|string|max:64',
            'evidenceMap' => 'sometimes|array|max:100', 'evidenceMap.*' => 'required|string|max:180']);
        $result = $this->records($actor, function ($r) use ($actor, $data, $engine) {
            $jd = collect($r['descriptions'])->firstWhere('id', $data['jobDescriptionId']);
            abort_unless($jd, 404, 'Owned job description not found.');
            $cv = DB::table('demo_cv_versions')->where('id', $data['cvVersionId'])->where('candidate_id', $actor->id)->first();
            abort_unless($cv, 404, 'Owned CV version not found.');
            abort_unless($cv->validated, 409, 'A validated CV is required.');
            abort_if(count($r['assessments']) >= 500, 422, 'Assessment limit reached.');
            try { $evaluation = $engine->evaluateOwned((int) $actor->id, $cv, $jd, $data['evidenceMap'] ?? []); }
            catch (DomainException $e) { abort(422, $e->getMessage()); }
            $report = ['id' => (string) Str::uuid(), 'cvVersionId' => $cv->id, 'cvVersion' => $cv->version,
                'jobDescriptionId' => $jd['id'], 'jobDescriptionVersion' => $jd['version'], 'jobTitle' => $jd['title'],
                'createdAt' => now()->toIso8601String(), 'configurationVersion' => $evaluation['result']['configurationVersion'],
                'inputs' => $evaluation['inputs'], 'result' => $evaluation['result']];
            $r['assessments'][] = $report;
            return [$report, $r];
        });
        return response()->json($result, 201)->header('Cache-Control', 'no-store');
    }
}
