<?php

namespace App\Http\Controllers;

use App\Services\RecruitmentEvents;
use App\Services\DemoActor;
use App\Services\ApplicationAccess;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class RecruitmentController extends Controller
{
    private function recruiter(Request $request)
    {
        $actor = DemoActor::current($request);
        abort_unless($actor->role === 'recruiter' && $actor->organisation_id, 403);
        return $actor;
    }

    private function vacancy($actor, int $id, bool $lock = false)
    {
        $query = DB::table('demo_vacancies')->where('id', $id)->where('organisation_id', $actor->organisation_id);
        $row = ($lock ? $query->lockForUpdate() : $query)->first();
        abort_unless($row, 404);
        return $row;
    }

    public function vacancies(Request $request)
    {
        $actor = $this->recruiter($request);
        return response()->json(DB::table('demo_vacancies')->where('organisation_id', $actor->organisation_id)->orderBy('id')->get()
            ->map(function ($v) {
                $v->requirements = json_decode($v->requirements, true);
                return $v;
            }));
    }

    public function capabilities(Request $request)
    {
        $actor = $this->recruiter($request);
        return response()->json(['manageVacancies' => (bool) $actor->can_manage_vacancies,
            'reviewApplications' => (bool) $actor->can_review_applications,
            'manageExceptions' => (bool) $actor->can_manage_lifecycle_exceptions]);
    }

    public function reconsiderations(Request $request)
    {
        $actor = $this->recruiter($request);
        abort_unless($actor->can_manage_lifecycle_exceptions, 403);
        return response()->json(DB::table('demo_applications as a')->join('demo_vacancies as v', 'v.id', '=', 'a.vacancy_id')
            ->join('demo_actors as c', 'c.id', '=', 'a.candidate_id')->where('v.organisation_id', $actor->organisation_id)
            ->where('a.status', 'rejected')->where('v.status', 'published')
            ->whereNotExists(function ($q) {
                $q->selectRaw('1')->from('demo_applications as linked')->whereColumn('linked.previous_application_id', 'a.id');
            })
            ->select('a.id', 'v.title', 'c.name as candidate')->orderByDesc('a.id')->get());
    }

    public function extract(Request $request)
    {
        $actor = $this->recruiter($request);
        abort_unless($actor->can_manage_vacancies, 403);
        $data = $request->validate(['description' => 'required|string|max:20000']);
        // Local draft suggestions retain the source text. A recruiter must confirm them.
        $lines = preg_split('/[\r\n]+/', $data['description'], -1, PREG_SPLIT_NO_EMPTY);
        $suggestions = [];
        foreach ($lines as $line) {
            $label = trim(preg_replace('/^[-*•\s]+/u', '', $line));
            if ($label === '') continue;
            $priority = preg_match('/\b(must|required|essential)\b/i', $label) ? 'mandatory'
                : (preg_match('/\b(preferred|desirable|ideally)\b/i', $label) ? 'preferred' : 'optional');
            $category = preg_match('/\b(degree|qualification|certification)\b/i', $label) ? 'education'
                : (preg_match('/\b(experience|years)\b/i', $label) ? 'experience' : 'skills');
            $suggestions[] = ['label' => mb_substr($label, 0, 250), 'category' => $category,
                'priority' => $priority, 'confidence' => 'low', 'reviewed' => false];
            if (count($suggestions) >= 100) break;
        }
        return response()->json(['suggestions' => $suggestions, 'confirmed' => false]);
    }

    public function vacancyDetails(Request $request, int $id)
    {
        $actor = $this->recruiter($request);
        $vacancy = $this->vacancy($actor, $id);
        $vacancy->requirements = json_decode($vacancy->requirements, true);
        return response()->json($vacancy);
    }

    public function versions(Request $request, int $id)
    {
        $actor = $this->recruiter($request);
        $this->vacancy($actor, $id);
        return response()->json(DB::table('demo_vacancy_versions')->where('vacancy_id', $id)->orderByDesc('version')->get()
            ->map(function ($row) {
                return ['version' => $row->version, 'created_at' => $row->created_at,
                    'snapshot' => json_decode($row->snapshot, true)];
            }));
    }

    public function organisationActivity(Request $request)
    {
        $actor = $this->recruiter($request);
        abort_unless($actor->can_manage_organisation, 403);
        return response()->json(DB::table('demo_organisation_audit as a')->join('demo_actors as u', 'u.id', '=', 'a.actor_id')
            ->where('a.organisation_id', $actor->organisation_id)
            ->select('a.previous_name', 'a.new_name', 'a.created_at', 'u.name as actor')->orderByDesc('a.id')->get());
    }

    public function reporting(Request $request)
    {
        $actor = $this->recruiter($request);
        abort_unless($actor->can_review_applications, 403);
        // Ordinary reporting uses the same access boundary as the application inbox.
        $vacancies = DB::table('demo_vacancies')->where('organisation_id', $actor->organisation_id)->select('id', 'title', 'status')->get();
        $rows = $vacancies->map(function ($v) {
            $statuses = DB::table('demo_applications')->where('vacancy_id', $v->id)
                ->whereIn('status', ApplicationAccess::reviewableStates())
                ->selectRaw('status, count(*) as total')->groupBy('status')->pluck('total', 'status');
            $assessments = DB::table('demo_assessments as s')->join('demo_applications as a', 'a.id', '=', 's.application_id')
                ->where('a.vacancy_id', $v->id)->whereIn('a.status', ApplicationAccess::reviewableStates())->count();
            $shortlist = DB::table('demo_shortlists as s')->join('demo_applications as a', function ($join) {
                $join->on('a.vacancy_id', '=', 's.vacancy_id')->on('a.candidate_id', '=', 's.candidate_id');
            })->where('s.vacancy_id', $v->id)->whereNull('s.removed_at')
                ->whereIn('a.status', ApplicationAccess::reviewableStates())->distinct()->count('s.id');
            return ['id' => $v->id, 'title' => $v->title, 'status' => $v->status,
                'applicationStatuses' => $statuses, 'visibleAssessments' => $assessments, 'activeShortlists' => $shortlist];
        });
        return response()->json($rows);
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'title' => 'required|string|max:160', 'description' => 'nullable|string|max:20000',
            'requirements' => 'required|array|max:100', 'requirements.*.id' => 'required|string|max:80|distinct',
            'requirements.*.label' => 'required|string|max:250',
            'requirements.*.category' => ['required', Rule::in(['skills', 'experience', 'education', 'responsibilities', 'additional'])],
            'requirements.*.priority' => ['required', Rule::in(['mandatory', 'preferred', 'optional'])],
            'confirmed' => 'required|boolean',
        ]);
    }

    private function snapshot(int $id, int $version, array $data): void
    {
        DB::table('demo_vacancy_versions')->insert([
            'vacancy_id' => $id, 'version' => $version, 'snapshot' => json_encode($data), 'created_at' => now(),
        ]);
    }

    public function create(Request $request, RecruitmentEvents $events)
    {
        $actor = $this->recruiter($request);
        abort_unless($actor->can_manage_vacancies, 403);
        $data = $this->validated($request);
        return DB::transaction(function () use ($actor, $data, $events) {
            $id = DB::table('demo_vacancies')->insertGetId([
                'organisation_id' => $actor->organisation_id, 'title' => $data['title'],
                'description' => $data['description'] ?? null, 'requirements' => json_encode($data['requirements']),
                'requirements_confirmed' => $data['confirmed'], 'status' => 'draft', 'version' => 1,
            ]);
            $this->snapshot($id, 1, $data);
            $events->record($actor->id, $id, null, 'vacancy_created', null, 'draft');
            return response()->json(['id' => $id, 'message' => 'Vacancy saved as draft.'], 201);
        });
    }

    public function update(Request $request, int $id, RecruitmentEvents $events)
    {
        $actor = $this->recruiter($request);
        abort_unless($actor->can_manage_vacancies, 403);
        $data = $this->validated($request);
        return DB::transaction(function () use ($actor, $id, $data, $events) {
            $vacancy = $this->vacancy($actor, $id, true);
            abort_if(in_array($vacancy->status, ['closed', 'archived'], true), 409, 'Reopen the vacancy before editing.');
            abort_if($vacancy->status === 'published' && (!$data['confirmed'] || empty($data['description'])),
                422, 'Published vacancies require a description and confirmed requirements.');
            if (!DB::table('demo_vacancy_versions')->where('vacancy_id', $id)->where('version', $vacancy->version)->exists()) {
                $this->snapshot($id, $vacancy->version, ['title' => $vacancy->title, 'description' => $vacancy->description,
                    'requirements' => json_decode($vacancy->requirements, true), 'confirmed' => $vacancy->requirements_confirmed]);
            }
            $version = $vacancy->version + 1;
            DB::table('demo_vacancies')->where('id', $id)->update([
                'title' => $data['title'], 'description' => $data['description'] ?? null,
                'requirements' => json_encode($data['requirements']), 'requirements_confirmed' => $data['confirmed'],
                'version' => $version,
            ]);
            $this->snapshot($id, $version, $data);
            $events->record($actor->id, $id, null, 'vacancy_updated', (string) $vacancy->version, (string) $version);
            return response()->json(['message' => 'Vacancy updated.']);
        });
    }

    public function lifecycle(Request $request, int $id, RecruitmentEvents $events)
    {
        $actor = $this->recruiter($request);
        abort_unless($actor->can_manage_vacancies, 403);
        $data = $request->validate(['status' => ['required', Rule::in(['published', 'closed', 'archived'])]]);
        return DB::transaction(function () use ($actor, $id, $data, $events) {
            $vacancy = $this->vacancy($actor, $id, true);
            $allowed = ['draft' => ['published'], 'published' => ['closed'], 'closed' => ['archived']];
            if (in_array($vacancy->status, ['closed', 'archived'], true) && $data['status'] === 'published') {
                abort_unless($actor->can_manage_lifecycle_exceptions, 403);
                $allowed[$vacancy->status] = ['published'];
            }
            abort_unless(in_array($data['status'], $allowed[$vacancy->status] ?? [], true), 409, 'Transition is not permitted.');
            if ($data['status'] === 'published') {
                abort_unless($vacancy->description && $vacancy->requirements_confirmed
                    && count(json_decode($vacancy->requirements, true) ?? []) > 0, 422, 'Reviewed requirements and description are required.');
            }
            $changes = ['status' => $data['status']];
            if ($data['status'] === 'published' && $vacancy->status !== 'draft') $changes['reopened_at'] = now();
            DB::table('demo_vacancies')->where('id', $id)->update($changes);
            $events->record($actor->id, $id, null, 'vacancy_status', $vacancy->status, $data['status']);
            return response()->json(['message' => 'Vacancy status updated.']);
        });
    }

    public function shortlist(Request $request, int $id, RecruitmentEvents $events)
    {
        $actor = $this->recruiter($request);
        abort_unless($actor->can_review_applications, 403);
        $remove = $request->boolean('remove');
        return DB::transaction(function () use ($actor, $id, $remove, $events) {
            $app = DB::table('demo_applications as a')->join('demo_vacancies as v', 'v.id', '=', 'a.vacancy_id')
                ->where('a.id', $id)->where('v.organisation_id', $actor->organisation_id)
                ->select('a.*')->lockForUpdate()->first();
            abort_unless($app && ApplicationAccess::mayReview($actor, (object) [
                'organisation_id' => $actor->organisation_id, 'status' => $app->status,
            ]) && in_array($app->status, ['submitted', 'under_review', 'shortlisted', 'offered'], true), 404);
            $query = DB::table('demo_shortlists')->where('vacancy_id', $app->vacancy_id)
                ->where('candidate_id', $app->candidate_id)->whereNull('removed_at');
            if ($remove) {
                abort_unless($query->exists(), 409, 'No active shortlist entry.');
                $query->update(['removed_at' => now(), 'removed_by' => $actor->id]);
            } else {
                abort_if($query->exists(), 409, 'Already shortlisted.');
                DB::table('demo_shortlists')->insert(['vacancy_id' => $app->vacancy_id, 'candidate_id' => $app->candidate_id,
                    'recruiter_id' => $actor->id, 'created_at' => now()]);
            }
            $events->record($actor->id, $app->vacancy_id, $id, $remove ? 'shortlist_removed' : 'shortlist_added');
            return response()->json(['message' => $remove ? 'Removed from shortlist.' : 'Added to shortlist.']);
        });
    }

    public function notifications(Request $request)
    {
        $actor = DemoActor::current($request);
        $rows = DB::table('demo_notifications as n')->join('demo_events as e', 'e.id', '=', 'n.event_id')
            ->join('demo_vacancies as v', 'v.id', '=', 'e.vacancy_id')->where('n.recipient_id', $actor->id)
            ->select('n.event_id', 'n.read_at', 'e.kind', 'e.new_value', 'e.created_at', 'e.application_id', 'v.title');
        if ($actor->role === 'recruiter') {
            $rows->where('v.organisation_id', $actor->organisation_id)->where(function ($q) use ($actor) {
                $q->whereNull('e.application_id');
                if (!$actor->can_review_applications) return;
                $q->orWhere(function ($notice) {
                    $notice->where('e.kind', 'application_status')->where('e.new_value', 'withdrawn');
                })->orWhereExists(function ($sub) {
                    $sub->selectRaw('1')->from('demo_applications as a')->whereColumn('a.id', 'e.application_id')
                        ->whereIn('a.status', ApplicationAccess::reviewableStates());
                });
            });
        }
        $rows = $rows->orderByDesc('e.id')->get();
        if ($actor->role === 'recruiter') {
            foreach ($rows as $row) {
                if ($row->kind === 'application_status' && $row->new_value === 'withdrawn') $row->application_id = null;
            }
        }
        return response()->json($rows);
    }

    public function readNotification(Request $request, int $id)
    {
        $actor = DemoActor::current($request);
        // Recheck current visibility on every read, including old notifications.
        $visible = $this->notifications($request)->getData(true);
        abort_unless(collect($visible)->contains(fn ($n) => (int) $n['event_id'] === $id), 404);
        $count = DB::table('demo_notifications')->where('event_id', $id)->where('recipient_id', $actor->id)
            ->update(['read_at' => now()]);
        abort_unless($count, 404);
        return response()->json(['message' => 'Notification marked read.']);
    }

    public function history(Request $request, int $id)
    {
        $actor = $this->recruiter($request);
        abort_unless($actor->can_review_applications, 403);
        $app = DB::table('demo_applications as a')->join('demo_vacancies as v', 'v.id', '=', 'a.vacancy_id')
            ->where('a.id', $id)->where('v.organisation_id', $actor->organisation_id)
            ->whereIn('a.status', ApplicationAccess::reviewableStates())->select('a.id')->first();
        abort_unless($app, 404);
        return response()->json(DB::table('demo_events as e')->leftJoin('demo_actors as actor', 'actor.id', '=', 'e.actor_id')
            ->where('e.application_id', $id)->select('e.kind', 'e.previous', 'e.new_value', 'e.reason', 'e.created_at', 'actor.name as actor')
            ->orderByDesc('e.id')->get());
    }

    public function consent(Request $request)
    {
        $actor = DemoActor::current($request);
        abort_unless($actor->role === 'candidate', 403);
        $profile = DB::table('demo_discovery_profiles')->where('candidate_id', $actor->id)->first();
        return response()->json(['optedIn' => (bool) ($profile->opted_in ?? false)]);
    }

    public function updateConsent(Request $request)
    {
        $actor = DemoActor::current($request);
        abort_unless($actor->role === 'candidate', 403);
        $data = $request->validate(['optedIn' => 'required|boolean']);
        return DB::transaction(function () use ($actor, $data) {
            DB::table('demo_actors')->where('id', $actor->id)->lockForUpdate()->first();
            $profile = DB::table('demo_discovery_profiles')->where('candidate_id', $actor->id);
            if ($profile->exists()) {
                $profile->update(['opted_in' => $data['optedIn'], 'updated_at' => now()]);
            } else {
                DB::table('demo_discovery_profiles')->insert(['candidate_id' => $actor->id,
                    'opted_in' => $data['optedIn'], 'skills' => json_encode([]), 'qualifications' => json_encode([]),
                    'project_types' => json_encode([]), 'updated_at' => now()]);
            }
            DB::table('demo_consent_events')->insert(['candidate_id' => $actor->id, 'opted_in' => $data['optedIn'],
                'snapshot' => json_encode(['optedIn' => (bool) $data['optedIn']]), 'created_at' => now()]);
            return response()->json(['message' => 'Discovery preference saved.']);
        });
    }
}
