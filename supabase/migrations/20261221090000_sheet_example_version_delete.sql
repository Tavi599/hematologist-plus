-- One version of a library example can be removed on its own, not only the whole example.
--
-- Who may remove a version: whoever uploaded it, whoever started the example, or the owner of the
-- project. "Whoever started it" was the author of version 1; once version 1 itself may be removed,
-- it becomes the author of the earliest version that remains — so an example never ends up with
-- nobody but the owner able to look after it. Correcting the details follows the same rule.

drop policy "Remove own example" on public.sheet_examples;
create policy "Remove own example" on public.sheet_examples for delete to authenticated using (
  public.is_admin()
  or author_id = (select auth.uid())
  or exists (
    select 1 from public.sheet_examples origin
    where origin.example_id = sheet_examples.example_id
      and origin.version = (
        select min(earliest.version) from public.sheet_examples earliest
        where earliest.example_id = sheet_examples.example_id
      )
      and origin.author_id = (select auth.uid())
  )
);

drop policy "Edit example details" on public.sheet_examples;
create policy "Edit example details" on public.sheet_examples for update to authenticated
using (
  public.is_admin()
  or author_id = (select auth.uid())
  or exists (
    select 1 from public.sheet_examples origin
    where origin.example_id = sheet_examples.example_id
      and origin.version = (
        select min(earliest.version) from public.sheet_examples earliest
        where earliest.example_id = sheet_examples.example_id
      )
      and origin.author_id = (select auth.uid())
  )
)
with check (
  public.is_admin()
  or author_id = (select auth.uid())
  or exists (
    select 1 from public.sheet_examples origin
    where origin.example_id = sheet_examples.example_id
      and origin.version = (
        select min(earliest.version) from public.sheet_examples earliest
        where earliest.example_id = sheet_examples.example_id
      )
      and origin.author_id = (select auth.uid())
  )
);

-- A version's file goes with it, removed first while its row still names it.
drop policy "Remove own sheet example file" on storage.objects;
create policy "Remove own sheet example file" on storage.objects for delete to authenticated using (
  bucket_id = 'sheet-examples'
  and (
    public.is_admin()
    or exists (
      select 1
      from public.sheet_examples stored
      where stored.file_path = storage.objects.name
        and (
          stored.author_id = (select auth.uid())
          or exists (
            select 1 from public.sheet_examples origin
            where origin.example_id = stored.example_id
              and origin.version = (
                select min(earliest.version) from public.sheet_examples earliest
                where earliest.example_id = stored.example_id
              )
              and origin.author_id = (select auth.uid())
          )
        )
    )
  )
);
