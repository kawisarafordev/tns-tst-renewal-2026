# TNS-TST | Design Specification

- Project: Re-new TNS Technical Service (Thailand) website
- Target: Static Website → WordPress Custom Theme
- Reference: https://www.tns-tst.co.th/
- Audit date: 2026-12-05 (Asia/Bangkok)
- Status: Reference audit + proposed design foundation; not a client-approved redesign or official brand manual.
- Languages: English and Thai (both may appear on the same page).

## 1. Design direction

Preserve the existing corporate identity: navy blue, red accent, clean neutral surfaces and industrial electronics imagery. For the renewal, prioritize legibility, clear hierarchy, responsive layouts, accessible controls and a consistent visual system across the static and WordPress implementations.

**Notation:** Observed = computed CSS / visible design on the existing website. Proposed = recommendation for the new site, subject to design approval. Do not confuse legacy values with approved renewal tokens.

## 2. Existing color palette (observed)

| Token | HEX | RGB | Observed usage |
|---|---|---|---|
| Brand primary | `#002060` | 0, 32, 96 | Section heading text; product card arrow backgrounds |
| Brand navy dark | `#181F60` | 24, 31, 96 | Header contact heading |
| Brand accent red | `#EE1D29` | 238, 29, 41 | Telephone numbers in header |
| Link blue | `#248CC8` | 36, 140, 200 | Product links and general links |
| Nav background | `#343538` | 52, 53, 56 | Main navigation bar |
| Search background | `#303134` | 48, 49, 52 | Navigation search area |
| Dropdown background | `#464646` | 70, 70, 70 | Submenu surface |
| Footer background | `#2F3033` | 47, 48, 51 | Footer and body base |
| Carousel control | `#3A3A3A` | 58, 58, 58 | Next / previous arrow background |
| Text primary | `#333333` | 51, 51, 51 | Default text and header hours |
| Text body | `#666666` | 102, 102, 102 | Content paragraphs and form labels |
| Widget heading | `#444444` | 68, 68, 68 | Main-area widget heading |
| Product update text | `#474747` | 71, 71, 71 | Product update title |
| Text inverse | `#E2E2E2` | 226, 226, 226 | Navigation and footer headings |
| Light gray / border | `#CCCCCC` | 204, 204, 204 | Footer links and text input border |
| Footer body | `#B9B9B9` | 185, 185, 185 | Footer contact information |
| Background | `#FCFCFC` | 252, 252, 252 | Header and main content surface |
| Slider background | `#EEEEEE` | 238, 238, 238 | Slider wrapper |
| White | `#FFFFFF` | 255, 255, 255 | Product card text, form surfaces and button text |
| Form button surface | `#DFDFDF` | 223, 223, 223 | Legacy submit button |
| Form button border | `#C3C3C3` | 195, 195, 195 | Legacy submit button |
| Form button text | `#646464` | 100, 100, 100 | Legacy submit button |

### Gradients (observed)

- Product category overlay: `linear-gradient(to right, #2D3137 0%, rgba(40, 45, 51, 0) 100%)`.
- Product inquiry button: blue gradient from `#298FBA` (bottom) to `#41A9D5` (top), white text.
- Logo imagery includes navy and red; exact original brand-guide values and color profiles have not been verified. The brand tokens above are observed website CSS colors, not sampled logo pixels.

## 3. Typography (observed)

### Font families

- Primary: `"Prompt", sans-serif` — body, content, prominent headings, product labels, footer.
- Secondary: `"Lato"` — navigation and form controls. This is the computed font-family declaration; actual downloaded/rendered Lato font was not independently verified.
- Google Fonts stylesheet declared on homepage: https://fonts.googleapis.com/css?family=Prompt:300,400,700
- Prompt weights 300, 400, 700 are explicitly requested by that stylesheet; computed styles additionally request 500 and 600. The availability of individual font faces for these extra weights is unverified, so load the actual required weights if using them in the new site.
- Icon fonts: Font Awesome and theme/plugin icon glyphs. Do not reuse icon-only text glyphs without accessible labels.

