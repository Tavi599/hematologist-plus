import { CYCLE_RULES, type CountBand, type CountVerdict, type CycleRule } from './thresholds'

export type CycleVerdict = 'start' | CountVerdict

const STRENGTH: Record<CycleVerdict, number> = { start: 0, caution: 1, reduce: 2, delay: 3 }

/** The rule of a regimen on this cycle, or null: no protocol of its own, or not for this cycle. */
export function cycleRule(regimenId: string | null, cycleNumber: number): CycleRule | null {
  if (regimenId === null) return null
  const rule = CYCLE_RULES.find((entry) => entry.regimenIds.includes(regimenId))
  if (!rule) return null
  if (rule.cycles && cycleNumber < rule.cycles.from) return null
  if (rule.cycles && rule.cycles.to !== null && cycleNumber > rule.cycles.to) return null
  return rule
}

function band(bands: readonly CountBand[], count: number | null): CountBand | null {
  if (count === null) return null
  return bands.find((entry) => (entry.orEqual ? count <= entry.below : count < entry.below)) ?? null
}

export interface CycleCheckResult {
  /** Null until every count the protocol asks for is entered, unless one already says no. */
  verdict: CycleVerdict | null
  anc: CountBand | null
  platelets: CountBand | null
  /** Counts the protocol has a threshold for and the physician has not entered. */
  missing: ('anc' | 'platelets')[]
}

/** Neutrophils and platelets, both ×10⁹/L, against the rule; the worse of the two decides. */
export function checkCycle(
  rule: CycleRule,
  cycleNumber: number,
  counts: { anc: number | null; platelets: number | null },
): CycleCheckResult {
  if (rule.firstCycleAnyCounts && cycleNumber === 1) {
    return { verdict: 'start', anc: null, platelets: null, missing: [] }
  }
  const anc = band(rule.anc, counts.anc)
  const platelets = band(rule.platelets, counts.platelets)
  const missing = (['anc', 'platelets'] as const).filter(
    (key) => rule[key].length > 0 && counts[key] === null,
  )
  const worst = [anc, platelets].reduce<CycleVerdict>(
    (current, entry) =>
      entry && STRENGTH[entry.verdict] > STRENGTH[current] ? entry.verdict : current,
    'start',
  )
  return {
    verdict: missing.length > 0 && worst !== 'delay' ? null : worst,
    anc,
    platelets,
    missing,
  }
}

/** The lowest count at which a full dose is given with nothing said, or null with no threshold. */
export function fullDoseFrom(bands: readonly CountBand[]): CountBand | null {
  return bands[bands.length - 1] ?? null
}
