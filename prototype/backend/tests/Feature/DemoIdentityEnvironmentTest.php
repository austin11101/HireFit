<?php

namespace Tests\Feature;

use App\Http\Middleware\DemoIdentity;
use Illuminate\Http\Request;
use Tests\TestCase;

class DemoIdentityEnvironmentTest extends TestCase
{
    public function test_demo_identity_is_denied_outside_local_and_testing(): void
    {
        $original = app()->environment();
        $demoEnabled = config('app.demo_enabled');
        config(['app.demo_enabled' => true]);
        try {
            app()->detectEnvironment(fn () => 'production');
            $response = (new DemoIdentity)->handle(
                Request::create('/workspace', 'GET'),
                fn () => throw new \RuntimeException('Protected handler must not run.')
            );
            $this->assertSame(503, $response->getStatusCode());
        } finally {
            app()->detectEnvironment(fn () => $original);
            config(['app.demo_enabled' => $demoEnabled]);
        }
    }
}
