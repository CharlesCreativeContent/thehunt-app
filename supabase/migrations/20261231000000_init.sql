-- Who may edit the contact page and send notifications. Add rows from the SQL editor only.
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create table public.contact_page (
  id int primary key default 1 check (id = 1),
  event_title text not null default '' check (char_length(event_title) <= 120),
  event_url text not null default '' check (event_url = '' or event_url ~* '^https?://'),
  links jsonb not null default '{}' check (jsonb_typeof(links) = 'object')
);

create table public.notifications (
  id bigint generated always as identity primary key,
  title text not null check (char_length(title) between 1 and 100),
  body text not null check (char_length(body) between 1 and 500),
  created_at timestamptz not null default now()
);

create table public.push_tokens (
  token text primary key check (token ~ '^Expo(nent)?PushToken\[[A-Za-z0-9_-]{1,100}\]$'),
  platform text not null check (platform in ('ios', 'android')),
  updated_at timestamptz not null default now()
);

create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

-- Devices have no account, so they register through these functions and can never list tokens.
create function public.register_push_token(p_token text, p_platform text) returns void
language sql security definer set search_path = '' as $$
  insert into public.push_tokens (token, platform) values (p_token, p_platform)
  on conflict (token) do update set platform = excluded.platform, updated_at = now();
$$;

create function public.unregister_push_token(p_token text) returns void
language sql security definer set search_path = '' as $$
  delete from public.push_tokens where token = p_token;
$$;

alter table public.admins enable row level security;
alter table public.contact_page enable row level security;
alter table public.notifications enable row level security;
alter table public.push_tokens enable row level security;

create policy "Anyone can read the contact page" on public.contact_page for select using (true);
create policy "Admins can create the contact page" on public.contact_page
  for insert to authenticated with check (public.is_admin());
create policy "Admins can edit the contact page" on public.contact_page
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Anyone can read announcements" on public.notifications for select using (true);

revoke all on public.admins, public.contact_page, public.notifications, public.push_tokens
  from anon, authenticated;
grant select on public.contact_page, public.notifications to anon, authenticated;
grant insert, update on public.contact_page to authenticated;
grant select, insert on public.notifications to service_role;
grant select, delete on public.push_tokens to service_role;

revoke execute on function public.is_admin(), public.register_push_token(text, text),
  public.unregister_push_token(text) from public;
grant execute on function public.is_admin(), public.register_push_token(text, text),
  public.unregister_push_token(text) to anon, authenticated;
