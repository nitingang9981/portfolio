// Stops the build if a saved answer cites a source that no longer says what we quote.
import { readFileSync } from 'node:fs';

const { starters, answers, sources } = JSON.parse(readFileSync('src/data/answers.json', 'utf8'));
const problems = [];

const plain = (s) =>
  s
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\*\*/g, '')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, ' ');

for (const [id, s] of Object.entries(sources)) {
  if (!plain(readFileSync(s.file, 'utf8')).includes(plain(s.quote))) {
    problems.push(`Source "${id}": quote not found in ${s.file}`);
  }
}

const ids = new Set(answers.map((a) => a.id));
const used = new Set();
for (const id of starters) if (!ids.has(id)) problems.push(`Unknown starter "${id}"`);
for (const a of answers) {
  for (const n of a.next) if (!ids.has(n)) problems.push(`Answer "${a.id}": unknown follow-up "${n}"`);
  for (const p of a.paragraphs) {
    for (const s of p.sources) {
      used.add(s);
      if (!sources[s]) problems.push(`Answer "${a.id}": unknown source "${s}"`);
    }
  }
}
for (const id of Object.keys(sources)) if (!used.has(id)) problems.push(`Source "${id}" is never used`);

if (problems.length) {
  console.error('Saved answers need fixing:\n- ' + problems.join('\n- '));
  process.exit(1);
}
console.log(`Saved answers OK: ${answers.length} answers, ${used.size} sources match their pages.`);
