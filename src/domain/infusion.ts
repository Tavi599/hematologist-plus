import { DOMAIN_DEFAULTS } from './config'
import { assertPositive, roundToStep } from './math'
import { convertAmount, isMassUnit } from './units'
import { DomainInputError, type AmountUnit, type CalculationStep } from './types'

/**
 * A rate that is raised in steps instead of running at one speed (rituximab and the other
 * antibodies), in millilitres per hour. The duration of the infusion follows from the volume.
 */
export interface RateSteps {
  startMlH: number
  stepMlH: number
  /** How often the rate is raised, min. */
  everyMin: number
  maxMlH: number
}

export interface RateRamp {
  /** The patient's first infusion of this drug. */
  first: RateSteps
  /** The second infusion, where it differs from the later ones (daratumumab IV). */
  second?: RateSteps
  /** Every later infusion; the same as `first` when the drug has no faster restart. */
  next?: RateSteps
  /** Dilution of a first dose given whole, mL (daratumumab 16 mg/kg: 1000 mL instead of 500). */
  firstBagVolumeMl?: number
}

/** Durations of each kind of infusion of a drug given at a rising rate. */
export interface RampDurations {
  first: RampResult
  second: RampResult
  next: RampResult
  /** The undivided first dose in its own larger bag; null when the drug has none. */
  firstWhole: { bagVolumeMl: number; totalVolumeMl: number; ramp: RampResult } | null
}

export interface RampStep {
  fromMin: number
  toMin: number
  rateMlH: number
  volumeMl: number
}

export interface RampResult {
  durationMin: number
  /** Top rate the steps were worked out for: the catalog's, or lower where the dose forces it. */
  maxMlH: number
  steps: RampStep[]
}

/**
 * Time to give `totalVolumeMl` at a rate that starts at `startMlH` and is raised by `stepMlH`
 * every `everyMin` up to `maxMlH`. The last step is cut short when the bag runs out inside it.
 */
export function rampSchedule(totalVolumeMl: number, ramp: RateSteps): RampResult {
  assertPositive('totalVolumeMl', totalVolumeMl)
  assertPositive('rateRamp.startMlH', ramp.startMlH)
  assertPositive('rateRamp.stepMlH', ramp.stepMlH)
  assertPositive('rateRamp.everyMin', ramp.everyMin)
  assertPositive('rateRamp.maxMlH', ramp.maxMlH)
  if (ramp.maxMlH < ramp.startMlH) {
    throw new DomainInputError('rateRamp.maxMlH', 'must not be below the starting rate')
  }

  const steps: RampStep[] = []
  let remaining = totalVolumeMl
  let minute = 0
  let rate = ramp.startMlH

  while (remaining > 0) {
    const atFullStep = (rate * ramp.everyMin) / 60
    const minutes = remaining <= atFullStep ? (remaining / rate) * 60 : ramp.everyMin
    const volume = Math.min(remaining, atFullStep)
    steps.push({ fromMin: minute, toMin: minute + minutes, rateMlH: rate, volumeMl: volume })
    remaining -= volume
    minute += minutes
    rate = Math.min(ramp.maxMlH, rate + ramp.stepMlH)
    if (steps.length > 200) {
      throw new DomainInputError('rateRamp', 'more than 200 steps: check the rates')
    }
  }

  return { durationMin: Math.ceil(minute), maxMlH: ramp.maxMlH, steps }
}

/**
 * The same steps held under a limit in milligrams per hour (rituximab: 400 mg/h). The rates are
 * written in mL/h, so a strong solution would pass the limit; the top rate is rounded down to
 * the tens a drip is set in.
 */
function capRamp(ramp: RateSteps, maxRateMgMin: number, concentrationMgMl: number): RateSteps {
  const limitMlH = (maxRateMgMin * 60) / concentrationMgMl
  if (limitMlH >= ramp.maxMlH) return ramp
  const { stepMlH } = DOMAIN_DEFAULTS.infusionRateRounding
  const maxMlH = limitMlH < stepMlH ? limitMlH : Math.floor(limitMlH / stepMlH) * stepMlH
  return { ...ramp, maxMlH, startMlH: Math.min(ramp.startMlH, maxMlH) }
}

