// node --test edit/test/coach.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { auditSite, describeFrom, trimTo, proseOf, CATEGORIES } from '../js/coach/audit.js';
import { coachResume, endYear, hasNumber } from '../js/coach/resume.js';
import { proofText } from '../js/coach/proofread.js';
import { pageFacts, phoneSource } from '../js/coach/page.js';
import { readPublished } from '../js/coach/measure.js';

const root = new URL('../../', import.meta.url);
const file = (p) => fs.readFileSync(new URL(p, root));
const json = (p) => JSON.parse(file(p));
const real = () => ({ site: json('content/site.json'), projects: json('content/projects.json'), photos: json('content/photos.json'), resume: json('content/resume.json') });
const orderOf = (c) => Object.keys(c.photos.photos);

const small = () => ({
  site: { name: 'Sam Lee', featured: ['a'], contact: { email: 'x' }, strings: { _title: 'Sam Lee — Engineer', '_meta.description': 'Engineer who builds careful data systems and the apps that talk to them.', 'hero.hire.h': 'Data by day.', 'hero.hire.p': 'Ten years building data platforms. I design the system and ship the app that talks to it.' } },
  projects: [{ id: 'a', title: 'Alpha', tagline: 'First', link: '/apps/a/', description: 'A tool that does one useful thing well for people who need it done every single day of the week.' }],
  photos: { photos: { 'bmp-1.webp': { alt: 'A dog on a trail' } } },
  resume: { name: 'Sam Lee', title: 'Engineer', links: ['https://example.com'], summary: 'Engineer with ten years of experience building data platforms and mobile apps, seeking senior roles where careful design matters.', experience: [], education: [], skills: [], projects: [] },
});
const run = (content, extra = {}) => auditSite({ content, order: orderOf(content), ...extra });
const check = (result, id, category) => result.checks.find((c) => c.id === id && (!category || c.category === category));
const apply = (content, fix) => {
  for (const e of fix.edits) {
    const holder = e.path.slice(0, -1).reduce((o, k) => o[k], content[e.file]);
    assert.equal(holder[e.path.at(-1)], e.from, 'a fix must start from the text it was made from');
    holder[e.path.at(-1)] = e.to;
  }
};

test('without published pages there is no speed score, not a perfect one', () => {
  const r = run(small());
  assert.equal(r.scores.performance, null);
  assert.ok(r.checks.every((c) => c.source === 'draft'));
  assert.equal(r.scores.seo, 100);
});

test('every score is 0–100 and every unmet check explains itself', () => {
  const content = real();
  const r = run(content);
  for (const [key] of CATEGORIES) if (r.scores[key] !== null) assert.ok(r.scores[key] >= 0 && r.scores[key] <= 100, key);
  for (const c of r.checks) {
    assert.ok(c.value >= 0 && c.value <= 1, c.id);
    if (c.value < 1) assert.ok(c.advice, `${c.id} needs advice`);
    else assert.equal(c.advice, '');
  }
});

test('a missing description lowers both scores, and its quick fix restores them', () => {
  const content = small();
  content.photos.photos['bmp-2.webp'] = { caption: 'Nova asleep in the sun' };
  const before = run(content);
  assert.ok(before.scores.accessibility < 100 && before.scores.seo < 100);
  const item = check(before, 'photo-alt', 'accessibility').items[0];
  assert.equal(item.goto.photo, 'bmp-2.webp');
  apply(content, item.fix);
  assert.equal(content.photos.photos['bmp-2.webp'].alt, 'Nova asleep in the sun');
  assert.equal(run(content).scores.seo, 100);
});

test('a title is not offered as its own fix when there is no caption', () => {
  const content = small();
  content.photos.photos['bmp-2.webp'] = {};
  assert.equal(check(run(content), 'photo-alt', 'seo').items[0].fix, undefined);
});

test('short title and description get fixes that then pass', () => {
  const content = small();
  Object.assign(content.site.strings, { _title: 'Hi', '_meta.description': 'Short.' });
  const r = run(content);
  for (const id of ['home-title', 'home-description']) apply(content, check(r, id).fix);
  const after = run(content);
  assert.equal(check(after, 'home-title').value, 1);
  assert.equal(check(after, 'home-description').value, 1);
});

test('search descriptions keep whole sentences and respect the limit', () => {
  const d = describeFrom(`${'This sentence is a reasonable length for a result. '.repeat(8)}`);
  assert.ok(d.length <= 165 && d.endsWith('.'));
  assert.ok(describeFrom('word '.repeat(80)).length <= 165);
  assert.equal(describeFrom('Too short.'), '');
  assert.ok(trimTo('a'.repeat(300), 60).length <= 60);
});

test('http links are found wherever they are written, and fixed in place', () => {
  const content = small();
  content.projects[0].description += ' <a href="http://one.example/x">One</a> <svg xmlns="http://www.w3.org/2000/svg"></svg>';
  content.resume.links.push('http://two.example');
  const found = check(run(content), 'https').items;
  assert.deepEqual(found.map((f) => f.title), ['http://one.example/x', 'http://two.example']);
  found.forEach((f) => apply(content, f.fix));
  assert.equal(check(run(content), 'https').value, 1);
  assert.match(content.projects[0].description, /http:\/\/www\.w3\.org/);
});

test('proofreading fixes one slip, and never edits tags or addresses', () => {
  assert.equal(proofText('We ship the the app.')[0].fixed, 'We ship the app.');
  assert.equal(proofText('Hello , world')[0].fixed, 'Hello, world');
  assert.equal(proofText('first,second')[0].fixed, 'first, second');
  assert.equal(proofText('Wow!!! Nice')[0].fixed, 'Wow! Nice');
  assert.deepEqual(proofText('He had had enough.'), []);
  assert.deepEqual(proofText('<span class="a a">x</span> https://x.example/path,other &amp; &amp;'), []);
  assert.equal(proofText('<em class="x">go go</em>')[0].fixed, '<em class="x">go</em>');
});

