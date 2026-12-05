# TNS Website

The repository supports independent development of the static prototype and a classic WordPress theme. English and Thai share a page. The demo content is disposable.

| Service | URL |
| --- | --- |
| Static development or preview | http://localhost:3030 |
| WordPress | http://localhost:8888 |
| WordPress admin | http://localhost:8888/wp-admin/ |
| Mailpit | http://localhost:8025 |

## Requirements and quick start

Use Windows 11, WSL2 Ubuntu, VS Code with the WSL extension, Git, Mise and Docker Desktop. Keep the checkout under the WSL Linux filesystem and open it from Ubuntu with `code .`. For WordPress, start Docker Desktop in Linux container mode and enable the current Ubuntu distro in **Settings → Resources → WSL Integration**. Verify with `docker info` and `docker compose version`.

Static development has no Docker dependency. From the root, run `mise install` and use Mise shell activation or prefix commands with `mise exec --`.

```bash
cd static
npm ci
npx playwright install chromium
npm run dev
```

Chromium also needs Ubuntu runtime libraries. On an approved developer machine, `npx playwright install-deps chromium` installs them. Use `npm run build` then `npm run preview` for a production-build preview. Stop the dev server first to free port 3030.

For WordPress, run `scripts/setup-wordpress` and enter a local admin password. The script creates an ignored `.env` from `.env.example` with random credentials if needed, starts Compose, initializes an empty database and activates `tns-theme`. For an already installed site, use `scripts/wp theme activate tns-theme` when needed. Change ports and other local settings in `.env`. Database credentials in `.env` apply at first database initialization. The database volume persists independently of the containers.

```bash
docker compose ps
scripts/wp core version
scripts/wp theme list
docker compose logs --tail=100 wordpress db mailpit
docker compose stop
docker compose up -d --wait
```

## Resolved versions

Checked on 2026-12-05 (Asia/Bangkok).

| Component | Pin or target | Source |
| --- | --- | --- |
| Node.js / npm | 26.14.0 Active LTS / 11.21.3 | [Node release metadata](https://nodejs.org/dist/index.json) |
| Vite / Eleventy | 8.4.1 / 3.1.8 | [Vite](https://vite.dev/), [Eleventy](https://www.11ty.dev/) |
| Tailwind / Vite integration | 4.3.5 / 4.3.5 | [Tailwind Vite integration](https://tailwindcss.com/docs/installation/using-vite) |
| Prettier / Liquid plugin / ESLint | 3.10.2 / 1.11.8 / 10.16.0 | [npm registry](https://registry.npmjs.org/) |
| Playwright / axe Playwright / Lighthouse | 1.65.2 / 4.14.1 / 13.7.0 | [npm registry](https://registry.npmjs.org/) |
| WordPress / PHP / Apache | 7.1.5 / PHP 8.3.37 / Apache 2.4.71 | [WordPress releases](https://wordpress.org/download/releases/), [WordPress 7.1 compatibility](https://make.wordpress.org/hosting/handbook/compatibility/version/7-1/), [WordPress image](https://hub.docker.com/_/wordpress) |
| MariaDB | 10.11.20 | [MariaDB releases](https://mariadb.org/mariadb/all-releases/), [MariaDB image](https://hub.docker.com/_/mariadb) |
| Mailpit | 1.34.1 | [Mailpit releases](https://github.com/axllent/mailpit/releases) |
| WP-CLI / Composer | 3.0.1 from image pinned by digest / Composer 2.11.3 | [WordPress image](https://hub.docker.com/_/wordpress), [Composer](https://github.com/composer/composer/releases) |
| PHPCS / WPCS / PHPCompatibilityWP | 3.13.6 / 3.4.1 / 2.1.8 | [Packagist](https://packagist.org/) |
| Host tooling | Git 2.53.0, Mise 2026.12.3 (temporary verification), Docker Engine 29.9.3, Compose plugin v5.7.1 using `docker compose` | [Docker Compose](https://docs.docker.com/compose/), [Mise](https://mise.jdx.dev/) |

Direct frontend release versions and Node engine constraints were checked using npm registry metadata. The lockfile records transitive versions and integrity. Official image index digests are in `.env.example`. The [release schedule](https://github.com/nodejs/Release/blob/main/schedule.json) shows Node 26 in Active LTS. See [test status](docs/testing.md) for runtime evidence and pending checks.

## Project layout and workflows

```text
static/        Eleventy source, Vite configuration, npm lockfile and browser tests
wordpress/     Bind-mounted local WordPress and tracked wp-content/themes/tns-theme/
docker/        WordPress Apache/PHP, local Mailpit transport and PHP QA
scripts/       Setup, WP-CLI, backup and packaging
docs/          Architecture, setup, testing, migration, maintenance and hosting
backups/       Local ignored dumps and packages
compose.yaml   WordPress, MariaDB and Mailpit
```

| npm scripts in static/ | Action |
| --- | --- |
| `dev`, `build`, `preview`, `clean` | Develop, build, preview, remove generated files |
| `lint`, `lint:fix`, `format`, `format:check` | ESLint and Prettier |
| `test` | All Playwright checks |
| `test:functional`, `test:responsive`, `test:seo` | Run selected browser checks |
| `test:a11y`, `test:performance` | axe and Lighthouse |
| `test:ui`, `test:report` | Interactive runner and HTML report |

Edit source under `static/src` or the theme. For PHP changes, run `scripts/php-qa`. To send a local message, run `scripts/wp eval 'var_export( wp_mail( "qa@example.test", "TNS local mail check", "Mailpit smoke test" ) );'` and check Mailpit for the message. Stop services with `docker compose stop`, then use `docker compose up -d --wait` when returning.

Git tracks source, configuration, theme assets and lockfiles. Core, local config, uploads, downloaded plugins, other themes, generated assets, tests reports, credentials, personal settings and backups are ignored. `AGENTS.md` is locally excluded via `.git/info/exclude`.

- [Architecture and asset conversion](docs/architecture.md)
- [Local environment and troubleshooting](docs/environment.md)
- [Testing procedures and evidence](docs/testing.md)
- [Backup, restore and deployment](docs/migration.md)
- [Maintenance and compatibility](docs/maintenance.md)
- [Production hosting constraints](docs/production-hosting.md)
