import { readdirSync, readFileSync } from 'node:fs'

import { describe, expect, it } from 'vitest'

import { registerDetailsSchema, registerIndexSchema } from '../../src/schemas/register'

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

  it('gives every entry a name to be shown by', () => {
    expect(drugs.filter((drug) => drug.uk === undefined && drug.en === undefined)).toEqual([])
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
})
