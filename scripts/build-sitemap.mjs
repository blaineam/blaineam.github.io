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
const SKIP_DIRS = new Set(['.git', '.github', 'node_modules', 'assets', 'i18n', 'og', 'photos', 'scripts', 'contingency', 'edit', 'pay', 'content', 'docs', 'shell', 'profiles']);
// (Only the top level: apps/haven/docs/ is a real page.)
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


// Meta descriptions read best at 50-160 characters; longer ones are cut by search engines mid-thought.
const decode = (v) => v.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const encode = (v) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Search results cut a description by width, not by characters, so measure the way Blade's report does
// (average glyph widths at 14px) and leave a little room.
const width = (text) => {
  let w = 0;
  for (const c of text) {
    if (/[ilIj.,:;'|!]/.test(c)) w += 0.28;
    else if (/[ftr()\[\] -]/.test(c)) w += 0.34;
    else if (/[mwMW@%]/.test(c)) w += 0.86;
    else if (/[A-Z]/.test(c)) w += 0.66;
    else if (/[⺀-鿿가-힯＀-￯]/.test(c)) w += 1;
    else w += 0.54;
  }
  return Math.round(w * 14);
};
const MAX_PX = 930;
const shorten = (text) => {
  if (width(text) <= MAX_PX) return text;
  let end = text.length;
  while (end > 0 && width(text.slice(0, end - 1)) > MAX_PX) end--;
  const head = text.slice(0, end - 1);
  // Prefer the end of a sentence, then a clause, then a word, but never cut below half the budget.
  for (const mark of [/[.!?](?=\s)/g, /[;:—–](?=\s)|,(?=\s)/g]) {
    let at = -1;
    for (const m of head.matchAll(mark)) at = m.index;
    if (at >= 70) return /[.!?]/.test(head[at]) ? head.slice(0, at + 1) : `${head.slice(0, at).trimEnd()}.`;
  }
  return `${head.slice(0, head.lastIndexOf(' ')).replace(/[\s,;:—–-]+$/, '')}…`;
};
const lengthen = (text) => {
  const faq = /^Every question about (.+), answered\.$/.exec(text);
  if (faq) return `Every question about ${faq[1]}, answered in one place: read it before you download or contact support.`;
  if (text === 'Privacy Policy for We Miller apps and services') return 'The privacy policy for We Miller apps and services.';
  return text;
};
const fixDescription = (html) => html.replace(/(<meta\s+name="description"\s+content=")([^"]*)(")/i, (all, a, value, c) => {
  const text = decode(value);
  const next = width(text) > MAX_PX ? shorten(text) : text.length < 50 ? lengthen(text) : text;
  return next === text ? all : `${a}${encode(next)}${c}`;
});

// A preview card style: a large image when the page has one.
const addCard = (out) => {
  if (/name=["']twitter:card["']/i.test(out) || !/property=["']og:title["']/i.test(out)) return out;
  const at = out.toLowerCase().indexOf('</head>');
  return at === -1 ? out : `${out.slice(0, at)}<meta name="twitter:card" content="${/property=["']og:image["']/i.test(out) ? 'summary_large_image' : 'summary'}">\n${out.slice(at)}`;
};

const pages = [];
const others = [];   // pages that are not a folder's index.html: tags are fixed, but they are not listed
const walk = (dir, rel) => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith('.html') && entry.name !== 'index.html' && rel) others.push(rel ? `${rel}/${entry.name}` : entry.name);
    if (!entry.isDirectory() || entry.name.startsWith('.') || entry.name.startsWith('_') || (!rel && SKIP_DIRS.has(entry.name))) continue;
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
  out = fixDescription(out);
  out = addCard(out);
  if (out !== html) {
    changed.push(`${rel || '/'}/index.html`);
    if (!CHECK) writeFileSync(file, out);
  }
  if (!isBlocked(`/${rel ? `${rel}/` : ''}`)) urls.push(url);
}

for (const file of others) {
  const path = join(root, file);
  const html = readFileSync(path, 'utf8');
  if (/<meta[^>]+name=["']robots["'][^>]*noindex/i.test(html) || /<meta[^>]+http-equiv=["']refresh["']/i.test(html)) continue;
  const out = addCard(fixDescription(html));
  if (out !== html) { changed.push(file); if (!CHECK) writeFileSync(path, out); }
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
