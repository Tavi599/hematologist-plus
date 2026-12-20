-- The details of a library example — its course name, patient and note — can be corrected after
-- upload. Only those three columns: the file, its parsed sheets, the version number and the
-- author stay as they were uploaded, so a version is still a faithful record of its sheet.
--
-- Who may correct them: whoever uploaded that version, whoever started the example (the author of
-- version 1), or the owner of the project.

grant update (course_name, patient_name, note) on public.sheet_examples to authenticated;

create policy "Edit example details" on public.sheet_examples for update to authenticated
using (
  public.is_admin()
  or author_id = (select auth.uid())
  or exists (
    select 1 from public.sheet_examples origin
    where origin.example_id = sheet_examples.example_id
      and origin.version = 1
      and origin.author_id = (select auth.uid())
  )
)
with check (
  public.is_admin()
  or author_id = (select auth.uid())
  or exists (
    select 1 from public.sheet_examples origin
    where origin.example_id = sheet_examples.example_id
      and origin.version = 1
      and origin.author_id = (select auth.uid())
  )
);
