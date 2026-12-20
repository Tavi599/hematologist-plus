import { describe, expect, it } from 'vitest'

import { calculateCourse } from '../domain'
import { buildCourseSheets } from '../features/calculator/course-sheets'
import { emptyHeader } from '../features/calculator/header'
import { indexCatalog } from './catalog-index'
import { demoCatalog } from './catalog.fixture'
import { buildCourseItems } from './course-input'
import { diffVersions, exampleText, exampleToManualRows, parseExample } from './sheet-example-parse'
import { buildXlsx } from './xlsx-writer'
import { readXlsx, XlsxReadError } from './xlsx-reader'

const t = (key: string) => key

/** The app's own R-CHOP-21 workbook, as a colleague would download, correct and upload it. */
async function workbook(layout: 'infusion' | 'ward') {
  const items = buildCourseItems(indexCatalog(demoCatalog()), 'r-chop-21')
  const course = calculateCourse(
    { ageYears: 60, sex: 'male', heightCm: 180, weightKg: 80, serumCreatinine: 88.4 },
    items.map((item) => item.courseDrug),
    { startDateIso: '2026-12-29', dayStart: '09:00', cycleNumber: 1 },
  )
  const sheets = buildCourseSheets({
    items,
    course,
    startDateIso: '2026-12-29',
    layout,
    patient: {
      fullName: 'Тестовий Пацієнт',
      recordNumber: '1/26',
      birthDate: '',
      ageYears: 60,
      sex: 'male',
      heightCm: 180,
      weightKg: 80,
      serumCreatinine: 88.4,
      creatinineUnit: 'umol_l',
      bilirubinUmolL: null,
    },
    regimenName: 'R-CHOP-21',
    cycleNumber: 1,
    header: emptyHeader(),
    language: 'uk',
    t,
    manualRows: [
      {
        id: 'm1',
        what: 'NaCl 0,9% 1000 мл',
        how: 'в/в крап.',
        days: [1, 2],
        hour: 9,
        block: 'infusion',
        before: true,
      },
    ],
  } as never)
  return readXlsx(buildXlsx(sheets))
}

describe('readXlsx', () => {
  it('reads the text of every tab the writer made', async () => {
    const sheets = await workbook('infusion')
    expect(sheets.length).toBeGreaterThan(1)
    expect(sheets[0]!.name).toBe('R-CHOP-21 д1')
    expect(sheets[0]!.rows[0]![0]).toBe('П.І.Б.: Тестовий Пацієнт')
  })

  it('refuses a file that is not a workbook', async () => {
    await expect(readXlsx(new TextEncoder().encode('hello'))).rejects.toBeInstanceOf(XlsxReadError)
  })
})

describe('parseExample', () => {
  it('reads the day sheets: their dates, orders and the hours they are marked at', async () => {
    const parsed = parseExample(await workbook('infusion'))
    expect(parsed.startDate).toBe('2026-12-29')
    const [day1] = parsed.sheets
    expect(day1).toMatchObject({ kind: 'infusion', date: '2026-12-29' })
    const saline = day1!.orders.find((order) => order.what === 'NaCl 0,9% 1000 мл')!
    expect(saline).toMatchObject({ how: 'в/в крап.', hours: [9], days: [1] })
    // The note box at the foot of the sheet is not an order.
    expect(day1!.orders.some((order) => order.what.startsWith('Контроль'))).toBe(false)
  })

  it('gathers one order written on several day sheets into one free-sheet line', async () => {
    const rows = exampleToManualRows(parseExample(await workbook('infusion')))
    const saline = rows.filter((row) => row.what === 'NaCl 0,9% 1000 мл')
    expect(saline).toHaveLength(1)
    expect(saline[0]).toMatchObject({ block: 'infusion', hour: 9, days: [1, 2] })
  })

  it('reads the inpatient list: the days each line is marked on, across New Year', async () => {
    const parsed = parseExample(await workbook('ward'))
    const ward = parsed.sheets.find((sheet) => sheet.kind === 'ward')!
    const prednisolone = ward.orders.find((order) => order.what.includes('Преднізолон'))!
    // 29.12 … 02.01: the dates over the grid run on into the next year.
    expect(prednisolone.days).toEqual([1, 2, 3, 4, 5])
    expect(exampleToManualRows(parsed).some((row) => row.block === 'ward')).toBe(true)
    expect(exampleText(parsed)).toContain('Преднізолон')
  })

  it('reads a Google Sheets date written as a serial number, and a tab with no ruler', () => {
    const parsed = parseExample([
      { name: 'Нотатки', rows: [['будь-що']] },
      {
        name: 'Лист',
        rows: [
          ['Призначення / Дата', '', '46385', '46386'],
          ['', '', 'Пн', 'Вт'],
          ['Алопуринол 300 мг', 'р.о.', '+', '+'],
        ],
      },
    ])
    expect(parsed.sheets[0]).toMatchObject({ kind: 'other', orders: [] })
    expect(parsed.startDate).toBe('2026-12-29')
    expect(parsed.sheets[1]!.orders).toEqual([
      { what: 'Алопуринол 300 мг', how: 'р.о.', hours: [], days: [1, 2] },
    ])
    expect(exampleText(null)).toBe('')
  })

  it('numbers undated day sheets by their tab names', () => {
    const tab = (name: string) => ({
      name,
      rows: [
        ['Призначення / Час', '', '9', '10'],
        ['Ондансетрон 8 мг', 'в/в', '', '+'],
      ],
    })
    const parsed = parseExample([tab('BR д2'), tab('День 1')])
    expect(parsed.startDate).toBeNull()
    expect(parsed.sheets.map((sheet) => sheet.orders[0]!.days)).toEqual([[2], [1]])
    expect(exampleToManualRows(parsed)).toEqual([
      expect.objectContaining({ what: 'Ондансетрон 8 мг', hour: 10, days: [1, 2] }),
    ])
  })
})

describe('diffVersions', () => {
  it('lists the order lines only one of two versions has', () => {
    const sheet = (what: string) => ({
      version: 1 as const,
      startDate: null,
      sheets: [
        {
          name: 'д1',
          kind: 'infusion' as const,
          date: null,
          orders: [
            { what: 'NaCl 0,9% 1000 мл', how: 'в/в', hours: [9], days: [1] },
            { what, how: 'в/в', hours: [11], days: [1] },
          ],
        },
      ],
    })
    const { removed, added } = diffVersions(sheet('Преднізолон 100 мг'), sheet('Преднізолон 90 мг'))
    expect(removed).toEqual(['д1: Преднізолон 100 мг — в/в (д1 11:00)'])
    expect(added).toEqual(['д1: Преднізолон 90 мг — в/в (д1 11:00)'])
    expect(diffVersions(null, null)).toEqual({ removed: [], added: [] })
  })
})
