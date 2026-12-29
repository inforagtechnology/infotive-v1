alter table public.admin_users add column if not exists role text not null default 'admin';
alter table public.admin_users add column if not exists name text not null default '';

create or replace function public.has_role(roles text[]) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_users
    where role = any(roles)
      and (user_id = auth.uid() or lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))));
$$;
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$ select public.has_role(array['admin']); $$;

create policy "writer reads posts" on public.posts for select to authenticated using (public.has_role(array['editor']));
create policy "writer adds posts" on public.posts for insert to authenticated with check (public.has_role(array['editor']));
create policy "writer edits posts" on public.posts for update to authenticated using (public.has_role(array['editor'])) with check (public.has_role(array['editor']));
create policy "writer uploads images" on storage.objects for insert to authenticated with check (bucket_id = 'post-images' and public.has_role(array['editor']));
create policy "admin lists users" on public.admin_users for select to authenticated using (public.is_admin());
