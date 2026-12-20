import type { ManualRow } from '../features/calculator/manual-rows'
import type { ParsedExample, ParsedOrder, ParsedSheet } from '../schemas/sheet-examples'
import type { ReadSheet } from './xlsx-reader'

/**
 * What the library reads out of an uploaded workbook: the department's two blanks, wherever the
 * file came from. A tab is understood by its ruler — the row that starts with «Призначення»:
 * hours over the grid make it the hourly day sheet, dates make it the inpatient list of form
 * №003-4/о. Every line under the ruler with something written in its first column is an order;
 * a «+» in the grid is where it is marked. A tab with no ruler is kept by name only.
 *
 * Nothing is calculated or corrected here: the order is read as the ward wrote it.
 */

const RULER = /^\s*Призначення/
/** The note box at the foot of the day sheet, not an order. */
const FOOTER = /^\s*Контроль ваги/
const MARK = '+'
const WEEKDAY = /^(Пн|Вт|Ср|Чт|Пт|Сб|Нд)$/
/** «Дата: 22 / 12 / 2026р.», «Дата: 22.12.2026». */
const FULL_DATE = /(\d{1,2})\s*[./]\s*(\d{1,2})\s*[./]\s*(\d{4})/
/** «22.12» over a column of the inpatient list. */
const SHORT_DATE = /^(\d{1,2})\.(\d{1,2})\.?$/
/** «R-CHOP-21 д3», «День 3». */
const TAB_DAY = /(?:(?:^|\s)д|день\s*)(\d{1,2})\s*$/i

/** Excel's serial day 0, as Google Sheets also writes a date into a cell. */
const EXCEL_EPOCH = Date.UTC(1899, 11, 30)
const DAY_MS = 24 * 60 * 60 * 1000

export function parseExample(sheets: ReadSheet[], today = new Date()): ParsedExample {
  // The year a «22.12» belongs to comes from the full dates of the day sheets, when there are any.
  const fullDates = sheets
    .map((sheet) => sheetDate(sheet))
    .filter((date): date is string => date !== null)
    .sort()
  const baseYear = fullDates[0] ? Number(fullDates[0].slice(0, 4)) : today.getFullYear()

  const read = sheets.map((sheet) => readSheet(sheet, baseYear))
  const allDates = [
    ...read.map((sheet) => sheet.date),
    ...read.flatMap((sheet) => sheet.orderDates.flat()),
  ]
    .filter((date): date is string => date !== null)
    .sort()
  const startDate = allDates[0] ?? null
  const dayOf = (iso: string) =>
    startDate === null
      ? 1
      : Math.round(
          (Date.parse(`${iso}T00:00:00Z`) - Date.parse(`${startDate}T00:00:00Z`)) / DAY_MS,
        ) + 1

  let infusionIndex = 0
  const parsed: ParsedSheet[] = read.map((sheet) => {
    if (sheet.kind === 'infusion') infusionIndex++
    const day = sheet.date !== null ? dayOf(sheet.date) : (tabDay(sheet.name) ?? infusionIndex)
    return {
      name: sheet.name,
      kind: sheet.kind,
      date: sheet.date,
      orders: sheet.orders.map((order, index) => ({
        ...order,
        days:
          sheet.kind === 'ward'
            ? [...new Set(sheet.orderDates[index]!.map(dayOf))].filter((d) => d >= 1)
            : [day],
      })),
    }
  })
  return { version: 1, startDate, sheets: parsed }
}

interface ReadOut {
  name: string
  kind: ParsedSheet['kind']
  date: string | null
  orders: ParsedOrder[]
  /** Ward only: the dates each order is marked on. */
  orderDates: string[][]
}

