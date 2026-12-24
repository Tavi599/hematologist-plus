import type { CellValue } from '../lib/xlsx'
import type {
  RegisterDetails,
  RegisterDrug,
  RegisterPack,
  RegisterProduct,
} from '../../src/schemas/register'
import { REGISTER_LABEL_URL } from '../../src/schemas/register'
import { parseStrength } from './parse-strength'
import {
  REGISTER_ALIASES,
  REGISTER_SYNONYMS,
  UKRAINIAN_NAMES,
  UKRAINIAN_PARTS,
} from './register-names'

export type CsvRow = Record<string, string>

/** `;`-separated, every field quoted, quotes doubled, line breaks allowed inside a field. */
export function parseCsv(text: string): CsvRow[] {
  const lines: string[][] = []
  let row: string[] = []
  let field = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const char = text[i]!
    if (quoted) {
      if (char !== '"') field += char
      else if (text[i + 1] === '"') {
        field += '"'
        i++
      } else quoted = false
    } else if (char === '"') quoted = true
    else if (char === ';') {
      row.push(field)
      field = ''
    } else if (char === '\n') {
      row.push(field)
      lines.push(row)
      row = []
      field = ''
    } else if (char !== '\r') field += char
  }
  if (field !== '' || row.length > 0) lines.push([...row, field])
  const [header, ...body] = lines
  return body
    .filter((cells) => cells.length > 1)
    .map((cells) => Object.fromEntries(header!.map((name, i) => [name.trim(), clean(cells[i])])))
}

