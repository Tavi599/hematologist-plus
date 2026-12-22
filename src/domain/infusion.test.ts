import { describe, expect, it } from 'vitest'

import { calculateInfusion, rampSchedule, sheetRate } from './infusion'
import { DomainInputError } from './types'

describe('calculateInfusion', () => {
  const rituximab = {
    concentrationMinMgMl: 1,
    concentrationMaxMgMl: 4,
    bagVolumesMl: [500, 100, 250],
    stockConcentrationMgMl: 10,
  }

  it('runs a large dose longer than the regimen when the drug has a fastest pace', () => {
    const params = { bagVolumesMl: [250, 500], concentrationMaxMgMl: 5, maxRateMgMin: 10 }
    // Vancomycin 1500 mg: at most 10 mg/min, so 150 min instead of 60.
    const slowed = calculateInfusion({ doseAmount: 1500, params, durationMin: 60 })
    expect(slowed.durationMin).toBe(150)
    expect(slowed.rateMlH).toBeCloseTo(500 / 2.5)
    expect(slowed.steps.map((step) => step.key)).toContain('infusion.maxRate')
    // 500 mg fits the hour.
    expect(calculateInfusion({ doseAmount: 500, params, durationMin: 60 }).durationMin).toBe(60)
  })

  it('chooses the smallest bag within concentration limits', () => {
    // drug volume 682 / 10 = 68.2 mL
    // 100 mL bag: 682 / 168.2 = 4.05 mg/mL > 4 → too concentrated
    // 250 mL bag: 682 / 318.2 = 2.143 mg/mL ✓
    // rate over 4 h: 318.2 / 4 = 79.55 mL/h, written as whole tens: 80 mL/h; × 20 / 60 = 26.67 gtt/min
    const result = calculateInfusion({ doseAmount: 682, params: rituximab, durationMin: 240 })
    expect(result.bagVolumeMl).toBe(250)
    expect(result.drugVolumeMl).toBeCloseTo(68.2, 10)
    expect(result.totalVolumeMl).toBeCloseTo(318.2, 10)
    expect(result.concentrationPerMl).toBeCloseTo(2.1433, 4)
    expect(result.rateMlH).toBe(80)
    expect(result.rateGttMin).toBeCloseTo(26.67, 2)
    expect(result.issue).toBeNull()
    expect(result.steps.map((s) => s.key)).toEqual([
      'infusion.volume',
      'infusion.concentration',
      'infusion.rate',
    ])
  })

  it('ignores drug volume when stock concentration is unknown', () => {
    const result = calculateInfusion({ doseAmount: 200, params: { bagVolumesMl: [100] } })
    expect(result.totalVolumeMl).toBe(100)
    expect(result.rateMlH).toBeNull()
    expect(result.rateGttMin).toBeNull()
    expect(result.steps).toHaveLength(2)
  })

  it('flags under-concentration but keeps a bag that respects the maximum', () => {
    const result = calculateInfusion({
      doseAmount: 5,
      params: { concentrationMinMgMl: 1, concentrationMaxMgMl: 4, bagVolumesMl: [100, 250] },
    })
    expect(result.issue).toBe('concentration_out_of_range')
    expect(result.bagVolumeMl).toBe(100)
  })

  it('uses the largest bag when even it is too concentrated', () => {
    const result = calculateInfusion({
      doseAmount: 2000,
      params: { concentrationMaxMgMl: 1, bagVolumesMl: [100, 500] },
    })
    expect(result.issue).toBe('concentration_out_of_range')
    expect(result.bagVolumeMl).toBe(500)
  })

  it('supports a custom drop factor', () => {
    // 100 mL over 60 min = 100 mL/h; × 60 / 60 = 100 gtt/min
    const result = calculateInfusion({
      doseAmount: 10,
      params: { bagVolumesMl: [100] },
      durationMin: 60,
      dropFactorGttPerMl: 60,
    })
    expect(result.rateGttMin).toBe(100)
  })

  it('validates input', () => {
    expect(() => calculateInfusion({ doseAmount: 10, params: { bagVolumesMl: [] } })).toThrow(
      DomainInputError,
    )
    expect(() => calculateInfusion({ doseAmount: 0, params: { bagVolumesMl: [100] } })).toThrow(
      DomainInputError,
    )
    expect(() =>
      calculateInfusion({ doseAmount: 10, params: { bagVolumesMl: [100] }, durationMin: 0 }),
    ).toThrow(DomainInputError)
    expect(() =>
      calculateInfusion({
        doseAmount: 10,
        params: { bagVolumesMl: [100], stockConcentrationMgMl: -1 },
      }),
    ).toThrow(DomainInputError)
  })
})
describe('bag picked by the physician', () => {
  const params = { bagVolumesMl: [50, 100, 250], concentrationMinMgMl: 1, concentrationMaxMgMl: 20 }

  it('uses the picked bag while the concentration stays in range and lists every bag', () => {
    const auto = calculateInfusion({ doseAmount: 1000, params, durationMin: 30 })
    expect(auto.bagVolumeMl).toBe(50)
    const picked = calculateInfusion({
      doseAmount: 1000,
      params: { ...params, preferredBagMl: 250 },
      durationMin: 30,
    })
    expect(picked.bagVolumeMl).toBe(250)
    expect(picked.issue).toBeNull()
    expect(picked.rateMlH).toBeCloseTo(500)
    expect(picked.bagOptions.map((option) => [option.bagVolumeMl, option.fits])).toEqual([
      [50, true],
      [100, true],
      [250, true],
    ])
  })

  it('falls back to the smallest fitting bag when the picked one breaks the limits', () => {
    const result = calculateInfusion({
      doseAmount: 2000,
      params: { ...params, preferredBagMl: 50 },
      durationMin: 30,
    })
    expect(result.bagVolumeMl).toBe(100)
    expect(result.bagOptions.find((option) => option.bagVolumeMl === 50)?.fits).toBe(false)
  })
})

