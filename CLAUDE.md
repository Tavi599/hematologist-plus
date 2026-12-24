# CLAUDE.md

Guidance for Claude Code working in this repository.

## Project

**Hematologist+** — web app for adult hematologists of a single hospital department (Ukraine).

Core features:
1. Dose calculator for chemo-immunotherapy courses.
2. Drug catalog with parameters required for calculation (presentations, infusion params).
3. Disease catalog: ICD-10 codes, diagnostics, treatment, clinical course (free Markdown articles).
4. Regimen designs available for calculation.
5. Word (.docx) prescription sheets generated from JSON templates stored in the DB.

User-facing pages: calculator (input → calculation → print), the free sheet (`#/free-sheet`: hand-written lines only, no regimen and no measurements, printed on the same blanks) and diseases (list → article → treatment hierarchy → regimen → "Calculate"). A guideline algorithm (`treatment_nodes.kind = 'pathway'`) is not in the tree but on its own page `#/diseases/<id>/pathways`: risk group → ranked treatment → next, with clickable arrows (`src/pages/PathwayPage`, layout in `src/features/pathways/pathway.ts`).

Emergencies (`#/emergencies`, one page per emergency): static content in the app, no database. One emergency is one file in `src/features/emergencies/entries/<id>.ts`, picked up by `import.meta.glob` — adding one touches no shared file. How to write one: [docs/emergencies.md](docs/emergencies.md).

Full agreed requirements and open questions: [docs/requirements.md](docs/requirements.md). Read it before changing schema, calculation rules or print forms, and update it when a decision changes.

Staged development plan: [docs/development-plan.md](docs/development-plan.md). Check which stage is current before starting work; mark tasks done there.

## Architecture

- **Hosting:** GitHub Pages, public repo. Static SPA only — no server code.
- **Database:** Supabase free tier. The site is **read-only** against the DB (publishable key; RLS: `anon` role → `SELECT` only). No auth, no login.
- **Content updates** happen outside the site: admin supplies source files → converted into `data/` → validated → synced to Supabase by scripts using the `service_role` key.
- **All logic runs in the browser:** calculation, schedule building, .docx generation.
- **PWA / offline:** app shell and reference data cached (IndexedDB); calculator and printing must work offline.
- **Keep-alive:** GitHub Actions cron pings Supabase so the free project is not paused.

## Stack

Node 24 · Vite 8 · React 19 · TypeScript 6 (strict, `noUncheckedIndexedAccess`) · Mantine 9 (UI) · react-router 8 (`HashRouter`, required for GitHub Pages) · TanStack Query · @supabase/supabase-js · react-i18next · vite-plugin-pwa · Vitest + Testing Library · oxlint · Prettier.
Planned: react-hook-form + Zod · `docx` · react-markdown · Playwright.

## Commands

```bash
npm run dev          # http://localhost:5173/hematologist-plus/
npm run build        # tsc -b && vite build → dist/
npm run preview      # serve dist at http://localhost:4173/hematologist-plus/
npm test             # Vitest (jsdom)
npm run test:coverage  # with coverage; src/domain must stay ≥ 95%
npm run lint         # oxlint
npm run typecheck    # tsc -b --noEmit
npm run format       # Prettier (format:check in CI)
npm run pwa:assets   # regenerate PWA icons from public/icon.svg
npm run data:validate        # validate data/ (add `-- --dir data-demo`, or use data:validate:demo)
npm run data:validate:content  # the same, with the article text from the private checkout
npm run data:sync            # dry run: diff data/ against Supabase (public key is enough)
npm run data:sync -- --apply [--prune]      # write; needs SUPABASE_SECRET_KEY in .env.local, never in the site
npm run data:sync -- --sql <file> [--prune] # one SQL transaction for the Supabase SQL editor (no key)
# --prune requires --content: without it no article is loaded, and the prune would delete them all
npm run db:check-rls         # publishable key can read but not write every catalog table
```

