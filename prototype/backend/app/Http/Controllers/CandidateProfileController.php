<?php

namespace App\Http\Controllers;

use App\Services\CandidateProfileStore;
use App\Services\DemoActor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

// Local prototype only. Private profile data is never included in workspace responses.
final class CandidateProfileController extends Controller
{
    private function store(): CandidateProfileStore
    {
        return new CandidateProfileStore(config('app.candidate_profile_path', storage_path('app/private/candidate-profiles')));
    }

    private function initial(object $actor): array
    {
        return ['revision' => 'initial', 'personal' => ['display_name' => $actor->name],
            'summary' => [], 'experience' => [], 'education' => [], 'skills' => [], 'projects' => []];
    }

    private function actor(Request $request): object
    {
        $actor = DemoActor::current($request);
        abort_unless($actor->role === 'candidate', 403);
        return $actor;
    }

    public function show(Request $request)
    {
        $actor = $this->actor($request);
        $profile = $this->store()->transact((int) $actor->id, $actor->token_hash, fn ($current) => [$current ?? $this->initial($actor), null]);
        return response()->json($profile)->header('Cache-Control', 'no-store');
    }

    public function update(Request $request)
    {
        $actor = $this->actor($request);
        $data = $request->validate([
            'revision' => 'required|string|max:64',
            'section' => ['required', Rule::in(['personal', 'summary', 'experience', 'education', 'skills', 'projects'])],
            'operation' => 'required|in:save,remove',
            'entryId' => 'nullable|string|max:64',
            'value' => 'present|array',
        ]);
        $section = $data['section'];
        $fields = [
            'personal' => ['display_name' => 'nullable|string|max:160', 'first_name' => 'nullable|string|max:100', 'last_name' => 'nullable|string|max:100', 'phone' => 'nullable|string|max:30', 'location' => 'nullable|string|max:255'],
            'summary' => ['headline' => 'nullable|string|max:180', 'description' => 'nullable|string|max:4000'],
            'experience' => ['employer' => 'required|string|max:255', 'title' => 'required|string|max:180', 'employment_type' => 'nullable|string|max:50', 'start_date' => 'nullable|date_format:Y-m-d', 'end_date' => 'nullable|date_format:Y-m-d', 'current' => 'boolean', 'description' => 'nullable|string|max:4000', 'technologies' => 'nullable|string|max:1000'],
            'education' => ['institution' => 'required|string|max:255', 'qualification' => 'required|string|max:255', 'field' => 'nullable|string|max:180', 'start_date' => 'nullable|date_format:Y-m-d', 'end_date' => 'nullable|date_format:Y-m-d', 'current' => 'boolean', 'description' => 'nullable|string|max:2000'],
            'skills' => ['name' => 'required|string|max:180', 'category' => ['nullable', Rule::in(['technical', 'professional'])], 'proficiency' => 'nullable|string|max:50', 'years' => 'nullable|numeric|min:0|max:99'],
            'projects' => ['name' => 'nullable|string|max:255', 'description' => 'nullable|string|max:4000', 'contribution' => 'nullable|string|max:4000', 'technologies' => 'nullable|string|max:1000', 'start_date' => 'nullable|date_format:Y-m-d', 'end_date' => 'nullable|date_format:Y-m-d'],
        ];
        $value = $data['value'];
        $rules = $fields[$section];
        $validated = $data['operation'] === 'remove' ? [] : validator($value, $rules)->validate();
        $validated = array_map(fn ($v) => is_string($v) ? trim($v) : $v, $validated);
        if (($validated['current'] ?? false) && ! empty($validated['end_date'])) {
            throw ValidationException::withMessages(['end_date' => 'Current entries cannot have an end date.']);
        }
        if (! empty($validated['start_date']) && ! empty($validated['end_date']) && $validated['end_date'] < $validated['start_date']) {
            throw ValidationException::withMessages(['end_date' => 'End date must be on or after the start date.']);
        }
        $operation = $data;
        $result = $this->store()->transact((int) $actor->id, $actor->token_hash, function ($current) use ($actor, $data, $section, $validated, $operation) {
            $profile = $current ?? $this->initial($actor);
            abort_unless(hash_equals($profile['revision'], $data['revision']), 409, 'Profile changed elsewhere. Reload before saving.');
            if (in_array($section, ['personal', 'summary'], true)) {
                abort_unless($operation['operation'] === 'save', 422);
                $profile[$section] = $validated;
            } else {
                $entries = $profile[$section];
                $id = $operation['entryId'] ?? null;
                $index = $id === null ? false : array_search($id, array_column($entries, 'id'), true);
                if ($id !== null) abort_if($index === false, 404, 'Profile entry not found.');
                if ($operation['operation'] === 'remove') {
                    abort_if($index === false, 404);
                    array_splice($entries, $index, 1);
                } else {
                    $entry = [...$validated, 'id' => $id ?? (string) Str::uuid(), 'source' => 'candidate_entered'];
                    if ($index === false) { abort_if(count($entries) >= 100, 422, 'Section limit reached.'); $entries[] = $entry; }
                    else $entries[$index] = $entry;
                }
                $profile[$section] = array_values($entries);
            }
            $profile['revision'] = bin2hex(random_bytes(32));
            return [$profile, $profile];
        });
        Log::info('demo.candidate_profile_updated', ['actor_id' => $actor->id, 'section' => $section]);
        return response()->json($result)->header('Cache-Control', 'no-store');
    }
}
