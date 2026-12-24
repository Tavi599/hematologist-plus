import { describe, expect, it } from 'vitest'

import type { Drug, DrugInteractionRow } from '../schemas/catalog'
import { checkInteractions } from './interaction-check'

const source = { name: 'Label', checkedOn: '2026-12-24' }
const drug = (id: string, interactions: Drug['interactions'] = null) =>
  ({ id, name: { uk: id }, interactions }) as Drug
const record = (over: Partial<DrugInteractionRow>): DrugInteractionRow => ({
  id: 'fest.1',
  source: 'fest',
  side_a: ['a'],
  side_b: ['b'],
  level: 'caution',
  effect: { uk: 'Наслідок' },
  mechanism: null,
  action: null,
  original: null,
  evidence: null,
  text_checked: false,
  sources: [source],
  ...over,
})
const own = (level: 'avoid' | 'caution', ...ids: string[]) => ({
  with: ids,
  level,
  notes: { uk: 'З інструкції' },
  source,
})

describe('checkInteractions', () => {
  it('finds a pair whichever side of the record each drug is on', () => {
    for (const chosen of [
      [drug('a'), drug('b')],
      [drug('b'), drug('a')],
    ]) {
      expect(checkInteractions(chosen, [record({})], []).pairs).toHaveLength(1)
    }
  })

  it('does not pair two drugs of the same side', () => {
    const { pairs, noData } = checkInteractions(
      [drug('a'), drug('c')],
      [record({ side_a: ['a', 'c'] })],
      [],
    )
    expect(pairs).toEqual([])
    expect(noData.map((pair) => pair.map(({ id }) => id))).toEqual([['a', 'c']])
  })

  it('reports every pair: found or without data, none left out', () => {
    const { pairs, noData } = checkInteractions(
      ['a', 'b', 'c', 'd'].map((id) => drug(id)),
      [record({})],
      [],
    )
    expect(pairs.length + noData.length).toBe(6)
  })

  it('takes the strictest level, shows the own record first and says the sources disagree', () => {
    const { pairs } = checkInteractions(
      [drug('a'), drug('b', [own('caution', 'a')])],
      [record({ level: 'avoid' })],
      [],
    )
    expect(pairs[0]).toMatchObject({ level: 'avoid', disagree: true })
    expect(pairs[0]!.findings.map((finding) => finding.origin)).toEqual(['card', 'fest'])
  })

  it('never lets "no action needed" hide a warning without a grade', () => {
    const antibacterial = {
      id: 'row',
      antibacterial: 'A',
      antibacterialIds: ['a'],
      partner: 'B',
      partnerIds: ['b'],
      effect: 'Нефротоксичність',
      sources: [{ ...source, url: 'https://example.com' }],
    }
    const { pairs } = checkInteractions(
      [drug('a'), drug('b')],
      [record({ level: 'no_action' })],
      [antibacterial],
    )
    expect(pairs[0]).toMatchObject({ level: null, disagree: false })
    expect(pairs[0]!.findings[0]!.effect).toEqual({ uk: 'Нефротоксичність' })
  })

  it('puts the most serious pair first', () => {
    const { pairs } = checkInteractions(
      ['a', 'b', 'c'].map((id) => drug(id)),
      [record({}), record({ id: 'fest.2', side_b: ['c'], level: 'contraindicated' })],
      [],
    )
    expect(pairs.map(({ level }) => level)).toEqual(['contraindicated', 'caution'])
  })

  it('counts a drug chosen twice once', () => {
    const { pairs, noData } = checkInteractions([drug('a'), drug('a')], [record({})], [])
    expect([pairs, noData]).toEqual([[], []])
  })
})
