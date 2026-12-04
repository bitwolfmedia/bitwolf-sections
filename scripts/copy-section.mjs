#!/usr/bin/env node
// Copy a section (and the files it needs) into a client site.
//
//   npm run copy -- IconTiles1202 ../acme-website
//   npm run copy -- IconTiles1202 FaqAccordion ../acme-website
//   npm run copy -- IconTiles1202 ../acme-website --force    (overwrite files that differ)
//
// Files land at the same paths in the target (src/components/stitch/…), which match the
// starter template, so the imports work as they are. Existing files that are identical are
// skipped; ones that differ are left alone unless you pass --force.
import { readFileSync, existsSync, mkdirSync, copyFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const force = args.includes('--force');
const rest = args.filter((a) => a !== '--force');
const target = rest.pop();
const names = rest;

if (!target || !names.length) {
  console.error('Usage: npm run copy -- <SectionName> [more…] <path/to/client-site> [--force]');
  process.exit(1);
}
const dest = resolve(target);
if (!existsSync(join(dest, 'package.json'))) {
  console.error(`${dest} doesn't look like a site (no package.json).`);
  process.exit(1);
}

// Read name + needs from the registry without running TypeScript.
const registry = readFileSync(join(here, 'src/sections.ts'), 'utf8');
function entry(name) {
  const at = registry.search(new RegExp(`name:\\s*['"]${name}['"]`));
  if (at < 0) return null;
  const next = registry.slice(at + 1).search(/\bname:\s*['"]/);
  const block = registry.slice(at, next < 0 ? undefined : at + 1 + next);
  const needs = [...(block.match(/needs:\s*\[([^\]]*)\]/)?.[1] ?? '').matchAll(/['"]([^'"]+)['"]/g)].map((m) => m[1]);
  return { name, needs };
}

const files = new Set();
for (const name of names) {
  const e = entry(name);
  if (!e) {
    console.error(`No section called "${name}" in src/sections.ts.`);
    process.exit(1);
  }
  files.add(`src/components/stitch/${name}.astro`);
  e.needs.forEach((f) => files.add(f));
}

let copied = 0;
for (const rel of files) {
  const from = join(here, rel);
  const to = join(dest, rel);
  if (!existsSync(from)) {
    console.warn(`  missing  ${rel} (listed in needs, not found here)`);
    continue;
  }
  if (existsSync(to)) {
    const same = readFileSync(from).equals(readFileSync(to));
    if (same) { console.log(`  same     ${rel}`); continue; }
    if (!force) { console.log(`  differs  ${rel} (kept the site's copy; --force to overwrite)`); continue; }
  }
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
  console.log(`  copied   ${rel}`);
  copied++;
}
console.log(`\n${copied} file(s) copied to ${dest}`);
