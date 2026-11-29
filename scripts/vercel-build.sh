#!/usr/bin/env bash
# Vercel build: apply migrations, optionally import content, then build Next.js.
set -euo pipefail
export NODE_OPTIONS="--no-deprecation ${NODE_OPTIONS:-}"

# Prefer a direct (non-pooled) connection for migrations/seeding when the integration provides one
DB_URL="${DATABASE_URI:-${POSTGRES_URL_NON_POOLING:-${DATABASE_URL_UNPOOLED:-${POSTGRES_URL:-${DATABASE_URL:-}}}}}"
if [ -z "$DB_URL" ]; then
  echo "✖ No database configured. Connect a Postgres database (e.g. Neon) to this Vercel project." >&2
  exit 1
fi

echo "→ Running Payload migrations"
DATABASE_URI="$DB_URL" npx payload migrate

if [ "${SEED_ON_BUILD:-}" = "1" ]; then
  echo "→ Importing content (SEED_ON_BUILD=1) — remove this env var after the first successful deploy"
  DATABASE_URI="$DB_URL" npx payload run scripts/import/seed.ts
fi

if [ "${REPAIR_MEDIA:-}" = "1" ]; then
  echo "→ Re-uploading any media files missing from Vercel Blob (REPAIR_MEDIA=1)"
  DATABASE_URI="$DB_URL" npx payload run scripts/import/repair-media.ts
fi

echo "→ Building Next.js"
npx next build
