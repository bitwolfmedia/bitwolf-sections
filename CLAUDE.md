# Bitwolf sections

A library of Code Stitch sections converted to Bitwolf's Astro conventions, plus a gallery
(`npm run dev`, port 4322) that renders them under any client's theme and fonts. Sections get
copied into client sites (which start from `bitwolfmedia/bitwolf-starter-template`) with
`npm run copy`. Nothing here is a dependency of a client site.

## Converting a stitch from `inbox/`

David drops raw Code Stitch exports (HTML + CSS, sometimes LESS) into `inbox/`. When asked to
convert one, produce `src/components/stitch/<Name><number>.astro` and follow these rules.
`IconTiles1202.astro` is the reference conversion.

1. **Props, not copy.** Every piece of text, link, image and list becomes a prop with a typed
   `interface Props`. Repeated items are an array prop. Keep an optional `id` prop. No client
   copy or branding inside the component.
2. **Core Framework + token variables only.** Replace hard-coded colours, sizes, radii and
   shadows with Core Framework names (`--primary`, `--primary-d-2`, `--primary-20`,
   `--text-m`, `--space-l`, `--radius-s`, `--shadow-m`, `--bg-surface`, `--text-title`…) or
   the role tokens in `public/themes/*/theme.css` (`--text-muted`, `--accent`,
   `--radius-card`, `--card-shadow`, `--section-space`, `--wrap`…). If a value can't map,
   make a local custom property at the top of the component's styles.
3. **Fonts.** Any `font-family` becomes `var(--font-heading)` or `var(--font-body)`.
4. **rem fix.** Stitch CSS assumes `html { font-size: 62.5% }`. We don't, so multiply their rem
   values by 0.625, or better, switch them to the nearest `--text-*` / `--space-*`.
5. **Scoped styles.** Plain `<style>` (scoped), not `is:global`. Drop the `#cs-…` ids and
   rename `cs-` classes to short readable ones (no BEM needed; scoping prevents clashes), with
   a plain-English comment before each group of rules. Every section takes a `tone` prop
   (type `Tone` from `src/lib/theme.ts`, applied with `toneClass(tone)`). The full section standard is David's `build-section` skill. Use the site's `.section`, `.wrap`,
   `.eyebrow`, `.btn` and `.btn--*` classes from `src/styles/global.css` instead of the
   stitch's own wrappers and buttons, so buttons match site-wide.
6. **Tones, not dark-mode CSS.** The stitch's dark version becomes `tone="dark"`. Tones live
   in the theme's `theme.css` and reset text, muted text, links, borders, cards and the default
   button, so read `--text-title`, `--text-body`, `--text-muted`, `--accent`, `--border-primary`
   and `--card-bg` instead of fixed colours, and write no per-tone rules in the component.
   Buttons take an optional `style` (`ButtonStyle`) rendered with `btnClass(style)`.
7. **Images** use Astro's `<Image>` with `img()` / `responsive()` from `@lib/images`; the
   gallery example uses `placeholder` from `src/assets/img`. Never leave anything on Code
   Stitch's CDN (`csimg.nyc3.cdn.digitaloceanspaces.com`).
8. **Icons** are inline SVG paths added to `src/components/Icon.astro` (24×24, stroke). Add the
   name to its `IconName` union. Copy the new icon into the starter's `Icon.astro` too, or
   tell David, so the two stay in sync.
9. **No JS frameworks.** Small behaviour goes in a `<script>` in the component. Respect
   `prefers-reduced-motion` for any animation.
10. **Accessibility.** Real headings in order (sections start at `h2`), `alt` text props,
    visible focus, links that cover a card use a `::after` overlay rather than wrapping
    block content in `<a>`.
11. **Register it.** Add an entry to `src/sections.ts`: `name`, `component`, `stitch`,
    `title`, `notes` (when to use it, layout quirks), `tags`, `needs` (every file it imports,
    as repo-relative paths) and one or more `examples` with realistic placeholder props.
12. **Check it.** `npm run build`, then look at it in the gallery under both the Neutral and
    Bitwolf themes, at phone and desktop widths, with no horizontal scroll.
13. Delete the raw file from `inbox/` once it's converted.

## Themes

`public/themes/<id>/` holds `core.css` (Core Framework export, Variables only, root font
size 100%), `theme.css` (same format as the starter's `src/styles/theme.css`: fonts, roles,
section tones and button colours; starts with `@import './core.css';`) and `theme.json` (`{ "label", "heading", "body" }` with Google font
family names). Adding a client theme = copying those two CSS files from the client site and
writing the json.

## Keep in sync with the starter

`src/styles/global.css` (minus its `@import`), `src/components/Icon.astro`, `src/lib/images.ts`
and `src/lib/theme.ts` are copies of the starter's files. If one changes in either repo, update the other.

## Git

Feature branch per change, then merge straight into `main` and push. No PR review needed.
