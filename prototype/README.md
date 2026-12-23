# HireFit prototype

The public entry and session authentication foundations use Laravel, React and TypeScript. The separate local demonstration connects the public sign-in screen to fictional prototype accounts using synthetic records. Real Laravel accounts do not map to demo actors or organisation permissions. Do not use real candidate data or expose the demo to a network.

## Local mock sign-in

From `prototype/web`, run `npm.cmd run demo` and open the printed loopback URL. If the default port is occupied, set `$env:SCREEN_TEST_PORT = '15183'` before running the command. Select **Sign in** on the public landing page to see all eight accounts. Addresses use the format `alex@hirefit.example.test` and the shared mock password is `HireFitDemo!`.

Sign-in opens the selected account's candidate or recruiter prototype workspace. **Return to account** keeps the same session, and **Sign out** clears it. Sign out before testing a different identity. The screen-test server keeps authentication in the browser tab and serves synthetic API responses without Laravel or PostgreSQL.

## Current boundaries

- The isolated MVP workspace fixture uses its own SQLite file and browser session directory. Run `powershell -File prototype/verification/start-mvp-workspace-fixture.ps1` from the repository root in one shell and `npm.cmd exec -- vite --host 127.0.0.1 --port 15184 --strictPort` from `prototype/web` in another. Open `http://127.0.0.1:15184/login`. The two synthetic credentials are in the ignored local file `prototype/verification/mvp-workspace-local/accounts.json`. The fixture verifies account authentication and workspace access. The workspace screens still await their workflow integrations.

- The backend currently specifies Laravel 12 and PHP ^8.2. Laravel 13 / PHP 8.5 compatibility remains to be verified.
- The backend image starts the HTTP server only. It does not run migrations or seed data on startup. Existing demo workflows require separately authorised schema provisioning and synthetic fixtures.
- Compose requires a unique `HIREFIT_APP_KEY` and supports `HIREFIT_FRONTEND_URL`, `HIREFIT_WEB_PORT` and `HIREFIT_API_PORT`. Set the frontend URL to the browser-visible origin, including its port. Configure `APP_URL`, mail delivery and trusted HTTPS settings for the target environment before verifying email or password recovery. The local compose configuration is not a deployment configuration.
- Do not run Composer's `setup` script, the original test profile, migrations, seeders or `RefreshDatabase` against existing configurations. The test profile uses PostgreSQL 17 and has not been authorised as the PostgreSQL 18 assurance fixture.

For local configuration, generate a fresh key with PowerShell and keep it in the current shell

```powershell
$env:HIREFIT_APP_KEY = 'base64:' + [Convert]::ToBase64String([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
```

The existing Compose database is not an approved verification environment. Obtain separate authorization before provisioning or running database-backed workflows.

## Offline frontend checks

With Node 24 or later and dependencies installed, run from the repository root

```powershell
npm test --prefix prototype/web
npm exec --prefix prototype/web -- tsc --noEmit -p prototype/web/tsconfig.json
```

## Design and sprint evidence

- [Sprint register](HF-INTEGRATION-SPRINT-REGISTER.md)
- [Integration report](HF-SPRINT-INTEGRATION-REPORT.md)
- [Database impact proposal](HF-SPRINT-DATABASE-IMPACT.md)
- [Scoring calculation reference](../docs/MATCH-SCORING-CALIBRATION-AND-VALIDATION.md#2-calculation-reference)

The matching weights remain skills 30%, experience 25%, education 15%, responsibilities 20% and other criteria 10%. Missing evidence does not establish inability. The calculator uses classified evidence and does not establish qualification or make hiring decisions.

The prototype and its proposed persistence design require independent security, QA, technical and operational review. No production release or physical schema approval is implied.
