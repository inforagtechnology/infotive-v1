import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.4';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};
const reply = (error?: string) => new Response(JSON.stringify({ error }), { headers: { ...cors, 'Content-Type': 'application/json' } });
const env = (k: string) => Deno.env.get(k)!;

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  const caller = createClient(env('SUPABASE_URL'), env('SUPABASE_ANON_KEY'), {
    global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } },
  });
  const { data: isAdmin } = await caller.rpc('is_admin');
  if (isAdmin !== true) return reply('Only an admin can manage writers.');

  const db = createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'));
  const body = await req.json();
  const email = String(body.email ?? '').trim().toLowerCase();

  if (body.action === 'remove') {
    const { data: row } = await db.from('admin_users').select('user_id').eq('email', email).eq('role', 'editor').maybeSingle();
    if (!row) return reply('Writer not found.');
    const { error } = await db.auth.admin.deleteUser(row.user_id);
    if (error) return reply(error.message);
    await db.from('admin_users').delete().eq('email', email);
    return reply();
  }

  const { data, error } = await db.auth.admin.createUser({ email, password: body.password, email_confirm: true });
  if (error) return reply(error.message);
  const added = await db.from('admin_users').insert({ email, user_id: data.user.id, name: body.name, role: 'editor' });
  if (added.error) {
    await db.auth.admin.deleteUser(data.user.id);
    return reply(added.error.message);
  }
  return reply();
});
