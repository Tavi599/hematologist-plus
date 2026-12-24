import { describe, expect, it } from 'vitest'

import type { RegisterIndex } from '../schemas/register'
import { demoCatalog } from './catalog.fixture'
import { indexCatalog } from './catalog-index'
import { drugOptions, findDrugOptions, matchedBrand } from './drug-options'
import { nameOnlyEntries, withRegister } from './register'

const catalog = indexCatalog(demoCatalog())
const card = catalog.rows.drugs[0]!

const register: RegisterIndex = {
  updated: '2026-12-24',
  products: 3,
  drugs: [
    {
      id: 'reg.card',
      uk: 'Картка',
      en: 'Card',
      card: card.id,
      brands: ['Мабтера'],
      packs: [],
      file: 'l01',
    },
    {
      id: 'reg.levothyroxine',
      uk: 'Левотироксин',
      en: 'Levothyroxine',
      atc: 'H03AA01',
      brands: ['Еутирокс'],
      packs: [{ form: 'tablet', amount: 0.025 }],
      file: 'h03',
    },
    { id: 'reg.citramon', uk: 'Цитрамон', brands: [], packs: [], file: 'n02' },
  ],
}
const merged = withRegister(catalog, register)

describe('withRegister', () => {
  it('leaves the catalog as it is until the register is read', () => {
    expect(withRegister(catalog, undefined)).toBe(catalog)
  })

  it('gives a card its brands and changes nothing else in it', () => {
    const { trade_names, ...rest } = merged.drugs.get(card.id)!
    const { trade_names: _before, ...own } = card
    expect(trade_names).toContain('Мабтера')
    expect(rest).toEqual(own)
    expect(merged.presentationsByDrug.get(card.id)).toEqual(
      catalog.presentationsByDrug.get(card.id),
    )
  })

  it('adds a substance with packs, in micrograms when they hold less than a milligram', () => {
    expect(merged.drugs.get('reg.levothyroxine')).toMatchObject({
      amount_unit: 'mcg',
      max_single_dose_amount: null,
    })
    expect(merged.presentationsByDrug.get('reg.levothyroxine')).toMatchObject([
      { strength_amount: 25, strength_unit: 'mcg' },
    ])
  })

  it('leaves an entry without a pack to the hand-written lines', () => {
    expect(merged.drugs.has('reg.citramon')).toBe(false)
    expect(nameOnlyEntries(merged, register).map((drug) => drug.id)).toEqual(['reg.citramon'])
  })
})

describe('drug options', () => {
  const options = drugOptions(merged.drugs.values(), 'uk', nameOnlyEntries(merged, register))
  const ids = (query: string) => findDrugOptions(options, query, 10).map((option) => option.value)

  it('finds a drug by its brand, by either name, and says which brand it was', () => {
    expect(ids('мабт')).toEqual([card.id])
    expect(ids('еутирокс®')).toEqual(['reg.levothyroxine'])
    expect(ids('levothy')).toEqual(['reg.levothyroxine'])
    expect(matchedBrand(['Аспенорм', 'Еутирокс'], 'еути')).toBe('Еутирокс')
  })

  it('puts the department catalog before the register', () => {
    const list = findDrugOptions(options, '', 1000).map((option) => option.register)
    expect(list).toEqual([...list].sort((a, b) => Number(a) - Number(b)))
  })
})
