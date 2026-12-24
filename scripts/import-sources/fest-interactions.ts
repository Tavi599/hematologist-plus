/**
 * Interactions of the Norwegian FEST register (Norwegian Medical Products Agency, licence NLOD)
 * between drugs of the catalog → records of the interaction checker in the private checkout.
 *
 *   npx tsx scripts/import-sources/fest-interactions.ts <fest251.xml> <content dir> <YYYY-MM-DD read>
 *
 * Reads, in `<content dir>/interactions/fest/`:
 *   drug-atc.json       catalog drug id → its ATC codes;
 *   translations*.json  Norwegian sentence → Ukrainian sentence;
 *   corrections.json    record id → field → [text, replacement], for a mistake of FEST itself in one
 *                       record. The replacement says what the original has. Optional.
 * Writes `<content dir>/interactions/fest.json`, and `untranslated.txt` next to the inputs. A
 * record with one sentence missing is left out whole and reported: half a warning is worse than
 * none, because it reads as a complete one.
 */
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

import type { DrugInteractionRow } from '../../src/schemas/catalog'
import {
  type Corrections,
  correctText,
  type FestField,
  missingSentences,
  parseFest,
  translateText,
} from '../lib/fest'

const LEVEL = { '1': 'avoid', '2': 'caution', '3': 'no_action' } as const
const EVIDENCE: Record<string, DrugInteractionRow['evidence']> = {
  Interaksjonsstudier: 'studies',
  'Interaksjonsstudier og kasusrapporter': 'studies_and_cases',
  Kasusrapporter: 'cases',
  'Indirekte data': 'indirect',
}

const [xmlFile, contentDir, readOn] = process.argv.slice(2)
if (!xmlFile || !contentDir || !readOn) throw new Error('usage: <fest.xml> <content dir> <date>')
const dir = join(contentDir, 'interactions', 'fest')
const readJson = (name: string) => JSON.parse(readFileSync(join(dir, name), 'utf8'))

const drugsByAtc = new Map<string, string[]>()
for (const [drug, codes] of Object.entries(readJson('drug-atc.json') as Record<string, string[]>)) {
  for (const code of codes) drugsByAtc.set(code, [...(drugsByAtc.get(code) ?? []), drug])
}
const translations = new Map<string, string>()
for (const name of readdirSync(dir).filter((name) => /^translations.*\.json$/.test(name))) {
  for (const [no, uk] of Object.entries(readJson(name) as Record<string, string>)) {
    translations.set(no, uk)
  }
}

const corrections: Corrections = existsSync(join(dir, 'corrections.json'))
  ? readJson('corrections.json')
  : {}

const rows: DrugInteractionRow[] = []
const missing = new Set<string>()
let skipped = 0
for (const entry of parseFest(readFileSync(xmlFile, 'utf8'))) {
  const [a, b] = entry.sides.map((codes) =>
    [...new Set(codes.flatMap((code) => drugsByAtc.get(code) ?? []))].sort(),
  )
  if (!a?.length || !b?.length || (a.length === 1 && b.length === 1 && a[0] === b[0])) continue
  const level = LEVEL[entry.level as keyof typeof LEVEL]
  if (level === undefined) throw new Error(`${entry.id}: unknown level ${entry.level}`)
  const id = `fest.${entry.id.replace(/^ID_/, '').toLowerCase()}`
  const texts = [entry.effect, entry.mechanism, entry.action]
  const gaps = texts.flatMap((text) => missingSentences(text, translations))
  if (gaps.length > 0) {
    gaps.forEach((gap) => missing.add(gap))
    skipped += 1
    continue
  }
  const fields: FestField[] = ['effect', 'mechanism', 'action']
  const [effect, mechanism, action] = texts.map((text, i) =>
    text === undefined
      ? null
      : { uk: correctText(id, fields[i]!, translateText(text, translations), corrections) },
  )
  if (!effect) throw new Error(`${entry.id}: no clinical consequence`)
  rows.push({
    id,
    source: 'fest',
    side_a: a,
    side_b: b,
    level,
    effect,
    mechanism: mechanism ?? null,
    action: action ?? null,
    original: { effect: entry.effect, mechanism: entry.mechanism, action: entry.action },
    evidence: EVIDENCE[entry.evidence ?? ''] ?? null,
    text_checked: false,
    sources: [
      {
        name: 'FEST, Direktoratet for medisinske produkter (Норвегія), ліцензія NLOD',
        url: 'https://www.dmp.no/om-oss/distribusjon-av-legemiddeldata/fest',
        version: `запис від ${entry.date}`,
        checkedOn: readOn,
      },
    ],
  })
}
rows.sort((x, y) => (x.id < y.id ? -1 : 1))
writeFileSync(join(contentDir, 'interactions', 'fest.json'), JSON.stringify(rows, null, 1) + '\n')
const list = join(dir, 'untranslated.txt')
if (missing.size > 0) writeFileSync(list, [...missing].join('\n') + '\n')
else rmSync(list, { force: true })
console.log(
  `${rows.length} records written, ${skipped} left out: ${missing.size} sentences missing`,
)
