# Production hosting

Production host reference supplied by the project owner: https://www.tns-tst.co.th/.

| Confirmed | Production | Local |
| --- | --- | --- |
| PHP | 7.4.33 currently, 8.3 available at most | PHP 8.3.x |
| Database | MariaDB 10.11.9 | MariaDB 10.11.20 |
| Web server | Apache/2 | Apache 2.4 target |
| Memory, upload, POST | 256M / 64M / 64M | 256M / 64M / 64M |
| Input variables | 1000 | 1000 |
| Storage | 15 GB total | WSL disk and Docker named volumes |
| TLS | Automated SSL | Loopback HTTP |

The host's WordPress version, PHP 8.3 patch and installed extensions, Apache version/modules, PHP maximum execution and input times, database charset/collation/SQL mode and privileges are pending. SSH, WP-CLI, staging, platform backup/restore and disk usage/free space are also pending. Local charset/collation settings and execution timeout are development assumptions.

Check the PHP extensions listed by WordPress and required by each selected plugin in the actual host runtime. The PHP switch from 7.4 to 8.3 needs a tested staging window and rollback plan for the existing site. Validate MariaDB 10.11 dumps and actual target collation on an isolated database. Account for the working copy, uploads, dump and rollback copy within the available disk space. Multipart upload overhead reduces the effective Admin transfer limit below 64 MB. See [migration](migration.md) for transfer and HTTPS checks.

PHP 8.3 receives security support through 2027-12-31. MariaDB 10.11 community maintenance runs through 2028-02-16. Confirm newer supported hosting options with the provider before those deadlines. [PHP supported versions](https://www.php.net/supported-versions.php) · [MariaDB maintenance policy](https://mariadb.org/about/)
