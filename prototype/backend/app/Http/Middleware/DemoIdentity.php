<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DemoIdentity
{
    public function handle(Request $request, Closure $next)
    {
        if (! config('app.demo_enabled')) {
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
