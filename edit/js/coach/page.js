// Facts read from a finished, published page. Plain string matching rather than DOMParser so
// the same code is tested under Node against the real generated pages. It only needs to cope
// with what scripts/build-site.mjs writes.

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
export const decode = (s) => String(s).replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (m, e) => {
  if (e[0] !== '#') return ENTITIES[e.toLowerCase()] ?? m;
  return String.fromCodePoint(parseInt(e.slice(e[1] === 'x' || e[1] === 'X' ? 2 : 1), e[1] === 'x' || e[1] === 'X' ? 16 : 10));
});

/** The attributes of one start tag. */
export function attrs(tag) {
  const out = {};
  for (const m of tag.replace(/^<[\w-]+/, '').replace(/\/?>$/, '').matchAll(/([^\s=/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
    out[m[1].toLowerCase()] = decode(m[2] ?? m[3] ?? m[4] ?? '');
  }
  return out;
}
const TAG = (name) => new RegExp(`<${name}\\b(?:[^>"']|"[^"]*"|'[^']*')*>`, 'gi');
const tags = (html, name) => [...html.matchAll(TAG(name))].map((m) => attrs(m[0]));

const isLocal = (url, origin) => !/^(https?:)?\/\//i.test(url) || (Boolean(origin) && url.startsWith(`${origin}/`));
export const parseSrcset = (v) => String(v || '').split(',').map((part) => {
  const [url, size] = part.trim().split(/\s+/);
  return { url, w: /^\d+w$/.test(size || '') ? Number(size.slice(0, -1)) : 0 };
}).filter((x) => x.url);

// A current iPhone is about 390 points wide at 3x: a full-width picture needs this many pixels.
const PHONE_PIXELS = 1170;
export function phoneSource(srcset, src) {
  const sized = parseSrcset(srcset).filter((s) => s.w).sort((a, b) => a.w - b.w);
  return (sized.find((s) => s.w >= PHONE_PIXELS) ?? sized.at(-1))?.url ?? src;
}

/** Elements with no text, label or title of their own, so a screen reader has nothing to say. */
function unnamed(html, name) {
  const out = [];
  const re = new RegExp(`(<${name}\\b(?:[^>"']|"[^"]*"|'[^']*')*>)([\\s\\S]*?)</${name}>`, 'gi');
  for (const m of html.matchAll(re)) {
    const a = attrs(m[1]);
    if (name === 'a' && !('href' in a)) continue;
    if ('hidden' in a || a['aria-hidden'] === 'true' || a['aria-label'] || a['aria-labelledby'] || a.title || a['data-i18n']) continue;
    const inner = m[2];
    if (decode(inner.replace(/<[^>]*>/g, ' ')).trim()) continue;
    if (/\b(alt|aria-label)="[^"]+"|<title>[^<]+<\/title>|\bdata-i18n="/i.test(inner)) continue;
    out.push(a.id || a.class || a.href || name);
  }
  return out;
}

/** @param {string} html @param {{origin?: string}} [options] */
export function pageFacts(html, { origin = '' } = {}) {
  let uncommented = html;
  for (let prev; prev !== uncommented;) { prev = uncommented; uncommented = uncommented.replace(/<!--[\s\S]*?-->/g, ''); }
  const scripts = tags(uncommented, 'script');
  const noCode = uncommented.replace(/(<(script|style)\b[^>]*>)[\s\S]*?<\/\2>/gi, '$1</$2>');
  const noscripts = [...noCode.matchAll(/<noscript\b[^>]*>([\s\S]*?)<\/noscript>/gi)].map((m) => m[1]).join('');
  const markup = noCode.replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, '');
  const body = markup.slice(Math.max(0, markup.search(/<body\b/i)));

  const meta = tags(markup, 'meta');
  const metaBy = (key, value) => meta.find((m) => m[key]?.toLowerCase() === value)?.content ?? '';
  const links = tags(markup, 'link');
  const rel = (value) => links.filter((l) => (l.rel || '').toLowerCase().split(/\s+/).includes(value));
  const images = tags(body, 'img');
  const real = images.filter((i) => i.src && !i.src.startsWith('data:'));

  // The first screen: pictures that do not wait, plus the hero photograph the page's own script
  // asks for first (it is also written into <noscript> for browsers without scripts).
  const eager = real.filter((i) => i.loading !== 'lazy').map((i) => phoneSource(i.srcset, i.src));
  for (const i of tags(noscripts, 'img')) if (i.src && !i.src.startsWith('data:')) eager.push(phoneSource(i.srcset, i.src));

  const ids = new Map();
  for (const m of body.matchAll(/<[a-z][\w-]*\b(?:[^>"']|"[^"]*"|'[^']*')*?\sid="([^"]+)"/gi)) ids.set(m[1], (ids.get(m[1]) || 0) + 1);
  const words = decode(body.replace(/<(svg|script|style)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]*>/g, ' ')).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  const outside = (list) => list.filter((u) => u && !isLocal(u, origin));
  const scriptUrls = scripts.map((s) => s.src).filter(Boolean);
  const styleUrls = rel('stylesheet').map((l) => l.href).filter(Boolean);

  return {
    lang: tags(uncommented, 'html')[0]?.lang ?? '',
    title: decode((markup.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').trim(),
    description: metaBy('name', 'description'),
    viewport: metaBy('name', 'viewport'),
    robots: metaBy('name', 'robots'),
    canonical: rel('canonical')[0]?.href ?? '',
    socialImage: metaBy('property', 'og:image'),
    structuredData: scripts.some((s) => s.type === 'application/ld+json'),
    h1: (body.match(/<h1\b/gi) || []).length,
    words,
    elements: (body.match(/<[a-z][\w-]*[\s/>]/gi) || []).length,
    images: images.length,
    noAlt: images.filter((i) => !('alt' in i)).length,
    unsized: real.filter((i) => !(i.width && i.height) && !i.class).length,
    emptyLinks: unnamed(body, 'a'),
    emptyButtons: unnamed(body, 'button'),
    duplicateIds: [...ids].filter(([, n]) => n > 1).map(([id]) => id),
    scripts: scriptUrls.filter((u) => isLocal(u, origin)),
    styles: styleUrls.filter((u) => isLocal(u, origin)),
    thirdParty: [...new Set(outside([...scriptUrls, ...styleUrls]))],
    blocking: scripts.filter((s) => s.src && !('defer' in s) && !('async' in s) && s.type !== 'module').map((s) => s.src),
    eager: [...new Set(eager)],
    insecure: [...new Set([...real.map((i) => i.src), ...scriptUrls, ...styleUrls, ...tags(body, 'a').map((a) => a.href)].filter((u) => /^http:\/\//i.test(u || '')))],
  };
}
