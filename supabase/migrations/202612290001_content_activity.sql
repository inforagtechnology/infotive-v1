create table if not exists public.page_text (
  id bigint generated always as identity primary key,
  path text not null, old_text text not null, new_text text not null,
  unique (path, old_text));
create table if not exists public.activity (
  id bigint generated always as identity primary key,
  actor text, action text, target text, created_at timestamptz not null default now());
alter table public.page_text enable row level security;
alter table public.activity enable row level security;
grant select on public.page_text to anon, authenticated;
grant insert, update, delete on public.page_text to authenticated;
grant select on public.activity to authenticated;
grant select on public.settings to anon;
create policy "read text" on public.page_text for select using (true);
create policy "admin text" on public.page_text for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "read activity" on public.activity for select to authenticated using (public.is_admin());
create policy "public whatsapp" on public.settings for select to anon using (key = 'whatsapp');

create or replace function public.log_activity() returns trigger language plpgsql security definer set search_path = public as $$
declare r jsonb := to_jsonb(coalesce(new, old));
begin
  if public.is_admin() then
    insert into public.activity (actor, action, target)
    values (auth.jwt() ->> 'email', tg_op || ' ' || tg_table_name, coalesce(r ->> 'title', r ->> 'email', r ->> 'path'));
  end if;
  return null;
end $$;
drop trigger if exists log_posts on public.posts;
create trigger log_posts after insert or update or delete on public.posts for each row execute function public.log_activity();
drop trigger if exists log_leads on public.inquiries;
create trigger log_leads after update or delete on public.inquiries for each row execute function public.log_activity();
drop trigger if exists log_text on public.page_text;
create trigger log_text after insert or update or delete on public.page_text for each row execute function public.log_activity();