describe('rate raised in steps', () => {
  // The department gives rituximab at 25 mL/h the first time, 50 mL/h afterwards, raising the
  // rate by the same amount every 30 min up to 200 mL/h.
  const first = { startMlH: 25, stepMlH: 25, everyMin: 30, maxMlH: 200 }
  const next = { startMlH: 50, stepMlH: 50, everyMin: 30, maxMlH: 200 }

  it('derives the duration of a 500 mL bag from the steps', () => {
    // 12.5 + 25 + 37.5 + 50 + 62.5 + 75 + 87.5 + 100 = 450 mL in eight half-hours,
    // then the last 50 mL at the top rate of 200 mL/h = 15 min.
    expect(rampSchedule(500, first).durationMin).toBe(255)
    // 25 + 50 + 75 + 100 + 100 + 100 = 450 mL in six half-hours, then 15 min more.
    expect(rampSchedule(500, next).durationMin).toBe(195)
  })

  it('lists every step with its rate and volume', () => {
    const steps = rampSchedule(100, next).steps
    expect(steps).toEqual([
      { fromMin: 0, toMin: 30, rateMlH: 50, volumeMl: 25 },
      { fromMin: 30, toMin: 60, rateMlH: 100, volumeMl: 50 },
      { fromMin: 60, toMin: 70, rateMlH: 150, volumeMl: 25 },
    ])
    expect(steps.reduce((sum, step) => sum + step.volumeMl, 0)).toBe(100)
  })

  it('never exceeds the maximum rate', () => {
    const rates = rampSchedule(2000, next).steps.map((step) => step.rateMlH)
    expect(Math.max(...rates)).toBe(200)
  })

  it("runs an undiluted infusion from the drug's own volume when no bag is given", () => {
    // 28 g of a 10% immunoglobulin is 280 mL, given straight from the bottles.
    const result = calculateInfusion({
      doseAmount: 28000,
      params: {
        bagVolumesMl: [],
        stockConcentrationMgMl: 100,
        rateRamp: { first: { startMlH: 30, stepMlH: 30, everyMin: 30, maxMlH: 90 } },
      },
    })
    expect(result.bagVolumeMl).toBe(0)
    expect(result.totalVolumeMl).toBe(280)
    expect(result.issue).toBeNull()
    expect(result.ramp?.first.durationMin).toBeGreaterThan(0)
  })

  it('takes the duration from the ramp instead of the regimen', () => {
    const result = calculateInfusion({
      doseAmount: 500,
      params: { bagVolumesMl: [500], rateRamp: { first, next } },
      durationMin: 60,
    })
    expect(result.ramp?.first.durationMin).toBe(255)
    expect(result.ramp?.next.durationMin).toBe(195)
    // One rate for the whole infusion would be a lie here.
    expect(result.rateMlH).toBeNull()
  })

  it('holds the top rate under a limit in milligrams per hour', () => {
    // Rituximab: 400 mg/h by the label. The concentrate (10 mg/mL) adds its volume to the bag.
    const params = {
      bagVolumesMl: [500],
      stockConcentrationMgMl: 10,
      maxRateMgMin: 6.6667,
      rateRamp: { first, next },
    }
    // 1000 mg in 600 mL is 1.67 mg/mL: 200 mL/h is 333 mg/h, nothing changes.
    const usual = calculateInfusion({ doseAmount: 1000, params })
    expect(usual.ramp?.first.maxMlH).toBe(200)
    expect(usual.rampOverLimit).toBeNull()
    expect(usual.ramp?.next).toEqual(rampSchedule(600, next))
    // 1250 mg in 625 mL is 2 mg/mL: exactly 400 mg/h at 200 mL/h.
    const edge = calculateInfusion({ doseAmount: 1250, params })
    expect(edge.ramp?.next.maxMlH).toBe(200)
    expect(edge.rampOverLimit).toBeNull()
    // 1400 mg in 640 mL is 2.19 mg/mL: 400 mg/h is 182 mL/h, set as 180.
    const large = calculateInfusion({ doseAmount: 1400, params })
    expect(large.ramp?.first.maxMlH).toBe(180)
    // Said out loud: the steps would have reached 200 mL/h × 2.1875 mg/mL = 437.5 mg/h.
    expect(large.rampOverLimit?.stepsMgH).toBeCloseTo(437.5)
    expect(large.rampOverLimit?.limitMgH).toBeCloseTo(400, 1)
    expect(large.rampOverLimit?.maxMlH).toBe(180)
    expect(large.ramp?.next.maxMlH).toBe(180)
    const rates = large.ramp!.next.steps.map((step) => step.rateMlH)
    expect(Math.max(...rates) * (1400 / 640)).toBeLessThanOrEqual(400)
    expect(large.steps.find((step) => step.key === 'infusion.ramp')?.params?.maxMlH).toBe(180)
  })

  it('keeps a limit below ten millilitres per hour as it is and lowers the start with it', () => {
    const result = calculateInfusion({
      doseAmount: 1000,
      params: { bagVolumesMl: [10], maxRateMgMin: 10, rateRamp: { first } },
    })
    expect(result.ramp?.first.maxMlH).toBe(6)
    expect(result.ramp?.first.steps[0]?.rateMlH).toBe(6)
    expect(() =>
      calculateInfusion({
        doseAmount: 1000,
        params: { bagVolumesMl: [500], maxRateMgMin: 0, rateRamp: { first } },
      }),
    ).toThrow(DomainInputError)
  })

  it('rejects a ramp that cannot finish', () => {
    expect(() => rampSchedule(100, { ...first, maxMlH: 10 })).toThrow(DomainInputError)
    expect(() => rampSchedule(100, { ...first, startMlH: 0 })).toThrow(DomainInputError)
  })

  it('refuses a ramp that would take hundreds of steps', () => {
    // A rate capped at 2 mL/h empties a 500 mL bag in days; a sheet with 200+ rate lines is a
    // sign the parameters are wrong, not something to print.
    expect(() => rampSchedule(500, { startMlH: 1, stepMlH: 0.5, everyMin: 1, maxMlH: 2 })).toThrow(
      DomainInputError,
    )
  })
})

describe('sheetRate', () => {
  it('writes the rate in whole tens, as the department sheet does', () => {
    // «HD ARA-C (Цитозар 1,5 г_м2).xlsx»: 500 mL over 3 hours is 166.7 mL/h, the sheet says 170.
    expect(sheetRate(500 / 3)).toBe(170)
    expect(sheetRate(150)).toBe(150)
    expect(sheetRate(83.3)).toBe(80)
  })

  it('keeps whole millilitres for a slow rate, so a long infusion is not sped up', () => {
    // 100 mL over 24 hours: whole tens would make 4.2 mL/h into 0, or raise it by half.
    expect(sheetRate(100 / 24)).toBe(4)
    expect(sheetRate(19.4)).toBe(19)
  })
})
