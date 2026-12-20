-- A shared library of finished prescription sheets: an .xlsx a colleague corrected by hand (or
-- exported from Google Sheets) and wants the department to reuse. The file is kept as it was
-- uploaded, in the private «sheet-examples» bucket, and what the app read out of it (the tabs and
-- the order lines) is kept beside it, so the list can be searched and an example can be opened
-- as a free sheet without downloading the file again.
--
-- The course name is required; the patient's name and a note are not. By the owner's decision of
-- 2026-12-20 the patient's name is kept as it is written: the table is closed to anon and read
-- only by colleagues who are signed in.
--
-- The author is taken from the session, never from the form: author_id is checked against
-- auth.uid() by the insert policy, and the email beside it is what the list shows.

create table public.sheet_examples (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  author_id uuid not null references auth.users (id) on delete cascade,
  author_email text not null check (length(btrim(author_email)) > 0),
  course_name text not null check (length(btrim(course_name)) between 1 and 200),
  patient_name text check (patient_name is null or length(patient_name) <= 200),
  note text check (note is null or length(note) <= 5000),
  file_name text not null check (length(btrim(file_name)) between 1 and 255),
  -- Path of the file in the «sheet-examples» bucket: <author_id>/<uuid>.xlsx.
  file_path text not null unique check (length(file_path) between 1 and 400),
  file_size integer not null check (file_size > 0 and file_size <= 10485760),
  -- The Google Sheets link the file was taken from, when it was.
  source_url text check (source_url is null or length(source_url) <= 2000),
  -- The tabs and their order lines, as src/lib/sheet-example-parse.ts reads them.
  parsed jsonb not null
);
alter table public.sheet_examples enable row level security;

-- Shared with every colleague who is signed in; written and removed by its author, or by the
-- owner of the project.
create policy "Read signed in" on public.sheet_examples for select to authenticated using (true);
create policy "Write own example" on public.sheet_examples for insert to authenticated with check (
  author_id = (select auth.uid())
);
create policy "Edit own example" on public.sheet_examples for update to authenticated
  using (author_id = (select auth.uid()) or public.is_admin())
  with check (author_id = (select auth.uid()) or public.is_admin());
create policy "Remove own example" on public.sheet_examples for delete to authenticated using (
  author_id = (select auth.uid()) or public.is_admin()
);

revoke all on public.sheet_examples from anon, authenticated;
grant select, insert, update, delete on public.sheet_examples to authenticated;
grant select, insert, update, delete on public.sheet_examples to service_role;

create index sheet_examples_created_idx on public.sheet_examples (created_at desc);

-- The files themselves: a private bucket, 10 MB a file, spreadsheets only.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'sheet-examples',
  'sheet-examples',
  false,
  10485760,
  array['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet']
)
on conflict (id) do nothing;

create policy "Read sheet example files" on storage.objects for select to authenticated using (
  bucket_id = 'sheet-examples'
);
-- A file goes into the uploader's own folder only.
create policy "Upload own sheet example file" on storage.objects for insert to authenticated
with check (
  bucket_id = 'sheet-examples' and (storage.foldername(name))[1] = (select auth.uid())::text
);
create policy "Remove own sheet example file" on storage.objects for delete to authenticated using (
  bucket_id = 'sheet-examples'
  and ((storage.foldername(name))[1] = (select auth.uid())::text or public.is_admin())
);
