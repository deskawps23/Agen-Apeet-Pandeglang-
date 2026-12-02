#!/usr/bin/env bash
set -euo pipefail

ENV_FILE="${ENV_FILE:-/etc/agen-apeet/backend.env}"
if [ -f "$ENV_FILE" ]; then
  set -a && source "$ENV_FILE" && set +a
fi

BACKUP_DIR="${BACKUP_DIR:-/var/backups/agen-apeet/postgres}"
RETENTION_DAYS="${RETENTION_DAYS:-14}"
DB_NAME="${DB_NAME:-agen_apeet_pandeglang}"

if [ -n "${DATABASE_URL:-}" ]; then
  DUMP_CMD=(pg_dump "$DATABASE_URL" --no-owner --no-privileges --clean --if-exists)
else
  PGHOST="${PGHOST:-127.0.0.1}"
  PGPORT="${PGPORT:-5432}"
  PGUSER="${PGUSER:-postgres}"
  export PGHOST PGPORT PGUSER
  DUMP_CMD=(pg_dump -d "$DB_NAME" --no-owner --no-privileges --clean --if-exists)
fi

mkdir -p "$BACKUP_DIR"
TIMESTAMP="$(TZ='Asia/Jakarta' date '+%Y%m%d_%H%M%S_WIB')"
BACKUP_FILE="$BACKUP_DIR/${DB_NAME}_${TIMESTAMP}.sql.gz"
CHECKSUM_FILE="${BACKUP_FILE}.sha256"

set -o pipefail
"${DUMP_CMD[@]}" | gzip -9 > "$BACKUP_FILE"
sha256sum "$BACKUP_FILE" > "$CHECKSUM_FILE"
find "$BACKUP_DIR" -type f \( -name "${DB_NAME}_*.sql.gz" -o -name "${DB_NAME}_*.sql.gz.sha256" \) -mtime +"$RETENTION_DAYS" -delete
echo "Backup selesai: $BACKUP_FILE"
