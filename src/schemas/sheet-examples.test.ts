import { describe, expect, it } from 'vitest'

import { groupVersions, type SheetExample } from './sheet-examples'

const row = (id: string, example: string, version: number, at: string) =>
  ({ id, example_id: example, version, created_at: at }) as SheetExample

describe('groupVersions', () => {
  it('gathers the versions of each example, latest first, the last changed example first', () => {
    const histories = groupVersions([
      row('a1', 'a1', 1, '2026-12-01'),
      row('b1', 'b1', 1, '2026-12-05'),
      row('a2', 'a1', 2, '2026-12-10'),
    ])
    expect(histories.map((history) => history.exampleId)).toEqual(['a1', 'b1'])
    expect(histories[0]!.latest.id).toBe('a2')
    expect(histories[0]!.versions.map((version) => version.version)).toEqual([2, 1])
  })
})
