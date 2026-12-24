import { queryOptions, useQuery } from '@tanstack/react-query'

import {
  REGISTER_LABEL_URL,
  registerDetailsSchema,
  registerIndexSchema,
  registerNotesSchema,
  type RegisterDetails,
  type RegisterDrug,
  type RegisterIndex,
  type RegisterNote,
  type RegisterPack,
} from '../schemas/register'
import { drugRowSchema, type Drug, type DrugPresentation } from '../schemas/catalog'
import { indexCatalog, type CatalogIndex } from './catalog-index'
import { readableUrl } from './label-url'

/**
 * The State Register beside the clinical catalog: every medicine registered in Ukraine, by
 * substance and by brand. Static files of the site, cached by the service worker once read.
 * Its absence never blocks a page: the catalog works on its own, only without the brands.
 */

async function fetchJson(file: string): Promise<unknown> {
  const response = await fetch(`${import.meta.env.BASE_URL.replace(/\/$/, '')}/${file}.json`)
  if (!response.ok) throw new Error(`${file}: HTTP ${response.status}`)
  return (await response.json()) as unknown
}

const DAY_MS = 24 * 60 * 60 * 1000

export const registerQueryOptions = queryOptions({
  queryKey: ['register'],
  queryFn: async (): Promise<RegisterIndex> =>
    registerIndexSchema.parse(await fetchJson('register/index')),
  staleTime: DAY_MS,
  gcTime: Infinity,
})

export function useRegister() {
  return useQuery(registerQueryOptions)
}

export function useRegisterDetails(file: string | null) {
  return useQuery({
    queryKey: ['register', file],
    queryFn: async (): Promise<RegisterDetails> =>
      registerDetailsSchema.parse(await fetchJson(`register/${file!}`)),
    enabled: file !== null,
    staleTime: DAY_MS,
  })
}

/** Label notes stand apart from the register, which is written anew at every update. */
export function useRegisterNotes() {
  return useQuery({
    queryKey: ['register-notes'],
    queryFn: async (): Promise<RegisterNote[]> =>
      registerNotesSchema.parse(await fetchJson('register-notes')).notes,
    staleTime: DAY_MS,
  })
}

export const registerLabelUrl = (label: string) => readableUrl(`${REGISTER_LABEL_URL}${label}`)

/** Ids of the register never meet those of the catalog, whose rules are written by id. */
export const isRegisterId = (drugId: string) => drugId.startsWith('reg.')

/** Ukrainian and English name of an entry; a combination without an INN goes by its brand. */
export function registerName(drug: RegisterDrug): { uk?: string; en?: string } {
  return {
    ...(drug.uk === undefined ? {} : { uk: drug.uk }),
    ...(drug.en === undefined ? {} : { en: drug.en }),
  }
}

const ATC = /^[A-Z][0-9]{2}[A-Z]{2}[0-9]{2}$/

/** Micrograms where every pack holds less than a milligram: 0.025 mg is misread. */
function unitOf(packs: RegisterPack[]): 'mg' | 'mcg' {
  return packs.length > 0 && packs.every((pack) => pack.amount < 1) ? 'mcg' : 'mg'
}

const presentationId = (drugId: string, pack: RegisterPack) =>
  [`${drugId}.${pack.form}`, pack.amount, ...(pack.volume === undefined ? [] : [pack.volume])].join(
    '-',
  )

/** A register entry as a drug the calculator and the need form can take: a name and its packs. */
function toCatalogRows(entry: RegisterDrug): { drug: Drug; presentations: DrugPresentation[] } {
  const unit = unitOf(entry.packs)
  return {
    drug: drugRowSchema.parse({
      id: entry.id,
      name: registerName(entry),
      trade_names: entry.brands,
      atc_code: entry.atc !== undefined && ATC.test(entry.atc) ? entry.atc : null,
      review_rules: null,
      notes: null,
      sort_order: 0,
      sources: [],
      availability: 'registered',
      amount_unit: unit,
      dose_units: [],
      max_single_dose_amount: null,
    }),
    presentations: entry.packs.map((pack, index) => ({
      id: presentationId(entry.id, pack),
      drug_id: entry.id,
      form: pack.form,
      volume_ml: pack.volume ?? null,
      label: null,
      sort_order: index,
      strength_amount: unit === 'mcg' ? Math.round(pack.amount * 1e6) / 1e3 : pack.amount,
      strength_unit: unit,
    })),
  }
}

/**
 * The catalog with the register in it: the cards gain the brands they are sold under, and every
 * substance with a readable pack and no card of its own is added as a plain drug. No dose,
 * dilution or caution comes with it — the physician writes the dose.
 */
export function withRegister(
  catalog: CatalogIndex,
  register: RegisterIndex | undefined,
): CatalogIndex {
  if (register === undefined) return catalog
  const brands = new Map<string, string[]>()
  const added: ReturnType<typeof toCatalogRows>[] = []
  for (const entry of register.drugs) {
    if (entry.card !== undefined && catalog.drugs.has(entry.card)) {
      brands.set(entry.card, entry.brands)
    } else if (entry.packs.length > 0) added.push(toCatalogRows(entry))
  }
  return indexCatalog({
    ...catalog.rows,
    drugs: [
      ...catalog.rows.drugs.map((drug) => {
        const own = brands.get(drug.id)
        return own === undefined
          ? drug
          : { ...drug, trade_names: [...new Set([...drug.trade_names, ...own])] }
      }),
      ...added.map((rows) => rows.drug),
    ],
    drug_presentations: [
      ...catalog.rows.drug_presentations,
      ...added.flatMap((rows) => rows.presentations),
    ],
  })
}

/** Entries the merged catalog does not hold: no card and no readable pack, a name only. */
export function nameOnlyEntries(
  catalog: CatalogIndex,
  register: RegisterIndex | undefined,
): RegisterDrug[] {
  return (register?.drugs ?? []).filter(
    (entry) =>
      !(entry.card !== undefined && catalog.drugs.has(entry.card)) && entry.packs.length === 0,
  )
}
