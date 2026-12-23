<?php

namespace App\Http\Controllers;

use App\Services\DemoActor;
use App\Services\RecruitmentInbox;
use Illuminate\Http\Request;

final class RecruitmentInboxController extends Controller
{
    private function json(array $data)
    {
        return response()->json($data)->header('Cache-Control', 'no-store');
    }

    public function index(Request $request, RecruitmentInbox $inbox)
    {
        return $this->json($inbox->index(DemoActor::current($request)));
    }

    public function show(Request $request, string $id, RecruitmentInbox $inbox)
    {
        $data = $request->validate(['before' => 'nullable|uuid']);
        return $this->json($inbox->show(DemoActor::current($request), $id, false, $data['before'] ?? null));
    }

    public function read(Request $request, string $id, RecruitmentInbox $inbox)
    {
        $data = $request->validate(['throughId' => 'required|uuid']);
        return $this->json($inbox->show(DemoActor::current($request), $id, true, $data['throughId']));
    }

    public function notifications(Request $request, RecruitmentInbox $inbox)
    {
        return $this->json($inbox->notifications(DemoActor::current($request)));
    }

    private function payload(Request $request): array
    {
        $data = $request->validate(['body' => 'required|string|max:4000', 'requestId' => 'required|uuid']);
        $body = trim($data['body']);
        abort_if($body === '' || preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F]/', $body), 422, 'Enter a valid message.');
        return [$body, $data['requestId']];
    }

    public function initiate(Request $request, int $applicationId, RecruitmentInbox $inbox)
    {
        $actor = DemoActor::current($request);
        abort_unless($actor->role === 'recruiter', 403);
        [$body, $requestId] = $this->payload($request);
        return $this->json($inbox->send($actor, null, $applicationId, $body, $requestId));
    }

    public function send(Request $request, string $id, RecruitmentInbox $inbox)
    {
        $actor = DemoActor::current($request);
        [$body, $requestId] = $this->payload($request);
        return $this->json($inbox->send($actor, $id, null, $body, $requestId));
    }
}
