/* Cloudflare cache purge for a deploy: turns the files a deploy changed into the page URLs that
 * Cloudflare may have cached, and asks Cloudflare to forget exactly those.
 *
 *   node scripts/purge-cloudflare.mjs --files changed.txt   # one path per line, "-" for stdin
 *   node scripts/purge-cloudflare.mjs --everything
 *   node scripts/purge-cloudflare.mjs --plan --files …      # print the plan, call nothing
 *
 * Needs CLOUDFLARE_API_TOKEN (Zone > Cache Purge > Purge, on this zone only) and CLOUDFLARE_ZONE_ID.
 * Without either it warns and exits 0, so a deploy never breaks for want of them.
 * The token is only ever sent in the Authorization header; nothing here prints it.
 *
 *   node --test scripts/purge-cloudflare.test.mjs */
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

export const SITE = 'https://wemiller.com';
export const BATCH = 30;          // the API's limit of files per call
export const MAX_URLS = 150;      // beyond this, purging everything is cheaper than listing
export const MAX_FILES = 300;     // GitHub's compare API stops listing here, so a longer list is not trustworthy

// Files that change on every deploy without being committed (build-offline.mjs writes them).
const EVERY_DEPLOY = ['/sw.js', '/offline-files.json', '/offline-media.json'];
// Never served, or never cached by anyone.
const NOT_SERVED = /^(\.github|\.git|\.claude|scripts|node_modules)\//;
// Changing this changes the whole of /tools/blade/, which is built at deploy time.
const EVERYTHING_TRIGGERS = new Set(['tools/blade.lock']);

const encode = (path) => path.split('/').map(encodeURIComponent).join('/');

/** The URLs a changed file can be cached under. */
export function urlsFor(file) {
  const path = file.replace(/^\.?\//, '');
  if (!path || NOT_SERVED.test(path)) return [];
  if (path === 'index.html') return [`${SITE}/`, `${SITE}/index.html`];
  if (path.endsWith('/index.html')) {
    const folder = encode(path.slice(0, -'index.html'.length));
    return [`${SITE}/${folder}`, `${SITE}/${folder}index.html`];
  }
  return [`${SITE}/${encode(path)}`];
}

/** @returns {{mode: 'files', batches: string[][], urls: string[]} | {mode: 'everything', why: string}} */
export function plan(files, extra = []) {
  if (!Array.isArray(files)) return { mode: 'everything', why: 'the list of changed files could not be read' };
  if (files.length >= MAX_FILES) return { mode: 'everything', why: `${files.length} changed files is more than can be listed reliably` };
  const hit = files.find((f) => EVERYTHING_TRIGGERS.has(f.replace(/^\.?\//, '')));
  if (hit) return { mode: 'everything', why: `${hit} changed, which rebuilds a whole section` };
  const urls = [...new Set([...files.flatMap(urlsFor), ...EVERY_DEPLOY.map((p) => SITE + p), ...extra])].sort();
  if (urls.length > MAX_URLS) return { mode: 'everything', why: `${urls.length} URLs is more than ${MAX_URLS}` };
  const batches = [];
  for (let i = 0; i < urls.length; i += BATCH) batches.push(urls.slice(i, i + BATCH));
  return { mode: 'files', batches, urls };
}

async function call(zone, token, body) {
  let response;
  try {
    response = await fetch(`${process.env.CLOUDFLARE_API_BASE || 'https://api.cloudflare.com/client/v4'}/zones/${encodeURIComponent(zone)}/purge_cache`, {
      method: 'POST',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch (error) {
    throw new Error(`could not reach Cloudflare: ${error.cause?.code ?? error.message}`);
  }
  const result = await response.json().catch(() => ({}));
  if (!response.ok || result.success === false) {
    const reasons = (result.errors ?? []).map((e) => `${e.code ?? ''} ${e.message ?? ''}`.trim()).filter(Boolean);
    throw new Error(`Cloudflare refused the purge (HTTP ${response.status}): ${reasons.join('; ') || 'no reason given'}`);
  }
}

async function main(argv) {
  const flag = (name) => argv.includes(name);
  const value = (name) => argv[argv.indexOf(name) + 1];
  const extra = argv.flatMap((a, i) => (argv[i - 1] === '--also' ? [a] : []));
  let result;
  if (flag('--everything')) result = { mode: 'everything', why: 'requested' };
  else {
    let files = null;
    try {
      const source = value('--files');
      const text = source === '-' ? fs.readFileSync(0, 'utf8') : fs.readFileSync(source, 'utf8');
      files = text.split('\n').map((l) => l.trim()).filter(Boolean);
    } catch { /* leaves files null: purge everything */ }
    result = plan(files, extra);
  }

  if (flag('--plan')) { console.log(JSON.stringify(result, null, 1)); return; }

  const token = process.env.CLOUDFLARE_API_TOKEN, zone = process.env.CLOUDFLARE_ZONE_ID;
  if (!token || !zone) {
    console.log('::warning::Cloudflare cache not purged: set the repository secrets CLOUDFLARE_API_TOKEN and CLOUDFLARE_ZONE_ID.');
    return;
  }

  try {
    if (result.mode === 'everything') {
      await call(zone, token, { purge_everything: true });
      console.log(`Purged the whole Cloudflare cache (${result.why}).`);
    } else {
      for (const batch of result.batches) await call(zone, token, { files: batch });
      console.log(`Purged ${result.urls.length} URL(s) from the Cloudflare cache in ${result.batches.length} call(s).`);
    }
  } catch (error) {
    console.log(`::error::${error.message}`);
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main(process.argv.slice(2));
