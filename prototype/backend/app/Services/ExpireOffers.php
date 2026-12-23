<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;

class ExpireOffers
{
    public function run($actor = null): void
    {
        $query = DB::table('demo_applications as a')->join('demo_vacancies as v', 'v.id', '=', 'a.vacancy_id')
            ->where('a.status', 'offered')->whereNotNull('a.offer_deadline')->where('a.offer_deadline', '<=', now());
        if ($actor) {
            $actor->role === 'candidate' ? $query->where('a.candidate_id', $actor->id)
                : $query->where('v.organisation_id', $actor->organisation_id);
        }
        foreach ($query->select('a.id')->pluck('a.id') as $id) {
            DB::transaction(function () use ($id) {
                $app = DB::table('demo_applications')->where('id', $id)->lockForUpdate()->first();
                if (!$app || $app->status !== 'offered' || !$app->offer_deadline || $app->offer_deadline > now()->toDateTimeString()) return;
                DB::table('demo_applications')->where('id', $id)->update(['status' => 'offer_expired', 'updated_at' => now()]);
                app(RecruitmentEvents::class)->record(null, $app->vacancy_id, $id,
                    'offer_expired', 'offered', 'offer_expired', null, [$app->candidate_id]);
            });
        }
    }
}
