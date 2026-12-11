-- Social section: professional articles, cover descriptions for newsletters,
-- and the original source link for posts imported from Constant Contact.
-- Additive only: the site on main keeps working without these.

-- ---------------------------------------------------------------------------
-- Professional articles (citations). Titles are not translated.
-- ---------------------------------------------------------------------------
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null,
  authors text,
  journal text,
  year integer check (year between 1900 and 2100),
  citation text,
  url text,
  doi text,
  country_codes text[] not null default '{}',
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists articles_status_year_idx on public.articles (status, year desc);
drop trigger if exists articles_updated_at on public.articles;
create trigger articles_updated_at before update on public.articles for each row execute function public.set_updated_at();

alter table public.articles enable row level security;

drop policy if exists "articles: public read published" on public.articles;
create policy "articles: public read published" on public.articles for select to anon, authenticated using (status = 'published');
drop policy if exists "articles: staff read all" on public.articles;
create policy "articles: staff read all" on public.articles for select to authenticated using (public.is_staff());
drop policy if exists "articles: staff insert" on public.articles;
create policy "articles: staff insert" on public.articles for insert to authenticated with check (public.is_staff());
drop policy if exists "articles: staff update" on public.articles;
create policy "articles: staff update" on public.articles for update to authenticated using (public.is_staff()) with check (public.is_staff());
drop policy if exists "articles: admin delete" on public.articles;
create policy "articles: admin delete" on public.articles for delete to authenticated using (public.is_admin());

grant select on public.articles to anon;
grant select, insert, update, delete on public.articles to authenticated, service_role;

-- ---------------------------------------------------------------------------
-- New columns
-- ---------------------------------------------------------------------------
alter table public.mission_reports add column if not exists cover_alt_en text;
alter table public.mission_reports add column if not exists cover_alt_es text;
alter table public.posts add column if not exists source_url text;
