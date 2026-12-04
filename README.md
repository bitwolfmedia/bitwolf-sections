# Bitwolf sections

Code Stitch sections David likes, converted to the starter template's conventions (props,
Core Framework variables, scoped styles), with a gallery to preview them in any client's
branding before copying them into a site.

```bash
npm install
npm run dev        # gallery at http://localhost:4322
```

## The gallery

- **Theme**: switches every section to a saved client theme (`public/themes/<id>/`).
- **Drop a file**: drag a `core.css` or `tokens.css` onto the page to see the sections in
  that branding right away. A dropped file layers over the current theme and is remembered
  until you pick a theme again.
- **Headings / Body**: type any Google Fonts family (or pick from the list). It loads live.
  **Save pair** keeps the combination in the *Saved pairs* list (stored in this browser).
- **Use these**: prints the `npm run font -- "…"` commands and the `--font-heading` /
  `--font-body` lines to paste into the client site's `tokens.css`.
- Click a section's `npm run copy …` line to copy the command.

## Copy a section into a client site

```bash
npm run copy -- IconTiles1202 ../acme-website
npm run copy -- IconTiles1202 Hero1866 ../acme-website --force
```

Copies the component plus everything listed in its `needs` (like `Icon.astro`) to the same
paths in the site. Identical files are skipped. Files that differ in the site are kept unless
you pass `--force`; if `Icon.astro` differs, add the icons the section uses to the site's
copy by hand.

Then use it on a page:

```astro
---
import IconTiles1202 from '@components/stitch/IconTiles1202.astro';
---
<IconTiles1202 title="What we do" items={[{ icon: 'briefcase', title: '…', text: '…' }]} />
```

## Add a stitch

Paste the raw export into `inbox/` and ask Claude to convert it. The rules it follows are in
`CLAUDE.md`. Each converted section goes in `src/components/stitch/` and gets an entry in
`src/sections.ts` with example props for the gallery.

## Add a client theme

Make `public/themes/<client>/` with the site's `core.css` and `tokens.css`, plus:

```json
{ "label": "Acme Plumbing", "heading": "Outfit", "body": "Lato" }
```
