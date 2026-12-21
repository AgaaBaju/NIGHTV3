-- In Supabase SQL Editor ausführen.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'user' check (role in ('user','moderator','admin','owner'))
);
create table if not exists public.rules (
  id uuid primary key default gen_random_uuid(),
  rule_number text not null,
  category text not null,
  title text not null,
  body text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
alter table public.rules enable row level security;
create or replace function public.is_owner()
returns boolean language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.profiles where id = auth.uid() and role = 'owner') $$;
create policy "Profiles readable by own user" on public.profiles for select using (id = auth.uid());
create policy "Rules readable by everyone" on public.rules for select using (true);
create policy "Owner inserts rules" on public.rules for insert with check (public.is_owner());
create policy "Owner updates rules" on public.rules for update using (public.is_owner()) with check (public.is_owner());
create policy "Owner deletes rules" on public.rules for delete using (public.is_owner());
insert into public.rules(rule_number,category,title,body,sort_order) values
('§ 01','Allgemein','Respektvoller Umgang','Behandle alle Spieler respektvoll. Beleidigungen, Diskriminierung und absichtliche Provokationen sind untersagt.',1),
('§ 02','Allgemein','Roleplay-Pflicht','Handle jederzeit so, dass eine glaubwürdige Roleplay-Situation entsteht.',2),
('§ 03','Roleplay','Powergaming','Unrealistische Handlungen oder das Erzwingen von Situationen ohne angemessene Reaktionsmöglichkeit sind untersagt.',3),
('§ 04','Roleplay','Metagaming','Informationen, die dein Charakter nicht innerhalb des Roleplays erhalten hat, dürfen nicht IC verwendet werden.',4),
('§ 05','Fraktionen','Verantwortung','Fraktionsmitglieder müssen die geltenden Serverregeln sowie ergänzende Fraktionsvorgaben beachten.',5);
-- Owner sicher einrichten:
-- 1) Zuerst in Supabase Authentication > Users deinen Benutzer anlegen.
-- 2) Die UUID dieses Benutzers kopieren und unten einsetzen:
-- insert into public.profiles (id, role) values ('DEINE-USER-UUID-HIER','owner');
