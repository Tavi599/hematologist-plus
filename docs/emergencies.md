# Emergencies: how to write an entry

Agreed 2026-12-21 with the physician: a separate section with the emergencies most common in
haemato-oncology, each with its information and an algorithm of actions. **One emergency, one
session.** UpToDate, read in the physician's own Chrome session, is the first source.

## What to do

1. Write `src/features/emergencies/entries/<id>.ts` with `export default` of an `Emergency`
   (`../types`). `<id>` is kebab-case and equals the `id` field. Nothing else has to be registered:
   the list, the route `#/emergencies/<id>` and the global search pick the file up.
2. Touch no shared file. Several sessions write entries at the same time.
3. `registry.test.ts` checks the entry: both languages, a source on every point and dose, arrows
   that land on a step, drugs and courses that exist in `data/`.

## Sources

- UpToDate first, through Claude in Chrome (the physician is signed in there). Read the whole
  topic, and the topics it sends to for the doses. Never enter a password or get past a CAPTCHA: if
  the page asks to sign in, stop and tell the physician.
- Then the current guideline of a society (BSH, ESMO, ASCO, ASTCT, EHA…) and the drug's label, to
  check the thresholds and doses. NCCN is read under the limits in `CLAUDE.md`.
- The repository is **public**. Paraphrase in our own words in both languages; never copy or
  translate sentences, tables or figures of UpToDate or NCCN. Thresholds and doses are facts and
  are kept exact. No patient data.

## Closed texts: `emergencies/<id>/article.<source>.uk.md`

Asked for on 2026-12-22: longer texts behind an emergency are kept like the UpToDate and NCCN
articles of a disease — in the private repository, in the table `emergency_articles`, read only
after signing in. The algorithm itself stays public, so it works at night without a password.

- `moz`: decrees of the Ministry of Health, **word for word**. Acts of state bodies are not protected
  by copyright (law 2811-IX, article 8). Copy from the document itself, name the decree, its date,
  the place and the link, mark omissions with […], and leave misprints as they are. Everything of
  ours is signed «Примітка редактора» or stands in the last section («Розбіжності з алгоритмом
  вище» / «Чого в наказах немає»). Check in the register of the State Expert Center (dec.gov.ua) that
  the document is in force. Translations of foreign guidelines in that register are not such acts.
- `uptodate`, `nccn`, `eviq`, `nssg`, `other`: our own words, exactly as for a disease. An original
  is stored only where its licence allows it (CC BY), with the attribution.
- An entry with such a text lists it: `articles: ['moz']`. Without it the page shows no closed block.
- `updatedOn` is the date the topic itself states ("last updated"), `checkedOn` the day it was read.

## Content rules

- Never invent a dose, threshold or grade. A source gives none: `dose: null`, or leave the grade
  out. Sources disagree: put both values with their sources into `remarks`.
- Adults. Doses with unit, route, rate and interval; renal and hepatic limits in `note`.
- The algorithm is what is read at the bedside: 4–8 steps, each a short imperative, with the time
  the source sets. Forks go into `branches`, with `next` when they lead to a step.
- `drugId` when `data/drugs/` has the drug; `regimenId` when the calculator has the course. A drug
  the catalog lacks is reported to the physician; adding it is a separate task, not this one.
- Ukrainian availability matters: where the first choice is not registered or hard to get, say so
  in `remarks`, with the State Register as the source, and give the alternative the source names.
- Units as in Ukraine (mmol/L, µmol/L), with the American ones in brackets when the source uses them.

## Language

Asked for by the physician on 2026-12-21: not clumsy, as clear as possible even to an intern or a
young doctor, close to the original, no overuse of abbreviations.

- **Reader: an intern alone on a night shift.** Every point is a whole sentence that can be acted on
  without looking anything up: what to do, with what, how much, how fast, and what to expect.
- **Say why** in half a sentence where the reason is not obvious ("rasburicase breaks uric acid down
  in the test tube too, so the sample goes to the laboratory on ice").
- **Natural Ukrainian**, the way a senior colleague explains it aloud. No calques of English word
  order, no chains of nouns, no telegraphic fragments joined by dashes and slashes. One thought to
  a sentence. Reread the finished text as a whole and rewrite whatever sounds translated.
- **Abbreviations only when they help.** Write the full words. An abbreviation is kept only if it
  is used several times on the page or stands on a laboratory form; at its first use in each
  section it follows the full name: «синдром лізису пухлини (СЛП)». In titles, step headings and
  branch conditions use full words. Units (мг, мл, ммоль/л) and names of regimens stay as they are.
- **Close to the original in meaning:** the same recommendations, order of steps, thresholds, doses,
  strength ("recommended", "may be considered", "avoid") and conditions as the source. Do not
  soften, sharpen, generalise or add what it does not say; do not drop a condition for brevity.
  Close in meaning is not a copy: the sentences are ours, as under "Sources".
- **One word for one thing across the entries:** «лейкемія», not «лейкоз»; «хіміотерапія», not
  «хімієтерапія»; «хворий» or «пацієнт», one of them within an entry.
