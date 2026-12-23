<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

// Local synthetic prototype only. A dedicated encrypted store serializes writes.
final class RecruitmentInbox
{
    private function transact(callable $operation): mixed
    {
        $key = (string) config('app.key');
        abort_if($key === '', 503, 'Private inbox storage is unavailable.');
        $store = new CandidateProfileStore(config('app.messaging_path', storage_path('app/private/recruitment-inbox')));
        return $store->transact(1, hash_hmac('sha256', 'hirefit-recruitment-inbox-v1', $key), function ($state) use ($operation) {
            return $operation($state ?? ['conversations' => [], 'requests' => []]);
        });
    }

    private function context(int $id): ?object
    {
        return DB::table('demo_applications as a')
            ->join('demo_vacancies as v', 'v.id', '=', 'a.vacancy_id')
            ->join('demo_organisations as o', 'o.id', '=', 'v.organisation_id')
            ->join('demo_actors as c', 'c.id', '=', 'a.candidate_id')
            ->where('a.id', $id)->select('a.id', 'a.candidate_id', 'a.status', 'v.status as vacancy_status',
                'v.organisation_id', 'v.title', 'o.name as organisation', 'c.name as candidate', 'c.role as candidate_role')->first();
    }

    private function allowed(object $actor, ?object $app): bool
    {
        if (! $app || $app->candidate_role !== 'candidate' || $app->vacancy_status !== 'published'
            || ! in_array($app->status, ['submitted', 'under_review', 'shortlisted', 'offered'], true)) return false;
        if ($actor->role === 'candidate') return (int) $actor->id === (int) $app->candidate_id;
        return $actor->role === 'recruiter' && (bool) $actor->can_review_applications
            && $actor->organisation_id !== null && (int) $actor->organisation_id === (int) $app->organisation_id;
    }

    private function authorize(object $actor, array $thread): object
    {
        $app = $this->context($thread['applicationId']);
        abort_unless($this->allowed($actor, $app)
            && (int) $app->candidate_id === $thread['candidateId']
            && (int) $app->organisation_id === $thread['organisationId']
            && ($actor->role === 'candidate' || (int) $actor->id === $thread['recruiterId']), 404);
        // A recruiter must still have permission for this thread, including when a candidate replies.
        $recruiter = DB::table('demo_actors')->where('id', $thread['recruiterId'])->first();
        abort_unless($recruiter && $recruiter->role === 'recruiter' && $this->allowed($recruiter, $app), 404);
        return $app;
    }

    private function summary(array $thread, object $actor, object $app): array
    {
        $messages = $thread['messages'];
        $last = $messages ? $messages[array_key_last($messages)] : null;
        $unread = count(array_filter($messages, fn ($m) => $m['senderId'] !== (int) $actor->id
            && ! isset($thread['read'][$actor->id][$m['id']])));
        return ['id' => $thread['id'], 'applicationId' => (int) $app->id, 'organisation' => $app->organisation,
            'candidate' => $app->candidate, 'vacancy' => $app->title, 'lastMessage' => $last['body'] ?? '',
            'lastAt' => $last['createdAt'] ?? null, 'unread' => $unread];
    }

    private function detail(array $thread, object $actor, object $app, ?string $before = null): array
    {
        $all = $thread['messages'];
        if ($before !== null) {
            $index = array_search($before, array_column($all, 'id'), true);
            abort_if($index === false, 404);
            $all = array_slice($all, 0, $index);
        }
        $messages = array_slice($all, -100);
        return ['conversation' => $this->summary($thread, $actor, $app),
            'messages' => array_map(fn ($m) => ['id' => $m['id'], 'senderRole' => $m['senderRole'],
                'body' => $m['body'], 'createdAt' => $m['createdAt']], $messages),
            'hasMore' => count($all) > 100];
    }

    public function index(object $actor): array
    {
        return $this->transact(function ($state) use ($actor) {
            $rows = [];
            foreach ($state['conversations'] as $thread) {
                if ($actor->role === 'candidate' && (int) $actor->id !== $thread['candidateId']) continue;
                if ($actor->role === 'recruiter' && (int) $actor->id !== $thread['recruiterId']) continue;
                if (! in_array($actor->role, ['candidate', 'recruiter'], true)) continue;
                $app = $this->context($thread['applicationId']);
                $recruiter = DB::table('demo_actors')->where('id', $thread['recruiterId'])->first();
                if (! $this->allowed($actor, $app) || ! $recruiter || ! $this->allowed($recruiter, $app)
                    || (int) $app->candidate_id !== $thread['candidateId']
                    || (int) $app->organisation_id !== $thread['organisationId']) continue;
                $rows[] = $this->summary($thread, $actor, $app);
            }
            usort($rows, fn ($a, $b) => strcmp($b['lastAt'] ?? '', $a['lastAt'] ?? ''));
            return [['conversations' => $rows], null];
        });
    }

