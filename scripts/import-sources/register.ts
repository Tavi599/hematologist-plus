/**
 * Imports the State Register of Medicines and the National List of Essential Medicines into
 * public/register/: every finished product registered in Ukraine, grouped by substance.
 *
 *   npx tsx scripts/import-sources/register.ts <reestr.csv> <national-list.xlsx> --date YYYY-MM-DD
 *
 * Sources (open data of the Ministry of Health, CC BY):
 *   http://www.drlz.com.ua/ibp/zvity.nsf/all/zvit/$file/reestr.csv
 *   https://data.gov.ua/dataset/nacperelic_likarskyh_zasobiv_moz
 *   amended by hand in national-list-2025-10.ts
 *
 * This is a reference, apart from data/drugs: no dose, dilution or caution comes from it. A pack
 * strength is taken only for a single-substance product whose name of the form and whose
 * composition state the same amount; everything else is left without one.
 */
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

import { readWorkbook } from '../lib/xlsx'
import { NATIONAL_LIST_2025_10 } from './national-list-2025-10'
import {
  amendNationalList,
  currentProducts,
  groupProducts,
  parseCsv,
  parseNationalList,
  type CatalogName,
} from './register-lib'

const OUT = 'public/register'

const [csvPath, listPath] = process.argv.slice(2)
const date = process.argv[process.argv.indexOf('--date') + 1]
if (!csvPath || !listPath || !date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
  throw new Error('usage: register.ts <reestr.csv> <national-list.xlsx> --date YYYY-MM-DD')
}

const rows = parseCsv(new TextDecoder('windows-1251').decode(readFileSync(csvPath)))
const { products, skipped } = currentProducts(rows, date)
const national = amendNationalList(
  parseNationalList(readWorkbook(listPath)[0]!.rows),
  NATIONAL_LIST_2025_10,
)
const catalog = readdirSync('data/drugs')
  .filter((name) => name.endsWith('.json'))
  .map((name) => JSON.parse(readFileSync(join('data/drugs', name), 'utf8')) as CatalogName)

const { drugs, details, report } = groupProducts(products, national, catalog)

rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })
writeFileSync(
  join(OUT, 'index.json'),
  JSON.stringify({ updated: date, products: products.length, drugs }),
)
for (const [file, content] of details) {
  writeFileSync(join(OUT, `${file}.json`), JSON.stringify(content))
}

console.log(`Рядків у реєстрі: ${rows.length}; узято препаратів: ${products.length}`)
for (const [reason, count] of Object.entries(skipped))
  console.log(`  пропущено, ${reason}: ${count}`)
console.log(`Записів: ${drugs.length}; Нацперелік: ${national.length} назв`)
for (const [label, list] of Object.entries(report)) {
  console.log(`${label}: ${list.length}`)
  if (process.argv.includes('--verbose')) for (const line of list) console.log(`   ${line}`)
}
