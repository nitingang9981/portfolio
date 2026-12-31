// On Vercel, adds any new passages to the search index. A failure here never blocks
// the site: typed questions fall back to saved answers until the next good build.
import { readFileSync } from 'node:fs';

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.log('Search index: skipped, no Supabase keys here.');
  process.exit(0);
}
const call = async (path, body, method = 'POST', extra = {}) => {
  const res = await fetch(url + path, {
    method,
    headers: { apikey: key, authorization: `Bearer ${key}`, 'content-type': 'application/json', ...extra },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${path.split('?')[0]} answered ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return res.status === 204 || res.status === 201 ? null : res.json();
};

try {
  const passages = JSON.parse(readFileSync('src/data/passages.json', 'utf8'));
  const known = new Set((await call('/rest/v1/passages?select=id', null, 'GET')).map((r) => r.id));
  const missing = passages.filter((p) => !known.has(p.id));
  for (let i = 0; i < missing.length; i += 4) {
    const batch = missing.slice(i, i + 4);
    const { embeddings } = await call('/functions/v1/embed', { input: batch.map((p) => `${p.title}. ${p.section}. ${p.text}`) });
    await call('/rest/v1/passages', batch.map((p, j) => ({ id: p.id, embedding: JSON.stringify(embeddings[j]) })), 'POST', { prefer: 'resolution=merge-duplicates,return=minimal' });
  }
  console.log(`Search index: ${missing.length} added, ${passages.length} in use.`);
} catch (error) {
  console.warn(`Search index: NOT updated. ${error.message}`);
}