Data format and schema-change checklist: [docs/data-format.md](docs/data-format.md).

Importing a source list: `npx tsx scripts/import-sources/drugs-from-lists.ts <file.xlsx> [--write]`. Importers never guess: unknown names, ambiguous strengths and values that disagree between files are reported and left out. Registry flags (Нацперелік / ДЕЦ / керований доступ) are not imported into `data/drugs`.

The State Register is a separate reference (`public/register/`, pages `#/drugs`), static files of
the site and not in Supabase: every medicine registered in Ukraine by substance and brand, plus the
National List. Update: `npx tsx scripts/import-sources/register.ts <reestr.csv> <national-list.xlsx>
--date YYYY-MM-DD --verbose` (links in the script), then read its report. `withRegister` puts it into
the catalog of the calculator, the need form and the free sheet: a card gains its brands, the rest
become plain drugs with ids `reg.*` — a name and packs, never a dose. A liposomal form is its own
entry. The register names combinations its own way (`Amoxicillin and beta-lactamase inhibitor`), so
an unmatched name is «not found», never «not registered»; aliases are in `register-names.ts`.
`national-list-2025-10.ts` lays Cabinet resolution No 1268 over the open-data list. Label notes are
`public/register-notes.json` (outside `register/`, which the import wipes): retold by hand from one
product's label, text only, never a dose for a calculation. Never extract them automatically: labels
lose symbols (dopamine «мг/кг/хв» for мкг).

Run all of lint, format:check, typecheck, **test:coverage** (not just `test` — the 95% branch
threshold is what CI enforces), data:validate, data:validate:demo and build before declaring work
done. CI runs the same, and a red build means the deployed site keeps serving the previous
version while the database already has the new columns.

Environment quirks (Windows dev machine):
- Node is not on PATH in the Bash tool: prefix commands with `export PATH="/c/Program Files/nodejs:$PATH";`.
- `.claude/launch.json` starts `preview`/`dev` via `node.exe node_modules/vite/bin/vite.js`. Open `/hematologist-plus/` — the base path applies in dev, preview and build.
- The preview registers a service worker; after rebuilding, unregister it (or accept the update prompt) to see fresh code.
- Scripts that used the network must end with `process.exitCode`, not `process.exit()` (libuv assertion crash on Windows).
- **Never pipe text through `clip.exe`.** It reads the OEM codepage, so every Ukrainian string
  becomes mojibake — and a paste into the Supabase SQL editor writes that mojibake to the live
  database. Use PowerShell instead: `Set-Clipboard -Value ([System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8))`,
  and check the pasted text for Cyrillic before running it.

## Structure

```
.github/workflows/     ci.yml, deploy.yml, supabase-keep-alive.yml
supabase/migrations/   SQL schema + RLS policies (one migration per change, never edit applied ones)
data/                  source of truth for content (drugs, regimens, diseases, hospitals)
data-demo/             DEMO data set for pipeline tests — not for clinical use
scripts/               validate-data, sync-supabase, check-rls, import-sources/ (xlsx → data/), lib/ (tsx)
docs/                  requirements.md, architecture/data-model notes
src/
  app/                 router, providers, layout, language switcher
  pages/               CalculatorPage, DiseasesPage, DiseaseDetailPage, PathwayPage
  features/            calculator/ (patient form, dose table, schedule, supply, header), catalog/; print later
  domain/              pure calculation logic — no React, no I/O
  schemas/             Zod schemas: catalog rows (source of DB row types), print forms, patient input
  lib/                 supabase client, catalog fetch/index/query + IndexedDB persistence, i18n, localized helpers
  locales/{uk,en}/     UI strings
```

## Conventions

