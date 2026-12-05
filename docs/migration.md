# Backup, restore and future deployment

A source backup contains Git-tracked project files and version history. A database backup contains WordPress content and settings. A Media Library backup contains uploads, including generated sizes. A full migration package combines those items with compatible Core, plugins and deployment configuration. Keep secrets and personal data in protected storage and separate from Git.

From a running local stack, run `scripts/backup-db`. It creates a restricted SQL file in ignored `backups/`. It uses the application's MariaDB credentials through a temporary options file. The transactional snapshot assumes InnoDB. Pause writes during a full migration when coordinating a consistent media copy and database snapshot.

## Test an import in a disposable database

From the repo root, select a dump and keep the container name unique. The disposable container has no host port and no project database mount. The `--rm` container uses an anonymous data volume and is removed when stopped.

```bash
dump=backups/wordpress-REPLACE.sql
test -s "$dump" || exit 1
image=$(docker compose config --images | awk '/^mariadb:/ {print; exit}')
test -n "$image" || exit 1
restore_id=$(docker run --detach --rm --network none \
  -e MARIADB_RANDOM_ROOT_PASSWORD=1 -e MARIADB_DATABASE=restore_check \
  -e MARIADB_USER=restore_check -e MARIADB_PASSWORD="$(openssl rand -hex 24)" "$image")
trap 'docker stop "$restore_id" >/dev/null' EXIT
for attempt in {1..60}; do
  docker exec "$restore_id" healthcheck.sh --connect --innodb_initialized && break
  sleep 2
done
docker exec "$restore_id" healthcheck.sh --connect --innodb_initialized || exit 1
docker exec -i "$restore_id" sh -eu -c '
  cnf=$(mktemp)
  trap "rm -f -- \"\$cnf\"" EXIT
  printf "[client]\nuser=%s\npassword=%s\n" "$MARIADB_USER" "$MARIADB_PASSWORD" > "$cnf"
  mariadb --defaults-extra-file="$cnf" "$MARIADB_DATABASE"
  mariadb --defaults-extra-file="$cnf" "$MARIADB_DATABASE" -e "SHOW TABLES"
' < "$dump"
docker stop "$restore_id"
trap - EXIT
```

Compare table counts and inspect representative content in a staging copy. Restore into a new isolated database first. Replacing an existing database requires explicit approval. Review charset/collation and SQL mode on the destination before migrating. Use `wp search-replace OLD_URL NEW_URL --all-tables-with-prefix --skip-columns=guid --dry-run` in the imported staging instance to preview serialized URL changes. Review the changes before a real replacement.

## Theme package and transport

Run `scripts/package-theme` to create `backups/tns-theme.zip` and print its size. Inspect its contents with `python3 -m zipfile -l backups/tns-theme.zip`. The package contains runtime theme files and ACF JSON definitions. Transfer using SFTP or the host file manager when available. Use FTP only when the provider's secure options are unavailable and the transfer is explicitly approved. Use hosting database tools, WP-CLI if available, or a compatibility-tested migration plugin. Check effective upload limit and free space first.

## Future deployment checklist

1. Confirm host versions, extensions, available disk space, support for PHP switching and access to an isolated staging environment.
2. Verify complete site, database and Media Library backups and rehearse restore.
3. Test the selected Core version, theme and all plugins in staging under PHP 8.3 and MariaDB 10.11. Check ACF form saves against the 1000-field limit.
4. Plan maintenance and rollback with the hosting provider. Record original PHP settings and the previous deployable files and data snapshot.
5. Switch PHP, import to the planned database, upload media, install the reviewed theme, and replace URLs with serialized-data support.
6. Verify Apache permalinks, media, admin, Contact Form 7, production SMTP, redirects, HTTPS certificates, mixed content, canonical and indexability.
7. Roll back the files, database and media to the coordinated snapshot and restore the previous PHP settings if acceptance fails.
