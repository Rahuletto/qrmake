# qrmake — Vercel → Cloudflare Workers migration notes

Repo: `Rahuletto/qrmake` · Worker name: `qrmake` · branch: `feat/cloudflare-workers`

Scope: additive patches only. No Vercel settings, deployments, or projects were changed. No PR merge from this thread. Existing Next.js scripts, source, Python FastAPI entrypoint (`api/index.py`), and config remain intact.

## What was added

- `cloudflare.config.ts` — Worker `qrmake`, entrypoint `vinext/server/fetch-handler`, compatibility date `2026-12-07`, `ASSETS` binding and generated `runWorkerFirst` asset rules.
- `vite.config.mts` — vinext + Cloudflare Vite plugin; overrides only the Python-backend rewrites for the Workers build (`/docs` → `/api/docs`, `/openapi.json` → `/api/openapi.json`). Original `next.config.js` is untouched and `bun run build` (Next.js) still uses it.
- `package.json` — additive `*:vinext` scripts and vinext/Cloudflare dependencies. `react`/`react-dom`/`react-server-dom-webpack` bumped to `^19.3.1`, `qrcode-generator ^2.0.4` added (vinext 1.4.7 peer).
- `tsconfig.json` — added `.cloudflare/types` to `include`, plus `compilerOptions.paths` mapping `cf/config` to `@cloudflare/config/dist/public.d.mts` (legacy `moduleResolution: "node"` cannot follow package exports; same fix as execoder).
- `.gitignore` — generated Cloudflare/vinext output ignores (`/dist/`, `.vinext/`, `.cloudflare/`).

## Known gaps

- The original app rewrites `/api/:path*`, `/docs`, and `/openapi.json` to a Python FastAPI backend (`api/index.py`, uvicorn on `127.0.0.1:8000` in development). Python cannot run on Cloudflare Workers, and there are no additive TypeScript API routes for FastAPI under `pages/api/`. On the deployed Worker, `GET /api/docs` returned HTTP 404 (2026-12-07). Documented rather than rewritten: original source and Next.js build path are preserved. If the API must run on Workers, the next step is an additive TS port of `api/index.py` or a proxied external FastAPI service.
- `vinext` warns the `webpack` config key in `next.config.js` is ignored on the Workers path (pre-existing, left untouched).
- Next 15.5.29 warns `swcMinify` in `next.config.js` is unrecognized (pre-existing, left untouched).

## Verification

- `bunx tsc --noEmit` exit 0 (`tsc-resume2.log`; first attempt failed only on `cf/config` resolution, fixed by the `paths` entry above).
- Legacy `bun run build` (Next.js 15.5.29) exit 0 — static pages 3/3 (`build-next-resume1.log`).
- `bun run build:vinext` exit 0 — `Build complete.`, route `/`, Worker output name `qrmake` (`build-vinext-resume1.log`).
- Deploy via `bun run deploy:vinext` with refreshed wrangler OAuth token sourced env-only as `CLOUDFLARE_API_TOKEN` (value never printed): exit 0 (`deploy-resume1.log`), Worker `qrmake` version `86acd984-b238-40b8-b506-f894d324321b`, URL https://qrmake.marban.workers.dev. Prior `cf deploy` 401 was the expired OAuth token; `wrangler whoami` refreshed it.
- Verified `GET /` HTTP 200 (twice).
- No secret values, no `NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY`, no `SENTRY_DSN` binding. No Vercel action.
- Full evidence in shared batch file `batch-b-next-simple-migration.md`, section `## qrmake (Batch B child)`. Logs in `/mnt/buoy/marban/.cache/batch-b/qrmake/logs/`.
