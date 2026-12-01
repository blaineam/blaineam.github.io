// A few slips the browser's spelling checker does not underline. Adapted from Porchlight
// (engine/proofread.js, AGPL-3.0, github.com/blaineam/porchlight), with a fix for each.

// Scripts written without spaces between words need different rules.
const UNSPACED = /[぀-ヿ㐀-鿿가-힯฀-๿]/;

const RULES = [
  // "had had" and "that that" can be right.
  { kind: 'repeat', re: /(?<![\p{L}\p{N}])(\p{L}{2,}) +\1(?![\p{L}\p{N}])/iu, skip: (m) => /^(had|that)$/i.test(m[1]), to: (m) => m[1] },
  { kind: 'space-before', re: /(\p{L}{2,}) +([,;])(?=\s|$)/u, to: (m) => m[1] + m[2] },
  { kind: 'space-after', re: /(\p{Ll}{3,}[,;])(?=\p{L}{3})/u, to: (m) => `${m[1]} ` },
  { kind: 'punctuation', re: /([!?])[!?]{2,}/, to: (m) => m[1] },
];

export const PROOF_ADVICE = {
  repeat: 'A word appears twice in a row',
  'space-before': 'There is a space before punctuation',
  'space-after': 'A space is missing after punctuation',
  punctuation: 'Several exclamation or question marks in a row',
};

/**
 * Slips in one piece of text, which may hold simple HTML. Each has `fixed`, the whole string
 * with that one slip corrected. Tags and addresses are never looked at or changed.
 * @returns {{kind: string, excerpt: string, fixed: string}[]}
 */
export function proofText(value) {
  const raw = String(value ?? '');
  if (!raw || UNSPACED.test(raw)) return [];
  // Blank out tags, entities and addresses, keeping every position where it was.
  const seen = raw.replace(/<[^>]*>|&#?\w+;|https?:\/\/\S+/g, (m) => '\u0001'.repeat(m.length));
  const found = [];
  for (const rule of RULES) {
    const m = rule.re.exec(seen);
    if (!m || rule.skip?.(m)) continue;
    const excerpt = raw.slice(Math.max(0, m.index - 14), m.index + m[0].length + 14).trim();
    found.push({ kind: rule.kind, excerpt, fixed: raw.slice(0, m.index) + rule.to(m) + raw.slice(m.index + m[0].length) });
  }
  return found;
}
