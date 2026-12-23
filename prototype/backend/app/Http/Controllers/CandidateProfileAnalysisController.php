<?php

namespace App\Http\Controllers;

use App\Services\DemoActor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

// No approved provider is configured. Never transmit profile data.
final class CandidateProfileAnalysisController extends Controller
{
    private function candidate(Request $request): void
    {
        $actor = DemoActor::current($request);
        abort_unless($actor->role === 'candidate', 403);
    }

    public function status(Request $request)
    {
        $this->candidate($request);
        return response()->json([
            'available' => false,
            'lastAnalysisAt' => null,
            'reason' => 'An approved AI analysis service is not configured.',
        ])->header('Cache-Control', 'no-store');
    }

    public function analyse(Request $request)
    {
        $this->candidate($request);
        Log::info('candidate.profile_analysis_unavailable');
        return response()->json([
            'message' => 'Profile analysis is unavailable until an AI service and its privacy controls are approved.',
        ], 503)->header('Cache-Control', 'no-store');
    }
}
