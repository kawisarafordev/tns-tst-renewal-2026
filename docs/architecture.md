# Architecture

Eleventy resolves Liquid layouts, page data and components into `static/.generated/`. Vite reads the generated HTML for all four entry points, processes ES modules and CSS with Tailwind v4, and writes `static/dist/` with a Vite manifest. The development command runs Eleventy's file watcher and one Vite dev server at 3030. Static asset URLs in builds follow Vite's relative base. Demo navigation assumes hosting at the origin root. Configure a 404 response at the hosting layer using `404.html`. Set `SITE_ORIGIN` to the canonical HTTPS origin and explicitly set `SITE_INDEXABLE=true` when shipping public content.

| Static source | WordPress destination |
| --- | --- |
| Base Liquid layout | Template hierarchy, header and footer |
| Header / footer | `header.php` / `footer.php` |
| Navigation | Registered primary menu |
| Home / standard pages | `front-page.php` / `page.php` |
| Components | `template-parts/` |
| Data | WordPress content and version-controlled field definitions |
| CSS and JS | Theme assets, enqueued in `inc/assets.php` |
| Images | Theme assets for fixed UI or Media Library for editable content |

The theme currently uses standalone CSS and JS. During conversion, inventory components, port their semantics to PHP, and move shared CSS tokens and JS modules to the theme. If using a Tailwind build for the theme, configure a separate Vite build with an explicit Tailwind `@source` pointing to theme PHP templates. Compile after markup is ported and validate the output locally. If enabling hashed files, read entry CSS/JS from Vite's manifest, retain referenced dependencies, and switch manifest and assets together. Review the generated asset changes before packaging. Keep application content types in a project-owned plugin when their lifecycle is independent of presentation.

ACF can use the theme's default `acf-json/` location. Commit field definitions and load or sync them in staging. Use Thai and English markup with appropriate `lang` attributes on the same page. Use a separate commits review for content schema changes.
