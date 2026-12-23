<?php

namespace App\Http\Controllers;

use App\Services\DemoActor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

/** Demo-only candidate access. No recruiter discovery or application is created. */
final class CandidateOpportunityController extends Controller
{
    public function index(Request $request)
    {
        $actor = DemoActor::current($request);
        abort_unless($actor->role === 'candidate', 403);
        $data = $request->validate(['q' => 'nullable|string|max:160', 'category' => 'nullable|in:skills,experience,education,responsibilities,additional',
            'page' => 'nullable|integer|min:1|max:1000000']);
        $query = DB::table('demo_vacancies as v')->join('demo_organisations as o', 'o.id', '=', 'v.organisation_id')
            ->where('v.status', 'published');
        $term = mb_strtolower(trim($data['q'] ?? ''));
        if ($term !== '') {
            $pattern = '%'.str_replace(['!', '%', '_'], ['!!', '!%', '!_'], $term).'%';
            $query->where(function ($q) use ($pattern) {
                $q->whereRaw("LOWER(v.title) LIKE ? ESCAPE '!'", [$pattern])
                    ->orWhereRaw("LOWER(COALESCE(v.description, '')) LIKE ? ESCAPE '!'", [$pattern]);
            });
        }
        if (! empty($data['category'])) {
            $query->where('v.requirements_confirmed', true)
                ->whereJsonContains('v.requirements', [['category' => $data['category']]]);
        }
        $page = (int) ($data['page'] ?? 1);
        $size = 20;
        $rows = $query->select('v.id', 'v.title', 'o.name as organisation')->orderBy('v.title')->orderBy('v.id')
            ->offset(($page - 1) * $size)->limit($size + 1)->get();
        return response()->json(['items' => $rows->take($size)
            ->map(fn ($row) => ['id' => $row->id, 'title' => $row->title, 'organisation' => $row->organisation])->values(),
            'page' => $page, 'hasMore' => $rows->count() > $size]);
    }

    public function show(Request $request, int $id)
    {
        $actor = DemoActor::current($request);
        abort_unless($actor->role === 'candidate', 403);
        $vacancy = DB::table('demo_vacancies')->where('id', $id)->where('status', 'published')->first();
        abort_unless($vacancy, 404);
        $organisation = DB::table('demo_organisations')->where('id', $vacancy->organisation_id)->value('name');
        return response()->json([
            'id' => $vacancy->id, 'title' => $vacancy->title, 'description' => $vacancy->description, 'organisation' => $organisation,
            // No trusted candidate-to-JD ownership/grant store exists in this prototype.
            'version' => $vacancy->version, 'assessmentAvailable' => false,
            'requirements' => $vacancy->requirements_confirmed ? array_map(fn ($r) => [
                'label' => $r['label'], 'category' => $r['category'], 'priority' => $r['priority'],
            ], json_decode($vacancy->requirements, true) ?? []) : [],
        ]);
    }

    public function preview(Request $request, int $id)
    {
        $actor = DemoActor::current($request);
        abort_unless($actor->role === 'candidate', 403);
        // Fail closed until a trusted ownership or explicit shared-JD grant source exists.
        abort(403, 'An owned or explicitly authorised job description is required.');
    }
}
