import { describe, expect, it } from 'vitest'

import ch35 from '../../../public/ebmt/ch35.uk.json'
import ch36 from '../../../public/ebmt/ch36.uk.json'
import { CLASSES } from './classes'
import { EBMT, ebmtHref, findEbmt } from './ebmt'

/** The drug cards of `data/drugs`, by file name: only their existence is checked here. */
const drugFiles = Object.keys(import.meta.glob('../../../data/drugs/*.json'))
const hasDrug = (id: string) => drugFiles.some((path) => path.endsWith(`/${id}.json`))

const chapters: Record<number, { blocks: Record<string, string> }> = { 35: ch35, 36: ch36 }

describe('EBMT bacterial infections after HCT', () => {
  it('has unique ids and points with text', () => {
    expect(new Set(EBMT.map((section) => section.id)).size).toBe(EBMT.length)
    for (const section of EBMT) {
      expect(section.points.length, section.id).toBeGreaterThan(0)
      for (const point of section.points) expect(point.text.length, section.id).toBeGreaterThan(10)
    }
  })

  it('links every point to a paragraph of the translated chapter', () => {
    for (const section of EBMT) {
      for (const point of section.points) {
        const text = chapters[point.ref.chapter]?.blocks[point.ref.blockId]
        expect(text, `${section.id}: ${point.ref.blockId}`).toBeTruthy()
        expect(ebmtHref(point.ref)).toBe(
          `/handbook/${point.ref.chapter}?block=${point.ref.blockId}`,
        )
      }
    }
  })

  it('ties drug ids to drug cards and class ids to class cards', () => {
    const classIds = new Set(CLASSES.map((cls) => cls.id))
    for (const section of EBMT) {
      for (const id of section.drugIds) expect(hasDrug(id), `${section.id}: ${id}`).toBe(true)
      for (const id of section.classIds) expect(classIds.has(id), `${section.id}: ${id}`).toBe(true)
    }
  })

  it('finds points by their words', () => {
    expect(findEbmt('')).toBe(EBMT)
    expect(findEbmt('сурфактант').map((section) => section.id)).toEqual(['gram-positive'])
    expect(findEbmt('такого слова немає')).toEqual([])
  })
})
