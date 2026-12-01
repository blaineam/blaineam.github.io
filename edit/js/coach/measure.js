// Reads the published pages from this site's own address (the editor's Content-Security-Policy
// allows nothing else) and weighs what a phone downloads to show the first screen of each.
import { pageFacts } from './page.js?v=47461dc0';

export const PAGES = [{ name: 'Home page', path: '' }, { name: 'Résumé page', path: 'resume/' }];

async function gzipped(bytes) {
  if (typeof CompressionStream !== 'function') return bytes.byteLength;
  return (await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()).byteLength;
}

/**
 * @param {{root: URL, origin?: string, fetch?: typeof fetch}} options `root` is the site's
 *   top folder; `origin` is the address the pages are published at.
 * @returns {Promise<{pages: object[], failed: string[]}>}
 */
export async function readPublished({ root, origin = '', fetch: get = globalThis.fetch }) {
  const cache = new Map();
  const bytes = (url) => {
    if (!cache.has(url)) {
      cache.set(url, get(url, { cache: 'no-cache', credentials: 'omit' })
        .then(async (r) => (r.ok ? new Uint8Array(await r.arrayBuffer()) : null)).catch(() => null));
    }
    return cache.get(url);
  };
  const failed = [];
  const pages = [];
  for (const page of PAGES) {
    const url = new URL(page.path, root).href;
    const html = await bytes(url);
    if (!html) { failed.push(page.name); continue; }
    const facts = pageFacts(new TextDecoder().decode(html), { origin });
    // Our own absolute addresses are read from wherever the editor is running.
    const local = (u) => {
      const rel = origin && u.startsWith(`${origin}/`) ? u.slice(origin.length) : u;
      return new URL(rel.startsWith('/') ? rel.slice(1) : rel, rel.startsWith('/') ? root : url).href;
    };
    const weight = { text: await gzipped(html), fonts: 0, images: 0, first: 0, missing: 0 };
    const fonts = new Set();
    for (const asset of [...facts.styles, ...facts.scripts]) {
      const b = await bytes(local(asset));
      if (!b) { weight.missing += 1; continue; }
      weight.text += await gzipped(b);
      if (!facts.styles.includes(asset)) continue;
      for (const [face] of new TextDecoder().decode(b).matchAll(/@font-face\s*\{[^}]*\}/g)) {
        const src = face.match(/url\(\s*["']?([^"')]+)/)?.[1];
        if (src && !/^(data:|(https?:)?\/\/)/i.test(src)) fonts.add(src.startsWith('/') ? new URL(src.slice(1), root).href : new URL(src, local(asset)).href);
      }
    }
    for (const font of fonts) {
      const b = await bytes(font);
      if (b) weight.fonts += b.byteLength; else weight.missing += 1;
    }
    for (const picture of facts.eager) {
      if (/^(https?:)?\/\//i.test(picture) && !(origin && picture.startsWith(`${origin}/`))) continue;
      const b = await bytes(local(picture));
      if (b) weight.images += b.byteLength; else weight.missing += 1;
    }
    weight.first = weight.text + weight.fonts + weight.images;
    pages.push({ name: page.name, facts, weight });
  }
  return { pages, failed };
}
