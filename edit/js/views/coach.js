// Coach: estimated scores for search, accessibility, speed and safety, quick fixes, and
// résumé suggestions. A quick fix changes the draft only; nothing is sent until Changes → Commit.
import { h, clear, btn, toast, announce } from '../ui.js?v=70d05982';
import { state, draft, base, photoOrder, setPhotoMeta, touch } from '../store.js?v=70d05982';
import { validate } from '../validate.js?v=70d05982';
import { deepEqual } from '../jsonpatch.js?v=70d05982';
import { auditSite, CATEGORIES } from '../coach/audit.js?v=70d05982';
import { coachResume } from '../coach/resume.js?v=70d05982';
import { readPublished } from '../coach/measure.js?v=70d05982';

const FIRST = 6;     // items listed under one check before "Show all"
const goTo = (detail) => document.dispatchEvent(new CustomEvent('wm-goto', { detail }));
const band = (n) => (n === null ? '' : n >= 90 ? 'good' : n >= 60 ? 'fair' : 'poor');
const BAND_WORD = { good: 'Good', fair: 'Could be better', poor: 'Needs work', '': 'Not measured' };
const quote = (v) => (v === undefined || v === '' ? '(empty)' : v);

/** Puts one fix into the draft. Refuses if the text has moved on since the check ran. */
export function applyFix(fix) {
  const at = (e) => e.path.reduce((o, k) => (o === undefined || o === null ? undefined : o[k]), draft(e.file));
  if (fix.edits.some((e) => at(e) !== e.from)) return false;
  for (const e of fix.edits) {
    if (e.file === 'photos') setPhotoMeta(e.path[1], { [e.path[2]]: e.to }, true);
    else {
      e.path.slice(0, -1).reduce((o, k) => o[k], draft(e.file))[e.path.at(-1)] = e.to;
      touch(true);
    }
  }
  return true;
}