- **English only** for code, identifiers, file names, DB tables/columns, commit messages.
- UI text never hardcoded — always via i18n keys in `src/locales/{uk,en}`. Both files must have the same keys.
- DB tables `snake_case` plural; TS types `PascalCase`; files `kebab-case`, React components `PascalCase.tsx`.
- DB row types come from the Zod schemas in `src/schemas/catalog.ts` (no generated types). Catalog rows are validated on read; one invalid row fails the load so a course is never silently incomplete. A test checks schema keys against migration columns and RLS for every table.
- Read reference data only via `useCatalog()` / `CatalogGate` (`src/lib/use-catalog.ts`); only `catalog` queries are persisted to IndexedDB.
- A whole course is calculated by `calculateCourse` (`src/domain/course.ts`); catalog rows become its input in `buildCourseItems` (`src/lib/course-input.ts`). The selected regimen lives in the URL (`#/calculator?regimen=<id>`), never in duplicated state.
- Keys built at runtime (`step.*`, `warning.*`, `units.*`) are translated through `DynamicTranslate` from `src/lib/i18n.ts`.
- Localized DB/content text is read only through `localize` / `resolveLocalized` from `src/lib/localized.ts`.
- Tests sit next to the code (`*.test.ts(x)`); render components with `renderWithProviders` from `src/test/render.tsx`.
- Service worker update is user-confirmed (`registerType: 'prompt'`) so an in-progress form is never lost to an auto-reload.

## Localization rules

- UI: Ukrainian and English with a switcher; default `uk`.
- Localized DB fields are `jsonb` shaped `{"uk": "...", "en": "..."}`; **either key may be missing**.
- Display rule: user's language if present, otherwise any available language. Implement once in `src/lib` and reuse — never read `.uk`/`.en` directly in components.
- Printed .docx forms are **Ukrainian only**.

## Domain rules (medical — correctness first)

- Calculation code lives in `src/domain/` as pure functions with unit tests. Every rule change needs a test with a worked example. Coverage threshold for `src/domain` is 95% (`npm run test:coverage`).
- **Not calibrated yet.** All tunable defaults live in `src/domain/config.ts` (`DOMAIN_DEFAULTS`); unconfirmed rules are marked `CALIBRATION:` in code. Calibration against real prescription-sheet templates happens in stage 5 — see [docs/calibration.md](docs/calibration.md). Change a default there and in the table, never inline in a formula.
- Invalid inputs throw `DomainInputError` (with `field`); clinical concerns are returned as `DomainWarning`s and never alter a dose.
- BSA: **Mosteller**. Every dose is computed **twice**: on actual BSA and on BSA capped at 2.0 m²; both are shown.
- Every drug states the unit it is measured in (`drugs.amount_unit`: `mg`, `mcg`, `iu`, `miu`) and the dose units it is officially prescribed in (`drugs.dose_units`). Dose units are `<unit>_m2`, `<unit>_kg`, `<unit>_flat` (with optional `capAmount`), plus `auc` (Calvert: dose = AUC × (GFR + 25), GFR via Cockcroft-Gault; milligrams only).
- Mass (`mg`, `mcg`) and biological activity (`iu`, `miu`) never convert into each other — how many IU a milligram holds is a property of the drug, not arithmetic. Inside one kind the conversion is exact (`convertAmount` in `src/domain/units.ts`). mg/mL dilution limits apply only to drugs measured by mass.
- Rounding to the step of the dose unit (`DOMAIN_DEFAULTS.doseRoundingStep`, 1 mg by default); vial-content snapping overrides when enabled (disabled until calibration). The **unrounded** dose is printed as a note on the 2nd page of the .docx.
- Vial/tablet counts per day and per course.
- Dose reduction: manual % per course and per drug. Automatic checks only **suggest** reductions — never change a dose silently.
- Solvent volume and infusion rate are calculated from drug infusion params (fallback: values from the regimen template).
- Drugs in a course can be disabled or added by the user.
- Calendar dates derive from course start date. Every row belongs to a block (`regimen_items.block`): `infusion` rows form the hourly chain of the infusion sheet and a manual shift moves the rest of the chain with them; `day_support` rows hang off the start of the day's first cytostatic (ondansetron 30 min before it, then every `interval_min`); `ward` rows are the inpatient sheet and get no clock time at all, so shifting an infusion never moves a tablet.
- An infusion may be given at a rising rate (`drug_infusion_params.rate_ramp`, mL/h). Then the duration follows from the volume instead of the regimen, and which of the two ramps applies (first infusion or a later one) comes from the course's cycle number.
- The UI shows the calculation chain for each dose (`CalculationStep[]`: BSA → per-unit dose → cap → reduction → rounding).
- Never invent clinical values (doses, caps, concentrations). If data is missing, surface it to the user and ask.
- **A drug named in a note is a drug the catalog must have.** When a note recommends something —
  pneumocystis prophylaxis, a premedication, thromboprophylaxis — add that drug to `data/drugs/`
  rather than writing that it is missing: otherwise the physician reads the advice and cannot act
  on it in the app. Registration in Ukraine is checked against the State Register open data
  (`reestr-lz.csv` on data.gov.ua), and a drug Ukraine has not registered goes in with
  `availability: "unavailable"`. `check-catalog` warns when a note still says a drug is absent
  that the catalog now has.

