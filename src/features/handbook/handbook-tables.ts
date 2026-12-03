import type { HandbookBlock } from './handbook'

/**
 * A table the book broke across pages comes out of the PDF as several blocks:
 * the first one, then one captioned «Table NN (continued)» per further page,
 * each repeating the header row. That split is pagination, nothing else — the
 * app has no pages, so a reader is shown one table.
 *
 * It is stitched only when every part has a grid in the language on screen.
 * Where one part is translated and another is not, the parts stay apart and
 * each says what it is: a half-English table under one caption would read as
 * the book's own doing, and a Ukrainian grid that covers the whole table while
 * its first page falls back to English would print the same rows twice.
 */

/** Is `block` the next page of the table whose earlier pages are `parts`? */
export function continuesTable(
  block: HandbookBlock,
  parts: HandbookBlock[],
  gridOf: (block: HandbookBlock) => string[][] | undefined,
): boolean {
  const first = parts[0]
  if (!first || block.type !== 'table' || !block.num || block.num !== first.num) return false
  if (!/\(continued\)/i.test(block.en)) return false
  // The width has to agree, or the merged rows would be ragged: where the
  // geometry of one page came out as rubble, its columns are not the others'.
  let width = 0
  for (const part of [...parts, block]) {
    const header = gridOf(part)?.[0]
    if (!header || header.length === 0) return false
    if (width === 0) width = header.length
    else if (header.length !== width) return false
  }
  return true
}

/**
 * The pages of one table as a single grid: the header row is kept once, and
 * the row that only says «(continued)» at the foot of a page goes, because
 * nothing continues any more.
 */
export function mergeGrids(grids: string[][][]): string[][] {
  // One page is not a continuation of anything: it is shown exactly as it was
  // read, «(continued)» row and all, because that row is then the book's.
  const single = grids[0]
  if (grids.length === 1 && single) return single
  const out: string[][] = []
  let header: string[] | undefined
  for (const grid of grids) {
    for (const [i, row] of grid.entries()) {
      if (isPaginationRow(row)) continue
      if (i === 0) {
        if (header === undefined) {
          header = row
          out.push(row)
          continue
        }
        if (sameRow(row, header)) continue
      }
      out.push(row)
    }
  }
  return out
}

/** A row whose only word is the book's own «(continued)» marker. */
export function isPaginationRow(row: string[]): boolean {
  const filled = row.filter((cell) => cell.trim() !== '')
  return filled.length === 1 && /^\((continued|продовження)\)$/i.test(filled[0]?.trim() ?? '')
}

function sameRow(a: string[], b: string[]): boolean {
  return a.length === b.length && a.every((cell, i) => cell.trim() === (b[i] ?? '').trim())
}
