# Dogpedia

Docker-first monorepo: Astro frontend + Strapi 5 CMS + PostgreSQL, with Nginx for VPS production. The CMS is independent of the frontend; no Vercel deployment is used.

## Structure

```
.
├── frontend/                 Astro static site (EN/UK)
├── cms/                      Strapi 5 application
├── docker/nginx/             Production reverse-proxy config
├── docker-compose.yml        Development: db + cms
├── docker-compose.prod.yml   Production overlay: nginx + production build
├── .env / .env.example       Root environment (tracked; local placeholders)
├── scripts/                  Backup and restore helpers
└── AGENTS.md                 Repository guidance for coding agents
```

## Quick start (local)

Requirements: Docker Engine + Compose plugin, Node.js 20.19+ (or 22 LTS), npm.

```bash
# 1. Review root .env (local values only) and .env.example.
#    Replace secrets before deploying anywhere.
# 2. Start PostgreSQL and Strapi
docker compose up -d --build

# 3. Create an admin account at http://localhost:1337/admin
#    Then publish content and create a read-only API token in Strapi.
#    Put that token in frontend/.env as STRAPI_API_TOKEN (Astro reads that file).

# 4. Start Astro independently
cd frontend
npm install
npm run dev
```

Open:

- Frontend: http://localhost:4321/en/ and http://localhost:4321/uk/
- Strapi admin: http://localhost:1337/admin
- Strapi REST: http://localhost:1337/api/dog-breeds

On startup Strapi adds the `uk` locale and grants the Public role read-only (`find`/`findOne`) access to the content types Astro consumes. Publish entries in the admin panel to replace the local fixtures. If Strapi is unreachable, Astro builds and previews from `frontend/src/data/fixtures.ts` and logs a warning.

## Common commands

```bash
docker compose ps
docker compose logs -f cms
docker compose restart cms
docker compose down          # safe stop; volumes are preserved
# Never use `docker compose down -v` for a normal stop.
```

Frontend verification:

```bash
cd frontend
npm run build     # static output + sitemap (frontend/dist)
npm run preview
```

Strapi types after schema changes (run inside the container; dependencies live in a Docker volume):

```bash
docker compose exec -T cms npm run generate:types
```

## Production / VPS

1. Copy the repository to `/opt/dogpedia` on a Linux VPS with Docker and Compose installed.
2. Create a **separate** production `.env` with strong, unique secrets and real hostnames (`PUBLIC_SITE_URL`, `STRAPI_URL`). Do not reuse the committed local values. For Astro builds, set `PUBLIC_SITE_URL`, `STRAPI_URL` and `STRAPI_API_TOKEN` in `frontend/.env` or export them in the build environment; the root `.env` is not read by Astro.
3. Nginx proxies HTTP immediately. Before enabling public access, put certificates in `docker/certs/` (`fullchain.pem`, `privkey.pem`), enable the TLS server block in `docker/nginx/conf.d/default.conf`, and change the HTTP location to redirect to HTTPS.
4. Start:

```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build
```

PostgreSQL publishes no host port in production. CMS media live in the `cms-uploads` volume; database data in `db-data`. No development bind mounts are used.

Updating: `git pull`, then rerun the production command. Never remove volumes during an update.

## Backup and restore

```bash
./scripts/backup.sh                       # backups/db-<stamp>.sql + uploads archive
./scripts/restore.sh backups/db-<stamp>.sql [backups/uploads-<stamp>.tar.gz]

# Production stack:
COMPOSE_FILE=docker-compose.prod.yml ./scripts/backup.sh
COMPOSE_FILE=docker-compose.prod.yml ./scripts/restore.sh backups/db-<stamp>.sql backups/uploads-<stamp>.tar.gz
```

The scripts derive the Compose project name from `COMPOSE_FILE` (`dogpedia` or `dogpedia-prod`); override it with `PROJECT_NAME` if needed. Store backups outside the VPS. Keep a copy of the production `.env` and CMS configuration in a secure location.

## Content model

Strapi collections: dog categories, dog breeds, dog attributes, articles, article categories, health topics, nutrition guides, training guides, glossary terms, breed comparisons, calculators; single type: site settings. Shared SEO component with meta title/description, OG image, canonical URL and `noIndex`. Content types are locale-enabled and their translatable fields are localized; the `uk` locale is created automatically at startup. Draft/publish is enabled; Strapi 5 uses `?status=draft` for drafts.

Astro routes mirror these collections, including breed filtering, group pages, article/guide details, glossary search, breed comparison, breed picker and three calculators. Private API tokens are server-only (`STRAPI_URL` / `STRAPI_API_TOKEN`); only `PUBLIC_SITE_URL` is public.
