import { describe, expect, it } from 'vitest'

import { EMERGENCY_FILES } from './registry'
import { EMERGENCY_GROUPS, type Emergency, type Point } from './types'

// Only the file names: nothing is loaded.
const catalogIds = (paths: Record<string, unknown>) =>
  Object.keys(paths).map((path) => path.replace(/^.*\/(.+)\.json$/, '$1'))
const DRUG_IDS = catalogIds(import.meta.glob('../../../data/drugs/*.json'))
const REGIMEN_IDS = catalogIds(import.meta.glob('../../../data/regimens/*.json'))

const ISO = /^\d{4}-\d{2}-\d{2}$/

/** Every point of an entry, wherever it stands. */
function allPoints(entry: Emergency): Point[] {
  return [
    ...entry.suspect,
    ...(entry.criteria ?? []),
    ...entry.workup,
    ...entry.algorithm.flatMap((step) => [
      ...step.actions,
      ...(step.branches ?? []).flatMap((branch) => branch.actions),
    ]),
    ...entry.escalate,
    ...entry.avoid,
    ...(entry.monitoring ?? []),
    ...(entry.prevention ?? []),
    ...(entry.remarks ?? []),
  ]
}

/** Paths of every text in one language only, or empty in one of them. */
function untranslated(value: unknown, path = ''): string[] {
  if (Array.isArray(value)) return value.flatMap((item, i) => untranslated(item, `${path}[${i}]`))
  if (typeof value !== 'object' || value === null) return []
  const record = value as Record<string, unknown>
  if ('uk' in record || 'en' in record) {
    const complete = [record.uk, record.en].every(
      (side) => typeof side === 'string' && side.trim() !== '',
    )
    return complete ? [] : [path]
  }
  return Object.entries(record).flatMap(([key, item]) => untranslated(item, `${path}.${key}`))
}

describe('emergencies', () => {
  it('has no two entries with one id', () => {
    const ids = EMERGENCY_FILES.map(({ entry }) => entry.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  // Written as loops, not `it.each`: an empty table of cases is an error, and the list starts empty.
  for (const { file, entry } of EMERGENCY_FILES) {
    describe(file, () => {
      it('is named after its id and sits in a known group', () => {
        expect(entry.id).toBe(file)
        expect(EMERGENCY_GROUPS).toContain(entry.group)
      })

      it('has every text in both languages', () => {
        expect(untranslated(entry)).toEqual([])
      })

      it('says what to suspect, order, do, and when to call for help', () => {
        for (const part of [entry.suspect, entry.workup, entry.algorithm, entry.escalate]) {
          expect(part.length).toBeGreaterThan(0)
        }
      })

      it('traces every point and dose to a listed source', () => {
        const ids = entry.sources.map((source) => source.id)
        expect(new Set(ids).size).toBe(ids.length)
        for (const item of [...allPoints(entry), ...entry.drugs]) {
          expect(item.sources.length, JSON.stringify(item)).toBeGreaterThan(0)
          for (const id of item.sources) expect(ids).toContain(id)
        }
        for (const source of entry.sources) {
          expect(source.url).toMatch(/^https:\/\//)
          expect(source.checkedOn).toMatch(ISO)
          if (source.updatedOn !== undefined) expect(source.updatedOn).toMatch(ISO)
        }
      })

      it('has steps whose arrows land on another step', () => {
        const ids = entry.algorithm.map((step) => step.id)
        expect(new Set(ids).size).toBe(ids.length)
        for (const step of entry.algorithm) {
          expect(step.actions.length + (step.branches?.length ?? 0)).toBeGreaterThan(0)
          for (const branch of step.branches ?? []) {
            if (branch.next === undefined) continue
            expect(ids).toContain(branch.next)
            expect(branch.next).not.toBe(step.id)
          }
        }
      })

      it('names only drugs and courses the catalog has', () => {
        for (const drug of entry.drugs) {
          if (drug.drugId !== undefined) expect(DRUG_IDS).toContain(drug.drugId)
          if (drug.regimenId !== undefined) expect(REGIMEN_IDS).toContain(drug.regimenId)
        }
      })
    })
  }
})
