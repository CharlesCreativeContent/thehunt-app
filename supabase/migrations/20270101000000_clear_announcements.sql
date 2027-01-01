-- Lets an admin hide the latest announcement until the next one is sent.
alter table public.notifications add column cleared boolean not null default false;

alter policy "Anyone can read announcements" on public.notifications using (not cleared);

-- Clears up to the announcement the admin was looking at, so a newer one is never hidden by mistake.
create function public.clear_announcements(p_through bigint) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then
    raise exception 'Only an admin can clear announcements.' using errcode = '42501';
  end if;
  update public.notifications set cleared = true where id <= p_through and not cleared;
end;
$$;

revoke execute on function public.clear_announcements(bigint) from public, anon;
grant execute on function public.clear_announcements(bigint) to authenticated;