function clean(value: string | undefined): string {
  return (
    (value ?? '')
      // The register writes a character its code page lacks as DEL.
      // oxlint-disable-next-line no-control-regex
      .replace(/-?[\u0000-\u001f\u007f]+/g, (match) => (/[\n\r\t]/.test(match) ? ' ' : ''))
      .replace(/[`’ʼ]/g, "'")
      .replace(/\s+/g, ' ')
      .trim()
  )
}

/** dd.mm.yyyy → yyyy-mm-dd; null for «необмежений» and anything else. */
export function isoDate(value: string): string | null {
  const match = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(value)
  return match ? `${match[3]}-${match[2]}-${match[1]}` : null
}

export interface Product {
  row: CsvRow
  trade: string
  inn: string
  form: string
  composition: string
  atc: string | null
}

/** Finished products in force on the date: no bulk, no substances, nothing revoked or expired. */
export function currentProducts(
  rows: CsvRow[],
  date: string,
): { products: Product[]; skipped: Record<string, number> } {
  const skipped: Record<string, number> = {}
  const products: Product[] = []
  for (const row of rows) {
    const form = row['Форма випуску'] ?? ''
    const until = isoDate(row['Дата закінчення'] ?? '')
    const stopped = isoDate(row['Дострокове припинення: останній день дії'] ?? '')
    const reason = /субстанц/i.test(`${form} ${row['Фармакотерапевтична група']}`)
      ? 'субстанція'
      : /in bulk/i.test(form) && !/;[^;]*по /i.test(form.replace(/in bulk.*$/i, ''))
        ? 'in bulk'
        : row['Дострокове припинення'] === 'Так' && (stopped === null || stopped < date)
          ? 'реєстрацію припинено'
          : until !== null && until < date
            ? 'строк реєстрації минув'
            : null
    if (reason !== null) {
      skipped[reason] = (skipped[reason] ?? 0) + 1
      continue
    }
    products.push({
      row,
      trade: row['Торгівельне найменування']!,
      inn: carrierInn(
        canonicalInn(row['Міжнародне непатентоване найменування']!),
        `${row['Торгівельне найменування']} ${form}`,
      ),
      form,
      composition: row['Склад (діючі)'] ?? '',
      atc: row['Код АТС 1'] || null,
    })
  }
  return { products, skipped }
}

function canonicalInn(value: string): string {
  const name = value.replace(/\*+$/, '').trim()
  return REGISTER_SYNONYMS[name] ?? name
}

/**
 * The register files a liposomal drug under the plain substance («Дополо» is doxorubicin there).
 * Its doses are not those of the plain drug, so it becomes an entry of its own.
 */
export function carrierInn(inn: string, text: string): string {
  if (NAMELESS.test(inn)) return inn
  const small = inn.charAt(0).toLowerCase() + inn.slice(1)
  if (/ліпосом/i.test(text)) return `Liposomal ${small}`
  if (/ліпідн\S* комплекс/i.test(text)) return `${inn} lipid complex`
  return inn
}

export interface NationalEntry {
  uk: string
  en: string
  forms: string[]
}

export interface NationalAmendment extends NationalEntry {
  /** Lines of forms the resolution replaces, exactly as the published edition has them. */
  replaces?: string[]
}

const FOOTNOTE = /\s*(\[[^\]]*\]|\*+)\s*/g

interface Names {
  uk: string
  en: string
}

/**
 * «Лідокаїн (Lidocaine)» → its two names. The list leaves brackets open («Інсулін людини (Insulin
 * (human)»), adds a note («може бути використаний як альтернатива…»), types a Cyrillic letter in
 * a Latin word («Вudesonide») and puts alternatives in one cell («Міфепристон (Mifepristone) /
 * Мізопростол (Misoprostol)»). Empty for a heading and for a name not finished in this row.
 */
function nationalNames(text: string): Names[] {
  const name = text
    .replace(/\(може бути[^)]*\)/gi, ' ')
    .replace(FOOTNOTE, ' ')
    .replace(/[АВЕІКМНОРСТХ](?=[a-z])/g, (letter) => LOOKALIKE[letter]!)
    .replace('(II) (Potassium', '(Potassium')
    .trim()
  // Section headings, and the mixtures listed by every amino acid they hold.
  if (/^(\d|[IVX]+)[.-]|\(L-alanine;/.test(name)) return []
  const several = [
    ...name.matchAll(/(?:^|\/)\s*([^()/]*[а-яіїєґ][^()/]*?)\s*\(([A-Za-z][^()]*)\)/gi),
  ]
  if (several.length > 1) return several.map(([, uk, en]) => ({ uk: uk!, en: en!.trim() }))
  const plain = /^([^()]+?)\s*\(([A-Za-z][^()]*(?:\([^()]*\))?[^()]*)\)/.exec(name)
  const match = plain ?? /^(.+?)\s*\(([A-Za-z][^\u0400-\u04ff]*)\)$/.exec(name)
  if (!match || !/[а-яіїєґ]/i.test(match[1]!)) return []
  const en = match[2]!.trim()
  const open = en.split('(').length - en.split(')').length
  return [
    {
      uk: match[1]!
        .replace(/\([^()]*(\([^()]*\)[^()]*)*\)?/g, ' ')
        .replace(/\s+/g, ' ')
        .trim(),
      en: en + ')'.repeat(Math.max(0, open)),
    },
  ]
}

const LOOKALIKE: Record<string, string> = {
  А: 'A',
  В: 'B',
  Е: 'E',
  І: 'I',
  К: 'K',
  М: 'M',
  Н: 'H',
  О: 'O',
  Р: 'P',
  С: 'C',
  Т: 'T',
  Х: 'X',
}

/** The first column opens an entry; forms run down the second. */
export function parseNationalList(rows: CellValue[][]): NationalEntry[] {
  const found = new Map<string, NationalEntry>()
  // Several when the cell names alternatives; `own` is then the one the last line spoke of.
  let current: NationalEntry[] = []
  let own: NationalEntry | null = null
  // «Фактор коагуляції крові VIII» in one row, «(Coagulation factor VIII)» in the next.
  let halfName = ''
  let halfForms: string[] = []
  const addForm = (line: string) => {
    let form = line
    if (current.length > 1) {
      const start = line.toLowerCase()
      const named = current.find(({ uk }) => start.startsWith(uk.toLowerCase()))
      if (named) {
        own = named
        form = line
          .slice(named.uk.length)
          .replace(/^\s*\([^()]*\)/, '')
          .replace(/^[\s-]+/, '')
      }
    }
    for (const { forms } of own ? [own] : current) if (!forms.includes(form)) forms.push(form)
  }
  for (const row of rows) {
    const cell = clean(row[0] === null || row[0] === undefined ? '' : String(row[0]))
    const form = clean(row[1] === null || row[1] === undefined ? '' : String(row[1]))
    if (cell !== '') {
      const goesOn = halfName !== '' && cell.startsWith('(')
      const name = goesOn ? `${halfName} ${cell}` : cell
      const names = nationalNames(name)
      if (names.length > 0) {
        own = null
        current = names.map((one) => {
          const key = nameKey(one.en)
          const entry = found.get(key) ?? { ...one, forms: [] }
          found.set(key, entry)
          return entry
        })
        // Forms gathered under a name that was never finished belong to nobody else.
        if (goesOn) halfForms.forEach(addForm)
        halfName = ''
        halfForms = []
      } else if (goesOn) {
        halfName = name
      } else if (!cell.startsWith('(')) {
        current = []
        halfName = name
        halfForms = []
      }
    }
    if (form === '') continue
    if (current.length > 0) addForm(form)
    else if (halfName !== '') halfForms.push(form)
  }
  return [...found.values()]
}

/**
 * Entries of a resolution that amends the list, laid over the published edition: a new name is
 * added, a restated position gives up the old line of forms for the new one.
 */
export function amendNationalList(
  list: NationalEntry[],
  changes: NationalAmendment[],
): NationalEntry[] {
  const merged = new Map(list.map((entry) => [nameKey(entry.en), entry]))
  for (const { uk, en, forms, replaces = [] } of changes) {
    const old = merged.get(nameKey(en))
    for (const form of replaces) {
      if (!old?.forms.includes(form))
        throw new Error(`${en}: немає рядка «${form}», який замінюють`)
    }
    const kept = (old?.forms ?? []).filter((form) => !replaces.includes(form))
    merged.set(nameKey(en), {
      uk: old?.uk ?? uk,
      en: old?.en ?? en,
      forms: [...new Set([...kept, ...forms])],
    })
  }
  return [...merged.values()]
}

const SALTS =
  /\b(sodium|potassium|calcium|hydrochloride|hydrobromide|sulfate|sulphate|acetate|maleate|tartrate|citrate|phosphate|mesylate|mesilate|bromide|chloride|fumarate|succinate|trihydrate|monohydrate)\b/g

/** English name without order, separators and case: «Abacavir + Lamivudine» = «lamivudine and abacavir». */
export function nameKey(name: string): string {
  return name
    .toLowerCase()
    .replace(/\(.*?\)/g, ' ')
    .split(/\s*(?:\+|\/|,|\band\b)\s*/)
    .map((part) =>
      part
        .replace(/[^a-z0-9 -]/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .filter(Boolean)
    .sort()
    .join('+')
}

/** The same with the salt dropped, so «Heparin sodium» meets «Heparin»; never empty. */
export function saltlessKey(name: string): string {
  return nameKey(name)
    .split('+')
    .map((part) => part.replace(SALTS, '').replace(/\s+/g, ' ').trim() || part)
    .join('+')
}

const LATIN: Record<string, string> = {
  а: 'a',
  б: 'b',
  в: 'v',
  г: 'g',
  ґ: 'g',
  д: 'd',
  е: 'e',
  є: 'e',
  ж: 'g',
  з: 'z',
  и: 'i',
  і: 'i',
  ї: 'i',
  й: 'i',
  к: 'k',
  л: 'l',
  м: 'm',
  н: 'n',
  о: 'o',
  п: 'p',
  р: 'r',
  с: 's',
  т: 't',
  у: 'u',
  ф: 'f',
  х: 'h',
  ц: 'c',
  ч: 'c',
  ш: 's',
  щ: 's',
  ю: 'u',
  я: 'a',
  ь: '',
  "'": '',
}

export function transliterate(text: string): string {
  return [...text.toLowerCase()].map((char) => LATIN[char] ?? char).join('')
}

/** Both spellings brought to one skeleton: ph=f, th=t, x=ks, c=k/s/z, y=i, doubles dropped. */
function skeleton(latin: string): string {
  return latin
    .toLowerCase()
    .replace(/ph/g, 'f')
    .replace(/th/g, 't')
    .replace(/ch/g, 'h')
    .replace(/x/g, 'ks')
    .replace(/c(?=[eiy])/g, 's')
    .replace(/[cq]/g, 'k')
    .replace(/w/g, 'v')
    .replace(/[yj]/g, 'i')
    .replace(/z/g, 's')
    .replace(/ae|oe/g, 'e')
    .replace(/h/g, 'g')
    .replace(/[^a-z0-9]/g, '')
    .replace(/(.)\1+/g, '$1')
}

function distance(a: string, b: string): number {
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const current = [i]
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(
        previous[j]! + 1,
        current[j - 1]! + 1,
        previous[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1),
      )
    }
    previous = current
  }
  return previous[b.length]!
}

export function similarity(uk: string, en: string): number {
  const a = skeleton(transliterate(uk))
  const b = skeleton(en)
  return a === '' || b === '' ? 0 : 1 - distance(a, b) / Math.max(a.length, b.length)
}

const PARTS = new Map(
  Object.entries({ ...UKRAINIAN_PARTS, ...UKRAINIAN_NAMES }).map(([en, uk]) => [
    en.toLowerCase(),
    uk,
  ]),
)

/**
 * A combined name put together from names already known: every part must have one, or the whole
 * stays in English — half a translation would read as a different combination.
 */
export function combinedName(inn: string, known: Map<string, string>): string | null {
  const whole = PARTS.get(inn.toLowerCase())
  if (whole) return capital(whole)
  const parts = inn.split(/\s*,\s*(?:and\s+)?|\s+and\s+/)
  if (parts.length < 2) return null
  const names = parts.map((part) => PARTS.get(part.toLowerCase()) ?? known.get(nameKey(part)))
  if (names.some((name) => name === undefined)) return null
  const [first, ...rest] = names as string[]
  const tail = rest.map((name) => name.charAt(0).toLowerCase() + name.slice(1))
  return capital(
    /^combinations/.test(parts[1]!) ? `${first}, ${tail.join(', ')}` : [first, ...tail].join(' + '),
  )
}

const capital = (word: string) => word.charAt(0).toUpperCase() + word.slice(1)

/**
 * The Ukrainian name of a one-word substance, read off the register itself: a product sold under
 * the substance's own name, else the word of the compositions («арипіпразолу») that spells it,
 * with the genitive ending of a masculine noun taken off. Null when neither is there.
 */
export function ukrainianName(inn: string, products: Product[]): string | null {
  if (!/^[A-Za-z-]+$/.test(inn)) return null
  const votes = new Map<string, number>()
  const vote = (word: string, weight: number) => {
    if (word.length > 3 && similarity(word, inn) >= 0.8) {
      votes.set(word, (votes.get(word) ?? 0) + weight)
    }
  }
  for (const product of products) {
    const first = /^[а-яіїєґ']+/i.exec(product.trade)?.[0].toLowerCase()
    const genitives = [...product.composition.toLowerCase().matchAll(/[а-яіїєґ']+/g)].map(
      ([word]) => word,
    )
    if (first && genitives.some((word) => word === `${first}у` || word === `${first}а`)) {
      vote(first, 3)
    }
    for (const word of new Set(genitives)) {
      if (/[бвгдзклмнпрстфхц]у$/.test(word)) vote(word.slice(0, -1), 1)
    }
  }
  const best = [...votes].sort(
    (a, b) => similarity(b[0], inn) - similarity(a[0], inn) || b[1] - a[1],
  )[0]
  return best ? capital(best[0]) : null
}

/** «ЕЛІКВІС®» → «Еліквіс», «АРИП-ТЕВА» → «Арип-Тева». */
export function brandName(trade: string): string {
  const text = trade
    .replace(/[®™©]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    // A few names carry their strength: «АККОФІЛ, по 480 мкг/0,5 мл у шприцах».
    .replace(/, по \d.*$/, '')
  if (/\p{Ll}{3}/u.test(text)) return text
  return capital(text.toLowerCase().replace(/(?<![\p{L}'])\p{L}{4,}/gu, capital))
}

const SOLID: [RegExp, RegisterPack['form']][] = [
  [/^таблетк/, 'tablet'],
  [/^капсул/, 'capsule'],
]
const INJECTED = /ін'єкц|інфуз|для ін.?єк/
/** Not given into a vein, a muscle or by mouth as a whole unit: no pack to count. */
const NOT_COUNTED = /вагінал|для інгаляц|шипучі для зовн|для приготування розчину для зовн/

/** The pack of a single-substance product, or null when the two fields do not say the same. */
export function packOf(product: Product): RegisterPack | null {
  if (product.row['Тип МНН'] !== 'Моно') return null
  const form = product.form.toLowerCase()
  if (NOT_COUNTED.test(form)) return null
  // Only what stands before the packing: «таблетки по 10 мг; по 30 таблеток у флаконі».
  const strengthPart = form.split(';')[0]!
  const composition = product.composition.toLowerCase()
  const solid = SOLID.find(([pattern]) => pattern.test(form))?.[1]
  if (solid) {
    const own = singleAmount(strengthPart.replace(/,? по \d+ (табл|капс|блістер).*$/, ''))
    if (own === null || !amounts(composition).includes(own)) return null
    return { form: solid, amount: own }
  }
  if (!INJECTED.test(form)) return null
  const container: RegisterPack['form'] | null = /шприц/.test(form)
    ? 'syringe'
    : /ампул/.test(form) && !/флакон/.test(form)
      ? 'ampoule'
      : /флакон/.test(form) && !/ампул/.test(form)
        ? 'vial'
        : null
  if (container === null) return null
  const parsed = parseStrength(strengthPart.replace(/(\d)\s*мг\s*\/\s*1\s*мл/g, '$1 мг/мл'))
  if (!parsed.ok || parsed.strengths.length !== 1) return null
  const { strengthAmount, volumeMl } = parsed.strengths[0]!
  const stated = amounts(composition)
  const agrees =
    stated.includes(round(strengthAmount)) ||
    (volumeMl !== undefined &&
      /(^|\s)1 мл/.test(composition) &&
      stated.includes(round(strengthAmount / volumeMl)))
  if (!agrees) return null
  return {
    form: container,
    amount: round(strengthAmount),
    ...(volumeMl === undefined ? {} : { volume: round(volumeMl) }),
  }
}

const round = (value: number) => Math.round(value * 1e6) / 1e6

function amounts(text: string): number[] {
  const units: Record<string, number> = { мг: 1, г: 1000, мкг: 0.001 }
  return [...text.matchAll(/(\d+(?:[ ]\d{3})*(?:[.,]\d+)?)\s*(мг|мкг|г)(?![а-яіїєґ/])/g)].map(
    (match) => round(Number(match[1]!.replace(/ /g, '').replace(',', '.')) * units[match[2]!]!),
  )
}

function singleAmount(text: string): number | null {
  if (/мо(?![а-яіїєґ])|\/|\+|%/.test(text)) return null
  const found = [...new Set(amounts(text))]
  return found.length === 1 ? found[0]! : null
}

export interface CatalogName {
  id: string
  name: { uk?: string; en?: string }
  atc_code?: string | null
}

const slug = (text: string) =>
  transliterate(text)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)

/** Names the register gives in place of a substance: the product is then listed on its own. */
const NAMELESS = /^(comb drug|mono|)$/i

const rank = (counts: Map<string, number>) =>
  [...counts].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))

export function groupProducts(
  products: Product[],
  national: NationalEntry[],
  catalog: CatalogName[],
) {
  const groups = new Map<string, { en: string | null; products: Product[] }>()
  for (const product of products) {
    const nameless = NAMELESS.test(product.inn)
    const key = nameless ? `trade:${brandName(product.trade).toLowerCase()}` : nameKey(product.inn)
    const group = groups.get(key)
    if (group) group.products.push(product)
    else groups.set(key, { en: nameless ? null : product.inn, products: [product] })
  }

  /**
   * Exact name first, then the name without its salt; a name shared by two entries only through
   * the dropped salt is left unmatched. Entries put under one register name on purpose, by an
   * alias (dextran 40 and 70), all belong to it.
   */
  const byName = <T>(items: T[], en: (item: T) => string) => {
    const exact = new Map<string, T[]>()
    const loose = new Map<string, T[]>()
    for (const item of items) {
      const name = REGISTER_ALIASES[en(item)] ?? en(item)
      exact.set(nameKey(name), [...(exact.get(nameKey(name)) ?? []), item])
      loose.set(saltlessKey(name), [...(loose.get(saltlessKey(name)) ?? []), item])
    }
    return (name: string): T[] => {
      const own = exact.get(nameKey(name))
      if (own) return own
      const near = loose.get(saltlessKey(name)) ?? []
      return near.length === 1 ? near : []
    }
  }
  const inNational = byName(national, (entry) => entry.en)
  const inCatalog = byName(
    catalog.filter((drug) => drug.name.en),
    (drug) => drug.name.en!,
  )

  const report: Record<string, string[]> = {
    'Без української назви МНН': [],
    'Назва виведена з реєстру': [],
    'Картка довідника без запису в реєстрі': [],
    'Нацперелік: у реєстрі не знайдено': [],
    'АТХ картки не збігається з реєстром': [],
  }
  const drugs: RegisterDrug[] = []
  const details = new Map<string, RegisterDetails>()
  const ids = new Set<string>()
  const usedNational = new Set<NationalEntry>()
  const usedCatalog = new Set<string>()

  // Ukrainian names known before any group is written: a combination is named by its parts.
  const names = new Map<string, string>()
  const derived = new Map<string, string>()
  for (const { en, products: own } of groups.values()) {
    if (en === null) continue
    const uk = ukrainianName(en, own)
    if (uk) {
      names.set(nameKey(en), uk)
      derived.set(nameKey(en), `${en} → ${uk}`)
    }
  }
  for (const entry of national) {
    const name = REGISTER_ALIASES[entry.en]
    // An alias may be wider than the entry («Ferrous salt»), so its name is not taken over.
    if (name === undefined) names.set(nameKey(entry.en), entry.uk.split('/')[0]!)
  }
  for (const drug of catalog) {
    if (drug.name.uk && drug.name.en) names.set(nameKey(drug.name.en), drug.name.uk)
  }

  report['Назва виведена з реєстру'] = [...derived]
    .filter(([key, line]) => line.endsWith(` ${names.get(key)}`))
    .map(([, line]) => line)

  const newId = (name: string) => {
    const base = `reg.${slug(name) || 'x'}`
    let id = base
    for (let n = 2; ids.has(id); n++) id = `${base}-${n}`
    ids.add(id)
    return id
  }
  const add = (drug: RegisterDrug, forms: string[], own: RegisterProduct[]) => {
    drugs.push(drug)
    const file = details.get(drug.file) ?? {}
    file[drug.id] = { ...(forms.length > 0 ? { national: forms } : {}), products: own }
    details.set(drug.file, file)
  }
  const fileOf = (atc: string | null) => atc?.slice(0, 3).toLowerCase() ?? 'other'

  for (const { en, products: own } of [...groups.values()].sort((a, b) =>
    (a.en ?? a.products[0]!.trade).localeCompare(b.en ?? b.products[0]!.trade),
  )) {
    const listed = en === null ? [] : inNational(en)
    const cards = en === null ? [] : inCatalog(en)
    const card = cards[0]
    for (const entry of listed) usedNational.add(entry)
    for (const { id } of cards) usedCatalog.add(id)

    const atcs = new Map<string, number>()
    for (const { atc } of own) if (atc) atcs.set(atc, (atcs.get(atc) ?? 0) + 1)
    const atc = rank(atcs)[0]?.[0] ?? null

    if (card?.atc_code && atcs.size > 0 && !atcs.has(card.atc_code)) {
      report['АТХ картки не збігається з реєстром']!.push(
        `${card.id} ${card.atc_code} ≠ ${[...atcs.keys()].join(', ')}`,
      )
    }

    // A card put here by an alias («Аспірин кардіо», «Мікофенолату мофетил») may be narrower than
    // the register's entry, so its name comes last.
    const uk =
      en === null
        ? null
        : (names.get(nameKey(en)) ??
          PARTS.get(en.toLowerCase())?.replace(/^./u, (first) => first.toUpperCase()) ??
          card?.name.uk ??
          // «Enalapril and diuretics» is wider than the «Enalapril + Hydrochlorothiazide» of the list.
          combinedName(en, names) ??
          (listed.length === 1 ? listed[0]!.uk.split('/')[0]! : null))
    if (en !== null && !uk) report['Без української назви МНН']!.push(en)

    const trades = new Map<string, number>()
    for (const product of own) {
      const name = brandName(product.trade)
      trades.set(name, (trades.get(name) ?? 0) + 1)
    }
    const title = uk ?? (en === null ? brandName(own[0]!.trade) : null)
    const brands = rank(trades)
      .map(([name]) => name)
      .filter((name) => name.toLowerCase() !== title?.toLowerCase())

    const packs = new Map<string, RegisterPack>()
    // A substance also sold by units of activity keeps no packs: the milligram ones alone would
    // be a part of what there is.
    if (en !== null && !own.some(({ form }) => /(^|[^а-яіїєґ])(мо|од)(?![а-яіїєґ])/i.test(form))) {
      for (const product of own) {
        const pack = packOf(product)
        if (pack) packs.set(`${pack.form}|${pack.amount}|${pack.volume ?? ''}`, pack)
      }
    }

    add(
      {
        id: newId(en ?? own[0]!.trade),
        ...(title ? { uk: title } : {}),
        ...(en === null ? {} : { en }),
        ...(atc ? { atc } : {}),
        ...(card ? { card: card.id } : {}),
        ...(listed.length > 0 ? { national: true } : {}),
        ...(own.every((product) => product.row['Гомеопатичний ЛЗ'] === 'Так')
          ? { homeopathic: true }
          : {}),
        brands,
        packs: [...packs.values()].sort(
          (a, b) => a.form.localeCompare(b.form) || a.amount - b.amount,
        ),
        file: fileOf(atc),
      },
      [...new Set(listed.flatMap((entry) => entry.forms))],
      own
        .map((product) => toProduct(product, en === null || product.row['Тип МНН'] !== 'Моно'))
        .sort((a, b) => a.trade.localeCompare(b.trade, 'uk') || a.form.localeCompare(b.form, 'uk')),
    )
  }

  for (const entry of national) {
    if (usedNational.has(entry)) continue
    report['Нацперелік: у реєстрі не знайдено']!.push(`${entry.uk} (${entry.en})`)
    const card = inCatalog(entry.en)[0]
    if (card) usedCatalog.add(card.id)
    add(
      {
        id: newId(entry.en),
        uk: entry.uk,
        en: entry.en,
        ...(card ? { card: card.id } : {}),
        national: true,
        brands: [],
        packs: [],
        file: 'other',
      },
      entry.forms,
      [],
    )
  }
  for (const drug of catalog) {
    if (!usedCatalog.has(drug.id)) {
      report['Картка довідника без запису в реєстрі']!.push(`${drug.id} (${drug.name.en})`)
    }
  }
  return { drugs, details, report }
}

function toProduct({ row, trade, form, composition }: Product, withContents: boolean) {
  const url = row['URL інструкції'] ?? ''
  const until = isoDate(row['Дата закінчення'] ?? '')
  const makers = [1, 2, 3, 4, 5].map((n) => row[`Виробник ${n}: назва українською`]).filter(Boolean)
  const product: RegisterProduct = {
    trade: trade.replace(/\s*®/g, '®'),
    form,
    ...(withContents && composition !== '' ? { contents: composition } : {}),
    maker: row['Заявник: назва українською'] || makers[0] || '',
    ...(row['Заявник: країна'] ? { country: row['Заявник: країна'] } : {}),
    number: row['Номер Реєстраційного посвідчення'] ?? '',
    ...(until ? { until } : {}),
    ...(row['Умови відпуску'] ? { dispensing: row['Умови відпуску'] } : {}),
    ...(url.startsWith(REGISTER_LABEL_URL) ? { label: url.slice(REGISTER_LABEL_URL.length) } : {}),
  }
  return product
}
