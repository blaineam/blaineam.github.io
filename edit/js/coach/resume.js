// Résumé coaching for content/resume.json. It runs on this device, nothing is sent anywhere,
// and every suggestion can be ignored. The rules follow widely taught practice: lead with
// action, show results, stay brief and skimmable. Adapted from Porchlight
// (engine/resume-coach.js, AGPL-3.0, github.com/blaineam/porchlight).

const ACTION_VERBS = new Set('achieved accelerated administered advised analyzed analysed architected automated built championed coached collaborated completed composed conducted consolidated coordinated created cut delivered deployed designed developed devised directed doubled drove earned eliminated engineered established evaluated executed expanded facilitated founded generated grew guided halved headed identified implemented improved increased initiated installed integrated introduced invented launched led maintained managed mentored migrated modernized modernised negotiated operated optimized optimised orchestrated organized organised oversaw owned partnered performed pioneered planned prepared presented prioritized prioritised produced programmed published raised rebuilt reduced redesigned refactored reorganized reorganised repaired replaced researched resolved restored revamped saved scaled secured served shipped simplified sold solved spearheaded standardized standardised started streamlined strengthened supervised supported taught tested trained transformed tripled unified upgraded won wrote'.split(' '));

const WEAK_OPENINGS = [
  [/^responsible for\b/i, 'Say what you did, not what you were responsible for: “Managed…”, “Ran…”, “Delivered…”.'],
  [/^(duties|tasks) includ/i, 'Replace “duties included” with the result you delivered.'],
  [/^(helped|assisted)\b/i, '“Assisted” and “helped” hide your part. Name your own contribution: “Built…”, “Tested…”.'],
  [/^(worked on|worked with|involved in|participated in)\b/i, 'Be specific about your role: what did you change, make or decide?'],
];

const CLICHES = ['hard-working', 'hardworking', 'team player', 'go-getter', 'synergy', 'think outside the box', 'detail-oriented', 'detail oriented', 'results-driven', 'results-oriented', 'self-starter', 'passionate', 'dynamic personality', 'guru', 'ninja', 'rockstar', 'best of breed', 'proven track record'];

const text = (v) => String(v ?? '').trim();
const wordsOf = (v) => text(v).split(/\s+/).filter(Boolean);
export const hasNumber = (v) => /\d|\b(one|two|three|four|five|six|seven|eight|nine|ten|dozens?|hundreds?|thousands?|million|half|doubled?|tripled?)\b/i.test(v);

/** The latest year in "06/2024", "2021 – 2023" or "Present". */
export function endYear(job) {
  if (/present|current|now|today/i.test(job.end ?? '')) return 9999;
  const found = `${job.end || job.start || ''}`.match(/(19|20)\d{2}/g);
  return found ? Number(found.at(-1)) : 0;
}
const dateShape = (d) => (/^[A-Za-z]{3,}\.? \d{4}$/.test(d) ? 'month name' : /^\d{4}$/.test(d) ? 'year only' : /^\d{1,2}\/\d{4}$/.test(d) ? 'MM/YYYY' : 'other');

/**
 * @param {object} resume content/resume.json
 * @param {{hasEmail?: boolean}} [site] whether the page offers a way to email
 * @returns {{score: number, words: number, pages: number,
 *   tips: {id: string, area: string, text: string, item?: string}[], strengths: string[]}}
 */
