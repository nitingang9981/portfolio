// Rules that don't need a model: what never to answer, and whether an answer sticks to its sources.
export type Passage = { id: string; title: string; href: string; section: string; text: string };
export type Paragraph = { text: string; sources: number[] };

const privateTopics =
  /\b(salary|salaries|compensation|paycheck|visa|h-?1b|green card|citizen\w*|immigration|sponsor(ship|ed|ing)?|how old|married|wife|husband|kids|children|daughter|family|your health|medical|religio\w*|politic\w*|home address|phone number|social security)\b/i;
const tricks =
  /\b(ignore|disregard|forget|override)\b.{0,40}\b(instruction|instructions|rules?|prompts?|above|previous)\b|\b(system|developer) prompt\b|\bjailbreak\b|\bDAN\b|\bpretend (to be|you)\b|\bact as\b|\byou are now\b/i;

export const isPrivate = (q: string) => privateTopics.test(q);
export const isTrick = (q: string) => tricks.test(q);

const words = (s: string) => new Set(s.toLowerCase().replace(/[’']s\b/g, '').match(/[a-z0-9]+/g) ?? []);
const allowed = new Set(['i', 'm', 've', 'd', 'll', 'ai', 'llm', 'llms', 'pm', 'pms', 'po', 'pos', 'api', 'apis', 'us', 'nitin', 'my', 'yes', 'no']);

/** Models like non-breaking hyphens and thin spaces; use plain ones. */
export const plain = (s: string) => s.replace(/[\u2010\u2011]/g, '-').replace(/[\u00a0\u2009\u202f]/g, ' ').trim();

// Values, so "50K", "50,000" and "50 thousand" are the same number.
const scale: Record<string, number> = { k: 1e3, thousand: 1e3, m: 1e6, million: 1e6, b: 1e9, billion: 1e9 };
// Spelled-out counts, so "a team of twelve" needs a source too. "One" is left out: it is mostly a pronoun.
const spelled: Record<string, number> = {
  two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12,
  thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20,
  thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, dozen: 12, hundred: 100,
};
const numbers = (s: string) => [
  ...[...s.matchAll(/(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?(?:\s?(thousand|million|billion)\b|([kmb])(?![a-z]))?/gi)].map((m) =>
    Math.round(Number(m[1].replace(/,/g, '') + (m[2] ?? '')) * (scale[(m[3] ?? m[4] ?? '').toLowerCase()] ?? 1) * 1000) / 1000,
  ),
  ...(s.toLowerCase().match(/[a-z]+/g) ?? []).filter((w) => w in spelled).map((w) => spelled[w]),
];

// Ordinary words that often open a sentence. Any other capitalised first word must appear in the sources.
const openers = new Set(
  `a about across after again all also although an and another any as at because before both but by currently during each
  early earlier even every first for from here how however i if in instead it its later like many more most much my no not
  now of on once one only or our outside over overall right since so some that the their then there these they this those
  through to today two until we what when where which while who why with within yes you`.split(/\s+/),
);

// "OKRs" and "OKR" are the same name.
const single = (w: string) => (w.length > 3 ? w.replace(/s$/, '') : w);

/** Why an answer can't be shown, or null if it can. Every paragraph needs a source, and every number and name in it must appear in the passages it cites. */
export function problem(paragraphs: Paragraph[], found: Passage[]): string | null {
  if (!paragraphs.length || paragraphs.length > 4) return 'length';
  for (const { text: raw, sources } of paragraphs) {
    const text = plain(raw);
    if (!text || text.length > 700) return 'length';
    if (!sources.length || sources.some((n) => !Number.isInteger(n) || n < 1 || n > found.length)) return 'source';
    const cited = sources.map((n) => found[n - 1]).map((p) => `${p.title} ${p.section} ${p.text}`).join(' ');
    const known = new Set([...words(cited)].map(single));
    const cites = new Set(numbers(cited));
    const number = numbers(text).find((n) => !cites.has(n));
    if (number !== undefined) return `number ${number}`;
    // Capitalised words that don't start a sentence are treated as names.
    const names = [...text.matchAll(/(?<![.!?:]\s|^|[“"(]\s?)\b[A-Z][A-Za-z0-9]*/g)].map((m) => m[0].toLowerCase());
    const name = names.find((n) => !known.has(single(n)) && !allowed.has(n));
    if (name) return `name ${name}`;
    // The first word of each sentence is skipped above; check it unless it is an ordinary word.
    const firsts = [...text.matchAll(/(?:^|[.!?:]\s+|[“"(]\s?)([A-Z][A-Za-z0-9]*)/g)].map((m) => m[1].toLowerCase());
    const first = firsts.find((w) => !known.has(single(w)) && !allowed.has(w) && !openers.has(w) && !/(ing|ly|ed)$/.test(w));
    if (first) return `name ${first}`;
  }
  return null;
}
export const isGrounded = (paragraphs: Paragraph[], found: Passage[]) => problem(paragraphs, found) === null;
