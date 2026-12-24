import type { Drug } from '../schemas/catalog'
import type { RegisterDrug } from '../schemas/register'
import type { Language } from './i18n'
import { localize } from './localized'
import { isRegisterId, registerName } from './register'

/** One drug of a pick list, found by its name in either language or by any of its brands. */
export interface DrugOption {
  value: string
  label: string
  /** What it is matched by: the names first, then the brands, as they are shown. */
  names: string[]
  brands: string[]
  /** From the State Register, not from the department's own catalog. */
  register: boolean
}

/** One spelling for a query and for what it is compared with. */
export function searchKey(text: string): string {
  return text
    .toLowerCase()
    .replace(/[®™©"«»]/g, '')
    .replace(/[`’ʼ]/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

const both = (name: { uk?: string | null | undefined; en?: string | null | undefined }) =>
  [name.uk, name.en].filter((text): text is string => typeof text === 'string' && text !== '')

export function drugOptions(
  drugs: Iterable<Drug>,
  language: Language,
  nameOnly: RegisterDrug[] = [],
): DrugOption[] {
  const options: DrugOption[] = [...drugs].map((drug) => ({
    value: drug.id,
    label: localize(drug.name, language),
    names: both(drug.name),
    brands: drug.trade_names,
    register: isRegisterId(drug.id),
  }))
  for (const entry of nameOnly) {
    const name = registerName(entry)
    options.push({
      value: entry.id,
      label: localize(name, language),
      names: both(name),
      brands: entry.brands,
      register: true,
    })
  }
  // The department's own drugs first: they have the doses and the dilutions.
  return options.sort(
    (a, b) => Number(a.register) - Number(b.register) || a.label.localeCompare(b.label, language),
  )
}

/** The brand a query meets, the one that begins with it before the one that only holds it. */
export function matchedBrand(brands: string[], query: string): string | null {
  const q = searchKey(query)
  if (q === '') return null
  return (
    brands.find((brand) => searchKey(brand).startsWith(q)) ??
    brands.find((brand) => searchKey(brand).includes(q)) ??
    null
  )
}

function rankOf(option: DrugOption, q: string): number | null {
  const names = option.names.map(searchKey)
  if (names.some((name) => name.startsWith(q))) return 0
  const brands = option.brands.map(searchKey)
  if (brands.some((brand) => brand.startsWith(q))) return 1
  if (names.some((name) => name.includes(q))) return 2
  return brands.some((brand) => brand.includes(q)) ? 3 : null
}

/** The options a query finds, best first; the order given is kept within a rank. */
export function findDrugOptions(options: DrugOption[], query: string, limit: number): DrugOption[] {
  const q = searchKey(query)
  if (q === '') return options.slice(0, limit)
  return options
    .flatMap((option) => {
      const rank = rankOf(option, q)
      return rank === null ? [] : [{ option, rank }]
    })
    .sort((a, b) => a.rank - b.rank)
    .slice(0, limit)
    .map(({ option }) => option)
}
