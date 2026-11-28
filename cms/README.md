# Dogpedia CMS

Strapi 5 application. Start it through the repository-root Docker Compose setup (PostgreSQL runs in Docker; SQLite is not used):

```bash
# from the repository root
docker compose up -d --build
docker compose logs -f cms
```

Admin panel: http://localhost:1337/admin. REST API: http://localhost:1337/api.

Useful commands (run from the repository root; dependencies live in a Docker volume):

```bash
docker compose exec -T cms npm run generate:types  # after schema changes
docker compose exec -T cms npm run build           # production admin build
```

Local npm commands are possible only with an explicitly configured environment; the tracked root `.env` is not loaded when running npm directly from `cms/`.

See the root `README.md` and `project.md` for environment variables, production/VPS deployment, backup and restore instructions.
