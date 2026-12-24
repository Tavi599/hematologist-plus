-- The interaction checker while it is being polished: closed to everyone but the readers named
-- by hand. Unlike the articles, a session is not enough, and neither is being an admin.

-- Who may open the checker. Filled in the SQL editor; who that is stays out of this repository.
create table public.interaction_readers (
  user_id uuid primary key references auth.users (id) on delete cascade,
  note text
);
alter table public.interaction_readers enable row level security;
-- A signed-in user may learn whether they themselves are on the list, and see nobody else.
create policy "Read own reader row" on public.interaction_readers for select to authenticated using (
  user_id = (select auth.uid())
);
revoke all on public.interaction_readers from anon, authenticated;
grant select on public.interaction_readers to authenticated;
grant select, insert, update, delete on public.interaction_readers to service_role;

-- One record of one source: any drug of side_a given with any drug of side_b.
create table public.drug_interactions (
  id text primary key check (id ~ '^[a-z0-9][a-z0-9_.-]*$'),
  source text not null check (source in ('fest', 'label')),
  side_a jsonb not null check (jsonb_typeof(side_a) = 'array' and jsonb_array_length(side_a) > 0),
  side_b jsonb not null check (jsonb_typeof(side_b) = 'array' and jsonb_array_length(side_b) > 0),
  level text not null
    check (level in ('contraindicated', 'avoid', 'dose_adjust', 'caution', 'no_action')),
  effect jsonb not null,
  mechanism jsonb,
  action jsonb,
  original jsonb,
  evidence text check (evidence in ('studies', 'studies_and_cases', 'cases', 'indirect')),
  text_checked boolean not null default false,
  sources jsonb not null
);
alter table public.drug_interactions enable row level security;
-- To open the checker to the department, replace the condition with (true) in a new migration.
create policy "Named readers only" on public.drug_interactions for select to authenticated using (
  exists (select 1 from public.interaction_readers where user_id = (select auth.uid()))
);
revoke all on public.drug_interactions from anon, authenticated;
grant select on public.drug_interactions to authenticated;
grant select, insert, update, delete on public.drug_interactions to service_role;

comment on column public.drug_interactions.original is
  'The wording of the source before translation, field by field; null when nothing was translated.';
comment on column public.drug_interactions.text_checked is
  'Whether a physician has compared the Ukrainian text with the source.';
