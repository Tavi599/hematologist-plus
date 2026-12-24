import { readdirSync, readFileSync } from 'node:fs'

import { describe, expect, it } from 'vitest'

import {
  registerDetailsSchema,
  registerIndexSchema,
  registerNotesSchema,
} from '../../src/schemas/register'

const read = (name: string) =>
  JSON.parse(readFileSync(`public/register/${name}`, 'utf8')) as unknown

describe('the shipped register', () => {
  const { drugs } = registerIndexSchema.parse(read('index.json'))

  it('has every entry in the file it names, and unique ids apart from the catalog', () => {
    const files = new Map(
      readdirSync('public/register')
        .filter((name) => name !== 'index.json')
        .map((name) => [name.replace('.json', ''), registerDetailsSchema.parse(read(name))]),
    )
    expect(drugs.filter((drug) => files.get(drug.file)?.[drug.id] === undefined)).toEqual([])
    expect(new Set(drugs.map((drug) => drug.id)).size).toBe(drugs.length)
    expect(drugs.every((drug) => drug.id.startsWith('reg.'))).toBe(true)
  })

  it('gives every entry a Ukrainian name', () => {
    expect(drugs.filter((drug) => drug.uk === undefined)).toEqual([])
  })

  it('links a card once, and only to a card there is', () => {
    const cards = drugs.flatMap((drug) => (drug.card === undefined ? [] : [drug.card]))
    const known = new Set(readdirSync('data/drugs').map((name) => name.replace('.json', '')))
    expect(cards.filter((id) => !known.has(id))).toEqual([])
    expect(new Set(cards).size).toBe(cards.length)
  })

  it('keeps well-known brands under their substance', () => {
    const of = (brand: string) =>
      drugs.filter((drug) => drug.brands.includes(brand)).map((drug) => drug.card ?? drug.id)
    expect(of('Еліквіс')).toEqual(['apixaban'])
    expect(of('Аугментин')).toEqual(['amoxicillin-clavulanate'])
    expect(of('Дополо')).toEqual(['doxorubicin-liposomal'])
  })

  it('keeps the forms of the National List with the drug they are listed for', () => {
    const forms = (id: string) => {
      const drug = drugs.find((entry) => entry.id === id)!
      return registerDetailsSchema.parse(read(`${drug.file}.json`))[id]!.national!.join(' ')
    }
    expect(forms('reg.allopurinol')).not.toMatch(/капсул/)
    expect(forms('reg.captopril')).not.toMatch(/МО/)
    expect(forms('reg.letrozole')).toBe('таблетки: 2,5 мг')
  })

  it('has label notes only for entries without a card, from a product still registered', () => {
    const { notes } = registerNotesSchema.parse(
      JSON.parse(readFileSync('public/register-notes.json', 'utf8')),
    )
    const wrong = notes.filter(({ id, source }) => {
      const drug = drugs.find((entry) => entry.id === id)
      if (drug === undefined || drug.card !== undefined) return true
      const { products } = registerDetailsSchema.parse(read(`${drug.file}.json`))[id]!
      return !products.some(
        ({ number, label }) => number === source.number && label === source.label,
      )
    })
    expect(wrong.map(({ id }) => id)).toEqual([])
    expect(new Set(notes.map(({ id }) => id)).size).toBe(notes.length)
  })
})
