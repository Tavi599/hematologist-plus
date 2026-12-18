import { describe, expect, it } from 'vitest'

import { CLASSES } from './classes'
import { COMPLICATIONS, findComplications } from './complications'

/** The drug cards of `data/drugs`, by file name: only their existence is checked here. */
const drugFiles = Object.keys(import.meta.glob('../../../data/drugs/*.json'))
const hasDrug = (id: string) => drugFiles.some((path) => path.endsWith(`/${id}.json`))

describe('infectious complications by site', () => {
  it('has unique ids and points with text', () => {
    expect(new Set(COMPLICATIONS.map((section) => section.id)).size).toBe(COMPLICATIONS.length)
    for (const section of COMPLICATIONS) {
      expect(section.points.length, section.id).toBeGreaterThan(0)
      for (const point of section.points) expect(point.text.length, section.id).toBeGreaterThan(10)
    }
  })

  it('names a source with a link and the day it was read for every point', () => {
    for (const section of COMPLICATIONS) {
      for (const point of section.points) {
        expect(point.sources.length, point.text).toBeGreaterThan(0)
        for (const source of point.sources) {
          expect(source.url, point.text).toMatch(
            /^https:\/\/(pmc\.ncbi\.nlm\.nih\.gov|academic\.oup\.com|www\.idsociety\.org)\//,
          )
          expect(source.checkedOn, point.text).toMatch(/^\d{4}-\d{2}-\d{2}$/)
        }
      }
    }
  })

  it('names both sides of every discrepancy', () => {
    for (const section of COMPLICATIONS) {
      for (const point of section.points.filter((item) => item.topic === 'discrepancy')) {
        expect(point.sources.length, point.text).toBeGreaterThanOrEqual(2)
      }
    }
  })

  it('ties drug ids to drug cards and class ids to class cards', () => {
    const classIds = new Set(CLASSES.map((cls) => cls.id))
    for (const section of COMPLICATIONS) {
      for (const id of section.drugIds) expect(hasDrug(id), `${section.id}: ${id}`).toBe(true)
      for (const id of section.classIds) expect(classIds.has(id), `${section.id}: ${id}`).toBe(true)
      for (const item of section.notInCatalog) {
        if (item.status === 'registered') expect(item.registration, item.name).toMatch(/UA\//)
      }
    }
  })

  it('finds points by their words and sections by absent agents', () => {
    expect(findComplications('')).toBe(COMPLICATIONS)
    expect(findComplications('фідаксоміцин').map((section) => section.id)).toEqual(['cdi'])
    expect(findComplications('тифліт').map((section) => section.id)).toEqual(['nec'])
    expect(findComplications('такого слова немає')).toEqual([])
  })
})
