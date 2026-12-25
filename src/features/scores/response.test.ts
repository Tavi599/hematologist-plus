import { describe, expect, it } from 'vitest'

import { RESPONSE_SCORES } from './response'
import type { Values } from './types'

const result = (id: string, values: Values) =>
  RESPONSE_SCORES.find((score) => score.id === id)!.compute(values)?.group?.label.en

describe('Lugano by PET-CT', () => {
  const pet = (values: Values) => result('lugano-pet-response', values)

  it('needs the change of uptake only above the liver', () => {
    expect(pet({ deauville: '3' })).toBe('Complete metabolic response')
    expect(pet({ deauville: '4' })).toBeUndefined()
    expect(pet({ deauville: '4', uptake: 'less' })).toBe('Partial metabolic response')
    expect(pet({ deauville: '5', uptake: 'same' })).toBe('No metabolic response')
    expect(pet({ deauville: '5', uptake: 'more' })).toBe('Progressive metabolic disease')
  })

  it('puts new foci above any score', () => {
    expect(pet({ deauville: '1', newLesion: true })).toBe('Progressive metabolic disease')
    expect(pet({ deauville: '2', marrow: true })).toBe('Progressive metabolic disease')
  })
})

describe('Lugano by CT', () => {
  const base = { before: 1000, now: 400, spleen: 'normal', other: 'none', marrow: 'clear' }
  const ct = (values: Values) => result('lugano-ct-response', { ...base, ...values })

  it('tells complete, partial and stable apart', () => {
    expect(ct({ nodesNormal: true })).toBe('Complete response')
    expect(ct({ nodesNormal: true, marrow: 'unknown' })).toBe(
      'Partial response until the bone marrow is checked',
    )
    expect(ct({})).toBe('Partial response')
    expect(ct({ now: 500 })).toBe('Partial response')
    expect(ct({ now: 501 })).toBe('Stable disease')
    expect(ct({ spleen: 'large' })).toBe('Stable disease')
  })

  it.each<Values>([
    { newLesion: true },
    { nodeGrowth: true },
    { spleen: 'worse' },
    { other: 'worse' },
    { marrow: 'worse' },
  ])('calls progression on %o', (values) => {
    expect(ct({ nodesNormal: true, ...values })).toBe('Progressive disease')
  })
})

describe('IMWG', () => {
  const base = {
    serumBefore: 40,
    urineBefore: 0,
    urineNow: 0,
    fixation: 'positive',
    marrow: 'unknown',
    plasmacytoma: 'none',
  }
  const mm = (values: Values) => result('imwg-response', { ...base, ...values })

  it('grades the fall of serum M-protein', () => {
    expect(mm({ serumNow: 4 })).toBe('Very good partial response (VGPR)')
    expect(mm({ serumNow: 5 })).toBe('Partial response (PR)')
    expect(mm({ serumNow: 20 })).toBe('Partial response (PR)')
    expect(mm({ serumNow: 30 })).toBe('Minimal response (MR)')
    expect(mm({ serumNow: 31 })).toBe('Stable disease (SD)')
  })

  it('needs the urine to follow', () => {
    const urine = { urineBefore: 3000, serumNow: 4 }
    expect(mm({ ...urine, urineNow: 99 })).toBe('Very good partial response (VGPR)')
    expect(mm({ ...urine, urineNow: 300 })).toBe('Partial response (PR)')
    expect(mm({ ...urine, urineNow: 1500 })).toBe('Minimal response (MR)')
    expect(mm({ ...urine, urineNow: 1600 })).toBe('Stable disease (SD)')
  })

  it('reaches complete response only with the marrow examined', () => {
    const clear = { serumNow: 0, fixation: 'negative' }
    expect(mm(clear)).toBe('Very good partial response (VGPR)')
    expect(mm({ ...clear, marrow: 'low' })).toBe('Complete response (CR)')
    expect(mm({ ...clear, marrow: 'low', ratio: true, clone: true })).toBe(
      'Stringent complete response (sCR)',
    )
    expect(mm({ ...clear, marrow: 'high' })).toBe('Very good partial response (VGPR)')
  })

  it('uses light chains when M-protein is too low to measure', () => {
    const chains = { serumBefore: 3, serumNow: 0, urineBefore: 50, urineNow: 0, flcBefore: 800 }
    expect(mm(chains)).toBeUndefined()
    expect(mm({ ...chains, flcNow: 80 })).toBe('Very good partial response (VGPR)')
    expect(mm({ ...chains, flcNow: 400 })).toBe('Partial response (PR)')
    expect(mm({ ...chains, flcNow: 500 })).toBe('Stable disease (SD)')
    const deep = { ...chains, flcNow: 5, fixation: 'negative', marrow: 'low' }
    expect(mm(deep)).toBe('Very good partial response (VGPR)')
    expect(mm({ ...deep, ratio: true })).toBe('Complete response (CR)')
  })

  it('is held back by plasmacytomas', () => {
    expect(mm({ serumNow: 2, plasmacytoma: 'half' })).toBe('Partial response (PR)')
    expect(mm({ serumNow: 2, plasmacytoma: 'quarter' })).toBe('Minimal response (MR)')
    expect(mm({ serumNow: 2, plasmacytoma: 'same' })).toBe('Stable disease (SD)')
  })

  it('counts progression from the lowest value, by share and by amount', () => {
    expect(mm({ serumNow: 9, serumLow: 4 })).toBe('Progressive disease')
    expect(mm({ serumNow: 8, serumLow: 4 })).toBe('Partial response (PR)')
    expect(mm({ serumBefore: 80, serumLow: 60, serumNow: 70 })).toBe('Progressive disease')
    expect(mm({ serumNow: 4, urineLow: 0, urineNow: 200 })).toBe('Progressive disease')
    expect(mm({ serumNow: 4, plasmacytoma: 'worse' })).toBe('Progressive disease')
    expect(mm({ serumBefore: 0, serumNow: 0, flcBefore: 800, flcLow: 50, flcNow: 160 })).toBe(
      'Progressive disease',
    )
  })
})

