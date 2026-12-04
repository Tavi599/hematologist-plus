/**
 * Checks the generated EBMT handbook files and the Ukrainian translation
 * against each other.
 *
 *   npm run ebmt:validate
 *
 * The English files are generated from the PDF and are disposable; the
 * translation files are written by hand and are not. They are joined by a block
 * id that is a hash of the English text, so re-running the import keeps every
 * translation whose paragraph did not change — and leaves the rest orphaned.
 * This is what finds those: an orphaned translation means a paragraph was
 * re-extracted differently and its Ukrainian has to be moved to the new id,
 * never silently dropped.
 *
 * It also writes the two derived files the site itself needs. `progress.json`
 * — how many blocks of each chapter are translated — spares the chapter list
 * fetching all 94 translation files to put a mark next to a chapter.
 * `headings.uk.json` — the Ukrainian of every section title, by block id —
 * is what lets the search find a section of the book by a Ukrainian word
 * without loading the chapters. Both are written here, not by the import,
 * because they depend on the hand-written files, and this is what every
 * translation session runs last.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'

const dir = process.argv.includes('--dir')
  ? (process.argv[process.argv.indexOf('--dir') + 1] ?? 'public/ebmt')
  : 'public/ebmt'

interface Problem {
  file: string
  message: string
}
const problems: Problem[] = []
const notes: string[] = []

const read = (name: string): unknown => JSON.parse(readFileSync(`${dir}/${name}`, 'utf8'))

if (!existsSync(dir)) {
  console.error(`${dir} does not exist; run npm run ebmt:extract first`)
  process.exitCode = 1
} else {
  main()
}

function main(): void {
  const files = readdirSync(dir)
  for (const required of ['index.json', 'parts.json', 'book.json', 'abbreviations.json'])
    if (!files.includes(required)) problems.push({ file: required, message: 'missing' })

  const index = read('index.json') as { number: number; headings: { id: string }[] }[]
  const chapterFiles = files.filter((f) => /^ch\d\d\.json$/.test(f)).sort()
  if (chapterFiles.length !== index.length)
    problems.push({
      file: 'index.json',
      message: `lists ${index.length} chapters but ${chapterFiles.length} chapter files are present`,
    })

  let blocks = 0
  let translated = 0
  let orphans = 0
  let tablesWithoutGrid = 0
  let gridsUntranslated = 0
  let headingsTotal = 0
  const chaptersStarted: number[] = []
  const progress: Record<string, { blocks: number; translated: number }> = {}
  /**
   * Chapter number → block id → the Ukrainian of a section title, for the
   * search of the whole book. Keyed by chapter because a block id is a hash of
   * the English text and is unique only inside its chapter: 94 chapters open
   * with an «Introduction», and all of them share one id.
   */
  const headingsUk: Record<string, Record<string, string>> = {}

  for (const file of chapterFiles) {
    const chapter = read(file) as {
      number: number
      title_en: string
      blocks: { id: string; type: string; num?: string; en: string; rows_en?: string[][] }[]
      references: string[]
    }
    const ids = new Set(chapter.blocks.map((b) => b.id))
    const headings = chapter.blocks.filter((b) => b.type === 'h2' || b.type === 'h3')
    headingsTotal += headings.length
    if (ids.size !== chapter.blocks.length)
      problems.push({ file, message: 'two blocks share an id; a translation would land on both' })
    if (!chapter.title_en) problems.push({ file, message: 'no title' })
    if (!chapter.blocks.length) problems.push({ file, message: 'no blocks' })
    if (!chapter.references.length) notes.push(`${file}: no references`)
    blocks += chapter.blocks.length
    tablesWithoutGrid += chapter.blocks.filter((b) => b.type === 'table' && !b.rows_en).length

    const counts = { blocks: chapter.blocks.length, translated: 0 }
    progress[String(chapter.number)] = counts

    const ukName = file.replace('.json', '.uk.json')
    if (!files.includes(ukName)) {
      notes.push(`${file}: no translation, so its ${headings.length} section titles stay English`)
      continue
    }
    chaptersStarted.push(chapter.number)
    const uk = read(ukName) as {
      blocks?: Record<string, string>
      rows?: Record<string, string[][]>
    }
    for (const [id, text] of Object.entries(uk.blocks ?? {})) {
      if (ids.has(id)) {
        translated++
        // The app counts a block as translated when its text is not blank; the
        // mark in the chapter list has to agree with the bar inside a chapter.
        if (text.trim()) counts.translated++
      } else {
        orphans++
        problems.push({
          file: ukName,
          message: `translation for block ${id}, which the English file no longer has`,
        })
      }
    }
    // The search of the whole book reads the section titles from one file: a
    // reader who remembers only the Ukrainian word would otherwise have to
    // open the chapters one by one to find the section.
    const chapterHeadings: Record<string, string> = {}
    for (const heading of headings) {
      const text = (uk.blocks ?? {})[heading.id]?.trim()
      if (text) chapterHeadings[heading.id] = text
      else notes.push(`${ukName}: section title ${heading.num ?? heading.id} is not translated`)
    }
    if (Object.keys(chapterHeadings).length) headingsUk[String(chapter.number)] = chapterHeadings

    for (const id of Object.keys(uk.rows ?? {}))
      if (!ids.has(id))
        problems.push({ file: ukName, message: `translated table ${id} has no English block` })

    // A grid is translated apart from its caption: `rows` is keyed by the same
    // block id but written by hand row by row. A table whose caption is
    // translated therefore counts as a translated block while its grid is
    // still English — and the reader sees English cells under a Ukrainian
    // caption. The block count cannot show that, so it is counted here.
    for (const block of chapter.blocks) {
      if (block.type !== 'table' || !block.rows_en) continue
      if ((uk.rows ?? {})[block.id]) continue
      gridsUntranslated++
      notes.push(
        `${ukName}: table ${block.num ?? block.id} has an English grid but no Ukrainian one`,
      )
    }
  }

  // The front-matter translation keys chapters by number and parts by numeral.
  if (files.includes('front.uk.json')) {
    const front = read('front.uk.json') as {
      chapters?: Record<string, string>
      parts?: Record<string, string>
      abbreviations?: Record<string, string>
    }
    const numbers = new Set(index.map((c) => String(c.number)))
    for (const key of Object.keys(front.chapters ?? {}))
      if (!numbers.has(key))
        problems.push({ file: 'front.uk.json', message: `chapter ${key} does not exist` })
    const parts = new Set((read('parts.json') as { roman: string }[]).map((p) => p.roman))
    for (const key of Object.keys(front.parts ?? {}))
      if (!parts.has(key))
        problems.push({ file: 'front.uk.json', message: `part ${key} does not exist` })
    const abbrs = new Set((read('abbreviations.json') as { abbr: string }[]).map((a) => a.abbr))
    for (const key of Object.keys(front.abbreviations ?? {}))
      if (!abbrs.has(key))
        notes.push(`front.uk.json: abbreviation "${key}" is not in the book's own list`)
  }

  writeDerived('progress.json', progress)
  writeDerived('headings.uk.json', headingsUk)

  console.log(
    `${chapterFiles.length} chapters, ${blocks} blocks, ${translated} translated ` +
      `(${blocks ? Math.round((translated / blocks) * 100) : 0}%), ` +
      `${chaptersStarted.length} chapters started, ${tablesWithoutGrid} tables without a grid, ` +
      `${gridsUntranslated} grids untranslated, ` +
      `${Object.values(headingsUk).reduce((n, c) => n + Object.keys(c).length, 0)}/` +
      `${headingsTotal} section titles in Ukrainian`,
  )
  if (notes.length) {
    console.log(`\n${notes.length} note(s):`)
    for (const note of notes.slice(0, 20)) console.log('  ' + note)
    if (notes.length > 20) console.log(`  … and ${notes.length - 20} more`)
  }
  if (problems.length) {
    console.error(`\n${problems.length} problem(s):`)
    for (const p of problems.slice(0, 40)) console.error(`  ${p.file}: ${p.message}`)
    if (problems.length > 40) console.error(`  … and ${problems.length - 40} more`)
    process.exitCode = 1
  } else {
    console.log('\nno problems')
  }
  if (orphans) console.error(`${orphans} orphaned translation(s) — move them to the new block ids`)
}

/**
 * Writes one of the derived files the site reads, but only when it would
 * change, so a validation run does not touch a file on every invocation.
 */
function writeDerived(name: string, value: unknown): void {
  const path = `${dir}/${name}`
  const body = JSON.stringify(value, null, 2) + '\n'
  const current = existsSync(path) ? readFileSync(path, 'utf8') : ''
  if (body === current) return
  writeFileSync(path, body)
  console.log(`wrote ${path}`)
}
