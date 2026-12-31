// Turns text into vectors with Supabase's built-in gte-small model.
// Only our own server may call it: the token must be the project's service role key.
const model = new Supabase.ai.Session('gte-small');
const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

Deno.serve(async (req) => {
  if (!key || req.headers.get('authorization') !== `Bearer ${key}`) return new Response('Forbidden', { status: 403 });
  const { input } = await req.json();
  if (!Array.isArray(input) || input.length > 8) return new Response('Bad request', { status: 400 });
  const embeddings = [];
  for (const text of input) {
    embeddings.push(await model.run(String(text).slice(0, 4000), { mean_pool: true, normalize: true }));
  }
  return Response.json({ embeddings });
});
