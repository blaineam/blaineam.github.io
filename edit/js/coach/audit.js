// Scores for search, accessibility, speed and safety, with quick fixes. They are this editor's
// own estimates, not Lighthouse results. Adapted from Porchlight (engine/audit.js and
// engine/seo.js, AGPL-3.0, github.com/blaineam/porchlight) to what this site edits.
//
// Two kinds of check, and every one says which it is:
//   'draft'      read from content/*.json as edited here, unsent changes included
//   'published'  read from the pages that are live now; an edit shows there after the deploy
//
// Nothing here touches the DOM or the network. A fix is { label, before, after, edits }, and
// each edit is { file, path: [keys…], from, to } for views/coach.js to apply to the draft.

import { PROOF_ADVICE, proofText } from './proofread.js?v=17eb952f';

export const CATEGORIES = [
  ['seo', 'Search (SEO)'],
  ['accessibility', 'Accessibility'],
  ['performance', 'Speed'],
  ['practices', 'Safety and best practice'],
];

const TITLE = [15, 65];
const DESCRIPTION = [50, 165];
const kb = (n) => Math.round(n / 1024);
const text = (v) => String(v ?? '').trim();
const plain = (v) => text(v).replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const within = (n, [lo, hi]) => n >= lo && n <= hi;
const grade = (value, good, poor) => (value <= good ? 1 : value >= poor ? 0 : 1 - (value - good) / (poor - good));
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export function trimTo(value, limit = 155) {
  if (value.length <= limit) return value;
  const cut = value.slice(0, limit - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ') > 60 ? cut.lastIndexOf(' ') : cut.length).replace(/[,;:.\s]+$/, '')}…`;
}

/** As many whole sentences as fit in a search description, else a trimmed first one. */
export function describeFrom(...sources) {
  for (const source of sources) {
    const clean = plain(source);
    if (clean.length < DESCRIPTION[0]) continue;
    let out = '';
    for (const sentence of clean.match(/[^.!?]+(?:[.!?]+(?=\s|$)|[.!?]*)/g) || []) {
      const next = `${out} ${sentence.trim()}`.trim();
      if (next.length > DESCRIPTION[1]) break;
      out = next;
    }
    return out.length >= DESCRIPTION[0] ? out : trimTo(clean);
  }
  return '';
}

const edit = (file, path, from, to) => ({ file, path, from, to });
const oneFix = (label, e) => ({ label, before: e.from, after: e.to, edits: [e] });

/** Every piece of reader-facing text in the drafts, with where it lives. */
export function* proseOf({ site, projects, photos, resume }, order) {
  for (const [key, value] of Object.entries(site.strings || {})) {
    yield { file: 'site', path: ['strings', key], value, where: `Text · ${key}`, goto: { tab: 'text', key } };
  }
  for (const [i, p] of (projects || []).entries()) {
    for (const key of ['title', 'tagline', 'description']) {
      if (p[key]) yield { file: 'projects', path: [i, key], value: p[key], where: `Project · ${p.title || p.id}`, goto: { tab: 'projects', id: p.id } };
    }
  }
  for (const name of order) {
    const m = photos.photos?.[name] || {};
    for (const key of ['title', 'caption', 'alt']) {
      if (m[key]) yield { file: 'photos', path: ['photos', name, key], value: m[key], where: `Photo · ${name}`, goto: { tab: 'photos', photo: name } };
    }
  }
  const goto = (item) => ({ tab: 'resume', item });
  for (const key of ['title', 'summary']) if (resume[key]) yield { file: 'resume', path: [key], value: resume[key], where: `Résumé · ${key}`, goto: goto() };
  for (const [i, j] of (resume.experience || []).entries()) {
    for (const [n, b] of (j.bullets || []).entries()) {
      yield { file: 'resume', path: ['experience', i, 'bullets', n], value: b, where: `Résumé · ${j.company || j.role}`, goto: goto([j.role, j.company].filter(Boolean).join(' · ')) };
    }
  }
  for (const [i, e] of (resume.education || []).entries()) {
    if (e.detail) yield { file: 'resume', path: ['education', i, 'detail'], value: e.detail, where: 'Résumé · education', goto: goto() };
  }
  for (const [i, p] of (resume.projects || []).entries()) {
    for (const key of ['text', 'built']) if (p[key]) yield { file: 'resume', path: ['projects', i, key], value: p[key], where: `Résumé · ${p.title}`, goto: goto(p.title) };
  }
}

/** Plain http:// links written anywhere in the content. */
function insecureLinks(content, order) {
  const found = [];
  const look = (file, path, value, where, goto) => {
    if (typeof value !== 'string') return;
    // XML namespace names look like addresses but are never fetched.
    const hits = (value.match(/http:\/\/[^\s"'<>)\]]+/g) || []).filter((u) => !/^http:\/\/(www\.w3\.org|localhost|127\.0\.0\.1)/.test(u));
    if (!hits.length) return;
    const to = hits.reduce((s, u) => s.replace(u, u.replace('http://', 'https://')), value);
    found.push({ title: hits[0], where, goto, fix: oneFix('Use https', edit(file, path, value, to)) });
  };
  for (const p of proseOf(content, order)) look(p.file, p.path, p.value, p.where, p.goto);
  for (const [i, p] of (content.projects || []).entries()) look('projects', [i, 'link'], p.link, `Project · ${p.title}`, { tab: 'projects', id: p.id });
  for (const [i, l] of (content.resume.links || []).entries()) look('resume', ['links', i], l, 'Résumé · links', { tab: 'resume' });
  for (const [i, p] of (content.resume.projects || []).entries()) look('resume', ['projects', i, 'url'], p.url, `Résumé · ${p.title}`, { tab: 'resume', item: p.title });
  return found;
}

/**
 * @param {object} input
 * @param {{site: object, projects: object[], photos: object, resume: object}} input.content the drafts
 * @param {string[]} input.order photograph names that will be on the site
 * @param {string[]} [input.problems] what validate.js would refuse to commit
 * @param {{name: string, facts: object, weight: object}[]} [input.pages] published pages; empty while
 *   loading or when they cannot be read, and then no published check is counted
 * @returns {{scores: Record<string, number|null>, checks: object[]}}
 */
export function auditSite({ content, order, problems = [], pages = [] }) {
  const { site, projects = [], photos, resume } = content;
  const s = site.strings || {};
  const checks = [];
  const add = (category, source, id, weight, value, title, advice = '', extra = {}) => {
    const v = Math.max(0, Math.min(1, Number(value)));
    checks.push({ category, source, id, weight, value: v, title, advice: v >= 1 ? '' : advice, ...(v < 1 ? extra : {}) });
  };

  /* ---------- search: what is being written here ---------- */
  const homeTitle = text(s._title);
  const betterTitle = trimTo(`${text(site.name)} — ${text(resume.title)}`, TITLE[1]);
  add('seo', 'draft', 'home-title', 15, within(homeTitle.length, TITLE), `Home page title (${homeTitle.length} characters)`,
    `Titles of ${TITLE[0]}–${TITLE[1]} characters show best in search results.`, {
      goto: { tab: 'text', key: '_title' },
      ...(betterTitle !== homeTitle && within(betterTitle.length, TITLE) && { fix: oneFix('Use name and role', edit('site', ['strings', '_title'], s._title, betterTitle)) }),
    });
  const homeDescription = text(s['_meta.description']);
  const suggestion = describeFrom(s['hero.hire.p'], resume.summary);
  add('seo', 'draft', 'home-description', 20, within(homeDescription.length, DESCRIPTION), `Home search description (${homeDescription.length} characters)`,
    `Aim for ${DESCRIPTION[0]}–${DESCRIPTION[1]} characters: one or two sentences that make someone want to click.`, {
      goto: { tab: 'text', key: '_meta.description' },
      ...(suggestion && suggestion !== homeDescription && { fix: oneFix('Use your own wording from the work view', edit('site', ['strings', '_meta.description'], s['_meta.description'], suggestion)) }),
    });
  const resumeTitle = `${text(resume.name)} — ${text(resume.title)} — Resume`;
  add('seo', 'draft', 'resume-title', 5, within(resumeTitle.length, TITLE), `Résumé page title (${resumeTitle.length} characters)`,
    `It is built from your name and title: “${resumeTitle}”. Over ${TITLE[1]} characters may be cut off in results.`, { goto: { tab: 'resume' } });
  const summaryLength = text(resume.summary).length;
  add('seo', 'draft', 'resume-description', 5, within(summaryLength, DESCRIPTION), `Résumé search description (${summaryLength} characters)`,
    `The résumé and /hire/ pages use your summary as their description. About the first ${DESCRIPTION[1]} characters show in results, so put what matters first.`, { goto: { tab: 'resume' } });
  const featured = (site.featured || []).map((id) => projects.find((p) => p.id === id)).filter(Boolean);
  const noTagline = featured.filter((p) => !text(p.tagline));
  add('seo', 'draft', 'featured-taglines', 5, 1 - noTagline.length / Math.max(1, featured.length), 'Featured projects have a tagline',
    `${plural(noTagline.length, 'featured project has', 'featured projects have')} none.`,
    { items: noTagline.map((p) => ({ title: p.title || p.id, goto: { tab: 'projects', id: p.id } })) });
  const thin = projects.filter((p) => plain(p.description).split(' ').filter(Boolean).length < 15);
  add('seo', 'draft', 'project-words', 10, 1 - thin.length / Math.max(1, projects.length), 'Projects are described',
    `${plural(thin.length, 'project has', 'projects have')} under 15 words, too little for a search engine to understand.`,
    { items: thin.map((p) => ({ title: p.title || p.id, goto: { tab: 'projects', id: p.id } })) });

  /* ---------- pictures: counts for search and accessibility ---------- */
  const meta = (name) => photos.photos?.[name] || {};
  // The build falls back to the title when there is no description.
  const silent = order.filter((n) => !text(meta(n).alt) && !text(meta(n).title));
  const borrowed = order.filter((n) => !text(meta(n).alt) && text(meta(n).title));
  const vague = order.filter((n) => {
    const alt = text(meta(n).alt);
    return alt && (alt.split(/\s+/).length < 2 || /^(img|image|photo|picture|screenshot|dsc)\b|\.(jpe?g|png|webp|heic)$/i.test(alt));
  });
  const photoItem = (name, extra = {}) => ({ title: name, goto: { tab: 'photos', photo: name }, ...extra });
  const share = (n) => 1 - Math.min(1, n ? 0.25 + (n / Math.max(1, order.length)) * 3 : 0);
  const silentItems = silent.map((name) => {
    const from = text(meta(name).caption);
    return photoItem(name, from ? { fix: oneFix('Use the caption', edit('photos', ['photos', name, 'alt'], meta(name).alt, from)) } : {});
  });
  for (const category of ['accessibility', 'seo']) {
    add(category, 'draft', 'photo-alt', category === 'seo' ? 15 : 25, share(silent.length), 'Photographs have descriptions',
      `${plural(silent.length, 'photograph needs', 'photographs need')} a description for people who cannot see ${silent.length === 1 ? 'it' : 'them'}.`, { items: silentItems });
  }
  add('accessibility', 'draft', 'photo-alt-written', 10, share(borrowed.length), 'Descriptions are written, not borrowed from titles',
    `${plural(borrowed.length, 'photograph uses its', 'photographs use their')} title as the description. A title rarely says what is in the picture.`,
    { items: borrowed.map((n) => photoItem(n, { fix: oneFix('Keep the title as its description', edit('photos', ['photos', n, 'alt'], meta(n).alt, text(meta(n).title))) })) });
  add('accessibility', 'draft', 'photo-alt-vague', 5, share(vague.length), 'Descriptions say something',
    `${plural(vague.length, 'description is', 'descriptions are')} a single word, a file name or just “photo”.`, { items: vague.map((n) => photoItem(n)) });
  const headings = ['hook.lead', 'hero.hire.h', 'hero.photo.h', 'hero.luma.h'].filter((k) => k in s);
  const blank = headings.filter((k) => !plain(s[k]));
  add('accessibility', 'draft', 'headings', 10, 1 - blank.length / Math.max(1, headings.length), 'Each view has a main heading',
    `${blank.join(', ')} is empty.`, { goto: { tab: 'text', key: blank[0] } });

  /* ---------- safety and writing ---------- */
  add('practices', 'draft', 'valid', 40, !problems.length, 'Nothing would stop a commit', problems[0] || '', { goto: { tab: 'changes' } });
  const insecure = insecureLinks(content, order);
  add('practices', 'draft', 'https', 15, !insecure.length, 'Links use secure https', `${plural(insecure.length, 'link uses', 'links use')} http://.`, { items: insecure });
  const slips = [];
  for (const p of proseOf(content, order)) {
    for (const slip of proofText(p.value)) {
      slips.push({ title: `${PROOF_ADVICE[slip.kind]}: “${slip.excerpt}”`, where: p.where, goto: p.goto, fix: oneFix('Correct it', edit(p.file, p.path, p.value, slip.fixed)) });
    }
  }
  add('practices', 'draft', 'proofread', 10, 1 - Math.min(1, slips.length / 4), 'Writing looks proofread',
    `${plural(slips.length, 'possible slip')}. Check each one: some may be intended.`, { items: slips });

  /* ---------- the published pages ---------- */
  if (pages.length) {
    const every = (category, id, weight, title, ok, advice) => {
      const bad = pages.filter((p) => !ok(p.facts));
      add(category, 'published', id, weight, 1 - bad.length / pages.length, title, bad.map((p) => `${p.name}: ${advice(p.facts)}`).join(' '));
    };
    every('seo', 'canonical', 5, 'Pages name their real address', (f) => Boolean(f.canonical), () => 'no canonical link.');
    every('seo', 'social-image', 5, 'Shared links show a picture', (f) => Boolean(f.socialImage), () => 'no og:image.');
    every('seo', 'indexable', 10, 'Search engines may list the pages', (f) => !/noindex/i.test(f.robots), () => 'marked noindex.');
    every('seo', 'words', 10, 'Pages have enough to read', (f) => f.words >= 120, (f) => `about ${f.words} words; aim for 120 or more.`);
    every('accessibility', 'lang', 10, 'Pages say what language they are in', (f) => Boolean(f.lang), () => 'no lang attribute.');
    every('accessibility', 'zoom', 10, 'Visitors can zoom', (f) => f.viewport && !/user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?(?![\d.])/i.test(f.viewport), () => 'zooming is limited or there is no viewport tag.');
    every('accessibility', 'h1', 5, 'Pages have a main heading', (f) => f.h1 > 0, () => 'no h1.');
    every('accessibility', 'img-alt', 15, 'Every picture has an alt attribute', (f) => !f.noAlt, (f) => `${f.noAlt} without one.`);
    every('accessibility', 'names', 15, 'Links and buttons have names', (f) => !f.emptyLinks.length && !f.emptyButtons.length,
      (f) => `no text or label on ${[...f.emptyLinks, ...f.emptyButtons].slice(0, 4).join(', ')}.`);
    every('accessibility', 'ids', 5, 'Page ids are not repeated', (f) => !f.duplicateIds.length, (f) => `repeated: ${f.duplicateIds.slice(0, 4).join(', ')}.`);

    const weighed = pages.filter((p) => p.weight);
    if (weighed.length) {
      const heaviest = [...weighed].sort((a, b) => b.weight.first - a.weight.first)[0];
      const w = heaviest.weight;
      const missing = weighed.reduce((n, p) => n + p.weight.missing, 0);
      add('performance', 'published', 'first-screen', 40, grade(w.first, 600 * 1024, 4000 * 1024), `First screen is light (about ${kb(w.first)} KB at most)`,
        `${heaviest.name}: ${kb(w.text)} KB of page, style and script (compressed) ${kb(w.fonts)} KB of fonts and ${kb(w.images)} KB of pictures that do not wait. A smaller or simpler first photograph helps most.${missing ? ` ${missing} file(s) could not be measured.` : ''}`);
      add('performance', 'published', 'code', 20, grade(w.text, 200 * 1024, 900 * 1024), `Page, style and script stay small (about ${kb(w.text)} KB compressed)`,
        `${heaviest.name} is the heaviest.`);
    }
    const big = [...pages].sort((a, b) => b.facts.elements - a.facts.elements)[0];
    add('performance', 'published', 'elements', 10, grade(big.facts.elements, 1500, 8000), `Pages are not too complex (${big.facts.elements.toLocaleString('en')} elements at most)`,
      `${big.name}: phones slow down as a page grows past about 1,500 elements. This comes from how many projects and photographs the page lists.`);
    every('performance', 'blocking', 10, 'No script holds up the first paint', (f) => !f.blocking.length, (f) => `${f.blocking.join(', ')} has no defer or async.`);
    every('performance', 'sized', 10, 'Pictures reserve their space', (f) => !f.unsized, (f) => `${f.unsized} without width and height, so the page may jump as they load.`);
    every('performance', 'third-party', 10, 'No outside scripts or stylesheets', (f) => !f.thirdParty.length, (f) => f.thirdParty.join(', '));
    every('practices', 'mixed', 20, 'Published pages load and link securely', (f) => !f.insecure.length, (f) => `${f.insecure.slice(0, 3).join(', ')}.`);
  }

  for (const check of checks) if (check.items && !check.items.length) delete check.items;
  const scores = Object.fromEntries(CATEGORIES.map(([key]) => {
    const mine = checks.filter((c) => c.category === key);
    // A category with nothing to go on has no score, rather than a perfect one.
    const total = mine.reduce((n, c) => n + c.weight, 0);
    if (!total) return [key, null];
    const score = Math.round((mine.reduce((n, c) => n + c.weight * c.value, 0) / total) * 100);
    return [key, score === 100 && mine.some((c) => c.value < 1) ? 99 : score];
  }));
  return { scores, checks };
}