function readSheet(sheet: ReadSheet, baseYear: number): ReadOut {
  const date = sheetDate(sheet)
  const ruler = sheet.rows.findIndex((row) => RULER.test(row[0] ?? ''))
  if (ruler < 0) return { name: sheet.name, kind: 'other', date, orders: [], orderDates: [] }

  const head = sheet.rows[ruler]!
  const hours = new Map<number, number>()
  const dates = new Map<number, string>()
  let year = baseYear
  let lastMonth = 0
  for (let column = 2; column < head.length; column++) {
    const cell = (head[column] ?? '').trim()
    if (cell === '') continue
    const short = SHORT_DATE.exec(cell)
    const serial = /^\d{5}(\.\d+)?$/.test(cell) ? Number(cell) : null
    if (short) {
      const month = Number(short[2])
      // A list that runs over New Year: December, then January of the next year.
      if (month < lastMonth) year++
      lastMonth = month
      dates.set(column, isoDate(year, month, Number(short[1])))
    } else if (serial !== null && serial > 30000 && serial < 80000) {
      dates.set(
        column,
        new Date(EXCEL_EPOCH + Math.floor(serial) * DAY_MS).toISOString().slice(0, 10),
      )
    } else if (/^\d{1,2}$/.test(cell) && Number(cell) <= 24) {
      hours.set(column, Number(cell) % 24)
    }
  }
  const kind: ParsedSheet['kind'] =
    dates.size > hours.size ? 'ward' : hours.size > 0 ? 'infusion' : 'other'

  const orders: ParsedOrder[] = []
  const orderDates: string[][] = []
  for (const row of sheet.rows.slice(ruler + 1)) {
    const what = (row[0] ?? '').trim()
    if (what === '' || FOOTER.test(what)) continue
    if (row.slice(2).some((cell) => WEEKDAY.test(cell.trim()))) continue
    const marked = (column: number) => (row[column] ?? '').trim() === MARK
    orders.push({
      what,
      how: (row[1] ?? '').trim(),
      hours: kind === 'infusion' ? [...hours].filter(([c]) => marked(c)).map(([, h]) => h) : [],
      days: [],
    })
    orderDates.push(kind === 'ward' ? [...dates].filter(([c]) => marked(c)).map(([, d]) => d) : [])
  }
  return { name: sheet.name, kind, date, orders, orderDates }
}

/** The full date written above the ruler of a day sheet, ISO. */
function sheetDate(sheet: ReadSheet): string | null {
  for (const row of sheet.rows.slice(0, 8)) {
    for (const cell of row) {
      if (!/Дата/i.test(cell)) continue
      const match = FULL_DATE.exec(cell)
      if (match) return isoDate(Number(match[3]), Number(match[2]), Number(match[1]))
    }
  }
  return null
}

function tabDay(name: string): number | null {
  const match = TAB_DAY.exec(name.trim())
  return match ? Number(match[1]) : null
}

function isoDate(year: number, month: number, day: number): string {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

/**
 * The example as lines of the free sheet: one line per order and hour, its days gathered from
 * every day sheet it is written on — the same order on days 1–5 is one line, not five.
 */
export function exampleToManualRows(example: ParsedExample): ManualRow[] {
  const rows: ManualRow[] = []
  const byKey = new Map<string, ManualRow>()
  for (const sheet of example.sheets) {
    if (sheet.kind === 'other') continue
    for (const order of sheet.orders) {
      const hours: (number | null)[] =
        sheet.kind === 'infusion' && order.hours.length > 0 ? order.hours : [null]
      for (const hour of hours) {
        const key = JSON.stringify([sheet.kind, order.what, order.how, hour])
        const existing = byKey.get(key)
        if (existing) {
          existing.days = [...new Set([...existing.days, ...order.days])].sort((a, b) => a - b)
          continue
        }
        const row: ManualRow = {
          id: `example-${rows.length + 1}`,
          what: order.what,
          how: order.how,
          days: [...order.days].sort((a, b) => a - b),
          hour,
          block: sheet.kind,
        }
        byKey.set(key, row)
        rows.push(row)
      }
    }
  }
  return rows
}

/** Every order of the example as one line of text, for the search over the library. */
export function exampleText(example: ParsedExample | null): string {
  if (!example) return ''
  return example.sheets
    .flatMap((sheet) => [sheet.name, ...sheet.orders.map((order) => `${order.what} ${order.how}`)])
    .join('\n')
}

/** Every order of an example as one line: its sheet, what, how, and its hours or days. */
function orderLines(example: ParsedExample | null): string[] {
  if (!example) return []
  return example.sheets.flatMap((sheet) =>
    sheet.orders.map((order) => {
      const when =
        sheet.kind === 'infusion'
          ? `д${order.days.join(',')} ${order.hours.map((hour) => `${hour}:00`).join(', ')}`
          : `д${order.days.join(',')}`
      return `${sheet.name}: ${order.what.replace(/\n/g, ' / ')} — ${order.how.replace(/\n/g, ' / ')} (${when})`
    }),
  )
}

/** The order lines only the earlier version has, and those only the later one has. */
export function diffVersions(
  before: ParsedExample | null,
  after: ParsedExample | null,
): { removed: string[]; added: string[] } {
  const was = orderLines(before)
  const now = orderLines(after)
  const wasSet = new Set(was)
  const nowSet = new Set(now)
  return {
    removed: [...new Set(was.filter((line) => !nowSet.has(line)))],
    added: [...new Set(now.filter((line) => !wasSet.has(line)))],
  }
}
