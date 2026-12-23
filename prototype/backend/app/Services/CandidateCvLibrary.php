<?php

namespace App\Services;

use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;

// Prototype metadata for existing synthetic CVs and quarantined uploads.
// The encrypted store is separate from immutable demo CV evidence records.
final class CandidateCvLibrary
{
    public function transact(object $actor, callable $operation): mixed
    {
        $store = new CandidateProfileStore(config('app.candidate_cv_library_path', storage_path('app/private/candidate-cv-library')));
        return $store->transact((int) $actor->id, $actor->token_hash, function ($state) use ($operation) {
            $state ??= ['revision' => 'initial', 'current' => null, 'labels' => [], 'uploads' => []];
            return $operation($state);
        });
    }

    public function change(array $state): array
    {
        $state['revision'] = (string) Str::uuid();
        return $state;
    }

    public function currentVersion(object $actor): ?int
    {
        return $this->transact($actor, function ($state) use ($actor) {
            if (! is_string($state['current']) || ! preg_match('/^demo-(\d+)$/', $state['current'], $match)) return [null, null];
            $id = DB::table('demo_cv_versions')->where('id', (int) $match[1])
                ->where('candidate_id', $actor->id)->where('validated', true)->value('id');
            return [$id === null ? null : (int) $id, null];
        });
    }
}