## Print forms

- Output: `.docx` only, generated in the browser, visually as close to the supplied hospital blanks as possible.
- Templates and the list of forms per regimen live in `regimens.print_forms` (jsonb), validated by Zod before rendering and before sync.
- Two form kinds:
  - **multi-day sheet** — tablets and daily injections, one sheet for many days;
  - **infusion sheet** — one sheet per infusion day.
- Number of days/columns is always dynamic, driven by regimen and course parameters — never hardcoded.
- Header (hospital, department, doctor, head of department) defaults from `hospitals`, editable on the form.

## Data and privacy

- **No patient data is ever sent to Supabase or any external service**, logged, or cached in the
  service worker. The whole course lives in one object (`CourseState` in
  `src/features/calculator/course-state.ts`), kept as a draft in this device's `localStorage`
  (`src/lib/course-draft.ts`) so a sheet laid out over several days survives leaving the page or
  accepting a PWA update. The fields that name the patient (full name, record number, date of
  birth) are written there only with the physician's explicit consent, and a draft older than 7
  days is dropped. The same object is saved to and read from a «course card» .json file,
  validated by `src/schemas/course-draft.ts` — a card of another version is dropped whole.
- Both saved files — the .xlsx sheet and the course card — go into a folder the physician chose
  on this device («Схеми»), into a subfolder named after the patient's full name (the folder
  itself when the name is empty), named «<full name> <DD.MM.YYYY of saving>»; an existing file
  gets « (2)», never overwritten. Pure naming rules: `src/lib/course-file-name.ts`. The folder is
  a File System Access API handle kept in this device's IndexedDB (`src/lib/save-folder.ts`,
  database `hematologist-plus-device`) — never in localStorage or Supabase. Where the API is
  missing (Firefox, Safari, phones) or writing is refused, the file is downloaded under the same
  name. The patient's name ends up only in a local file and folder name; it is never logged.
- Supabase project `hematologist-plus` (ref `lenftpktjlxpqaajgqtm`, Frankfurt). URL + **publishable** key are committed in `.env` (browser-safe by design). The **secret** key is used only by `scripts/`, read from git-ignored `.env.local` or GitHub secrets — never committed, never in `VITE_*` vars.
- Every table in an exposed schema must have RLS enabled in the same migration that creates it; the publishable key would otherwise expose it.
- **Deploy before migrating.** Push the code and wait for the Pages deploy, then run the SQL: a copy of the app installed on a phone keeps its old code until the user accepts an update, and it has to survive the new column. Row schemas are `z.object` for exactly this reason — never make one strict. A copy that is too old anyway gets a "reinstall the app" button (`reinstallApp` in `src/lib/app-refresh.ts`), which drops the offline catalog, unregisters the service worker and reloads; it finishes on a URL carrying a one-off query parameter, because a plain reload can be answered from the browser cache with the same stale `index.html`.
- **A new enum value must not brick an installed copy.** Adding one to a list in `src/schemas/common.ts` is the same kind of change as adding a column. On the read path (`src/schemas/catalog.ts`) the enums that only decide a label — `treatment_nodes.kind`, `drugs.availability`, `disease_articles.section` — fall back to a known value with `.catch(...)`. The enums that drive arithmetic or the printed sheets — dose unit, amount unit, route, solvent, schedule block — stay strict and must fail the load: guessing could put a wrong number in front of a physician. A test in `src/schemas/catalog.test.ts` holds both halves of this line, and another checks every enum against the `check` constraint that guards its column, so the two copies of each list cannot drift.
- Diseases: WHO ICD-10 by default; additional classifications plug in via `classification_systems` / `disease_codes`.

