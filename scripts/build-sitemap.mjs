#!/usr/bin/env node
// Writes sitemap.xml from the pages that are actually in the tree, and gives every indexable page the
// two things search engines want from it: a canonical address and an absolute share-image address.
//
// Why this exists: the sitemap used to be a hand-kept list, so new pages (the app pages, the mirrored
// sites) were never in it, and it still named pages that robots.txt blocks.
//
// A page is listed when it is not noindex, not a redirect, and not blocked by robots.txt.
// Idempotent; runs in deploy-pages after the language pages exist and before the offline file list.
//
//   node scripts/build-sitemap.mjs           write sitemap.xml and fix page tags
//   node scripts/build-sitemap.mjs --check   fail if either would change (no writes)
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ORIGIN = 'https://wemiller.com';
const CHECK = process.argv.includes('--check');

// Folders that hold no pages of their own, or whose pages are not for search.
const SKIP_DIRS = new Set(['.git', '.github', 'node_modules', 'assets', 'i18n', 'og', 'photos', 'scripts', 'dotfiles', 'contingency', 'edit', 'pay', 'content', 'docs', 'shell', 'profiles']);
// Blade builds its own sitemap (nine languages), which robots.txt names.
const SEPARATE = new Set(['tools/blade']);

const robots = existsSync(join(root, 'robots.txt')) ? readFileSync(join(root, 'robots.txt'), 'utf8') : '';
const blocked = [];
{
  let applies = false;
  for (const raw of robots.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, '').trim();
    const m = /^([A-Za-z-]+)\s*:\s*(.*)$/.exec(line);
    if (!m) continue;
    const key = m[1].toLowerCase();
    if (key === 'user-agent') applies = m[2] === '*';
    else if (key === 'disallow' && applies && m[2]) blocked.push(m[2]);
  }
}
const isBlocked = (path) => blocked.some((rule) => path.startsWith(rule));

const pages = [];
const walk = (dir, rel) => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('.') || entry.name.startsWith('_') || SKIP_DIRS.has(entry.name)) continue;
    const next = rel ? `${rel}/${entry.name}` : entry.name;
    if (SEPARATE.has(next)) continue;
    walk(join(dir, entry.name), next);
  }
  if (existsSync(join(dir, 'index.html'))) pages.push(rel);
};
walk(root, '');

const changed = [];
const urls = [];
const urlOf = (rel) => `${ORIGIN}/${rel ? `${rel}/` : ''}`;

for (const rel of pages.sort()) {
  const file = join(root, rel, 'index.html');
  const html = readFileSync(file, 'utf8');
  const meta = (name) => new RegExp(`<meta[^>]+(?:name|property)=["']${name}["'][^>]*>`, 'i');
  if (/<meta[^>]+name=["']robots["'][^>]*noindex/i.test(html)) continue;
  if (/<meta[^>]+http-equiv=["']refresh["']/i.test(html)) continue;
  const url = urlOf(rel);
  let out = html;
  if (!/<link[^>]+rel=["']canonical["']/i.test(out)) {
    const at = out.toLowerCase().indexOf('</head>');
    if (at !== -1) out = `${out.slice(0, at)}<link rel="canonical" href="${url}">\n${out.slice(at)}`;
  }
  // A share image must be an absolute address: scrapers do not resolve it against the page.
  for (const name of ['og:image', 'twitter:image']) {
    out = out.replace(meta(name), (tag) => tag.replace(/(content=["'])([^"']+)/i, (all, head, value) => (/^(https?:)?\/\//i.test(value) || value.startsWith('data:') ? all : `${head}${new URL(value, url).href}`)));
  }
  if (out !== html) {
    changed.push(`${rel || '/'}/index.html`);
    if (!CHECK) writeFileSync(file, out);
  }
  if (!isBlocked(`/${rel ? `${rel}/` : ''}`)) urls.push(url);
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`;
const current = existsSync(join(root, 'sitemap.xml')) ? readFileSync(join(root, 'sitemap.xml'), 'utf8') : '';
if (xml !== current) {
  changed.push('sitemap.xml');
  if (!CHECK) writeFileSync(join(root, 'sitemap.xml'), xml);
}

// robots.txt must name the sitemap crawlers should read first.
const wanted = `Sitemap: ${ORIGIN}/sitemap.xml`;
if (!robots.split(/\r?\n/).some((l) => l.trim() === wanted)) {
  changed.push('robots.txt');
  if (!CHECK) writeFileSync(join(root, 'robots.txt'), `${robots.replace(/\s*$/, '\n')}${wanted}\n`);
}

console.log(`${urls.length} pages in the sitemap; ${changed.length ? `updated ${changed.join(', ')}` : 'nothing to change'}.`);
if (CHECK && changed.length) { console.error(`Stale (run node scripts/build-sitemap.mjs): ${changed.join(', ')}`); process.exit(1); }
