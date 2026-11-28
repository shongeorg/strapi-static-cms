#!/usr/bin/env bash
set -euo pipefail

# Git Bash on Windows otherwise rewrites /uploads to a host path.
export MSYS_NO_PATHCONV=1
export MSYS2_ARG_CONV_EXCL='*'

COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.yml}"
PROJECT_NAME="${PROJECT_NAME:-dogpedia}"

if [[ "$COMPOSE_FILE" == *prod* && "$PROJECT_NAME" == "dogpedia" ]]; then
  PROJECT_NAME="dogpedia-prod"
fi

STAMP="$(date +%Y%m%d-%H%M%S)"
mkdir -p backups

COMPOSE=(docker compose -f "$COMPOSE_FILE" -p "$PROJECT_NAME")

"${COMPOSE[@]}" exec -T db pg_dump -U "${POSTGRES_USER:-dogpedia}" "${POSTGRES_DB:-dogpedia}" > "backups/db-${STAMP}.sql"
docker run --rm -v "${PROJECT_NAME}_cms-uploads:/uploads" busybox tar -czf - -C /uploads . > "backups/uploads-${STAMP}.tar.gz"

echo "Backup written to backups/db-${STAMP}.sql and backups/uploads-${STAMP}.tar.gz"