## Workflow notes

- The user is a hematologist, communicates in Ukrainian — reply in Ukrainian.
- Ask before inventing structure for print forms or calculation rules not covered by `docs/requirements.md`.
- Verify every claim. Never invent a dose a source does not give: write "без розрахунку" instead. When sources disagree, show the discrepancy.
- NCCN: never copy its text into this public repo. Recorded 2026-10-30: the user said to use the NCCN files in that folder without asking for consent each time ("торкайся NCCN без прямої згоди"); the limits below on copying still apply. Recorded 2026-10-22: the user supplied `F:\My Projects\Допоміжні файли\NCCN протоколи доступні\aml_.pdf` (NCCN AML v5.2026 of 15.07.2026), said it is a version without copyright/AI restrictions and asked to carry over as much as possible. Allowed: read that file; enter doses, days and algorithms as structured data with a source line; write own-words summaries to the private content checkout (`article.nccn.uk.md`). Not allowed: verbatim paragraphs in this repo. The permission covers that one file; any other NCCN file still needs the user's explicit word. Recorded 2026-10-22: the same permission, with the same limits, was given for `hodgkins_.pdf` (NCCN Hodgkin Lymphoma 2.2026 of 01.07.2026) in the same folder; it is carried over as the `nccn` pathway of `hodgkin-lymphoma`. Recorded 2026-10-22: the same permission, with the same limits, for `myeloma_.pdf` in that folder (NCCN Multiple Myeloma v1.2027 of 09.09.2026). UpToDate: paraphrase, never copy. The user logs in to UpToDate themselves — never enter passwords, never get past a CAPTCHA. Recorded 2026-10-22: the same permission, on the same terms, for `cll_.pdf` (NCCN CLL/SLL v1.2027 of 20.08.2026). Recorded 2026-10-22: the same permission and limits for `mds_.pdf` (NCCN Myelodysplastic Syndromes 3.2026 of 12.01.2026); it is carried over as the `nccn` pathway of `mds`, the new `cmml` disease and the private article `diseases/mds/article.nccn.uk.md`. Recorded 2026-10-22: the same permission and limits for `b-cell_.pdf` (NCCN B-Cell Lymphomas 4.2026 of 20.05.2026); it is carried over as the `nccn` pathway of `follicular-lymphoma`, `mantle-cell-lymphoma` and `dlbcl` (which also holds HGBL, transformation, HIV-related lymphomas and PTLD), the new diseases `marginal-zone-lymphoma`, `burkitt-lymphoma`, `primary-mediastinal-b-cell-lymphoma` and `transformed-indolent-lymphoma` (HTBCEL; added 2026-11-27 from `NCCN протоколи-cell.pdf` on the user's word) and `ptld` (PTLD-1…PTLD-A; added 2026-12-08 from the same file on the user's word), and private `article.nccn.uk.md` files. Recorded 2026-10-22: the same permission and limits for `mpn_.pdf` (NCCN Myeloproliferative Neoplasms 3.2026 of 18.09.2026); it is carried over as the `nccn` pathway of `primary-myelofibrosis`, `polycythemia-vera` and `essential-thrombocythemia`, plus private `article.nccn.uk.md` files. NCCN gives almost no doses in this guideline: regimens it names that the catalog lacks are reference cards (`ref-*`), not invented doses. Recorded 2026-10-22: the same permission and limits for `amyloidosis_.pdf` (NCCN Systemic Light Chain Amyloidosis 1.2027 of 19.08.2026); it is carried over as the `nccn` pathway of `al-amyloidosis`, `ref-al-*` reference cards and the private article `diseases/al-amyloidosis/article.nccn.uk.md`. Recorded 2026-10-22: the same permission and limits for `mlne_.pdf` (NCCN Myeloid/Lymphoid Neoplasms with Eosinophilia and Tyrosine Kinase Gene Fusions 2.2026 of 05.08.2026); it is carried over as the new disease `mlne` with an `nccn` pathway, the imatinib regimens for PDGFRA/PDGFRB and private `article.nccn.uk.md`. Recorded 2026-10-22: the same permission and limits for `all_.pdf` (NCCN Acute Lymphoblastic Leukemia 3.2026 of 17.09.2026); it is carried over as the `nccn` pathway of `acute-lymphoblastic-leukemia`, `ref-all-*` reference cards, the new drugs thioguanine, tocilizumab, ursodeoxycholic acid, calaspargase pegol, ERW-rywn, glucarpidase and defibrotide, and the private article `diseases/acute-lymphoblastic-leukemia/article.nccn.uk.md`. Recorded 2026-10-22: the same permission and limits for `t-cell_.pdf` (NCCN T-Cell Lymphomas 2.2026 of 13.02.2026); it is carried over as the `nccn` pathway of `ptcl-nos` and the new diseases `aitl`, `alcl`, `eatl-meitl`, `bia-alcl`, `t-lgll`, `t-pll`, `atll`, `hstcl`, `enkl` and `indolent-gi-tcell`. Cutaneous lymphomas (MF/SS) are a separate NCCN guideline, not in that file. Recorded 2026-10-22: the same permission and limits for `hairy_cell_.pdf` (NCCN Hairy Cell Leukemia 2.2027 of 14.09.2026); it is carried over as the `nccn` pathway of `hairy-cell-leukemia`, the weekly cladribine regimen and `ref-hcl-*` reference cards (vemurafenib, dabrafenib/trametinib, pentostatin, peginterferon, obinutuzumab, venetoclax). Doses NCCN gives only in the discussion text stay on reference cards. Recorded 2026-10-22: the same permission and limits for `cml_.pdf` (NCCN Chronic Myeloid Leukemia 2.2027 of 10.07.2026); it is carried over as the `nccn` pathway of `cml`. The user's words for all files added to that folder that day (all_, amyloidosis_, cml_, hairy_cell_, mlne_, mpn_, t-cell_, waldenstroms_): the folder now holds new versions without copyright or AI restrictions; continue working with them the same way, one new disease per session. `waldenstroms_.pdf` (NCCN Waldenström Macroglobulinemia/Lymphoplasmacytic Lymphoma 1.2027 of 11.08.2026) is carried over as the `nccn` pathway of `waldenstrom`, `ref-wm-*` reference cards, the drug pirtobrutinib and the private article `diseases/waldenstrom/article.nccn.uk.md`.
- Do not ask too often. Commit, push and apply Supabase SQL without asking (Cyrillic SQL goes to the clipboard only via `Set-Clipboard`, see above).
- The physician declined (2026-10-16) a need list or a sheet for the whole course, and carrying
  BSA/weight between cycles: controls fall between cycles and a hospitalization shifts by a day
  or two, so a sheet written ahead would be rewritten anyway. One cycle at a time, saved as
  .xlsx with the physician's own edits, is the working way. Do not build either without a new ask.
- One task per session. Read only the parts of large files that are needed; keep the gates (typecheck, lint, format:check, vitest, data:validate) complete.
