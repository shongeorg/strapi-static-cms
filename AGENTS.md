# AGENTS.md

## Repository layout (current state)
- This is now a Docker-first monorepo, not a bare Strapi app.
  - `cms/` — Strapi 5 app (package `dogpedia-cms`), source of the CMS.
  - `frontend/` — Astro static site (package `dogpedia-frontend`), all Dogpedia pages.
  - `docker/nginx/` — Nginx config for VPS/production.
  - `docker-compose.yml` (dev: PostgreSQL + Strapi) and `docker-compose.prod.yml` (adds Nginx, production build).
  - `.env` and `.env.example` live at the repository root; both are tracked.
  - `scripts/backup.sh`, `scripts/restore.sh` — pg_dump/uploads backup helpers.
- There is no `project.md` in the current working tree; this file and `README.md` are the current guidance. Verify against files before claiming features are implemented. The user explicitly does **not** want Vercel.

## Runtime and databases
- PostgreSQL is mandatory and runs only in Docker (`dogpedia-db`); SQLite and local PostgreSQL installs are not used.
- `cms/config/database.ts` reads `DATABASE_*` from the root `.env`; `cms/package.json` no longer depends on `better-sqlite3` but does depend on `pg`.
- Strapi 5 CLI does not accept `develop --host`; the Docker CMD is `npm run develop`, and the host comes from `cms/config/server.ts` / `HOST`.
- Dev: `docker compose up -d --build`. Stop with `docker compose down` (never `down -v` as a normal stop). Volumes `db-data` and `cms-uploads` persist. The `cms-node-modules` volume is only a dependency cache; `cms/dev-entrypoint.sh` reinstalls dependencies when `package-lock.json` changes.
- Production: `docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build`. Production image uses a non-root user, built admin panel, no bind mounts, and Nginx on ports 80/443. Nginx proxies HTTP by default; TLS config in `docker/nginx/conf.d/default.conf` is commented until certificates exist.
- Frontend runs independently: `cd frontend && npm install && npm run dev` (port 4321). `npm run build` produces 74 static pages and a sitemap via `@astrojs/sitemap`.

## Environment variables
- Root `.env` is tracked by design. Values are local-development placeholders; production must use separate strong secrets and a private repository.
- `.env.example` is the authoritative variable list. Keep it in sync with `.env` (including `ENCRYPTION_KEY`, `PUBLIC_SITE_URL`, and `STRAPI_API_TOKEN`).
- Never copy `.env` or secrets into a Docker image; `cms/.dockerignore` and root `.dockerignore` exclude them.
- Astro reads `STRAPI_URL` / `STRAPI_API_TOKEN` from `frontend/.env` (server-only). Private tokens must not use `PUBLIC_` prefixes.
- If Strapi is unreachable or returns 5xx, `frontend/src/lib/content.ts` falls back to `frontend/src/data/fixtures.ts`; auth/schema errors are not hidden by fallback.

## Strapi specifics
- Strapi 5 REST responses are flat (`data[].title`, not `data[].attributes.title`).
- Draft/publish is enabled for every content type. Published entries are returned by default; use `?status=draft` for drafts in Strapi 5 (not `?publicationState=preview`).
- `cms/config/api.ts` sets defaultLimit 25 / maxLimit 100; Astro requests up to 100 entries per collection.
- Content schemas are in `cms/src/api/*/content-types/*/schema.json`. Translatable fields use `pluginOptions.i18n.localized`. Do not hand-edit `cms/types/generated/`; run `docker compose exec -T cms npm run generate:types` after schema changes.
- Custom controller/route/service logic belongs in the existing `cms/src/api/*/{controllers,routes,services}/*.ts` factory files, not in schemas.
- i18n is a core Strapi 5 feature: `cms/config/plugins.ts` enables it, the initial locale comes from `STRAPI_PLUGIN_I18N_INIT_LOCALE_CODE`, and the Ukrainian admin UI locale is set in `cms/src/admin/app.ts`. `cms/src/index.ts` creates the `uk` content locale and grants Public `find`/`findOne` access to all Astro-consumed content types at bootstrap. Astro generates `/en/...` and `/uk/...` routes.

## Verification
- No test/lint/typecheck scripts and no CI exist. Do not claim tests pass.
- Verify with `docker compose config`, `docker compose ps/logs`, `npm run build` in `frontend/`, and Chrome DevTools MCP for actual page rendering and interactions.
- There are no commits for the restructure yet; `git status` must be checked before any commit.
