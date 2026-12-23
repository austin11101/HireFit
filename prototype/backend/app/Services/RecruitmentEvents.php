<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;

class RecruitmentEvents
{
    // Called inside the transaction that changes the underlying record.
    public function record(?int $actor, int $vacancy, ?int $application, string $kind,
        ?string $previous = null, ?string $value = null, ?string $reason = null, array $recipients = []): void
    {
        $event = DB::table('demo_events')->insertGetId([
            'actor_id' => $actor, 'vacancy_id' => $vacancy, 'application_id' => $application,
            'kind' => $kind, 'previous' => $previous, 'new_value' => $value,
            'reason' => $reason, 'created_at' => now(),
        ]);
        foreach (array_unique($recipients) as $recipient) {
            DB::table('demo_notifications')->insertOrIgnore([
                'event_id' => $event, 'recipient_id' => $recipient,
            ]);
        }
    }
}
