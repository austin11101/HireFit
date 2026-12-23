<?php

namespace App\Services;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

final class DemoActor
{
    public static function current(Request $request): object
    {
        $identity = $request->attributes->get('demo_actor');
        abort_unless($identity, 401);
        $actor = DB::table('demo_actors')->where('id', $identity->id)
            ->where('token_hash', $identity->token_hash)->first();
        abort_unless($actor, 401);

        return $actor;
    }
}