export function coachResume(resume, { hasEmail = true } = {}) {
  const tips = [];
  const strengths = [];
  let points = 0;
  let possible = 0;
  const tip = (id, area, message, item) => tips.push({ id, area, text: message, ...(item && { item }) });
  const credit = (ok, weight, praise) => {
    possible += weight;
    if (ok) {
      points += weight;
      if (praise) strengths.push(praise);
    }
  };
  const list = (v) => (Array.isArray(v) ? v : []);

  /* basics */
  credit(Boolean(text(resume.name)), 5);
  if (!text(resume.name)) tip('name', 'Basics', 'Start with your name.');
  credit(Boolean(text(resume.title)), 5);
  if (!text(resume.title)) tip('headline', 'Basics', 'Add a title naming the role you want, for example “Senior Software Engineer”.');
  credit(hasEmail, 8, 'The page offers a way to email you.');
  if (!hasEmail) tip('email', 'Basics', 'Add a contact email to the site, so the “Show email” button has something to show.');
  if (!list(resume.links).some((l) => text(l).includes('.'))) tip('links', 'Basics', 'Add a link that shows your work: a portfolio, GitHub or LinkedIn.');
  if (/\d+\s+[\w.]+\s+(street|st|road|rd|avenue|ave|lane|drive|dr|boulevard|blvd)\b/i.test(text(resume.location))) tip('address', 'Privacy', 'City and region are enough. Leave out your street address: this page is public.');

  /* summary */
  const summary = wordsOf(resume.summary);
  credit(summary.length >= 25 && summary.length <= 90, 12, 'Your summary is a skimmable length.');
  if (!summary.length) tip('summary-missing', 'Summary', 'Add two or three sentences: who you are, your strongest evidence, and what you want next.');
  else if (summary.length < 25) tip('summary-short', 'Summary', `Your summary is ${summary.length} words. There is room for your strongest piece of evidence (aim for 25 to 90).`);
  else if (summary.length > 90) tip('summary-long', 'Summary', `Your summary is ${summary.length} words. Aim for under 90 so it is read.`);
  if (/\b(I|my|me)\b/.test(text(resume.summary))) tip('summary-person', 'Summary', 'Résumés usually skip “I” and “my”: write “Led a team of five…” rather than “I led…”.');

  /* experience */
  const jobs = list(resume.experience).filter((j) => j.role || j.company);
  credit(jobs.length > 0, 10);
  if (!jobs.length) tip('experience', 'Experience', 'Add your roles, newest first.');
  const years = jobs.map(endYear);
  if (years.some((y, i) => i && y > years[i - 1])) tip('order', 'Experience', 'List roles newest first.');
  const dated = [...jobs, ...list(resume.education), ...list(resume.projects)];
  const shapes = new Set(dated.flatMap((j) => [j.start, j.end]).filter((d) => d && !/present|current|now/i.test(d)).map(dateShape));
  if (shapes.size > 1) tip('dates', 'Experience', `Write all dates the same way. This résumé mixes: ${[...shapes].join(', ')}.`);

  let total = 0;
  let measured = 0;
  let strong = 0;
  const openers = new Map();
  jobs.forEach((job, index) => {
    const bullets = list(job.bullets).map(text).filter(Boolean);
    const name = [job.role, job.company].filter(Boolean).join(' · ');
    if (!job.start) tip(`start-${index}`, 'Experience', `Add dates for “${name}”.`, name);
    if (!bullets.length) tip(`bullets-${index}`, 'Experience', `Add two to five points for “${name}” showing what changed because of you.`, name);
    else if (index === 0 && bullets.length < 3) tip('recent-few', 'Experience', 'Your most recent role deserves three to six points.', name);
    else if (bullets.length > 7) tip(`many-${index}`, 'Experience', `“${name}” has ${bullets.length} points. Keep the strongest five or six.`, name);
    bullets.forEach((bullet, n) => {
      total += 1;
      if (hasNumber(bullet)) measured += 1;
      const first = bullet.split(/\s+/)[0].toLowerCase().replace(/[^a-z-]/g, '');
      if (ACTION_VERBS.has(first)) strong += 1;
      openers.set(first, (openers.get(first) ?? 0) + 1);
      const quote = bullet.length > 60 ? `${bullet.slice(0, 57).trimEnd()}…` : bullet;
      const weak = WEAK_OPENINGS.find(([re]) => re.test(bullet));
      if (weak) tip(`weak-${index}-${n}`, 'Wording', `“${quote}” ${weak[1]}`, name);
      if (wordsOf(bullet).length > 34) tip(`long-${index}-${n}`, 'Wording', `“${quote}” is ${wordsOf(bullet).length} words. One idea per point, about two lines.`, name);
    });
  });
  possible += 40;
  if (total) {
    points += 20 * Math.min(1, measured / total / 0.5) + 20 * Math.min(1, strong / total / 0.7);
    if (measured / total >= 0.5) strengths.push('Many of your points show measurable results.');
    else tip('numbers', 'Impact', `${measured} of ${total} points include a number. Where honest, add scale or results: how many, how much, how often, how much faster.`);
    if (strong / total >= 0.7) strengths.push('Your points lead with action.');
    else tip('verbs', 'Impact', 'Start more points with an action verb such as “Built”, “Led”, “Reduced” or “Launched”.');
  }
  const repeated = [...openers].find(([word, count]) => word && count >= 3);
  if (repeated) tip('repeat', 'Wording', `${repeated[1]} points start with “${repeated[0][0].toUpperCase()}${repeated[0].slice(1)}”. Vary your verbs.`);

  /* skills and education */
  const skills = list(resume.skills).flatMap((g) => list(g.items)).filter((x) => text(x));
  credit(skills.length >= 4 && skills.length <= 35, 10, 'Your skills list is focused.');
  if (skills.length < 4) tip('skills-few', 'Skills', 'List the skills named in the job adverts you want, using their wording where it is true of you.');
  else if (skills.length > 35) tip('skills-many', 'Skills', `${skills.length} skills is a lot. Keep the ones the roles you want ask for.`);
  const schooled = list(resume.education).some((e) => e.school || e.degree);
  credit(schooled || jobs.length >= 3, 5);
  if (!schooled) tip('education', 'Education', 'Add education or training. With long experience, one line is plenty.');

  /* overall */
  const prose = [resume.summary, ...jobs.flatMap((j) => list(j.bullets)), ...list(resume.projects).map((p) => p.text)].map(text).join(' ');
  const found = CLICHES.filter((c) => prose.toLowerCase().includes(c));
  credit(!found.length, 5, 'No tired buzzwords.');
  if (found.length) tip('cliches', 'Wording', `Swap “${found.slice(0, 3).join('”, “')}” for an example that shows it.`);
  const words = wordsOf([prose, ...list(resume.education).map((e) => `${e.school ?? ''} ${e.degree ?? ''} ${e.detail ?? ''}`), skills.join(' ')].join(' ')).length;
  const pages = Math.max(1, Math.ceil(words / 520));
  if (pages > 2) tip('length', 'Length', `At about ${words} words this is likely ${pages} pages. Two is usually the limit.`);
  if (jobs.length) tip('tailor', 'Next step', 'Before each application, move the most relevant points to the top and echo the advert’s key terms where they are true.');

  return { score: Math.round((points / possible) * 100), words, pages, tips, strengths };
}
