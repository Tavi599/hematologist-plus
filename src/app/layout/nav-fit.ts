/**
 * How many leading navigation links fit in `available` pixels. When some do not, room is kept
 * for the "more" button that holds the rest.
 */
export function fitCount(
  widths: readonly number[],
  gap: number,
  moreWidth: number,
  available: number,
): number {
  const total = widths.reduce((sum, width) => sum + width, 0) + gap * (widths.length - 1)
  if (total <= available) return widths.length
  let used = moreWidth
  let count = 0
  for (const width of widths) {
    used += width + gap
    if (used > available) break
    count += 1
  }
  return count
}
