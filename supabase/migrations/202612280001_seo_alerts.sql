create table if not exists public.page_seo (path text primary key, title text not null default '', description text not null default '');
create table if not exists public.settings (key text primary key, value text not null default '');
alter table public.page_seo enable row level security;
alter table public.settings enable row level security;
grant select on public.page_seo to anon, authenticated;
grant insert, update, delete on public.page_seo to authenticated;
grant select, insert, update, delete on public.settings to authenticated;
create policy "read seo" on public.page_seo for select using (true);
create policy "admin seo" on public.page_seo for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin settings" on public.settings for all to authenticated using (public.is_admin()) with check (public.is_admin());

create extension if not exists pg_net;
create or replace function public.notify_lead() returns trigger language plpgsql security definer set search_path = public as $$
declare v_url text; v_msg text;
begin
  select value into v_url from public.settings where key = 'webhook';
  if coalesce(v_url, '') <> '' then
    v_msg := 'New lead: ' || new.name || ' (' || new.email || ') ' || left(new.message, 500);
    perform net.http_post(url := v_url, body := jsonb_build_object('text', v_msg, 'content', v_msg));
  end if;
  return new;
exception when others then return new;
end $$;
drop trigger if exists lead_alert on public.inquiries;
create trigger lead_alert after insert on public.inquiries for each row execute function public.notify_lead();
