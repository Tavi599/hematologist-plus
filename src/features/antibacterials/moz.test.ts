import { describe, expect, it } from 'vitest'

import { CLASSES } from './classes'
import { findMoz, MOZ } from './moz'

/** The drug cards of `data/drugs`, by file name: only their existence is checked here. */
const drugFiles = Object.keys(import.meta.glob('../../../data/drugs/*.json'))
const hasDrug = (id: string) => drugFiles.some((path) => path.endsWith(`/${id}.json`))

describe('Ukrainian MOH standards', () => {
  it('has unique ids and points with text', () => {
    expect(new Set(MOZ.map((section) => section.id)).size).toBe(MOZ.length)
    for (const section of MOZ) {
      expect(section.points.length, section.id).toBeGreaterThan(0)
      for (const point of section.points) expect(point.text.length, section.id).toBeGreaterThan(10)
    }
  })

  it('names a source with a link and the day it was read for every point', () => {
    for (const section of MOZ) {
      for (const point of section.points) {
        expect(point.sources.length, point.text).toBeGreaterThan(0)
        for (const source of point.sources) {
          expect(source.url, point.text).toMatch(
            /^https:\/\/(moz\.gov\.ua|pmc\.ncbi\.nlm\.nih\.gov|academic\.oup\.com|www\.eucast\.org)\//,
          )
          expect(source.checkedOn, point.text).toMatch(/^\d{4}-\d{2}-\d{2}$/)
        }
      }
    }
  })

  it('names both sides of every discrepancy', () => {
    for (const section of MOZ) {
      for (const point of section.points.filter((item) => item.topic === 'discrepancy')) {
        expect(point.sources.length, point.text).toBeGreaterThanOrEqual(2)
      }
    }
  })

  it('ties drug ids to drug cards and class ids to class cards', () => {
    const classIds = new Set(CLASSES.map((cls) => cls.id))
    for (const section of MOZ) {
      for (const id of section.drugIds) expect(hasDrug(id), `${section.id}: ${id}`).toBe(true)
      for (const id of section.classIds) expect(classIds.has(id), `${section.id}: ${id}`).toBe(true)
    }
  })

  it('finds points by their words ', () => {
    expect(findMoz('')).toBe(MOZ)
    expect(findMoz('mascc').map((section) => section.id)).toEqual(['fn'])
    expect(findMoz('левофлоксацин').map((section) => section.id)).toEqual([
      'risk-prophylaxis',
      'fn',
      'local',
      'stewardship',
      'aware',
    ])
    expect(findMoz('такого слова немає')).toEqual([])
  })
})
