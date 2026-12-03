import { describe, expect, it } from 'vitest'

import type { HandbookBlock } from './handbook'
import { continuesTable, isPaginationRow, mergeGrids } from './handbook-tables'

const page = (id: string, en: string): HandbookBlock => ({ id, type: 'table', num: '22.1', en })

const first = page('a', 'Table 22.1 Organ-specific monitoring')
const second = page('b', 'Table 22.1 (continued)')

const head = ['Screening', '6 months', 'Comments']
const gridOf = (grids: Record<string, string[][]>) => (block: HandbookBlock) => grids[block.id]

describe('continuesTable', () => {
  it('joins the next page of the same table', () => {
    const grids = { a: [head, ['Eye', '1', '']], b: [head, ['Skin', '1', '']] }
    expect(continuesTable(second, [first], gridOf(grids))).toBe(true)
  })

  it('leaves the pages apart when one of them has no grid in this language', () => {
    const grids = { b: [head, ['Skin', '1', '']] }
    expect(continuesTable(second, [first], gridOf(grids))).toBe(false)
  })

  it('leaves them apart when the columns do not agree', () => {
    const grids = { a: [['One cell']], b: [head, ['Skin', '1', '']] }
    expect(continuesTable(second, [first], gridOf(grids))).toBe(false)
  })

  it('does not join another table, nor a first page', () => {
    const grids = { a: [head], b: [head], c: [head] }
    expect(continuesTable({ ...second, num: '22.2' }, [first], gridOf(grids))).toBe(false)
    expect(continuesTable(page('c', 'Table 22.1 Something else'), [first], gridOf(grids))).toBe(
      false,
    )
  })
})

describe('mergeGrids', () => {
  it('keeps the header once and drops the page-foot marker', () => {
    const merged = mergeGrids([
      [head, ['Eye', '1', ''], ['', '', '(continued)']],
      [head, ['Skin', '1', '']],
    ])

    expect(merged).toEqual([head, ['Eye', '1', ''], ['Skin', '1', '']])
  })

  it('keeps a row of the next page that is not the header', () => {
    const merged = mergeGrids([
      [head, ['Eye', '1', '']],
      [
        ['(b) Specific', '', ''],
        ['Skin', '1', ''],
      ],
    ])

    expect(merged).toEqual([head, ['Eye', '1', ''], ['(b) Specific', '', ''], ['Skin', '1', '']])
  })

  it('leaves a single page exactly as it was read', () => {
    const one = [head, ['Eye', '1', ''], ['', '', '(продовження)']]
    expect(mergeGrids([one])).toEqual(one)
  })
})

describe('isPaginationRow', () => {
  it('knows the marker in both languages and nothing else', () => {
    expect(isPaginationRow(['', '', '(continued)'])).toBe(true)
    expect(isPaginationRow(['(продовження)'])).toBe(true)
    expect(isPaginationRow(['Eye', '1', '(continued)'])).toBe(false)
    expect(isPaginationRow(['Eye', '1', ''])).toBe(false)
  })
})
