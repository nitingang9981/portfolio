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

/** Every paragraph needs a source, and every number and name in it must appear in the passages it cites. */
export function isGrounded(paragraphs: Paragraph[], found: Passage[]): boolean {
  if (!paragraphs.length || paragraphs.length > 4) return false;
  return paragraphs.every(({ text, sources }) => {
    if (!text.trim() || text.length > 700 || !sources.length) return false;
    if (sources.some((n) => !Number.isInteger(n) || n < 1 || n > found.length)) return false;
    const cited = sources.map((n) => found[n - 1]).map((p) => `${p.title} ${p.section} ${p.text}`).join(' ');
    const known = words(cited);
    const digits = new Set(cited.match(/\d+(?:\.\d+)?/g) ?? []);
    if ((text.match(/\d+(?:\.\d+)?/g) ?? []).some((d) => !digits.has(d))) return false;
    // Capitalised words that don't start a sentence are treated as names.
    const names = [...text.matchAll(/(?<![.!?:]\s|^|[“"(]\s?)\b[A-Z][A-Za-z0-9]*/g)].map((m) => m[0].toLowerCase());
    return names.every((name) => known.has(name) || allowed.has(name));
  });
}
