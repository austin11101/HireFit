<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\SessionAuthController;
use App\Models\User;
use Illuminate\Auth\Events\Verified;

Route::prefix('api/v1/auth')->group(function () {
    Route::get('/mvp-access', [SessionAuthController::class, 'mvpAccess']);
    Route::get('/login', fn () => redirect(config('app.frontend_url').'/login'))->name('login');
    Route::get('/csrf', [SessionAuthController::class, 'csrf']);
    Route::post('/register', [SessionAuthController::class, 'register'])->middleware('throttle:6,1');
    Route::post('/login', [SessionAuthController::class, 'login'])->middleware('throttle:6,1');
    Route::post('/forgot-password', [SessionAuthController::class, 'forgot'])->middleware('throttle:6,1');
    Route::post('/reset-password', [SessionAuthController::class, 'reset'])->middleware('throttle:6,1');
    // Named route used by Laravel's reset notification. The frontend handles this URL.
    Route::get('/reset-password/{token}', fn (\Illuminate\Http\Request $request, string $token) =>
        redirect(config('app.frontend_url').'/reset-password?'.http_build_query([
            'token' => $token, 'email' => $request->query('email'),
        ])))->name('password.reset');
    Route::middleware('auth')->group(function () {
        Route::get('/me', [SessionAuthController::class, 'me']);
        Route::get('/workspace/{role}', [SessionAuthController::class, 'workspace'])
            ->whereIn('role', ['candidate', 'recruiter', 'admin']);
        Route::put('/profile', [SessionAuthController::class, 'updateProfile']);
        Route::post('/logout', [SessionAuthController::class, 'logout']);
        Route::post('/resend-verification', [SessionAuthController::class, 'resend'])->middleware('throttle:6,1');
    });
    // Require the link and the matching signed-in account to prevent account pre-hijacking.
    Route::get('/verify-email/{id}/{hash}', function (\Illuminate\Http\Request $request, string $id, string $hash) {
        abort_unless((string) $request->user()->getAuthIdentifier() === $id, 403);
        $user = User::findOrFail($id);
        abort_unless(hash_equals(sha1($user->getEmailForVerification()), $hash), 403);
        abort_if($user->hasVerifiedEmail(), 403);
        if ($user->markEmailAsVerified()) event(new Verified($user));
        return redirect(config('app.frontend_url').'/login?verified=1');
    })->middleware(['signed', 'auth', 'throttle:6,1'])->name('verification.verify');
});

Route::get('/', function () {
    return response()->json(['service' => 'hirefit-prototype', 'health' => '/api/v1/health']);
});
