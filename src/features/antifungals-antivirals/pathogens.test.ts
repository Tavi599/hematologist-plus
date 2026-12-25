import { describe, expect, it } from 'vitest'

import { CLASSES, SOURCES } from './agents'
import { findPathogens, PATHOGEN_TOPICS, PATHOGENS } from './pathogens'

describe('treatment by pathogen', () => {
  it('has unique sections with a first line, known classes, topics and sources', () => {
    expect(new Set(PATHOGENS.map((section) => section.id)).size).toBe(PATHOGENS.length)
    const classIds = CLASSES.map((cls) => cls.id)
    for (const section of PATHOGENS) {
      expect(
        section.points.some((point) => point.topic === 'first'),
        section.id,
      ).toBe(true)
      for (const id of section.classIds) expect(classIds, section.id).toContain(id)
      for (const point of section.points) {
        expect(PATHOGEN_TOPICS).toContain(point.topic)
        expect(SOURCES[point.src], point.text).toBeDefined()
      }
    }
  })

  it('keeps a section whole on a title match and only its points otherwise', () => {
    expect(findPathogens('мукормікоз')[0]).toEqual(
      PATHOGENS.find((section) => section.id === 'mucormycosis'),
    )
    const byDrug = findPathogens('примахін')
    expect(byDrug.map((section) => section.id)).toEqual(['pneumocystis'])
    expect(byDrug[0]?.points.every((point) => /примахін/i.test(point.text))).toBe(true)
    expect(findPathogens('немає такого')).toEqual([])
  })
})
