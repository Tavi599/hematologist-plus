import { describe, expect, it } from 'vitest'

import { checkCycle, cycleRule } from './check'
import { CYCLE_RULES } from './thresholds'

const check = (id: string, cycle: number, anc: number | null, platelets: number | null) =>
  checkCycle(cycleRule(id, cycle)!, cycle, { anc, platelets })

const files = new Set(
  Object.keys(import.meta.glob('../../../data/regimens/*.json')).map((path) =>
    path.replace(/^.*\/|\.json$/g, ''),
  ),
)

describe('cycle rules', () => {
  it('names only regimens of the catalog, each once', () => {
    const ids = CYCLE_RULES.flatMap((rule) => rule.regimenIds)
    expect(new Set(ids).size).toBe(ids.length)
    const absent = ids.filter((id) => !files.has(id))
    expect(absent).toEqual([])
  })

  it.each(CYCLE_RULES.map((rule) => [rule.id, rule] as const))(
    '%s: bands rise, both languages are written, the source is named',
    (_, rule) => {
      for (const bands of [rule.anc, rule.platelets]) {
        const limits = bands.map((entry) => entry.below)
        expect(limits).toEqual([...limits].sort((a, b) => a - b))
        expect(new Set(limits).size).toBe(limits.length)
      }
      const texts = [...rule.anc, ...rule.platelets].map((entry) => entry.text)
      for (const entry of [...texts, ...(rule.notes ?? [])]) {
        expect(entry.uk).toMatch(/[а-яіїєґ]/i)
        expect(entry.en).not.toMatch(/[а-яіїєґ]/i)
      }
      expect(rule.source.name).toMatch(/^NSSG (L|MM|ML)\.\d+$/)
      expect(rule.source.url).toMatch(/^https:\/\/nssg\..+\.pdf$/)
    },
  )
})

describe('checkCycle', () => {
  it('R-CHOP-21: the bands and their edges', () => {
    expect(check('r-chop-21', 2, 1, 75).verdict).toBe('start')
    expect(check('r-chop-21', 2, 0.99, 75).verdict).toBe('caution')
    expect(check('r-chop-21', 2, 0.5, 74).verdict).toBe('reduce')
    expect(check('r-chop-21', 2, 0.49, 200).verdict).toBe('delay')
    expect(check('r-chop-21', 2, 2, 49).verdict).toBe('delay')
  })

  it('«above 75» holds the cycle at 75 itself, «75 or more» does not', () => {
    expect(check('da-epoch-r', 2, 2, 75).verdict).toBe('delay')
    expect(check('br', 2, 2, 75).verdict).toBe('start')
  })

  it('waits for the second count unless the first already holds the cycle', () => {
    expect(check('br', 2, 2, null)).toMatchObject({ verdict: null, missing: ['platelets'] })
    expect(check('br', 2, 0.5, null).verdict).toBe('delay')
  })

  it('ABVD goes by no neutrophil threshold', () => {
    expect(check('abvd', 2, null, 180)).toMatchObject({ verdict: 'start', missing: [] })
    expect(check('abvd', 2, 0.1, 180).verdict).toBe('start')
  })

  it('starts the first cycle at any count where the protocol says so', () => {
    expect(check('ldac', 1, 0.1, 10).verdict).toBe('start')
    expect(check('ldac', 2, 0.1, 10).verdict).toBe('delay')
  })

  it('has no rule without a protocol, or on a cycle the rule is not written for', () => {
    expect(cycleRule(null, 1)).toBeNull()
    expect(cycleRule('no-such-regimen', 1)).toBeNull()
    expect(cycleRule('beacopdac-escalated', 1)).toBeNull()
    expect(cycleRule('beacopdac-escalated', 2)).not.toBeNull()
  })
})
