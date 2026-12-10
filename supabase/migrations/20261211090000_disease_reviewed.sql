-- The day each material of a disease was last checked against its source: the physician sees it
-- on the buttons that open the materials and knows how far to trust the text.
-- Public and next to the disease, not on the private article rows: the buttons are drawn before
-- a sign-in too, and the NCCN pathways are not an article at all.
alter table public.diseases
  add column reviewed_json jsonb not null default '{}'::jsonb;

comment on column public.diseases.reviewed_json is
  'Day of the last full check per material: {"own":"2026-11-20","nccn":"2026-10-24","pathway":"2026-10-24","uptodate":"2026-12-10"}. Small corrections do not change it.';
