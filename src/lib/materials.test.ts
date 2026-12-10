import { describe, expect, it } from 'vitest'

import { diseaseRowSchema } from '../schemas/catalog'
import { diseaseMaterials } from './materials'

const disease = diseaseRowSchema.parse({
  id: 'aml',
  name: { uk: 'ГМЛ' },
  summary: null,
  sort_order: 0,
  references_json: [{ kind: 'nccn', url: 'https://www.nccn.org/x', version: '5.2026' }],
  reviewed_json: { own: '2026-11-20', nccn: '2026-10-24', pathway: '2026-10-25' },
})

describe('diseaseMaterials', () => {
  it('goes NCCN, its flowchart, UpToDate, ours', () => {
    const materials = diseaseMaterials(disease, new Set(['own', 'uptodate', 'nccn']), true)
    expect(materials.map((item) => item.kind)).toEqual(['nccn', 'pathway', 'uptodate', 'own'])
    expect(materials[0]).toMatchObject({ reviewed: '2026-10-24', reference: { version: '5.2026' } })
    // No date recorded: the material is offered, only undated.
    expect(materials[2]!.reviewed).toBeUndefined()
  })

  it('offers only what exists', () => {
    expect(diseaseMaterials(disease, new Set(['nccn']), false).map((item) => item.kind)).toEqual([
      'nccn',
    ])
  })

  it('goes by the review dates until the articles are known', () => {
    expect(diseaseMaterials(disease, null, true).map((item) => item.kind)).toEqual([
      'nccn',
      'pathway',
      'own',
    ])
  })
})

describe('reviewed_json', () => {
  it('leaves the buttons undated rather than failing on a kind or shape it does not know', () => {
    const row = { id: 'x', name: { uk: 'х' }, summary: null, sort_order: 0 }
    expect(diseaseRowSchema.parse(row).reviewed_json).toEqual({})
    expect(
      diseaseRowSchema.parse({ ...row, reviewed_json: { podcast: '2027-01-01' } }).reviewed_json,
    ).toEqual({})
  })
})
