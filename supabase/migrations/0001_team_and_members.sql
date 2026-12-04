-- Bước 1: đội, thành viên (owner / member), lời mời.
-- Chạy file này một lần trong Supabase: SQL Editor -> New query -> dán -> Run.

create type public.member_role as enum ('owner', 'member');

create table public.teams (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  stall_days  int  not null default 7 check (stall_days > 0),
  created_at  timestamptz not null default now()
);

create table public.members (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  team_id     uuid not null references public.teams (id) on delete cascade,
  role        public.member_role not null,
  email       text not null,
  created_at  timestamptz not null default now()
);
create index members_team_idx on public.members (team_id);

create table public.invitations (
  id          uuid primary key default gen_random_uuid(),
  team_id     uuid not null references public.teams (id) on delete cascade,
  email       text not null,
  invited_by  uuid references auth.users (id) on delete set null,
  status      text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at  timestamptz not null default now()
);
create unique index invitations_team_email_idx
  on public.invitations (team_id, lower(email));

-- Hai hàm nhỏ: "tôi thuộc đội nào" và "tôi có phải owner không".
create function public.current_team_id() returns uuid
language sql stable security definer set search_path = ''
as $$ select team_id from public.members where user_id = auth.uid() $$;

create function public.is_owner() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (
  select 1 from public.members where user_id = auth.uid() and role = 'owner'
) $$;

-- Khi có tài khoản mới:
--   * có lời mời đang chờ cho email này -> vào đội với vai trò member
--   * chưa có đội nào (người đầu tiên)   -> tạo đội, người này là owner
--   * còn lại                            -> không vào đội nào, không thấy gì
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  inv public.invitations%rowtype;
  new_team uuid;
begin
  perform pg_advisory_xact_lock(7001);

  select * into inv from public.invitations
   where lower(email) = lower(new.email) and status = 'pending'
   order by created_at limit 1;

  if found then
    insert into public.members (user_id, team_id, role, email)
    values (new.id, inv.team_id, 'member', new.email);
    update public.invitations set status = 'accepted' where id = inv.id;
  elsif not exists (select 1 from public.teams) then
    insert into public.teams (name) values ('Đội của tôi') returning id into new_team;
    insert into public.members (user_id, team_id, role, email)
    values (new.id, new_team, 'owner', new.email);
  end if;
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Quyền xem / sửa (Row Level Security).
alter table public.teams       enable row level security;
alter table public.members     enable row level security;
alter table public.invitations enable row level security;

revoke all on public.teams, public.members, public.invitations from anon, authenticated;
grant select, update on public.teams       to authenticated;
grant select         on public.members     to authenticated;
grant select, insert, delete on public.invitations to authenticated;

create policy teams_select on public.teams
  for select to authenticated using (id = public.current_team_id());
create policy teams_update on public.teams
  for update to authenticated
  using (id = public.current_team_id() and public.is_owner())
  with check (id = public.current_team_id() and public.is_owner());

create policy members_select on public.members
  for select to authenticated using (team_id = public.current_team_id());

create policy invitations_select on public.invitations
  for select to authenticated
  using (team_id = public.current_team_id() and public.is_owner());
create policy invitations_insert on public.invitations
  for insert to authenticated
  with check (team_id = public.current_team_id() and public.is_owner());
create policy invitations_delete on public.invitations
  for delete to authenticated
  using (team_id = public.current_team_id() and public.is_owner());
