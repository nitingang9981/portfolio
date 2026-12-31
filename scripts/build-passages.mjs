// Collects the public pages into short passages the agent can search and cite.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const clean = (s) =>
  s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\*\*|\*/g, '').replace(/\s+/g, ' ').trim();
const passages = [];
const add = (title, href, section, text) => {
  const id = createHash('sha256').update(title + section + text).digest('hex').slice(0, 16);
  passages.push({ id, title, href, section, text });
};

const dir = 'src/content/projects/';
for (const file of readdirSync(dir).filter((f) => f.endsWith('.md')).sort()) {
  const [, front, body] = readFileSync(dir + file, 'utf8').split(/^---$/m);
  const field = (k) => front.match(new RegExp(`^${k}: "(.*)"$`, 'm'))?.[1] ?? '';
  const href = `/work/${file.replace('.md', '')}`;
  add(field('title'), href, 'Summary', `${field('summary')} Client: ${field('client')}. Year: ${field('year')}. Role: ${field('role')}.`);
  for (const part of body.split(/^## /m).slice(1)) {
    const [heading, ...rest] = part.split('\n');
    add(field('title'), href, heading.trim(), clean(rest.join('\n').replace(/^- (.*)$/gm, '$1.')));
  }
}

const about = readFileSync('src/pages/about.astro', 'utf8').split('<style>')[0];
add('About', '/about', 'Summary', clean(about.match(/<p class="lead">([\s\S]*?)<\/p>/)[1]));
for (const [, heading, list] of about.matchAll(/<h2>(.*?)<\/h2>\s*<ul class="list">([\s\S]*?)<\/ul>/g)) {
  add('About', '/about', clean(heading), [...list.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => clean(m[1])).join('. ') + '.');
}
const place = readFileSync('src/components/Footer.astro', 'utf8').match(/<li class="muted">(.*?)<\/li>/)[1];
add('Contact', '/contact', 'Location', `Based in ${clean(place).replace(' · ', '. ')}.`);

writeFileSync('src/data/passages.json', JSON.stringify(passages, null, 2) + '\n');
console.log(`Passages: ${passages.length} from the public pages.`);
