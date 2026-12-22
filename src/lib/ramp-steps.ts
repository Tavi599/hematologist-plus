import type { RampDurations, RampKind } from '../domain'
import type { DrugInfusionParams } from '../schemas/catalog'

type Steps = NonNullable<DrugInfusionParams['rate_ramp']>['first']

/**
 * The rate steps a dose of the given kind runs at, as the catalog writes them: the second
 * infusion has its own only where the label sets one (daratumumab IV); otherwise it runs like the
 * later ones, and those like the first where the drug has no faster restart. The top rate is the
 * calculated one: a large dose may have to run slower than the catalog's steps allow.
 */
export function rampStepsFor(
  params: DrugInfusionParams,
  kind: RampKind,
  durations: RampDurations,
): Steps | null {
  const ramp = params.rate_ramp
  if (!ramp) return null
  const capped = (steps: Steps, maxMlH: number): Steps => ({
    ...steps,
    max_ml_h: maxMlH,
    start_ml_h: Math.min(steps.start_ml_h, maxMlH),
  })
  if (kind === 'first' || kind === 'first_split') return capped(ramp.first, durations.first.maxMlH)
  const next = ramp.next ?? ramp.first
  return kind === 'second'
    ? capped(params.ramp_sequence?.second ?? next, durations.second.maxMlH)
    : capped(next, durations.next.maxMlH)
}
