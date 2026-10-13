create type public.app_role as enum ('admin', 'user');
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;
create policy "Users read own roles" on public.user_roles for select to authenticated using (user_id = auth.uid());

create or replace function public.assign_owner_admin()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  if lower(new.email) = 'darrelmucheri@gmail.com' then
    insert into public.user_roles (user_id, role) values (new.id, 'admin') on conflict do nothing;
  end if;
  return new;
end $$;
create trigger on_auth_user_created_admin after insert on auth.users
for each row execute function public.assign_owner_admin();

create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = public as $$ begin new.updated_at = now(); return new; end $$;

create table public.site_settings (
  key text primary key,
  value text not null default '',
  updated_at timestamptz not null default now()
);
create table public.designs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Logo',
  description text not null default '',
  image_url text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create table public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  content text not null default '',
  cover_url text,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger posts_touch before update on public.posts for each row execute function public.touch_updated_at();
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null default '',
  description text not null default '',
  tags text[] not null default '{}',
  url text,
  repo text,
  visual text not null default 'ai',
  image_url text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create table public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  level int not null default 80,
  group_title text not null default 'Tools & automation',
  mark text not null default '',
  sort_order int not null default 0
);

grant select on public.site_settings, public.designs, public.projects, public.skills to anon, authenticated;
grant select on public.posts to anon, authenticated;
grant insert, update, delete on public.site_settings, public.designs, public.projects, public.skills, public.posts to authenticated;
grant all on public.site_settings, public.designs, public.projects, public.skills, public.posts to service_role;

alter table public.site_settings enable row level security;
alter table public.designs enable row level security;
alter table public.posts enable row level security;
alter table public.projects enable row level security;
alter table public.skills enable row level security;

create policy "Public read settings" on public.site_settings for select to anon, authenticated using (true);
create policy "Public read designs" on public.designs for select to anon, authenticated using (true);
create policy "Public read projects" on public.projects for select to anon, authenticated using (true);
create policy "Public read skills" on public.skills for select to anon, authenticated using (true);
create policy "Public read published posts" on public.posts for select to anon, authenticated using (published = true);
create policy "Admin reads all posts" on public.posts for select to authenticated using (public.has_role(auth.uid(), 'admin'));

create policy "Admin writes settings" on public.site_settings for all to authenticated using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
create policy "Admin writes designs" on public.designs for all to authenticated using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
create policy "Admin writes posts" on public.posts for all to authenticated using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
create policy "Admin writes projects" on public.projects for all to authenticated using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
create policy "Admin writes skills" on public.skills for all to authenticated using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

insert into public.site_settings (key, value) values ('resume_url', '/darrell-mucheri-resume.pdf');

insert into public.projects (name, category, description, tags, url, repo, visual, sort_order) values
('Fundo AI', 'FULL-STACK / AI PRODUCT', 'An AI study companion used by 2,000+ students across Zimbabwe. It turns past papers and topics into notes, quizzes and chat sessions.', '{AI,Full-Stack,Node.js}', 'https://fundoai.synapex.co.zw', null, 'ai', 1),
('St. Mary’s High School', 'FULL-STACK / EDUCATION', 'The complete website for St. Mary’s High School, Harare — a 63-year institution of 1,261 students. Admissions, history and school life, shipped end to end.', '{Full-Stack,React,"Web Design"}', 'https://stmarys.synapex.co.zw', null, 'school', 2),
('WA-OTP-BOT', 'AUTOMATION / MESSAGING', 'Connecting websites with WhatsApp. A Baileys-powered bot that delivers one-time passwords for third-party platforms.', '{JavaScript,Baileys,Node.js}', null, 'WA-OTP-BOT', 'bot', 3),
('Zero-Ping', 'DEVELOPER TOOLS / MONITORING', 'A little peace of mind for your deployments. Regular ping requests keep free hosted instances awake and online.', '{JavaScript,Monitoring,Automation}', null, 'Zero-Ping', 'ping', 4),
('Panorama Maths', 'WEB DEVELOPMENT / EDUCATION', 'Bringing learning online. A web experience for Panorama Maths Tutors, connecting students with maths tutoring.', '{TypeScript,"Web Development"}', null, 'Panorama-Maths-Tutors', 'maths', 5);

insert into public.skills (name, level, group_title, mark, sort_order) values
('JavaScript', 92, 'Languages', 'JS', 1), ('TypeScript', 85, 'Languages', 'TS', 2), ('Python', 80, 'Languages', 'Py', 3),
('React', 82, 'Front end', 'Re', 4), ('HTML & CSS', 94, 'Front end', '</>', 5),
('Node.js', 88, 'Back end & data', 'N', 6), ('Databases & APIs', 84, 'Back end & data', 'DB', 7),
('Git & GitHub', 87, 'Tools & automation', 'Git', 8), ('AI integration', 82, 'Tools & automation', 'AI', 9), ('WhatsApp automation (Baileys)', 90, 'Tools & automation', 'WA', 10),
('Logo design', 88, 'Graphic design', 'Lg', 11), ('Flyers & posters', 86, 'Graphic design', 'Fl', 12), ('Brand identity', 82, 'Graphic design', 'Br', 13);