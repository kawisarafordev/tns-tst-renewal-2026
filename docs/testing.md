# Testing

Use Node 26.14.0 and `npm ci` in `static/`. Install the Playwright Chromium binary with `npx playwright install chromium`. Run `npm run lint`, `npm run format:check`, `npm run build` and `npm test`. Playwright builds a clean preview and manages its server on 3030. The responsive matrix uses 375, 768, 1024, 1440 and 1920 px. The Lighthouse test enforces a performance score of 85 and attaches HTML to the Playwright report. Use `npm run test:report` to open the report. Automated axe checks complement manual keyboard, zoom and screen-reader testing.

## WordPress verification

```bash
docker compose --env-file .env.example config -q
docker compose ps
docker compose exec -T wordpress php -v
docker compose exec -T wordpress php -m
docker compose exec -T wordpress apache2 -v
docker compose exec -T db mariadb --version
scripts/wp core version
scripts/wp cli version
scripts/wp theme status tns-theme
scripts/php-qa
```

In WP Admin use Tools → Site Health → Info to verify actual Apache PHP version, memory limit, POST, upload, input variables and extensions. Check `wp-admin/`, the front page, the theme's enqueued CSS and JS, a pretty permalink and an image upload. Verify Core, config, the test upload, and theme files from the WSL terminal. Check that the theme is editable as the WSL user. For persistence, use a disposable post and image, record their IDs and hash `wp-config.php`, run `docker compose stop` and `docker compose up -d --wait`, and verify both records, the config hash and theme asset files. Rehearse dump and restore using [migration.md](migration.md).

Send a uniquely titled message via `scripts/wp eval 'var_export( wp_mail( "qa@example.test", "TNS local mail check", "Local message" ) );'`. Open Mailpit and verify the recipient, subject and body. For future Contact Form 7 checks, install the reviewed plugin in an isolated environment, connect a test form to a local-only recipient, submit successful and invalid inputs, and inspect Mailpit. When introducing ACF, test saving forms below and near 1000 submitted variables and verify persisted values for truncation.

## Initial run

- Static dependency install with `npm ci`, formatting, lint and build completed on Node 26.14.0 and npm 11.21.3. Browser smoke testing confirmed live updates for Liquid partials, pages, CSS and JS, and verified that a second dev server fails on the occupied port. A production-mode build with a test HTTPS origin rendered canonical metadata and JSON-LD on the nested route. Playwright passed 15 checks including responsive, axe, and Lighthouse. Chromium dependencies missing from Ubuntu were extracted under `/tmp` for the run.
- Compose syntax validated through the Windows Docker CLI. WordPress, MariaDB and Mailpit image index digests verified.
- The tracked Compose stack needs working Docker Desktop WSL Integration for the `Ubuntu` distro. Docker Engine is available in Windows. A read-only bind test against the Ubuntu checkout returned a missing `ubuntu.sock` from Docker Desktop. WSL bind mount, Core initialization in the checkout and persistence checks remain pending until the integration works.

### Isolated WordPress QA

The pinned images ran on Docker Desktop's Linux Engine through the Windows CLI, using disposable containers and named network aliases, with project files copied into the containers. This independently verified Apache 2.4.71, PHP 8.3.37, WordPress 7.1.5, MariaDB 10.11.20, WP-CLI 3.0.1 and Composer 2.11.3. Core installed, the theme activated, the front page and login responded, a pretty permalink worked, CSS and JS loaded, and WordPress imported a temporary PNG. Mailpit received the test message from `wp_mail()`. Database records, the uploaded file and configuration hash survived container restarts. A MariaDB dump restored the temporary post into a fresh network-isolated MariaDB database.

An Apache PHP request returned `256M / 64M / 64M / 1000` for memory, upload, POST and input variables, with error display off, logging on, E_ALL and a 30-second execution limit. Local extensions observed include curl, DOM, EXIF, fileinfo, GD, Imagick, intl, mbstring, mysqli, OpenSSL, sodium, XML and zip. The temporary probe was removed. Review actual production extensions separately.

PHP syntax passed on PHP 8.3.37, and PHPCS passed WPCS 3.4.1 plus stable PHPCompatibilityWP 2.1.8 with `testVersion=8.3`. The upstream stable compatibility ruleset has limited coverage for newer PHP additions. The actual 8.3 parser and runtime smoke tests provide the additional checks. The theme ZIP contents were inspected and measured at 6,219 bytes.