    public function show(object $actor, string $id, bool $mark = false, ?string $cursor = null): array
    {
        return $this->transact(function ($state) use ($actor, $id, $mark, $cursor) {
            $thread = $state['conversations'][$id] ?? null;
            abort_unless($thread, 404);
            $app = $this->authorize($actor, $thread);
            if ($mark) {
                $index = array_search($cursor, array_column($thread['messages'], 'id'), true);
                abort_if($index === false, 404);
                foreach (array_slice($thread['messages'], 0, $index + 1) as $m) {
                    if ($m['senderId'] !== (int) $actor->id) $thread['read'][$actor->id][$m['id']] = true;
                }
                $state['conversations'][$id] = $thread;
            }
            return [$this->detail($thread, $actor, $app, $mark ? null : $cursor), $mark ? $state : null];
        });
    }

    public function notifications(object $actor): array
    {
        return $this->transact(function ($state) use ($actor) {
            $rows = [];
            foreach ($state['conversations'] as $thread) {
                $app = $this->context($thread['applicationId']);
                $recruiter = DB::table('demo_actors')->where('id', $thread['recruiterId'])->first();
                if (! $this->allowed($actor, $app) || ! $recruiter || ! $this->allowed($recruiter, $app)
                    || (int) $app->candidate_id !== $thread['candidateId']
                    || (int) $app->organisation_id !== $thread['organisationId']
                    || ($actor->role === 'recruiter' && (int) $actor->id !== $thread['recruiterId'])) continue;
                foreach ($thread['messages'] as $m) {
                    if ($m['senderId'] === (int) $actor->id) continue;
                    $rows[] = ['id' => $m['id'], 'conversationId' => $thread['id'], 'createdAt' => $m['createdAt'],
                        'unread' => ! isset($thread['read'][$actor->id][$m['id']])];
                }
            }
            usort($rows, fn ($a, $b) => strcmp($b['createdAt'], $a['createdAt']));
            return [['notifications' => $rows], null];
        });
    }

    public function send(object $actor, ?string $id, ?int $applicationId, string $body, string $requestId): array
    {
        return $this->transact(function ($state) use ($actor, $id, $applicationId, $body, $requestId) {
            if ($id === null) {
                abort_unless($actor->role === 'recruiter', 403);
                $app = $this->context($applicationId ?? 0);
                abort_unless($this->allowed($actor, $app), 404);
                foreach ($state['conversations'] as $existing) {
                    if ($existing['applicationId'] === $applicationId && $existing['recruiterId'] === (int) $actor->id) {
                        $id = $existing['id']; break;
                    }
                }
                if ($id === null) {
                    $id = (string) Str::uuid();
                    $state['conversations'][$id] = ['id' => $id, 'applicationId' => $applicationId,
                        'candidateId' => (int) $app->candidate_id, 'organisationId' => (int) $app->organisation_id,
                        'recruiterId' => (int) $actor->id, 'messages' => [], 'read' => []];
                }
            }
            $thread = $state['conversations'][$id] ?? null;
            abort_unless($thread, 404);
            $app = $this->authorize($actor, $thread);
            $requestKey = $actor->id.':'.$requestId;
            $fingerprint = hash('sha256', json_encode([$id, $body], JSON_THROW_ON_ERROR));
            if (isset($state['requests'][$requestKey])) {
                abort_unless(hash_equals($state['requests'][$requestKey], $fingerprint), 409, 'Request ID already used.');
                return [$this->detail($thread, $actor, $app), null];
            }
            $thread['messages'][] = ['id' => (string) Str::uuid(), 'senderId' => (int) $actor->id,
                'senderRole' => $actor->role, 'body' => $body, 'createdAt' => now()->toIso8601String()];
            $state['requests'][$requestKey] = $fingerprint;
            $state['conversations'][$id] = $thread;
            return [$this->detail($thread, $actor, $app), $state];
        });
    }
}
