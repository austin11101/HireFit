# HF-MVP-020 runtime verification

## Current sprint evidence

### Independent portable build check

On Windows, `npm run build:portable` passed including TypeScript. The resulting
`dist/index.html` references `/app.js` and `/app.css`, both present at 240058
and 12933 bytes respectively. `npm test` passed 23/23 again. Static inspection
confirmed production defines disable demo entry. These checks establish bundle
generation only, with no browser or backend persistence proof.

The Dockerfile still invokes the standard Vite build, and the portable script
hardcodes demo disabled independently of Docker's demo build argument. Therefore
the portable Windows build does not verify the Compose image or local demo UI.

- Added `npm run build:portable` in `prototype/web`. The pinned esbuild dependency produces production ESM, CSS and HTML in `dist/`, with demo access disabled. The command and TypeScript check passed. The standard Vite build remains blocked by Windows Application Control.
- Re-ran `npm test` with 23 passing tests.
- PHP 8.5.12 syntax checks passed on application, bootstrap, configuration, routes and tests in a read-only, network-disabled local container.
- PHPUnit Unit passed 35 tests and 109 assertions in the local PHP 8.4 application image with a read-only source mount and no network or database credentials. No migrations or database tests ran.
- A static production frontend preview at `http://127.0.0.1:19580` was stopped after browser navigation timed out. The preview had no backend and could not prove persistence or the candidate journey.
- A subsequent loopback preview outside the command sandbox loaded in the browser. Landing, sign-in, registration and return navigation passed. The static preview returned 503 for API requests, displaying the connection warning. No credentials were entered. The preview and tab were closed.

## Observed results

From `prototype/web`, Node v26.13.0 on Windows

- `npm test` passed 23 of 23 tests.
- `npx tsc --noEmit` passed.
- `npm run build` failed when Windows Application Control blocked the Rollup native module (`ERR_DLOPEN_FAILED`).
- An in-memory production-mode esbuild bundle of `src/main.tsx` succeeded with demo flags false. It produced 240058 bytes of JS and 12933 bytes of CSS. No files were written. This verifies an alternative bundle, with Vite production build and deployment still unverified.
- PHP CLI was not found on PATH. No PHP tests, database connections or migrations were run.

## Reproduce the alternative bundle check

From PowerShell in `prototype/web`

```powershell
@'
import {build} from 'esbuild';
const r=await build({entryPoints:['src/main.tsx'],bundle:true,format:'esm',write:false,outdir:'dist',jsx:'automatic',minify:true,define:{'import.meta.env.DEV':'false','import.meta.env.VITE_ENABLE_LOCAL_DEMO':'false','process.env.NODE_ENV':JSON.stringify('production')}});
console.log(r.outputFiles.map(x=>x.path+' '+x.contents.length+' bytes').join('\\n'));
'@ | node --input-type=module
```

## Remaining runtime work

Use an approved Linux CI/build runner or the standard frontend Docker build on an authorised platform to verify the Vite production artifact. The Docker API was unavailable in the previous sprint, so no container run is claimed here. Do not bypass Windows security controls.

The backend Dockerfile declares PHP 8.4 with PostgreSQL support. A PHP-only build/runtime can validate syntax without starting Compose services. Integration and browser persistence testing require separate evidence of an authorised isolated database and approved schema. No real browser journey or PostgreSQL persistence is verified here.
