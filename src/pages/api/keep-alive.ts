import type { APIRoute } from 'astro';

export const prerender = false;

// Supabase pauses free projects after a quiet week. Vercel calls this once a day.
export const GET: APIRoute = async () => {
  const { SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: key } = process.env;
  if (!url || !key) return new Response('off');
  const res = await fetch(`${url}/rest/v1/passages?select=id&limit=1`, { headers: { apikey: key, authorization: `Bearer ${key}` } });
  return new Response(res.ok ? 'ok' : 'failed', { status: res.ok ? 200 : 502 });
};