export function coachView(root) {
  const host = h('div');
  root.append(h('div', { class: 'view-head' }, h('h2', null, 'Coach')), host);
  let published = null, loading = null, loadError = '';
  const open = new Set();      // folds the reader opened stay open across redraws
  const all = new Set();       // checks whose full item list was asked for

  function measure() {
    loadError = '';
    loading = readPublished({ root: new URL('../', document.baseURI), origin: draft('site').origin })
      .then((r) => { published = r; })
      .catch((e) => { loadError = e.message; published = { pages: [], failed: [] }; })
      .finally(() => { loading = null; draw(); });
  }

  const fold = (key, summary, ...body) => {
    const det = h('details', { class: 'rec', open: open.has(key), ontoggle: () => (det.open ? open.add(key) : open.delete(key)) },
      h('summary', null, summary), h('div', { class: 'rec__body' }, body));
    return det;
  };

  function fixBlock(fix, about) {
    return h('div', { class: 'fix' },
      h('dl', { class: 'fix__diff' },
        h('div', null, h('dt', null, 'Now'), h('dd', null, quote(fix.before))),
        h('div', null, h('dt', null, 'After'), h('dd', null, quote(fix.after)))),
      btn(fix.label, () => {
        if (!applyFix(fix)) { toast('That text has changed since this was checked. Look again.', 'bad'); draw(); return; }
        const strings = fix.edits.some((e) => e.file === 'site' && e.path[0] === 'strings');
        toast(`Changed in your draft. Nothing is live until you commit.${strings ? ' Translations of this line will need updating.' : ''}`);
      }, 'btn--solid btn--sm', { 'aria-label': `${fix.label}: ${about}` }));
  }
  const showMe = (target, about) => (target && target.tab ? btn('Show me', () => goTo(target), 'btn--sm', { 'aria-label': `Show me: ${about}` }) : null);

  function checkRow(c) {
    const key = `${c.category}:${c.id}`;
    const items = c.items || [];
    const shown = all.has(key) ? items : items.slice(0, FIRST);
    return h('li', { class: 'tip' },
      h('p', { class: 'tip__t' }, h('strong', null, c.title), h('span', { class: 'badge' }, c.source === 'draft' ? 'Your draft' : 'Published page')),
      h('p', { class: 'tip__a' }, c.advice),
      c.fix ? fixBlock(c.fix, c.title) : null,
      !items.length ? showMe(c.goto, c.title) : fold(`items:${key}`, h('span', { class: 'rec__sum' }, items.length === 1 ? 'See it' : `See all ${items.length}`),
        h('ul', { class: 'tip__items' }, shown.map((it) => h('li', null,
          h('p', null, it.title, it.where ? h('span', { class: 'hint' }, ` · ${it.where}`) : null),
          it.fix ? fixBlock(it.fix, it.title) : null,
          showMe(it.goto, it.title)))),
        items.length > shown.length ? btn(`Show the other ${items.length - shown.length}`, () => { all.add(key); draw(); }, 'btn--sm') : null));
  }

  function category([key, label], result) {
    const mine = result.checks.filter((c) => c.category === key);
    const todo = mine.filter((c) => c.value < 1).sort((a, b) => b.weight * (1 - b.value) - a.weight * (1 - a.value));
    const done = mine.filter((c) => c.value >= 1);
    return h('section', { class: 'card', id: `coach-${key}`, tabindex: -1 },
      h('h3', null, label),
      todo.length ? h('ul', { class: 'tips' }, todo.map(checkRow)) : h('p', { class: 'hint' }, mine.length ? 'Nothing to improve among the checks made here.' : 'Nothing measured yet.'),
      done.length ? fold(`done:${key}`, h('span', { class: 'rec__sum' }, `${done.length} passed`),
        h('ul', { class: 'plain' }, done.map((c) => h('li', null, '✓ ', c.title, h('span', { class: 'hint' }, ` · ${c.source === 'draft' ? 'your draft' : 'published page'}`))))) : null);
  }

  function resumeCard() {
    const r = coachResume(draft('resume'), { hasEmail: Boolean(draft('site').contact?.email) });
    const areas = [...new Set(r.tips.map((t) => t.area))];
    return h('section', { class: 'card', id: 'coach-resume', tabindex: -1 },
      h('h3', null, 'Résumé coaching'),
      h('p', { class: 'hint' }, `Estimated score ${r.score} out of 100, from rules of thumb about common résumé advice. No employer or screening system scores it this way. About ${r.words} words, roughly ${r.pages} page${r.pages > 1 ? 's' : ''}. It runs in this browser and nothing is sent anywhere. Ignore anything that does not fit you.`),
      r.strengths.length ? h('ul', { class: 'plain' }, r.strengths.map((s) => h('li', null, '✓ ', s))) : null,
      areas.map((area) => h('div', null, h('h4', null, area),
        h('ul', { class: 'tips' }, r.tips.filter((t) => t.area === area).map((t) => h('li', { class: 'tip' },
          h('p', { class: 'tip__a' }, t.text),
          showMe({ tab: 'resume', item: t.item }, t.text)))))));
  }

  function draw() {
    if (!published && !loading) measure();
    const content = { site: draft('site'), projects: draft('projects'), photos: draft('photos'), resume: draft('resume') };
    const result = auditSite({ content, order: photoOrder(), problems: validate(), pages: published ? published.pages : [] });
    const resumeScore = coachResume(content.resume, { hasEmail: Boolean(content.site.contact?.email) }).score;
    const jump = (id) => () => { const el = document.getElementById(id); if (el) { el.scrollIntoView({ block: 'start' }); el.focus({ preventScroll: true }); } };
    const tile = (label, n, note, id) => h('button', { type: 'button', class: 'score score--' + (band(n) || 'none'), onclick: jump(id), 'aria-label': `${label}: ${n === null ? 'not measured' : `about ${n} out of 100`}. ${note}` },
      h('span', { class: 'score__n' }, n === null ? '–' : String(n)), h('span', { class: 'score__l' }, label), h('span', { class: 'score__w' }, n === null ? note : `Estimate · ${note.toLowerCase()}`));
    const speedWaiting = loading ? 'Reading the live pages…' : null;
    const unsent = ['site', 'projects', 'photos', 'resume'].some((k) => !deepEqual(draft(k), base(k))) || state.pending.length || state.removed.length;
    const failed = published ? published.failed : [];
    clear(host).append(
      h('p', { class: 'callout' }, h('strong', null, 'These are estimates, not Lighthouse results. '),
        'They are this editor’s own checks and weighting. For a measured result, run ',
        h('a', { href: `https://pagespeed.web.dev/analysis?url=${encodeURIComponent((draft('site').origin || '') + '/')}`, target: '_blank', rel: 'noopener' }, 'Google PageSpeed Insights'),
        ' on the live site.'),
      h('div', { class: 'scores' },
        CATEGORIES.map(([key, label]) => tile(label, result.scores[key], result.scores[key] === null ? speedWaiting || BAND_WORD[''] : BAND_WORD[band(result.scores[key])], `coach-${key}`)),
        tile('Résumé', resumeScore, BAND_WORD[band(resumeScore)], 'coach-resume')),
      h('p', { class: 'hint', role: 'status' }, speedWaiting
        || (loadError || failed.length ? `Could not read ${failed.join(' and ') || 'the live pages'}${loadError ? ` (${loadError})` : ''}. Scores leave out what could not be read. ` : ''),
        loading ? null : `Checks marked “Your draft” ${unsent ? 'include your unsent edits' : 'read the content as it is now'}. Checks marked “Published page” read ${published?.pages.length ? published.pages.map((p) => p.name.toLowerCase()).join(' and ') : 'the live pages'} from ${new URL('../', document.baseURI).host}, so an edit only shows there after the deploy.`),
      loading ? null : h('div', { class: 'row' }, btn('Read the live pages again', () => { published = null; draw(); }, 'btn--sm')),
      CATEGORIES.map((c) => category(c, result)),
      resumeCard(),
      fold('limits', h('span', { class: 'rec__sum' }, 'What is not checked'),
        h('p', null, 'Colour contrast, keyboard and screen-reader use, real loading and responsiveness times, what scripts add after the page loads, translated pages, app and tool pages, and whether a description is accurate. Speed figures assume a recent phone and count compressed text, the fonts the stylesheets declare and the pictures that load straight away; other pictures loaded by styles or scripts are not counted.')));
  }
  /** Scrolls to one section, e.g. from the Resume tab. */
  const reveal = ({ section }) => {
    const el = section && document.getElementById(`coach-${section}`);
    if (el) { el.scrollIntoView({ block: 'start' }); el.focus({ preventScroll: true }); }
  };
  return { draw, reveal };
}
