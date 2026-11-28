#!/bin/sh
set -e

LOCK_HASH="$(sha256sum /app/package-lock.json | awk '{print $1}')"
MARKER="/app/node_modules/.dogpedia-lock-hash"

if [ ! -f "$MARKER" ] || [ "$(cat "$MARKER")" != "$LOCK_HASH" ]; then
  echo '[cms-entrypoint] package-lock.json changed; installing dependencies with npm ci.'
  npm ci
  printf '%s' "$LOCK_HASH" > "$MARKER"
else
  echo '[cms-entrypoint] CMS dependencies are up to date.'
fi

exec "$@"
