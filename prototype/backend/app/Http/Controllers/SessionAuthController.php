<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Services\AccountWorkspacePolicy;
use Illuminate\Auth\Events\Registered;
use Illuminate\Auth\Events\PasswordReset;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password as PasswordRule;

final class SessionAuthController extends Controller
{
    public function mvpAccess()
    {
        if (app(AccountWorkspacePolicy::class)->fixtureEnabled()) {
            return response()->json(['enabled' => true, 'availableRoles' => ['candidate', 'recruiter']])
                ->header('Cache-Control', 'no-store');
        }
        $enabled = app(AccountWorkspacePolicy::class)->permitsDemoIdentity(
            app()->environment(), (bool) config('app.mvp_access_enabled')
        );
        return response()->json(['enabled' => $enabled, 'availableRoles' => []])
            ->header('Cache-Control', 'no-store');
    }

    private function identity(User $user): array
    {
        return ['id' => $user->id, 'name' => $user->name, 'email' => $user->email,
            'profileRevision' => $this->profileRevision($user)]
            + app(AccountWorkspacePolicy::class)->identity($user->hasVerifiedEmail(), $user->id);
    }

    private function profileRevision(User $user): string
    {
        return hash_hmac('sha256', json_encode([$user->id, $user->name, (string) $user->updated_at], JSON_THROW_ON_ERROR), (string) config('app.key'));
    }

    public function csrf()
    {
        return response()->json(['token' => csrf_token()])->header('Cache-Control', 'no-store');
    }

    public function me(Request $request)
    {
        return response()->json(['user' => $this->identity($request->user())])->header('Cache-Control', 'no-store');
    }

    public function workspace(Request $request, string $role)
    {
        $user = $request->user();
        abort_unless(app(AccountWorkspacePolicy::class)->permitsWorkspace($user->hasVerifiedEmail(), $role, $user->id), 403);

        return response()->json(['role' => $role, 'name' => $user->name])
            ->header('Cache-Control', 'no-store');
    }

    public function updateProfile(Request $request)
    {
        abort_unless($request->user()->hasVerifiedEmail(), 403, 'Verify your email before updating your profile.');
        $data = $request->validate(['name' => 'required|string|max:160', 'profileRevision' => 'required|string|size:64']);
        $name = trim($data['name']);
        if ($name === '') throw \Illuminate\Validation\ValidationException::withMessages(['name' => 'Enter your name.']);
        [$user, $changed] = DB::transaction(function () use ($request, $data, $name) {
            $user = User::whereKey($request->user()->id)->lockForUpdate()->firstOrFail();
            abort_unless($user->hasVerifiedEmail(), 403, 'Verify your email before updating your profile.');
            abort_unless(hash_equals($this->profileRevision($user), $data['profileRevision']), 409, 'Your profile changed in another session. Reload before saving.');
            $changed = $user->name !== $name;
            if ($changed) $user->update(['name' => $name]);
            return [$user, $changed];
        });
        if ($changed) Log::info('account.profile_updated', ['user_id' => $user->id, 'fields' => ['name']]);
        return response()->json(['user' => $this->identity($user)])->header('Cache-Control', 'no-store');
    }

    public function register(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:160',
            'email' => 'required|string|email|max:255',
            'password' => ['required', 'confirmed', PasswordRule::defaults()],
            'role' => 'sometimes|string|in:candidate',
        ]);
        $email = Str::lower(trim($data['email']));
        abort_unless(app(AccountWorkspacePolicy::class)->permitsPublicProvisioning($data['role'] ?? 'candidate'), 403);
        // Do not disclose whether an address is already registered.
        if (! User::where('email', $email)->exists()) {
            try {
                $user = User::create(['name' => $data['name'], 'email' => $email, 'password' => Hash::make($data['password'])]);
            } catch (\Illuminate\Database\UniqueConstraintViolationException) {
                return response()->json(['message' => 'If eligible, check your email to verify your account.'], 202)->header('Cache-Control', 'no-store');
            }
            event(new Registered($user));
        }
        return response()->json(['message' => 'If eligible, check your email to verify your account.'], 202)->header('Cache-Control', 'no-store');
    }

    public function login(Request $request)
    {
        if (! app(AccountWorkspacePolicy::class)->permitsLoginAttempt(Auth::check())) {
            return response()->json(['message' => 'Sign out before switching accounts.'], 409)
                ->header('Cache-Control', 'no-store');
        }
        $data = $request->validate(['email' => 'required|string|email|max:255', 'password' => 'required|string']);
        if (! Auth::attempt(['email' => Str::lower(trim($data['email'])), 'password' => $data['password']])) {
            return response()->json(['message' => 'Invalid email or password.'], 401);
        }
        $request->session()->regenerate();
        return response()->json(['user' => $this->identity($request->user())])->header('Cache-Control', 'no-store');
    }

    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return response()->json(['message' => 'Signed out.']);
    }

    public function resend(Request $request)
    {
        if (! $request->user()->hasVerifiedEmail()) $request->user()->sendEmailVerificationNotification();
        return response()->json(['message' => 'Verification requested.']);
    }

    public function forgot(Request $request)
    {
        $data = $request->validate(['email' => 'required|string|email|max:255']);
        Password::sendResetLink(['email' => Str::lower(trim($data['email']))]);
        return response()->json(['message' => 'If the account exists, reset instructions will be sent.']);
    }

    public function reset(Request $request)
    {
        $data = $request->validate(['email' => 'required|string|email|max:255', 'token' => 'required|string',
            'password' => ['required', 'confirmed', PasswordRule::defaults()]]);
        $data['email'] = Str::lower(trim($data['email']));
        $status = Password::reset($data, function (User $user, string $password) {
            $user->forceFill(['password' => Hash::make($password), 'remember_token' => Str::random(60)])->save();
            event(new PasswordReset($user));
        });
        if ($status !== Password::PASSWORD_RESET) return response()->json(['message' => 'Invalid or expired reset link.'], 422);
        return response()->json(['message' => 'Password reset.']);
    }
}
