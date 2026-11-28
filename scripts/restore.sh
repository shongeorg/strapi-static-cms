#!/usr/bin/env bash
set -euo pipefail

# Git Bash on Windows otherwise rewrites /uploads to a host path.
export MSYS_NO_PATHCONV=1
export MSYS2_ARG_CONV_EXCL='*'

if [ "$#" -lt 1 ] || [ "$#" -gt 2 ]; then
  echo "Usage: $0 backups/db-YYYYMMDD-HHMMSS.sql [backups/uploads-YYYYMMDD-HHMMSS.tar.gz]" >&2
  exit 1
fi

DUMP="$1"
UPLOADS="${2:-}"

COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.yml}"
PROJECT_NAME="${PROJECT_NAME:-dogpedia}"

if [[ "$COMPOSE_FILE" == *prod* && "$PROJECT_NAME" == "dogpedia" ]]; then
  PROJECT_NAME="dogpedia-prod"
fi

COMPOSE=(docker compose -f "$COMPOSE_FILE" -p "$PROJECT_NAME")

"${COMPOSE[@]}" exec -T db psql -U "${POSTGRES_USER:-dogpedia}" -d "${POSTGRES_DB:-dogpedia}" < "$DUMP"
echo "Database restored from $DUMP."

if [ -n "$UPLOADS" ]; then
  docker run --rm -i -v "${PROJECT_NAME}_cms-uploads:/uploads" busybox tar -xzf - -C /uploads < "$UPLOADS"
  echo "Uploads restored from $UPLOADS."
else
  echo "To restore uploads too, pass the matching tar.gz as the second argument."
fi
