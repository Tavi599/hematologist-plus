import { describe, expect, it } from 'vitest'

import { GUIDE_FILES } from './registry'

const ISO = /^\d{4}-\d{2}-\d{2}$/

describe('guides', () => {
  it('has the four guides', () => {
    expect(GUIDE_FILES.map(({ file }) => file).sort()).toEqual([
      'antiemetics',
      'targeted-toxicity',
      'thrombosis',
      'vaccination',
    ])
  })

  it.each(GUIDE_FILES)('$file is complete in both languages and sourced', ({ file, guide }) => {
    expect(guide.id).toBe(file)
    const texts = [
      guide.title,
      guide.summary,
      ...(guide.links ?? []).map((link) => link.label),
      ...guide.sections.flatMap((section) => [
        section.title,
        ...(section.points ?? []).map((item) => item.text),
        ...(section.table?.columns ?? []),
        ...(section.table?.rows ?? []).flatMap((line) => line.cells),
      ]),
    ]
    for (const item of texts) {
      expect(item.uk.trim(), JSON.stringify(item)).not.toBe('')
      expect(item.en.trim(), JSON.stringify(item)).not.toBe('')
      expect(item.en, 'Cyrillic in the English text').not.toMatch(/[а-яіїєґ]/i)
    }

    const ids = guide.sources.map((source) => source.id)
    expect(new Set(ids).size).toBe(ids.length)
    const used = new Set<string>()
    for (const section of guide.sections) {
      expect((section.points?.length ?? 0) + (section.table?.rows.length ?? 0)).toBeGreaterThan(0)
      for (const item of [...(section.points ?? []), ...(section.table?.rows ?? [])]) {
        expect(item.sources.length, JSON.stringify(item)).toBeGreaterThan(0)
        for (const id of item.sources) {
          expect(ids).toContain(id)
          used.add(id)
        }
      }
      for (const line of section.table?.rows ?? []) {
        expect(line.cells.length).toBe(section.table?.columns.length)
      }
    }
    expect([...used].sort()).toEqual([...ids].sort())
    for (const source of guide.sources) {
      expect(source.url).toMatch(/^https:\/\//)
      expect(source.checkedOn).toMatch(ISO)
    }
  })
})
