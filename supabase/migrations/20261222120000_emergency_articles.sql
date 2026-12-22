-- Closed texts of the emergencies: extracts from official documents quoted word for word, and what
-- the department wrote from other guidelines. The emergencies themselves are static content of the
-- app, so emergency_id is the name of a file there and has no table to refer to.
-- The same access as public.disease_articles: nothing without a session, read only with one.
create table public.emergency_articles (
  id text primary key check (id ~ '^[a-z0-9][a-z0-9_.-]*$'),
  emergency_id text not null check (emergency_id ~ '^[a-z0-9][a-z0-9-]*$'),
  language text not null check (language in ('uk', 'en')),
  body text not null check (length(btrim(body)) > 0),
  sort_order integer not null default 0,
  section text not null
    check (section in ('moz', 'own', 'nccn', 'uptodate', 'eviq', 'nssg', 'other')),
  unique (emergency_id, language, section)
);

alter table public.emergency_articles enable row level security;

-- No policy for anon: without a session the table is empty, whatever the request.
create policy "Signed-in read" on public.emergency_articles for select to authenticated using (true);

revoke all on public.emergency_articles from anon, authenticated;
grant select on public.emergency_articles to authenticated;
grant select, insert, update, delete on public.emergency_articles to service_role;

comment on column public.emergency_articles.section is
  'moz = extracts from decrees of the Ministry of Health, word for word; the rest as in disease_articles.section. The text of a protected guideline is not stored.';
