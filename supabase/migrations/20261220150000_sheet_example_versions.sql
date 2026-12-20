-- Versions of a library example. Updating an example never overwrites it: the new file is a new
-- row with the same example_id and the next version number, and every earlier version stays —
-- its file, its course name, patient and note, and who uploaded it — so a sheet changed by
-- mistake can always be got back, and the sheet before and after a change compared.
--
-- A row of the first version carries its own id as example_id. The library is empty when this
-- runs, so no existing row needs back-filling; the update below covers one that is not.

alter table public.sheet_examples add column example_id uuid;
alter table public.sheet_examples add column version integer;

update public.sheet_examples set example_id = id, version = 1 where example_id is null;

alter table public.sheet_examples alter column example_id set not null;
alter table public.sheet_examples alter column version set not null;
alter table public.sheet_examples add constraint sheet_examples_version_positive check (version >= 1);
-- Two colleagues updating one example at once: the second gets an error, not a lost version.
alter table public.sheet_examples
  add constraint sheet_examples_example_version_key unique (example_id, version);

create index sheet_examples_example_idx on public.sheet_examples (example_id, version desc);

-- A version is history: nobody edits one in place, not even its author. Every change is a new
-- version, and removing goes by the whole example.
drop policy "Edit own example" on public.sheet_examples;
revoke update on public.sheet_examples from authenticated;

-- Removing goes by the whole example, all its versions: by whoever started it (the author of
-- version 1) or by the owner of the project — not by a colleague who only added a version.
drop policy "Remove own example" on public.sheet_examples;
create policy "Remove own example" on public.sheet_examples for delete to authenticated using (
  public.is_admin()
  or exists (
    select 1 from public.sheet_examples origin
    where origin.example_id = sheet_examples.example_id
      and origin.version = 1
      and origin.author_id = (select auth.uid())
  )
);

-- The files of such an example go with it, whoever uploaded each version. The app removes the
-- files first, while the rows that name them are still there.
drop policy "Remove own sheet example file" on storage.objects;
create policy "Remove own sheet example file" on storage.objects for delete to authenticated using (
  bucket_id = 'sheet-examples'
  and (
    public.is_admin()
    or exists (
      select 1
      from public.sheet_examples stored
      join public.sheet_examples origin
        on origin.example_id = stored.example_id and origin.version = 1
      where stored.file_path = storage.objects.name
        and origin.author_id = (select auth.uid())
    )
  )
);
