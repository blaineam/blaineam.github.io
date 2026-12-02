/* Which URLs a deploy purges.   node --test scripts/purge-cloudflare.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import http from 'node:http';
import { plan, urlsFor, SITE, MAX_URLS } from './purge-cloudflare.mjs';

test('a folder page is purged under both of its addresses', () => {
  assert.deepEqual(urlsFor('tools/lightpost/index.html'), [`${SITE}/tools/lightpost/`, `${SITE}/tools/lightpost/index.html`]);
  assert.deepEqual(urlsFor('index.html'), [`${SITE}/`, `${SITE}/index.html`]);
});

test('scripts, styles and dictionaries are purged by their own address', () => {
  assert.deepEqual(urlsFor('tools/lightpost/mk.js'), [`${SITE}/tools/lightpost/mk.js`]);
  assert.deepEqual(urlsFor('i18n/tools.lightpost.pt-BR.json'), [`${SITE}/i18n/tools.lightpost.pt-BR.json`]);
  assert.deepEqual(urlsFor('./apps/a b/x.css'), [`${SITE}/apps/a%20b/x.css`]);
});

test('files nobody is served are left out', () => {
  for (const f of ['.github/workflows/deploy-pages.yml', 'scripts/cache-bust.py', '.claude/launch.json', '']) assert.deepEqual(urlsFor(f), []);
});

test('a small deploy lists its URLs, plus the files every deploy rewrites, in batches of at most 30', () => {
  const p = plan(['tools/lightpost/index.html', 'tools/lightpost/mk.js', 'tools/lightpost/mk.css', 'scripts/x.mjs']);
  assert.equal(p.mode, 'files');
  assert.deepEqual(p.urls, [
    `${SITE}/offline-files.json`, `${SITE}/offline-media.json`, `${SITE}/sw.js`,
    `${SITE}/tools/lightpost/`, `${SITE}/tools/lightpost/index.html`, `${SITE}/tools/lightpost/mk.css`, `${SITE}/tools/lightpost/mk.js`,
  ]);
  assert.equal(p.batches.length, 1);
});

test('duplicates collapse and extra URLs are kept', () => {
  const p = plan(['a/index.html', 'a/index.html'], [`${SITE}/apps/haven/app/`]);
  assert.equal(p.urls.filter((u) => u === `${SITE}/a/`).length, 1);
  assert.ok(p.urls.includes(`${SITE}/apps/haven/app/`));
});

test('batches never exceed 30 and together hold every URL', () => {
  const files = Array.from({ length: 70 }, (_, i) => `docs/p${i}.html`);
  const p = plan(files);
  assert.equal(p.mode, 'files');
  assert.ok(p.batches.every((b) => b.length <= 30));
  assert.equal(p.batches.flat().length, p.urls.length);
  assert.equal(p.batches.length, 3);
});

test('more than 150 URLs, or a list that cannot be trusted, purges everything', () => {
  assert.equal(plan(Array.from({ length: 80 }, (_, i) => `p${i}/index.html`)).mode, 'everything'); // 160 + 3
  assert.equal(plan(Array.from({ length: 148 }, (_, i) => `f${i}.css`)).mode, 'everything'); // 148 + 3 > 150
  assert.equal(plan(Array.from({ length: 147 }, (_, i) => `f${i}.css`)).mode, 'files');
  assert.equal(plan(null).mode, 'everything');
  assert.equal(plan(Array.from({ length: 300 }, () => 'a.css')).mode, 'everything');
  assert.equal(plan(['tools/blade.lock']).mode, 'everything');
  assert.ok(MAX_URLS === 150);
});

test('without the secrets it warns and succeeds; with an unreadable list it would purge everything', () => {
  const env = { ...process.env, CLOUDFLARE_API_TOKEN: '', CLOUDFLARE_ZONE_ID: '' };
  const out = execFileSync('node', ['scripts/purge-cloudflare.mjs', '--files', '/nonexistent'], { env, encoding: 'utf8' });
  assert.match(out, /::warning::Cloudflare cache not purged/);
  assert.equal(JSON.parse(execFileSync('node', ['scripts/purge-cloudflare.mjs', '--plan', '--files', '/nonexistent'], { env, encoding: 'utf8' })).mode, 'everything');
});

test('the calls Cloudflare would get: batches of files, then an error that names the reason and never the token', async () => {
  const seen = [];
  let reject = false;
  const server = http.createServer((req, res) => {
    let body = '';
    req.on('data', (c) => { body += c; });
    req.on('end', () => {
      seen.push({ url: req.url, auth: req.headers.authorization, body: JSON.parse(body) });
      res.writeHead(reject ? 403 : 200, { 'content-type': 'application/json' });
      res.end(JSON.stringify(reject ? { success: false, errors: [{ code: 10000, message: 'Authentication error' }] } : { success: true }));
    });
  });
  await new Promise((r) => server.listen(0, r));
  const env = { ...process.env, CLOUDFLARE_API_TOKEN: 'sekret-token', CLOUDFLARE_ZONE_ID: 'zone1', CLOUDFLARE_API_BASE: `http://127.0.0.1:${server.address().port}` };
  const run = (args) => new Promise((resolve) => {
    import('node:child_process').then(({ execFile }) => execFile('node', ['scripts/purge-cloudflare.mjs', ...args], { env }, (error, stdout, stderr) => resolve({ code: error?.code ?? 0, out: stdout + stderr })));
  });
  const list = new URL('./.purge-test-list.txt', import.meta.url).pathname;
  const { writeFileSync, rmSync } = await import('node:fs');
  writeFileSync(list, Array.from({ length: 40 }, (_, i) => `docs/p${i}.html`).join('\n'));
  try {
    const ok = await run(['--files', list]);
    assert.equal(ok.code, 0); assert.match(ok.out, /Purged 43 URL\(s\) .* 2 call/);
    assert.equal(seen.length, 2); assert.ok(seen.every((s) => s.url === '/zones/zone1/purge_cache' && s.auth === 'Bearer sekret-token' && s.body.files.length <= 30));
    reject = true;
    const bad = await run(['--everything']);
    assert.equal(bad.code, 1); assert.match(bad.out, /::error::Cloudflare refused the purge \(HTTP 403\): 10000 Authentication error/);
    assert.ok(!bad.out.includes('sekret-token'));
    assert.deepEqual(seen.at(-1).body, { purge_everything: true });
  } finally { rmSync(list, { force: true }); server.close(); }
});