describe('ELN milestones in CML', () => {
  const cml = (month: string, bcr: number, more: Values = {}) =>
    result('eln-cml-milestones', { month, bcr, ...more })?.split(':')[0]

  it('follows the table', () => {
    expect(cml('3', 10)).toBe('Favourable')
    expect(cml('3', 11)).toBe('Warning')
    expect(cml('3', 11, { confirmed: true })).toBe('Unfavourable')
    expect(cml('6', 1)).toBe('Favourable')
    expect(cml('6', 10)).toBe('Warning')
    expect(cml('6', 10.1)).toBe('Unfavourable')
    expect(cml('12', 0.1)).toBe('Favourable')
    expect(cml('12', 1)).toBe('Warning')
    expect(cml('12', 1.1)).toBe('Unfavourable')
    expect(cml('later', 20)).toBe('Unfavourable')
    expect(cml('later', 0.5)).toBe('Warning')
    expect(cml('later', 0.01, { mutation: true })).toBe('Unfavourable')
  })
})

describe('ELN response in AML', () => {
  const aml = (values: Values) =>
    result('eln-aml-response', { blasts: 2, anc: 1.5, platelets: 150, ...values })

  it('tells the remissions apart by the counts', () => {
    expect(aml({ mrd: 'negative' })).toBe('Complete remission (CR)')
    expect(aml({ anc: 0.6, platelets: 60, mrd: 'positive' })).toMatch('CRh')
    expect(aml({ anc: 0.3 })).toMatch('CRi')
    expect(aml({ platelets: 30 })).toMatch('CRi')
    expect(aml({ anc: 0.2, platelets: 15 })).toMatch('MLFS')
  })

  it('needs the blasts before treatment for a partial remission', () => {
    expect(aml({ blasts: 20 })).toBeUndefined()
    expect(aml({ blasts: 20, blastsBefore: 60 })).toBe('Partial remission (PR)')
    expect(aml({ blasts: 20, blastsBefore: 30 })).toBe('No remission')
    expect(aml({ blasts: 40 })).toBe('No remission')
    expect(aml({ disease: true })).toBe('No remission')
  })

  it('calls relapse after a remission', () => {
    expect(aml({ blasts: 5, hadRemission: true })).toBe('Relapse')
    expect(aml({ disease: true, hadRemission: true })).toBe('Relapse')
  })
})