| Element | Font | Size | Weight | Line height | Color |
|---|---|---:|---:|---:|---|
| Body default | Prompt | 13px | 400 | 19.5px | #333333 |
| Content paragraph | Prompt | 14px | 400 | 22.4px | #666666 |
| Company introduction title (paragraph) | Prompt | 13px | 600 | 22.4px | #666666 |
| Section heading, emphasized word | Prompt | 42px | 700 | 22.4px | #002060 |
| Section heading, light word | Prompt | 42px | 300 | 22.4px | #002060 |
| Main widget heading | Prompt | 36px | 500 | 22.4px | #444444 |
| Category card title | Prompt | 16–18px | 700 | 22.4px | #FFFFFF |
| Product listing title | Prompt | 18px | 500 | 22.4px | #248CC8 |
| Product update title | Prompt | 15px | 500 | 22.4px | #474747 |
| Navigation | Lato | 14px | 700 | 14px | #E2E2E2 |
| Header contact label | Prompt | 13px | 700 | 19.5px | #181F60 |
| Header phone | Prompt | 20px | 700 | 26px | #EE1D29 |
| Footer title | Prompt | 36px | 700 | 19.5px | #E2E2E2 |
| Footer text | Prompt | 13px | 400 | 19.5px | #B9B9B9 |
| Footer navigation | Prompt | 13px | 400 | 19.5px | #CCCCCC |
| Form label | Prompt | 14px | 700 | 22.4px | #666666 |
| Form option label | Prompt | 14px | 400 | 22.4px | #666666 |
| Text input | Lato | 14px | 400 | normal | #666666 |
| Textarea | Lato | 14px | 400 | 21px | #666666 |
| Legacy submit button | Lato | 12px | 700 | 12px | #646464 |

Legacy widget headings request 1px letter spacing. Main navigation and product category labels are written in uppercase. Some large headings inherit unusually short line heights; do not copy them into the renewed site, especially with Thai glyphs.

## 4. Layout and component audit (observed)

Measurements are from desktop homepage at a browser-reported viewport of 1363 × 936 CSS pixels. Legacy CSS dimensions can represent content boxes rather than total rendered size.

| Component | Existing style |
|---|---|
| Main container | max-width: 1080px; horizontally centered |
| Header | #FCFCFC; horizontal padding 35px; inner branding group vertical padding 20px |
| Header logo | Left aligned; measured logo link 431 × 105px, max-width 100% |
| Contact block | Right aligned; navy heading, red bold phone, hours below |
| Main navigation | Full-width charcoal bar; sticky-menu class; horizontal text menu + search |
| Menu link | 15px 20px padding; desktop height 44px |
| Dropdown | #464646; inspected submenu link width 200px |
| Main content | #FCFCFC; 35px padding |
| Hero | Full-width image slideshow; displayed industrial imagery with embedded legacy branding; approximately 2:1 in inspected frame |
| Product categories | Eight image links arranged in two rows of four on desktop; white titles, dark gradient overlay and navy arrow |
| Product updates | Four visible product image links with smaller title below; carousel controls |
| Footer | #2F3033; 30px padding; navigation, bilingual address and search/inquiry columns |
| Product inquiry button | Blue gradient; white Prompt 13px; padding 13px 26px; radius 3.25px; subtle shadow |
| Carousel arrows | #3A3A3A; white glyph; radius 2px |
| Text fields | #FFFFFF; border 1px solid #CCCCCC; radius 3px; 3px padding |
| Textarea | Same border & radius; 2px padding |
| Submit button | #DFDFDF surface; 1px #C3C3C3 border; radius 3px; padding 12px 20px |

The existing homepage category grid, product listing and contact page were inspected. Mobile breakpoints, hover/focus/active variants, animation durations and all inner templates were not exhaustively audited.

## 5. Proposed renewal design tokens

These values are suggested starting points, not measured legacy CSS, except where deliberately retaining observed brand/neutral values.

