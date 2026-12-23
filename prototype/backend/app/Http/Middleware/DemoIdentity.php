<?php

namespace App\Http\Middleware;

use Closure;
use App\Services\AccountWorkspacePolicy;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DemoIdentity
{
    public function handle(Request $request, Closure $next)
    {
        $policy = app(AccountWorkspacePolicy::class);
        if ($policy->fixtureEnabled()) {
            $user = $request->user();
            abort_unless($user, 401);
            abort_unless($user->hasVerifiedEmail(), 403);
            $actor = DB::table('mvp_fixture_entitlements as e')
                ->join('demo_actors as a', 'a.id', '=', 'e.actor_id')
                ->where('e.user_id', $user->id)->whereColumn('e.role', 'a.role')
                ->whereIn('a.role', ['candidate', 'recruiter'])->select('a.*')->first();
            abort_unless($actor, 403);
            $request->attributes->set('demo_actor', $actor);

            return $next($request);
        }
        if (! $policy->permitsDemoIdentity(app()->environment(), (bool) config('app.demo_enabled'))) {
            return response()->json(['message' => 'Demo access disabled.'], 503);
        }
        $token = $request->bearerToken();
        $actor = $token ? DB::table('demo_actors')->where('token_hash', hash('sha256', $token))->first() : null;
        if (! $actor) {
            return response()->json(['message' => 'Authentication required.'], 401);
        }
        $request->attributes->set('demo_actor', $actor);

        return $next($request);
    }
}
