import { describe, expect, it } from 'vitest'

import { SOURCES } from './agents'
import { AZOLE_INTERACTIONS, findAzoleInteractions } from './azole-interactions'

const drugFiles = Object.keys(import.meta.glob('../../../data/drugs/*.json'))
const hasDrug = (id: string) => drugFiles.some((path) => path.endsWith(`/${id}.json`))

describe('azole interactions', () => {
  it('has unique rows tied to existing cards and sources, with both sides filled', () => {
    expect(new Set(AZOLE_INTERACTIONS.map((row) => row.id)).size).toBe(AZOLE_INTERACTIONS.length)
    for (const row of AZOLE_INTERACTIONS) {
      expect(row.partnerIds.length, row.id).toBeGreaterThan(0)
      for (const id of row.partnerIds) expect(hasDrug(id), id).toBe(true)
      expect(row.sources.length, row.id).toBeGreaterThan(0)
      for (const id of row.sources) expect(SOURCES[id], id).toBeDefined()
      for (const text of [row.effect, row.strong, row.moderate])
        expect(text.length, row.id).toBeGreaterThan(8)
    }
  })

  it('finds a partner by name and the whole table by an azole', () => {
    expect(findAzoleInteractions('венетоклакс').map((row) => row.id)).toEqual(['venetoclax'])
    expect(findAzoleInteractions('ізавуконазол')).toHaveLength(AZOLE_INTERACTIONS.length)
    expect(findAzoleInteractions('немає такого')).toEqual([])
  })
})