### 5.1 Semantic color tokens

```css
:root {
  --color-primary: #002060;
  --color-primary-dark: #181F60;
  --color-accent: #EE1D29;
  --color-link: #005B92;
  --color-danger: #B91C26;
  --color-text: #333333;
  --color-text-secondary: #666666;
  --color-text-inverse: #FFFFFF;
  --color-bg: #FCFCFC;
  --color-surface: #FFFFFF;
  --color-surface-muted: #F2F4F7;
  --color-border: #CCCCCC;
  --color-border-control: #767676;
  --color-nav: #343538;
  --color-footer: #2F3033;
  --color-footer-text: #CCCCCC;
  --color-focus: #005B92;
}
```

Keep legacy link blue as a visual reference, but use darker link blue for normal-sized text. Use primary navy for default CTA buttons and reserve red for emphasis and clearly labeled error states. Never rely on color alone to indicate a state.

### 5.2 Typography

Use Noto Sans with Noto Sans Thai for bilingual text, including navigation and inputs. The static prototype loads both families from Google Fonts in the 400–700 weight range with `font-display: swap` and system fallbacks. Lato may remain an optional English-only alternative if approved.

| Role | Desktop | Mobile | Weight | Line height |
|---|---:|---:|---:|---:|
| Hero heading / H1 | 48px | 32px | 700 | 1.25 |
| Section heading / H2 | 36px | 28px | 600 | 1.35 |
| Subheading / H3 | 24px | 22px | 600 | 1.4 |
| Card heading / H4 | 20px | 18px | 600 | 1.5 |
| Body | 16px | 16px | 400 | 1.7 |
| Navigation / buttons | 16px | 16px | 500 | 1.5 |
| Caption / metadata | 14px | 14px | 400 | 1.6 |

- Use semantic H1–H6, not styled paragraphs/spans as substitutes for headings.
- Avoid fixed-height text boxes, negative tracking and uppercase transforms for Thai.
- Allow long product names and bilingual sections to wrap naturally.
- Keep an English/Thai text pair together semantically; use appropriate `lang="en"` and `lang="th"` attributes.

### 5.3 Layout, spacing and responsive behavior

| Token / rule | Proposed value |
|---|---|
| Container | 1200px max-width, centered |
| Horizontal gutter | 16px mobile; 24px tablet; 32px desktop |
| Spacing scale | 4, 8, 12, 16, 24, 32, 48, 64, 96px |
| Section spacing | 48px mobile; 80px desktop |
| Card gap | 16px mobile; 24px desktop |
| Radius | 4px small; 8px control/card; 12px large |
| Breakpoints | 640px, 768px, 1024px, 1280px, 1536px (proposed Tailwind-compatible defaults) |
| Product category grid | 1 column narrow mobile; 2 at tablet / wider mobile; 4 at desktop |
| Hero media | Approx. 2:1 desktop; art-directed crop for mobile |
| Transition | 160–240ms, respect reduced motion |

### 5.4 Component rules

- **Header:** use verified original logo asset, preserve its aspect ratio, retain accessible contact links, and implement mobile menu with clear focus and expanded state. Decide sticky behavior during layout review.
- **Hero:** use clean industrial photos showing PCB testing fixtures, assembly jigs, pallets and CNC/machining. New artwork may use navy/blue gradients; keep text as HTML rather than baked into photos. If overlay text is used, verify contrast over the entire text area. Use accurate product imagery; clearly distinguish illustrative renders from actual equipment where necessary.
- **Primary CTA:** navy background, white text, 48px minimum height, 12px 24px padding, 8px radius. Hover uses darker navy and focus has a visible ring with separation.
- **Secondary CTA:** white background, navy text and border, same height and padding.
- **Card:** neutral surface or image overlay; 8px radius, consistent image aspect ratio within each grid, readable title, one clear interactive target. Do not crop key technical product features.
- **Forms:** inherit the base font family; 16px text, minimum 48px input/button height, 12px padding, visible 1px #767676 control border, 8px radius. Labels persist above controls. Validation uses explicit text and accessible associations; set `aria-invalid` when appropriate.
- **Footer:** dark charcoal with light text; stack columns on small screens; maintain bilingual address readability.
- **Iconography:** simple SVG line icons, consistent stroke, 24px typical size; decorative icons are hidden from assistive technology and icon-only buttons have accessible names.