test('each quick fix on the real content applies cleanly to the text it names', () => {
  const content = real();
  const r = run(content);
  for (const c of r.checks) for (const f of [c.fix, ...(c.items ?? []).map((i) => i.fix)].filter(Boolean)) apply(real(), f);
  for (const p of proseOf(content, orderOf(content))) assert.equal(p.path.reduce((o, k) => o[k], content[p.file]), p.value);
});

test('what validate.js refuses shows up as a failed check', () => {
  const c = check(run(small(), { problems: ['Switches: a project is featured twice.'] }), 'valid');
  assert.equal(c.value, 0);
  assert.match(c.advice, /featured twice/);
});

test('résumé coach reads this site’s résumé shape', () => {
  const r = coachResume(real().resume, { hasEmail: true });
  assert.ok(r.score > 50 && r.score <= 100);
  assert.ok(r.words > 200);
  assert.ok(!r.tips.some((t) => ['email', 'experience', 'order', 'dates', 'skills-few', 'education'].includes(t.id)), JSON.stringify(r.tips.map((t) => t.id)));
});

test('résumé coach flags weak wording, order, mixed dates and a street address', () => {
  const r = coachResume({
    ...small().resume, location: '12 Oak Street, Town', experience: [
      { role: 'Old', company: 'A', start: '2014', end: '2016', bullets: ['Responsible for reports', 'Helped the team', 'Worked on things'] },
      { role: 'New', company: 'B', start: '06/2020', end: 'Present', bullets: [] },
    ],
  }, { hasEmail: false });
  const ids = r.tips.map((t) => t.id);
  for (const id of ['email', 'address', 'order', 'dates', 'bullets-1', 'weak-0-0', 'weak-0-1', 'weak-0-2', 'numbers', 'verbs', 'skills-few', 'education']) assert.ok(ids.includes(id), id);
  assert.equal(r.tips.find((t) => t.id === 'weak-0-0').item, 'Old · A');
  assert.equal(endYear({ end: 'Present' }), 9999);
  assert.equal(endYear({ end: '10/2026' }), 2026);
  assert.ok(hasNumber('saved hundreds of hours') && !hasNumber('saved time'));
});

test('an empty résumé does not crash and scores low', () => {
  const r = coachResume({}, { hasEmail: false });
  assert.ok(r.score < 20);
});

test('page facts: names, alt text, duplicate ids, first-screen pictures and outside code', () => {
  const f = pageFacts(`<!DOCTYPE html><html lang="en"><head><title>A &amp; B</title><meta name="description" content="d > e">
    <meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="/a.css">
    <script>var s = "<img src=x>";</script><script src="https://cdn.example/x.js"></script><script src="/own.js" defer></script></head>
    <body><!-- <img src="no.png"> --><h1>Hi</h1><a href="/x"><svg></svg></a><a href="/y" aria-label="Y"></a><button></button>
    <button><span data-i18n="k"></span></button><p id="a"></p><p id="a"></p>
    <img src="/now.webp" width="2" height="2" alt=""><img src="/later.webp" loading="lazy" alt="x" width="1" height="1"><img src="data:image/gif;base64,AA" >
    <noscript><img src="/s.webp" srcset="/s.webp 640w, /m.webp 1024w, /l.webp 1600w" alt=""></noscript></body></html>`);
  assert.equal(f.title, 'A & B');
  assert.equal(f.description, 'd > e');
  assert.equal(f.noAlt, 1);
  assert.deepEqual(f.emptyLinks, ['/x']);
  assert.equal(f.emptyButtons.length, 1);
  assert.deepEqual(f.duplicateIds, ['a']);
  assert.deepEqual(f.eager, ['/now.webp', '/l.webp']);
  assert.deepEqual(f.thirdParty, ['https://cdn.example/x.js']);
  assert.deepEqual(f.blocking, ['https://cdn.example/x.js']);
  assert.equal(phoneSource('', '/a.png'), '/a.png');
});

test('the real generated pages are read and weighed from the site folder', async () => {
  const get = async (url) => {
    try { return new Response(fs.readFileSync(new URL(url.split('?')[0].replace(/\/$/, '/index.html')))); } catch { return new Response('', { status: 404 }); }
  };
  const { pages, failed } = await readPublished({ root, origin: 'https://wemiller.com', fetch: get });
  assert.deepEqual(failed, []);
  const [home, resume] = pages;
  assert.equal(home.facts.lang, 'en');
  assert.ok(home.facts.words > 500 && home.facts.images > 100);
  assert.ok(home.weight.images > 20000, 'the hero photograph is counted');
  assert.equal(home.weight.fonts, file('blaine.ttf').length, 'the declared font is counted once');
  assert.ok(home.weight.text > 10000 && home.weight.missing === 0, JSON.stringify(home.weight));
  assert.ok(resume.facts.title.includes('Resume'));
  const r = auditSite({ content: real(), order: orderOf(real()), pages });
  assert.ok(r.scores.performance > 0);
  assert.ok(r.checks.some((c) => c.source === 'published'));
});

test('a page that cannot be read is reported and not scored', async () => {
  const { pages, failed } = await readPublished({ root: new URL('https://nowhere.invalid/'), fetch: async () => { throw new Error('offline'); } });
  assert.equal(pages.length, 0);
  assert.equal(failed.length, 2);
});