/**
 * The rate as it is written on the sheet: whole tens of millilitres per hour, the way the
 * department sets a drip (see `DOMAIN_DEFAULTS.infusionRateRounding`). A slow rate keeps whole
 * millilitres, so a 24-hour infusion is not sped up to the nearest ten.
 */
export function sheetRate(rateMlH: number): number {
  const { stepMlH, keepWholeBelowMlH } = DOMAIN_DEFAULTS.infusionRateRounding
  return roundToStep(rateMlH, rateMlH < keepWholeBelowMlH ? 1 : stepMlH)
}

/** Dilution parameters of a drug, from the drug catalog. Concentration limits are mg/mL. */
export interface InfusionParams {
  /** Lowest allowed final concentration, mg/mL. */
  concentrationMinMgMl?: number
  /** Highest allowed final concentration, mg/mL. */
  concentrationMaxMgMl?: number
  /** Available carrier bag volumes, mL (e.g. 100, 250, 500). */
  bagVolumesMl: number[]
  /** Concentration of the drug concentrate/reconstituted solution, mg/mL; adds drug volume. */
  stockConcentrationMgMl?: number
  /** When set, the rate is raised in steps and the duration follows from the volume. */
  rateRamp?: RateRamp
  /**
   * Fastest the drug may run, mg/min (vancomycin: 10 mg/min). A dose too large for the regimen's
   * duration at that pace runs longer: the duration becomes dose ÷ rate, rounded up. With
   * `rateRamp` it lowers the top rate of the steps instead (rituximab: 400 mg/h).
   */
  maxRateMgMin?: number
  /**
   * The bag the physician picked. Used while the concentration stays within the limits; otherwise
   * the smallest bag that keeps them is chosen as usual.
   */
  preferredBagMl?: number
}

/** One bag on offer for the dose: what the concentration would be in it and whether that is allowed. */
export interface BagOption {
  bagVolumeMl: number
  totalVolumeMl: number
  concentrationPerMl: number
  fits: boolean
}

/** The catalog's steps would run a dose faster than the drug's limit, so its top rate was lowered. */
export interface RampOverLimit {
  /** Fastest the catalog's steps would give this dose, mg/h. */
  stepsMgH: number
  limitMgH: number
  /** Top rate used instead, mL/h. */
  maxMlH: number
}

export type InfusionIssue = 'concentration_out_of_range'

export interface InfusionResult {
  bagVolumeMl: number
  drugVolumeMl: number
  totalVolumeMl: number
  /** Final concentration in the dose's own unit per mL. */
  concentrationPerMl: number
  /** Unit of `concentrationPerMl`, e.g. 'mg' → mg/mL. */
  concentrationUnit: AmountUnit
  /**
   * Rate for the whole infusion, as it is written on the sheet (`sheetRate`); null for a bolus,
   * or when the rate is raised in steps.
   */
  rateMlH: number | null
  rateGttMin: number | null
  issue: InfusionIssue | null
  /** Every bag of the drug with the concentration it gives; empty for an undiluted infusion. */
  bagOptions: BagOption[]
  /** Set when the drug is given at a rising rate; the duration comes from here, not from the regimen. */
  ramp: RampDurations | null
  /** Set when the steps had to be slowed to stay under the drug's limit in mg/h. */
  rampOverLimit: RampOverLimit | null
  /** Duration the rate was worked out for; longer than the regimen's when the dose needs it. */
  durationMin: number | null
  steps: CalculationStep[]
}

export interface InfusionInput {
  doseAmount: number
  /** Unit of `doseAmount`; defaults to milligrams. */
  amountUnit?: AmountUnit
  params: InfusionParams
  durationMin?: number
  dropFactorGttPerMl?: number
}

/**
 * Chooses the smallest carrier bag that keeps the final concentration within limits
 * and derives the infusion rate. If no bag fits, the closest compromise is returned with an issue.
 *
 * Concentration limits in the catalog are milligrams per millilitre, so they apply only to a
 * drug measured by mass. A drug measured in units of activity may carry bag volumes but no
 * limits — its volume comes from the protocol, never from a concentration we made up.
 */