## 6. Accessibility review

Contrast ratios calculated from observed CSS colors (opaque foreground/background pairs); this is a targeted color check, not a full WCAG audit.

| Foreground / background | Ratio | Normal text AA (4.5:1) |
|---|---:|---|
| #002060 / #FCFCFC | 14.88:1 | Pass |
| #666666 / #FCFCFC | 5.60:1 | Pass |
| #248CC8 / #FCFCFC | 3.62:1 | Fail; use darker blue for small links |
| #EE1D29 / #FCFCFC | 4.23:1 | Fail for normal text; passes large-text 3:1 threshold |
| #E2E2E2 / #343538 | 9.47:1 | Pass |
| #CCCCCC / #2F3033 | 8.22:1 | Pass |
| #B9B9B9 / #2F3033 | 6.73:1 | Pass |
| #FFFFFF / #298FBA | 3.66:1 | Fail |
| #FFFFFF / #41A9D5 | 2.67:1 | Fail |
| Proposed #005B92 / #FCFCFC | 7.03:1 | Pass |
| Proposed #FFFFFF / #002060 | 15.27:1 | Pass |
| Proposed #B91C26 / #FCFCFC | 6.28:1 | Pass |

- Use 4.5:1 for normal text, 3:1 for large text and applicable non-text component boundaries.
- Ensure visible keyboard focus and functional mobile menu/slider controls.
- Check zoom to 200%, reflow at 320px, keyboard navigation and both language text lengths.
- Test overlays and focus/hover states independently; color values alone do not establish site compliance.

## 7. Implementation guidance (static → WordPress)

- Keep this file at the project root as a design reference for both implementations.
- Centralize all semantic tokens in a shared CSS source; use Tailwind CSS v4 `@theme inline` where appropriate to expose reusable color/font tokens.
- Avoid duplicating colors, spacing and typography values in individual templates, Liquid components, PHP templates or ACF field renderers.
- Keep the design-system CSS and component behavior independent of legacy WordPress plugins and Vantage theme classes.
- Phase 1 (static): create reusable Header, Hero, ProductCard, Button, FormField, Footer components; implement responsive views and test.
- Phase 2 (WordPress): port semantic HTML and reuse the same token/component assets in the custom theme; editor-managed content must not change layout or token definitions unintentionally.
- Use ACF content fields where needed; restrict design variants to approved options rather than accepting arbitrary colors/font sizes.
- Before development, confirm proposed tokens, typography, logo asset, component designs and mobile layouts with the project owner.
- QA: compare desktop/mobile screenshots, contrast checks, semantic HTML, keyboard focus, Thai and English rendering, and long product labels. Do not claim complete visual parity until tested.

## 8. Reference and verification scope

Primary sources (official current website), inspected through rendered pages and computed CSS:
- Home: https://www.tns-tst.co.th/
- Products: https://www.tns-tst.co.th/our-products/
- Contact: https://www.tns-tst.co.th/contact-us/

Stylesheets observed in the homepage document:
- https://www.tns-tst.co.th/wp-content/themes/vantage/style.css?ver=1.8
- https://www.tns-tst.co.th/css/tns-tst.css
- https://www.tns-tst.co.th/wp-content/uploads/so-css/so-css-vantage.css?ver=1524580027
- https://fonts.googleapis.com/css?family=Prompt:300,400,700

Stylesheet links indicate loaded declarations; stylesheet contents, CSS rule origins, actual font-file availability, mobile layout, all interaction states and other templates are not exhaustively verified. Contrast calculations use the reported colors, not sampled screenshots. Values are not official brand specifications unless independently approved.

