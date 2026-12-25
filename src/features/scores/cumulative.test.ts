import { describe, expect, it } from 'vitest'

import { CUMULATIVE_SCORES } from './cumulative'

const [anthracyclines, bleomycin] = CUMULATIVE_SCORES as [
  (typeof CUMULATIVE_SCORES)[number],
  (typeof CUMULATIVE_SCORES)[number],
]

describe('cumulative anthracycline dose', () => {
  it('waits until something is entered', () => {
    expect(anthracyclines.compute({ mediastinal: true })).toBeNull()
  })

  it('adds the drugs up by the ESC factors', () => {
    // 6 × R-CHOP = 300; 3 × 12 mg/m² idarubicin = 36 × 5 = 180
    const outcome = anthracyclines.compute({ doxorubicin: 300, idarubicin: 36 })!
    expect(outcome.value!.amount).toBeCloseTo(480)
    expect(outcome.group!.tone).toBe('orange')
    expect(outcome.notes[0]!.en).toContain('70 mg/m² of doxorubicin is left')
  })

  it('counts daunorubicin, mitoxantrone, epirubicin and what is planned', () => {
    const outcome = anthracyclines.compute({
      daunorubicin: 100,
      mitoxantrone: 10,
      epirubicin: 100,
      planned: 20,
    })!
    expect(outcome.value!.amount).toBeCloseTo(60 + 105 + 80 + 20)
  })

  it('lowers the limit after mediastinal radiotherapy', () => {
    expect(anthracyclines.compute({ doxorubicin: 400 })!.group!.tone).toBe('orange')
    expect(anthracyclines.compute({ doxorubicin: 400, mediastinal: true })!.group!.tone).toBe('red')
    expect(anthracyclines.compute({ doxorubicin: 200 })!.group!.tone).toBe('green')
  })
})

describe('cumulative bleomycin dose', () => {
  it('counts given and planned doses against 400 000 IU', () => {
    expect(bleomycin.compute({ perDose: 18_000 })).toBeNull()
    const some = bleomycin.compute({ perDose: 18_000, doses: 8 })!
    expect(some.value!.amount).toBe(144_000)
    expect(some.notes[0]!.en).toBe('256000 IU left.')
    expect(bleomycin.compute({ perDose: 18_000, doses: 12, plannedDoses: 12 })!.group!.tone).toBe(
      'red',
    )
  })
})
