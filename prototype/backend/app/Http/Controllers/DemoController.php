<?php

namespace App\Http\Controllers;

use App\Services\MatchCalculator;
use App\Services\EvidenceMetrics;
use App\Services\RecruitmentEvents;
use App\Services\ExpireOffers;
use App\Services\RecruiterDisclosure;
use App\Services\ApplicationAccess;
use App\Services\DemoActor;
use App\Services\CandidateCvLibrary;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DemoController extends Controller
{
    public function health()
    {
        return response()->json(['status' => 'ok', 'service' => 'hirefit-prototype']);
    }

    private function actor(Request $request)
    {
        return DemoActor::current($request);
    }

    private function application(Request $request, int $id, bool $lock = false)
    {
        $query = DB::table('demo_applications as a')
            ->join('demo_vacancies as v', 'v.id', '=', 'a.vacancy_id')
            ->where('a.id', $id)->select('a.*', 'v.organisation_id', 'v.title', 'v.requirements', 'v.requirements_confirmed', 'v.version');
        if ($lock) {
            $query->lockForUpdate();
        }
        $app = $query->first();
        $actor = $this->actor($request);
        abort_unless($app && (ApplicationAccess::mayReadOwned($actor, $app)
            || ApplicationAccess::mayReview($actor, $app)), 404);
        return $app;
    }

    public function workspace(Request $request)
    {
        $actor = $this->actor($request);
        app(ExpireOffers::class)->run($actor);
        $query = DB::table('demo_applications as a')->join('demo_vacancies as v', 'v.id', '=', 'a.vacancy_id')
            ->join('demo_actors as c', 'c.id', '=', 'a.candidate_id')
            ->leftJoin('demo_cv_versions as cv', function ($join) {
                $join->on('cv.id', '=', 'a.cv_version_id')->on('cv.candidate_id', '=', 'a.candidate_id');
            })
            ->select('a.id', 'a.candidate_id', 'a.vacancy_id', 'a.status', 'cv.id as cv_version_id', 'a.created_at', 'a.updated_at', 'a.offer_deadline', 'cv.version as cv_version',
                'cv.validated', 'v.title', 'c.name as candidate');
        if ($actor->role === 'candidate') {
            $query->where('a.candidate_id', $actor->id);
        } elseif ($actor->role === 'recruiter' && $actor->can_review_applications) {
            $query->where('v.organisation_id', $actor->organisation_id)
                ->whereNotNull('v.organisation_id')->whereNotNull('a.status')
                ->whereIn('a.status', ApplicationAccess::reviewableStates());
        } else {
            $query->whereRaw('1 = 0');
        }
        $applications = $query->orderBy('a.id')->get()->map(function ($app) use ($actor) {
            $app->shortlisted = $actor->role === 'recruiter' && DB::table('demo_shortlists')
                ->where('vacancy_id', $app->vacancy_id)
                ->where('candidate_id', $app->candidate_id)
                ->whereNull('removed_at')->exists();
            $candidateId = $app->candidate_id;
            unset($app->candidate_id);
            // Post-withdrawal candidate summary access is subject to unresolved retention policy.
            $assessments = DB::table('demo_assessments as assessment')
                ->join('demo_cv_versions as input_cv', function ($join) {
                    $join->on('input_cv.id', '=', 'assessment.cv_version_id')
                        ->on('input_cv.candidate_id', '=', 'assessment.candidate_id');
                })
                ->where('assessment.application_id', $app->id)->where('assessment.candidate_id', $candidateId)
                ->select('assessment.*')->orderBy('assessment.id')->get()
                ->map(function ($row) use ($actor, $app) {
                    $result = json_decode($row->result, true);
                    if ($actor->role === 'recruiter') {
                        app(RecruitmentEvents::class)->record($actor->id, $app->vacancy_id, $app->id,
                            'assessment_viewed', null, (string) $row->id);
                    }
                    return [
                        'id' => $row->id, 'cvVersionId' => $row->cv_version_id,
                        'createdAt' => $row->created_at, 'configurationVersion' => $row->configuration_version,
                        'vacancyVersion' => json_decode($row->snapshot, true)['vacancyVersion'] ?? null,
                        'processingStatus' => 'completed',
                        'result' => $actor->role === 'candidate'
                            ? ['overall' => $result['overall'], 'complete' => $result['complete'],
                                'categories' => array_map(fn ($c) => ['score' => $c['score'], 'coverage' => $c['coverage']], $result['categories'])]
                            : app(RecruiterDisclosure::class)->result($result),
                    ];
                });
            if ($actor->role === 'candidate' && $app->status === 'withdrawn') {
                $assessments = collect();
            }
            $app->assessments = $assessments;
            return $app;
        });
        $vacancyQuery = DB::table('demo_vacancies')->select('id', 'title', 'status')->orderBy('id');
        if ($actor->role === 'recruiter') {
            $vacancyQuery->where('organisation_id', $actor->organisation_id);
        } else {
            $vacancyQuery->where('status', 'published');
        }
        $vacancies = $vacancyQuery->get();
        return response()->json([
            'actor' => ['name' => $actor->name, 'role' => $actor->role,
                'canManageLifecycleExceptions' => (bool) $actor->can_manage_lifecycle_exceptions],
            'applications' => $applications, 'vacancies' => $vacancies,
            'currentCvId' => $actor->role === 'candidate' ? app(CandidateCvLibrary::class)->currentVersion($actor) : null,
            'cvVersions' => $actor->role === 'candidate'
                ? DB::table('demo_cv_versions')->where('candidate_id', $actor->id)
                    ->select('id', 'version', 'validated')->orderByDesc('version')->get()
                : [],
        ]);
    }

    public function organisation(Request $request)
    {
        $actor = $this->actor($request);
        abort_unless($actor->role === 'recruiter' && $actor->organisation_id, 403);
        $organisation = DB::table('demo_organisations')->where('id', $actor->organisation_id)
            ->select('id', 'name')->first();
        $members = DB::table('demo_actors')->where('organisation_id', $actor->organisation_id)
            ->where('role', 'recruiter')->select('id', 'name', 'role')->orderBy('name')->get();

        return response()->json(['organisation' => $organisation, 'members' => $members,
            'canManage' => (bool) $actor->can_manage_organisation]);
    }

    public function updateOrganisation(Request $request)
    {
        $actor = $this->actor($request);
        abort_unless($actor->role === 'recruiter' && $actor->organisation_id && $actor->can_manage_organisation, 403);
        $data = $request->validate(['name' => 'required|string|max:160']);
        return DB::transaction(function () use ($actor, $data) {
            $org = DB::table('demo_organisations')->where('id', $actor->organisation_id)->lockForUpdate()->first();
            abort_unless($org, 404);
            // Organisation changes use a separate audit record because they have no vacancy.
            DB::table('demo_organisation_audit')->insert(['organisation_id' => $org->id, 'actor_id' => $actor->id,
                'previous_name' => $org->name, 'new_name' => $data['name'], 'created_at' => now()]);
            DB::table('demo_organisations')->where('id', $org->id)->update(['name' => $data['name']]);
            return response()->json(['message' => 'Organisation updated.']);
        });
    }

    public function evidence(Request $request, int $id)
    {
        abort_unless($this->actor($request)->role === 'recruiter', 403);
        return DB::transaction(function () use ($request, $id) {
            $app = $this->application($request, $id, true);
            $cv = $app->cv_version_id ? DB::table('demo_cv_versions')
                ->where('id', $app->cv_version_id)->where('candidate_id', $app->candidate_id)->first() : null;
            $evidence = $cv && $cv->validated ? json_decode($cv->evidence, true) : [];
            $requirements = json_decode($app->requirements, true) ?? [];
            $allowed = array_fill_keys(array_column($requirements, 'id'), true);
            $evidence = app(RecruiterDisclosure::class)->evidence(array_intersect_key($evidence, $allowed));
            app(RecruitmentEvents::class)->record($this->actor($request)->id, $app->vacancy_id, $id, 'evidence_viewed');

            return response()->json([
                'cv' => $cv ? ['id' => $cv->id, 'version' => $cv->version, 'validated' => $cv->validated] : null,
                'evidence' => $evidence,
            ]);
        });
    }

    public function submit(Request $request)
    {
        $actor = $this->actor($request);
        abort_unless($actor->role === 'candidate', 403);
        $data = $request->validate(['vacancyId' => 'required|integer|exists:demo_vacancies,id',
            'cvVersionId' => 'nullable|integer|min:1']);
        return DB::transaction(function () use ($actor, $data) {
            $vacancy = DB::table('demo_vacancies')->where('id', $data['vacancyId'])->lockForUpdate()->first();
            abort_unless($vacancy && $vacancy->status === 'published', 409, 'Vacancy is not accepting applications.');
            DB::table('demo_actors')->where('id', $actor->id)->lockForUpdate()->first();
            $cv = null;
            if (isset($data['cvVersionId'])) {
                $cv = DB::table('demo_cv_versions')->where('id', $data['cvVersionId'])
                    ->where('candidate_id', $actor->id)->first();
                abort_unless($cv, 404);
                abort_unless($cv->validated, 409, 'CV validation is required before attachment.');
            }
            $previous = DB::table('demo_applications')->where('candidate_id', $actor->id)
                ->where('vacancy_id', $data['vacancyId'])->orderByDesc('id')->first();
            // Check the whole active set while holding the candidate and vacancy locks.
            $activeExists = DB::table('demo_applications')->where('candidate_id', $actor->id)
                ->where('vacancy_id', $data['vacancyId'])
                ->whereIn('status', \App\Services\ApplicationLifecycle::activeStates())->exists();
            abort_if($activeExists, 409, 'An active application already exists.');
            $reopenedAfterRejection = $previous && $previous->status === 'rejected' && $vacancy->reopened_at
                && \Illuminate\Support\Carbon::parse($vacancy->reopened_at)->gt(\Illuminate\Support\Carbon::parse($previous->updated_at));
            abort_if($previous && $previous->status !== 'withdrawn' && !$reopenedAfterRejection, 409, 'An existing application prevents ordinary submission.');
            $id = DB::table('demo_applications')->insertGetId([
                'candidate_id' => $actor->id, 'vacancy_id' => $data['vacancyId'],
                'status' => 'submitted', 'cv_version_id' => $cv?->id, 'created_at' => now(), 'updated_at' => now(),
                'previous_application_id' => $previous?->id,
            ]);
            $recipients = DB::table('demo_actors')->where('organisation_id', $vacancy->organisation_id)
                ->where('role', 'recruiter')->where('can_review_applications', true)->pluck('id')->all();
            app(RecruitmentEvents::class)->record($actor->id, $vacancy->id, $id, 'application_submitted',
                null, 'submitted', null, $recipients);
            return response()->json(['id' => $id, 'message' => $cv ? 'Application submitted with selected CV.' : 'Submitted, awaiting CV evidence.'], 201);
        });
    }

    public function candidateHistory(Request $request, int $id)
    {
        $actor = $this->actor($request);
        abort_unless($actor->role === 'candidate', 403);
        $app = DB::table('demo_applications')->where('id', $id)->where('candidate_id', $actor->id)->first();
        abort_unless($app, 404);
        // Only candidate-facing events. Internal review reasons and actor identities stay private.
        $events = DB::table('demo_events')->where('application_id', $id)
            ->whereIn('kind', ['application_submitted', 'application_status', 'application_cv_selected', 'offer_extended', 'application_reconsidered'])
            ->orderBy('id')->select('kind', 'new_value', 'created_at')->get();
        return response()->json($events)->header('Cache-Control', 'no-store');
    }

    public function attach(Request $request, int $id)
    {
        abort_unless($this->actor($request)->role === 'candidate', 403);
        $data = $request->validate(['cvVersionId' => 'required|integer|min:1']);
        return DB::transaction(function () use ($request, $id, $data) {
            $app = $this->application($request, $id, true);
            abort_unless(\App\Services\ApplicationLifecycle::isActive($app->status), 409, 'Application is no longer active.');
            $cv = DB::table('demo_cv_versions')->where('id', $data['cvVersionId'])
                ->where('candidate_id', $app->candidate_id)->first();
            abort_unless($cv, 404);
            abort_unless($cv->validated, 409, 'CV validation is required before attachment.');
            DB::table('demo_applications')->where('id', $id)->update(['cv_version_id' => $cv->id, 'updated_at' => now()]);
            app(RecruitmentEvents::class)->record($this->actor($request)->id, $app->vacancy_id, $id,
                'application_cv_selected', $app->cv_version_id ? (string) $app->cv_version_id : null, (string) $cv->id);
            return response()->json(['message' => 'Selected CV version attached.', 'version' => $cv->version]);
        });
    }

    public function assess(Request $request, int $id, MatchCalculator $calculator, EvidenceMetrics $metrics)
    {
        abort_unless($this->actor($request)->role === 'recruiter', 403);
        abort_unless($this->actor($request)->can_review_applications, 403);
        return DB::transaction(function () use ($request, $id, $calculator, $metrics) {
            $app = $this->application($request, $id, true);
            abort_unless(\App\Services\ApplicationLifecycle::isActive($app->status), 409, 'Application is no longer active.');
            abort_unless($app->requirements_confirmed, 409, 'Confirmed vacancy requirements are required.');
            $cv = $app->cv_version_id ? DB::table('demo_cv_versions')->where('id', $app->cv_version_id)
                ->where('candidate_id', $app->candidate_id)->first() : null;
            abort_unless($cv && $cv->validated, 409, 'A validated CV is required before assessment.');
            $requirements = json_decode($app->requirements, true);
            $evidence = json_decode($cv->evidence, true);
            if (!DB::table('demo_vacancy_versions')->where('vacancy_id', $app->vacancy_id)->where('version', $app->version)->exists()) {
                DB::table('demo_vacancy_versions')->insertOrIgnore([
                    'vacancy_id' => $app->vacancy_id, 'version' => $app->version, 'created_at' => now(),
                    'snapshot' => json_encode(['title' => $app->title, 'requirements' => $requirements, 'confirmed' => true]),
                ]);
            }
            $result = $calculator->calculate($requirements, $evidence);
            if (isset($evidence['_metrics'])) {
                $input = $evidence['_metrics'];
                $result['projectMetrics'] = $metrics->projects($input['projects'], $input['minimumProjects']);
                $result['relevantDurationDays'] = $metrics->durationDays($input['periods']);
            }
            $assessment = DB::table('demo_assessments')->insertGetId([
                'application_id' => $id, 'candidate_id' => $app->candidate_id, 'cv_version_id' => $cv->id,
                'configuration_version' => MatchCalculator::VERSION,
                'snapshot' => json_encode(\App\Services\AssessmentInputSnapshot::capture(
                    $requirements, $evidence, (int) $cv->id, (int) $cv->version,
                    (int) $app->vacancy_id, (int) $app->version
                ), JSON_THROW_ON_ERROR),
                'result' => json_encode($result), 'created_at' => now(),
            ]);
            app(RecruitmentEvents::class)->record($this->actor($request)->id, $app->vacancy_id, $id,
                'assessment_created', null, (string) $assessment, null);
            return response()->json(['id' => $assessment, 'message' => 'Assessment saved.'], 201);
        });
    }

    public function reject(Request $request, int $id)
    {
        abort_unless($this->actor($request)->role === 'recruiter', 403);
        abort_unless($this->actor($request)->can_review_applications, 403);
        return $this->transition($request, $id, 'rejected');
    }

    public function review(Request $request, int $id)
    {
        abort_unless($this->actor($request)->role === 'recruiter', 403);
        abort_unless($this->actor($request)->can_review_applications, 403);
        $data = $request->validate([
            'status' => 'required|in:under_review,shortlisted,rejected,offered',
            'reason' => 'nullable|string|max:1000', 'deadline' => 'nullable|date|after:now',
        ]);
        return $this->transition($request, $id, $data['status'], $data);
    }

    public function withdraw(Request $request, int $id)
    {
        abort_unless($this->actor($request)->role === 'candidate', 403);
        $request->validate(['confirmed' => 'required|accepted']);
        return $this->transition($request, $id, 'withdrawn');
    }

    public function respondToOffer(Request $request, int $id)
    {
        abort_unless($this->actor($request)->role === 'candidate', 403);
        $data = $request->validate(['response' => 'required|in:accepted,declined']);
        return $this->transition($request, $id, $data['response']);
    }

    public function extendOffer(Request $request, int $id)
    {
        $actor = $this->actor($request);
        abort_unless($actor->role === 'recruiter' && $actor->can_review_applications, 403);
        $data = $request->validate(['deadline' => 'required|date|after:now', 'reason' => 'required|string|max:1000']);
        return DB::transaction(function () use ($actor, $request, $id, $data) {
            $app = $this->application($request, $id, true);
            abort_unless($app->status === 'offered' && $app->offer_deadline && now()->lt(\Illuminate\Support\Carbon::parse($app->offer_deadline))
                && \Illuminate\Support\Carbon::parse($data['deadline'])->gt(\Illuminate\Support\Carbon::parse($app->offer_deadline)), 409);
            DB::table('demo_applications')->where('id', $id)->update(['offer_deadline' => $data['deadline'], 'updated_at' => now()]);
            app(RecruitmentEvents::class)->record($actor->id, $app->vacancy_id, $id, 'offer_extended',
                $app->offer_deadline, $data['deadline'], $data['reason'], [$app->candidate_id]);
            return response()->json(['message' => 'Offer deadline extended.']);
        });
    }

    public function cancel(Request $request, int $id)
    {
        $actor = $this->actor($request);
        abort_unless($actor->role === 'recruiter' && $actor->can_manage_lifecycle_exceptions, 403);
        $data = $request->validate(['reason' => 'required|string|max:1000']);
        return DB::transaction(function () use ($actor, $request, $id, $data) {
            $app = $this->application($request, $id, true);
            abort_unless(in_array($app->status, ['submitted', 'under_review', 'shortlisted', 'offered'], true), 409);
            DB::table('demo_applications')->where('id', $id)->update(['status' => 'cancelled', 'updated_at' => now()]);
            app(RecruitmentEvents::class)->record($actor->id, $app->vacancy_id, $id, 'application_status',
                $app->status, 'cancelled', $data['reason'], [$app->candidate_id]);
            return response()->json(['message' => 'Application cancelled.']);
        });
    }

    public function reconsider(Request $request, int $id)
    {
        $actor = $this->actor($request);
        abort_unless($actor->role === 'recruiter' && $actor->can_manage_lifecycle_exceptions, 403);
        $data = $request->validate(['reason' => 'required|string|max:1000']);
        return DB::transaction(function () use ($actor, $id, $data) {
            // Match submission's vacancy-first lock order before locking the original.
            $vacancyId = DB::table('demo_applications as a')->join('demo_vacancies as v', 'v.id', '=', 'a.vacancy_id')
                ->where('a.id', $id)->where('v.organisation_id', $actor->organisation_id)->value('a.vacancy_id');
            abort_unless($vacancyId, 404);
            $vacancy = DB::table('demo_vacancies')->where('id', $vacancyId)->lockForUpdate()->first();
            $original = DB::table('demo_applications as a')->join('demo_vacancies as v', 'v.id', '=', 'a.vacancy_id')
                ->where('a.id', $id)->where('a.vacancy_id', $vacancyId)
                ->where('v.organisation_id', $actor->organisation_id)->select('a.*')->lockForUpdate()->first();
            abort_unless($original && $vacancy, 404);
            abort_unless($original->status === 'rejected' && $vacancy->status === 'published', 409);
            abort_if(DB::table('demo_applications')->where('previous_application_id', $id)->exists(), 409, 'A linked application already exists.');
            abort_if(DB::table('demo_applications')->where('candidate_id', $original->candidate_id)
                ->where('vacancy_id', $original->vacancy_id)->whereIn('status', \App\Services\ApplicationLifecycle::activeStates())->exists(), 409);
            $newId = DB::table('demo_applications')->insertGetId([
                'candidate_id' => $original->candidate_id, 'vacancy_id' => $original->vacancy_id,
                'cv_version_id' => $original->cv_version_id, 'status' => 'submitted', 'previous_application_id' => $id,
                'reconsideration_reason' => $data['reason'], 'reconsidered_by' => $actor->id,
                'created_at' => now(), 'updated_at' => now(),
            ]);
            app(RecruitmentEvents::class)->record($actor->id, $original->vacancy_id, $newId,
                'application_reconsidered', null, 'submitted', $data['reason'], [$original->candidate_id]);
            return response()->json(['id' => $newId, 'message' => 'New linked application created.'], 201);
        });
    }

    private function transition(Request $request, int $id, string $status, array $data = [])
    {
        return DB::transaction(function () use ($request, $id, $status, $data) {
            $app = $this->application($request, $id, true);
            abort_unless(\App\Services\ApplicationLifecycle::permits($app->status, $status), 409, 'Transition is not permitted.');
            if (in_array($status, ['accepted', 'declined'], true)) {
                abort_unless($app->offer_deadline && now()->lt(\Illuminate\Support\Carbon::parse($app->offer_deadline)),
                    409, 'The offer response deadline has passed.');
            }
            if ($app->status === 'shortlisted' && $status === 'under_review') {
                abort_unless(trim($data['reason'] ?? '') !== '', 422, 'A reason is required.');
            }
            if ($status === 'offered') {
                abort_unless(!empty($data['deadline']), 422, 'An offer deadline is required.');
            }
            $changes = ['status' => $status, 'updated_at' => now()];
            if ($status === 'offered') $changes['offer_deadline'] = $data['deadline'];
            DB::table('demo_applications')->where('id', $id)->update($changes);
            $actor = $this->actor($request);
            $recipients = $actor->role === 'candidate'
                ? DB::table('demo_actors')->where('organisation_id', $app->organisation_id)->where('role', 'recruiter')
                    ->where('can_review_applications', true)->pluck('id')->all()
                : [$app->candidate_id];
            app(RecruitmentEvents::class)->record($this->actor($request)->id, $app->vacancy_id, $id,
                'application_status', $app->status, $status, $data['reason'] ?? null, $recipients);
            return response()->json(['message' => "Application {$status}."]);
        });
    }
}
