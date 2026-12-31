// Turns text into vectors with Supabase's built-in gte-small model.
// Only our own server may call it. Keep "Verify JWT" ON for this function: Supabase then
// rejects forged tokens before this code runs, so the role read below can be trusted.
const model = new Supabase.ai.Session('gte-small');

function role(req) {
  try {
    const part = req.headers.get('authorization').split('.')[1];
    return JSON.parse(atob(part.replace(/-/g, '+').replace(/_/g, '/'))).role;
  } catch {
    return null;
  }
}

Deno.serve(async (req) => {
  if (role(req) !== 'service_role') return new Response('Forbidden', { status: 403 });
  const { input } = await req.json();
  if (!Array.isArray(input) || input.length > 8) return new Response('Bad request', { status: 400 });
  const embeddings = [];
  for (const text of input) {
    embeddings.push(await model.run(String(text).slice(0, 4000), { mean_pool: true, normalize: true }));
  }
  return Response.json({ embeddings });
});
