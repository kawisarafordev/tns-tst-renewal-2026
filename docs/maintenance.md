# Maintenance

Review security patches for Core, PHP, MariaDB, Apache, Docker base images, and Node dependencies monthly and when vendors publish advisories. Verify official release notes, manifests and plugin releases before changing pinned versions. Rebuild the development stack, run browser and WordPress regression tests, take a verified backup, then repeat in staging. Rollback means restoring the previous code/image pins and a validated database/media snapshot when a schema or content change requires it.

| Component | Local target | Compatibility status |
| --- | --- | --- |
| WordPress | 7.1.5 | Official WordPress 7.1/PHP 8.3 compatibility documented |
| PHP | 8.3.x | Theme target, production patch/extensions pending |
| MariaDB | 10.11.20 | Production has 10.11.9. SQL mode and collation pending |
| Apache | 2.4 target | Hosting version/modules pending |
| TNS theme | 0.1.0 | Production staging verification pending |
| ACF | Future selection | Pending version selection and test on chosen WordPress/PHP combination |
| Contact Form 7 | Future selection | Pending version selection and Mailpit form test |
| SMTP, SEO, backups, media optimization | Future selection | Pending versions and plugin compatibility checks |

Plan the next runtime upgrade with the host before PHP 8.3 security support ends on 2027-12-31 and MariaDB 10.11 community maintenance ends on 2028-02-16. Base upgrade decisions on available host versions, PHP extensions, WordPress/plug-in support and successful regression and restore tests. Major/minor upgrades require an explicit human decision. [PHP lifecycle](https://www.php.net/supported-versions.php) · [MariaDB lifecycle](https://mariadb.org/about/)