export function calculateInfusion(input: InfusionInput): InfusionResult {
  const { doseAmount, params } = input
  const amountUnit = input.amountUnit ?? 'mg'
  const dropFactor = input.dropFactorGttPerMl ?? DOMAIN_DEFAULTS.dropFactorGttPerMl
  assertPositive('doseAmount', doseAmount)
  assertPositive('dropFactorGttPerMl', dropFactor)
  // No bag at all is an undiluted infusion — immunoglobulin goes in from its own bottle — and that
  // is only possible when the drug's own concentration says how many millilitres the dose is.
  const undiluted = params.bagVolumesMl.length === 0
  if (undiluted && params.stockConcentrationMgMl === undefined) {
    throw new DomainInputError(
      'bagVolumesMl',
      'at least one bag volume is required, or a stock concentration for an undiluted infusion',
    )
  }
  params.bagVolumesMl.forEach((v) => assertPositive('bagVolumesMl', v))
  if (params.stockConcentrationMgMl !== undefined) {
    assertPositive('stockConcentrationMgMl', params.stockConcentrationMgMl)
  }

  const usesMgPerMl =
    params.concentrationMinMgMl !== undefined ||
    params.concentrationMaxMgMl !== undefined ||
    params.stockConcentrationMgMl !== undefined
  if (usesMgPerMl && !isMassUnit(amountUnit)) {
    throw new DomainInputError(
      'concentrationMgMl',
      `mg/mL parameters cannot be applied to a dose in ${amountUnit}`,
    )
  }
  const doseMg = isMassUnit(amountUnit) ? convertAmount(doseAmount, amountUnit, 'mg') : doseAmount

  const drugVolumeMl = params.stockConcentrationMgMl ? doseMg / params.stockConcentrationMgMl : 0
  const bags = [...params.bagVolumesMl].sort((a, b) => a - b)
  const concentrationFor = (bag: number) => doseMg / (bag + drugVolumeMl)
  const fitsMax = (bag: number) =>
    params.concentrationMaxMgMl === undefined ||
    concentrationFor(bag) <= params.concentrationMaxMgMl
  const fitsMin = (bag: number) =>
    params.concentrationMinMgMl === undefined ||
    concentrationFor(bag) >= params.concentrationMinMgMl

  const fits = (bag: number) => fitsMax(bag) && fitsMin(bag)
  const preferred =
    params.preferredBagMl !== undefined &&
    bags.includes(params.preferredBagMl) &&
    fits(params.preferredBagMl)
      ? params.preferredBagMl
      : undefined
  let bagVolumeMl = undiluted ? 0 : (preferred ?? bags.find(fits))
  let issue: InfusionIssue | null = null
  if (bagVolumeMl === undefined) {
    issue = 'concentration_out_of_range'
    // Over-concentration is the more dangerous error: prefer the smallest bag that satisfies max.
    bagVolumeMl = bags.find(fitsMax) ?? bags[bags.length - 1]!
  }

  const totalVolumeMl = bagVolumeMl + drugVolumeMl
  const concentrationPerMl = doseAmount / totalVolumeMl

  const rateRamp = params.rateRamp
  const firstWholeTotal =
    rateRamp?.firstBagVolumeMl === undefined ? null : rateRamp.firstBagVolumeMl + drugVolumeMl
  if (rateRamp && params.maxRateMgMin !== undefined) {
    assertPositive('maxRateMgMin', params.maxRateMgMin)
  }
  let rampOverLimit: RampOverLimit | null = null
  const schedule = (volumeMl: number, steps: RateSteps): RampResult => {
    const uncapped = rampSchedule(volumeMl, steps)
    if (params.maxRateMgMin === undefined) return uncapped
    const concentration = doseMg / volumeMl
    const capped = capRamp(steps, params.maxRateMgMin, concentration)
    // The last step is the fastest one the bag lasts for: a small bag may never reach the top rate.
    const stepsMgH = uncapped.steps.at(-1)!.rateMlH * concentration
    const limitMgH = params.maxRateMgMin * 60
    if (stepsMgH > limitMgH && stepsMgH > (rampOverLimit?.stepsMgH ?? 0)) {
      rampOverLimit = { stepsMgH, limitMgH, maxMlH: capped.maxMlH }
    }
    return rampSchedule(volumeMl, capped)
  }
  const ramp: RampDurations | null = rateRamp
    ? {
        first: schedule(totalVolumeMl, rateRamp.first),
        second: schedule(totalVolumeMl, rateRamp.second ?? rateRamp.next ?? rateRamp.first),
        next: schedule(totalVolumeMl, rateRamp.next ?? rateRamp.first),
        firstWhole:
          firstWholeTotal === null
            ? null
            : {
                bagVolumeMl: rateRamp.firstBagVolumeMl!,
                totalVolumeMl: firstWholeTotal,
                ramp: schedule(firstWholeTotal, rateRamp.first),
              },
      }
    : null

  let rateMlH: number | null = null
  let rateGttMin: number | null = null
  let durationMin: number | null = null
  let slowedFromMin: number | null = null
  if (ramp === null && input.durationMin !== undefined) {
    assertPositive('durationMin', input.durationMin)
    durationMin = input.durationMin
    if (params.maxRateMgMin !== undefined) {
      assertPositive('maxRateMgMin', params.maxRateMgMin)
      const needed = Math.ceil(doseMg / params.maxRateMgMin)
      if (needed > durationMin) {
        slowedFromMin = durationMin
        durationMin = needed
      }
    }
    rateMlH = sheetRate(totalVolumeMl / (durationMin / 60))
    rateGttMin = (rateMlH * dropFactor) / 60
  }

  const steps: CalculationStep[] = [
    {
      key: 'infusion.volume',
      value: totalVolumeMl,
      unit: 'ml',
      params: { bagVolumeMl, drugVolumeMl },
    },
    {
      key: 'infusion.concentration',
      value: concentrationPerMl,
      unit: `${amountUnit}_ml`,
      params: {
        dose: doseAmount,
        unit: amountUnit,
        ...(params.concentrationMinMgMl !== undefined && { minMgMl: params.concentrationMinMgMl }),
        ...(params.concentrationMaxMgMl !== undefined && { maxMgMl: params.concentrationMaxMgMl }),
      },
    },
  ]
  if (ramp !== null && params.rateRamp !== undefined) {
    const first = params.rateRamp.first
    steps.push({
      key: 'infusion.ramp',
      value: ramp.first.durationMin,
      unit: 'min',
      params: {
        startMlH: first.startMlH,
        stepMlH: first.stepMlH,
        everyMin: first.everyMin,
        maxMlH: ramp.first.maxMlH,
        nextDurationMin: ramp.next.durationMin,
      },
    })
  }
  if (slowedFromMin !== null && params.maxRateMgMin !== undefined) {
    steps.push({
      key: 'infusion.maxRate',
      value: durationMin!,
      unit: 'min',
      params: {
        maxRateMgMin: params.maxRateMgMin,
        regimenMin: slowedFromMin,
        durationMin: durationMin!,
      },
    })
  }
  if (rateMlH !== null && rateGttMin !== null) {
    steps.push({
      key: 'infusion.rate',
      value: rateMlH,
      unit: 'ml_h',
      params: { durationMin: durationMin!, rateGttMin, dropFactor },
    })
  }

  const bagOptions: BagOption[] = bags.map((bag) => ({
    bagVolumeMl: bag,
    totalVolumeMl: bag + drugVolumeMl,
    concentrationPerMl: doseAmount / (bag + drugVolumeMl),
    fits: fits(bag),
  }))

  return {
    bagVolumeMl,
    drugVolumeMl,
    totalVolumeMl,
    concentrationPerMl,
    concentrationUnit: amountUnit,
    ramp,
    rampOverLimit,
    durationMin,
    rateMlH,
    rateGttMin,
    issue,
    bagOptions,
    steps,
  }
}
