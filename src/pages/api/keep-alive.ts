import type { APIRoute } from 'astro';

export const prerender = false;

// Supabase pauses free projects after a quiet week. Vercel calls this once a day, sending
// "Authorization: Bearer <CRON_SECRET>". It also checks that the embed function still answers.
export const GET: APIRoute = async ({ request }) => {
  const { SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: key, CRON_SECRET: secret } = process.env;
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) return new Response('unauthorized', { status: 401 });
  if (!url || !key) return new Response('off');
  const headers = { apikey: key, authorization: `Bearer ${key}`, 'content-type': 'application/json' };
  try {
    const db = await fetch(`${url}/rest/v1/passages?select=id&limit=1`, { headers, signal: AbortSignal.timeout(10_000) });
    const embed = await fetch(`${url}/functions/v1/embed`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ input: ['keep alive'] }),
      signal: AbortSignal.timeout(15_000),
    });
    if (db.ok && embed.ok) return new Response('ok');
    console.error(`keep-alive: database ${db.status}, embed ${embed.status}`);
  } catch (error) {
    console.error('keep-alive failed:', (error as Error).message);
  }
  return new Response('failed', { status: 502 });
};
