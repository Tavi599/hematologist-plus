import { describe, expect, it } from 'vitest'

import type { RegimenItem } from '../schemas/catalog'
import type { CatalogIndex } from './catalog-index'
import type { CourseItem } from './course-input'
import {
  categoryItemIds,
  hintedSupport,
  indicatedSupport,
  isStandardSupportId,
  NO_SUPPORT,
  standardSupportRows,
  supportCategoryOf,
} from './standard-support'

const catalog = (drugIds: string[], regimenItems: Partial<RegimenItem>[] = []) =>
  ({
    drugs: new Map(drugIds.map((id) => [id, {}])),
    rows: { regimen_items: regimenItems },
  }) as unknown as CatalogIndex

const ALL = [
  'ondansetron',
  'aciclovir',
  'co-trimoxazole',
  'fluconazole',
  'acetylsalicylic-acid',
  'apixaban',
  'enoxaparin',
  'entecavir',
  'posaconazole',
]

function entry(
  id: string,
  drug: string,
  role: RegimenItem['role'],
  route: RegimenItem['route'],
  days: number[],
): CourseItem {
  return {
    item: { id, regimen_id: 'r', drug_id: drug, role, route, days } as RegimenItem,
  } as CourseItem
}

const chemo = [
  entry('r.rituximab', 'rituximab', 'main', 'iv_infusion', [1]),
  entry('r.vincristine', 'vincristine', 'main', 'iv_infusion', [1, 8]),
  entry('r.prednisolone', 'prednisolone', 'main', 'oral', [1, 2, 3, 4, 5]),
]
const ON = {
  antiemetic: true,
  antiviral: true,
  pneumocystis: true,
  antifungal: true,
  antibacterial: false,
  hbv: false,
  gastroprotection: false,
  allopurinol: false,
  thrombosis: true,
}

describe('supportCategoryOf', () => {
  it('names the kind of a supportive row and nothing for a drug that treats', () => {
    expect(supportCategoryOf(entry('a', 'ondansetron', 'premedication', 'oral', [1]).item)).toBe(
      'antiemetic',
    )
    expect(supportCategoryOf(entry('a', 'aciclovir', 'supportive', 'oral', [1]).item)).toBe(
      'antiviral',
    )
    expect(supportCategoryOf(entry('a', 'co-trimoxazole', 'supportive', 'oral', [1]).item)).toBe(
      'pneumocystis',
    )
    expect(supportCategoryOf(entry('a', 'fluconazole', 'supportive', 'oral', [1]).item)).toBe(
      'antifungal',
    )
    // The same drug as part of the treatment is not support.
    expect(
      supportCategoryOf(entry('a', 'acetylsalicylic-acid', 'supportive', 'oral', [1]).item),
    ).toBe('thrombosis')
    expect(supportCategoryOf(entry('a', 'fluconazole', 'main', 'oral', [1]).item)).toBeNull()
    expect(supportCategoryOf(entry('a', 'rituximab', 'supportive', 'oral', [1]).item)).toBeNull()
  })

  it("finds the regimen's own rows of a kind, leaving the standard ones out", () => {
    const items = [
      ...chemo,
      entry('r.aciclovir', 'aciclovir', 'supportive', 'oral', [1]),
      entry('standard-support.antiviral', 'aciclovir', 'supportive', 'oral', [1]),
    ]
    expect(categoryItemIds(items, 'antiviral')).toEqual(['r.aciclovir'])
    expect(isStandardSupportId('standard-support.antiviral')).toBe(true)
    expect(isStandardSupportId('r.aciclovir')).toBe(false)
  })
})

describe('standardSupportRows', () => {
  it('adds nothing while every switch is off', () => {
    expect(standardSupportRows(catalog(ALL), chemo, 21, '2026-10-05', NO_SUPPORT)).toEqual([])
  })

  it('gives each kind its standard dose and days', () => {
    const rows = standardSupportRows(catalog(ALL), chemo, 21, '2026-10-05', ON)
    const by = Object.fromEntries(rows.map((row) => [row.id, row]))

    // The whole 21-day cycle for the prophylaxis.
    expect(by['standard-support.antiviral']).toMatchObject({
      drug_id: 'aciclovir',
      dose_value: 400,
      administrations_per_day: 2,
      role: 'supportive',
    })
    expect(by['standard-support.antiviral']!.days).toHaveLength(21)
    expect(by['standard-support.thrombosis']).toMatchObject({
      drug_id: 'acetylsalicylic-acid',
      dose_value: 100,
      route: 'oral',
      role: 'supportive',
    })
    expect(by['standard-support.thrombosis']!.days).toHaveLength(21)
    expect(by['standard-support.antifungal']).toMatchObject({
      drug_id: 'fluconazole',
      dose_value: 50,
    })
    // Twice a day on the days an infusion is given — not on the days only a tablet is taken.
    expect(by['standard-support.antiemetic']).toMatchObject({
      drug_id: 'ondansetron',
      dose_value: 8,
      administrations_per_day: 2,
      route: 'iv_bolus',
      anchor_offset_min: -30,
      interval_min: 480,
    })
    expect(by['standard-support.antiemetic']!.days).toEqual([1, 8])
  })

  it('puts co-trimoxazole on Monday, Wednesday and Friday of the real calendar', () => {
    // 2026-10-05 is a Monday: days 1, 3, 5 are Mon, Wed, Fri; day 8 is the next Monday.
    const rows = standardSupportRows(catalog(ALL), chemo, 14, '2026-10-05', {
      ...NO_SUPPORT,
      pneumocystis: true,
    })
    expect(rows[0]!.days).toEqual([1, 3, 5, 8, 10, 12])
    // Starting on a Tuesday moves them.
    const tuesday = standardSupportRows(catalog(ALL), chemo, 7, '2026-10-06', {
      ...NO_SUPPORT,
      pneumocystis: true,
    })
    expect(tuesday[0]!.days).toEqual([2, 4, 7])
  })

  it('leaves a kind alone when the regimen already writes it', () => {
    const own = [...chemo, entry('r.aciclovir', 'aciclovir', 'supportive', 'oral', [1, 2, 3])]
    const rows = standardSupportRows(catalog(ALL), own, 21, '2026-10-05', ON)

    expect(rows.map((row) => row.drug_id)).not.toContain('aciclovir')
    expect(rows.map((row) => row.drug_id)).toContain('ondansetron')
  })

  it('skips a drug the catalog does not have, and an antiemetic where nothing is infused', () => {
    expect(
      standardSupportRows(catalog(['ondansetron']), chemo, 21, '2026-10-05', ON).map(
        (row) => row.drug_id,
      ),
    ).toEqual(['ondansetron'])
    const tablets = [entry('r.pred', 'prednisolone', 'main', 'oral', [1, 2, 3])]
    expect(
      standardSupportRows(catalog(ALL), tablets, 21, '2026-10-05', {
        ...NO_SUPPORT,
        antiemetic: true,
      }),
    ).toEqual([])
  })

  it('runs to the last day of the regimen when it states no cycle length', () => {
    const rows = standardSupportRows(catalog(ALL), chemo, null, '2026-10-05', {
      ...NO_SUPPORT,
      antiviral: true,
    })
    expect(rows[0]!.days).toEqual([1, 2, 3, 4, 5, 6, 7, 8])
  })
})

describe('hepatitis B and posaconazole prophylaxis', () => {
  it('adds entecavir 0.5 mg a day for the cycle, with the label clearance ranges', () => {
    const rows = standardSupportRows(catalog(ALL), chemo, 21, '2026-10-05', {
      ...NO_SUPPORT,
      hbv: true,
    })
    expect(rows).toHaveLength(1)
    const [entecavir] = rows
    expect(entecavir).toMatchObject({
      id: 'standard-support.hbv',
      drug_id: 'entecavir',
      route: 'oral',
      dose_value: 0.5,
      administrations_per_day: 1,
      block: 'ward',
    })
    expect(entecavir!.days).toHaveLength(21)
    // SmPC Baraclude 4.2, nucleoside-naive: 0.25 / 0.15 / 0.05 mg a day below 50 mL/min.
    expect(
      entecavir!.renal_bands.map((band) => [band.crcl_min, band.crcl_max, band.dose_value]),
    ).toEqual([
      [30, 49, 0.25],
      [10, 29, 0.15],
      [0, 9, 0.05],
    ])
    // Only 0.5 mg tablets in Ukraine: 0.5 mg every 48 h is the other-day alternative.
    expect(entecavir!.renal_bands[0]!.every_other_day_full).toBe(true)
    expect(entecavir!.renal_bands[1]!.every_other_day_full).toBeUndefined()
  })

  it('gives posaconazole 300 mg twice on day 1, then 300 mg once a day', () => {
    const rows = standardSupportRows(
      catalog(ALL),
      chemo,
      7,
      '2026-10-05',
      { ...NO_SUPPORT, antifungal: true },
      'aspirin',
      'aciclovir',
      'tablet',
      'posaconazole',
    )
    expect(
      rows.map((row) => [row.id, row.dose_value, row.administrations_per_day, row.days]),
    ).toEqual([
      ['standard-support.antifungal', 300, 2, [1]],
      // The regimen's day 8 outlasts the 7-day cycle, so the prophylaxis runs to it.
      ['standard-support.antifungal.maintenance', 300, 1, [2, 3, 4, 5, 6, 7, 8]],
    ])
    expect(rows[0]!.interval_min).toBe(720)
    expect(rows.every((row) => row.drug_id === 'posaconazole')).toBe(true)
  })

  it('keeps fluconazole as the default antifungal', () => {
    const rows = standardSupportRows(catalog(ALL), chemo, 7, '2026-10-05', {
      ...NO_SUPPORT,
      antifungal: true,
    })
    expect(rows.map((row) => row.drug_id)).toEqual(['fluconazole'])
  })

  it('hints at hepatitis B prophylaxis with an anti-CD20 antibody without switching it on', () => {
    expect(hintedSupport(chemo)).toEqual({ hbv: ['rituximab'] })
    expect(indicatedSupport(chemo)).toEqual({})
    expect(
      hintedSupport([entry('x.rituximab', 'rituximab', 'supportive', 'iv_infusion', [1])]),
    ).toEqual({})
  })
})

describe('indicatedSupport', () => {
  it('calls for aciclovir and co-trimoxazole with a purine analogue or bendamustine (NCCN CLL)', () => {
    const fcr = [
      entry('f.fludarabine', 'fludarabine', 'main', 'iv_infusion', [1, 2, 3]),
      entry('f.rituximab', 'rituximab', 'main', 'iv_infusion', [1]),
    ]
    expect(indicatedSupport(fcr)).toEqual({
      antiviral: ['fludarabine'],
      pneumocystis: ['fludarabine'],
    })
    const br = [entry('b.bendamustine', 'bendamustine', 'main', 'iv_infusion', [1, 2])]
    expect(indicatedSupport(br)).toEqual({
      antiviral: ['bendamustine'],
      pneumocystis: ['bendamustine'],
    })
  })

  it('calls for aciclovir with a bispecific antibody of myeloma (NCCN MYEL-K)', () => {
    expect(
      indicatedSupport([entry('t.teclistamab', 'teclistamab', 'main', 'subcutaneous', [1])]),
    ).toEqual({ antiviral: ['teclistamab'] })
  })

  it('calls for aciclovir with a proteasome inhibitor and thromboprophylaxis with lenalidomide', () => {
    const vrd = [
      entry('v.bortezomib', 'bortezomib', 'main', 'subcutaneous', [1, 4, 8, 11]),
      entry('v.lenalidomide', 'lenalidomide', 'main', 'oral', [1, 2, 3]),
      entry('v.dexamethasone', 'dexamethasone', 'main', 'oral', [1, 2]),
    ]
    expect(indicatedSupport(vrd)).toEqual({
      antiviral: ['bortezomib'],
      thrombosis: ['lenalidomide'],
    })
    expect(indicatedSupport(chemo)).toEqual({})
  })

  it('is not moved by a drug given as support', () => {
    expect(
      indicatedSupport([entry('x.lenalidomide', 'lenalidomide', 'supportive', 'oral', [1])]),
    ).toEqual({})
  })
})

describe('thromboprophylaxis', () => {
  const on = { ...NO_SUPPORT, thrombosis: true }

  it('gives the drug chosen for the whole cycle', () => {
    const [apixaban] = standardSupportRows(catalog(ALL), chemo, 28, '2026-10-05', on, 'apixaban')
    expect(apixaban).toMatchObject({
      drug_id: 'apixaban',
      dose_value: 2.5,
      administrations_per_day: 2,
      route: 'oral',
    })
    expect(apixaban!.days).toHaveLength(28)

    const [enoxaparin] = standardSupportRows(
      catalog(ALL),
      chemo,
      28,
      '2026-10-05',
      on,
      'enoxaparin',
    )
    expect(enoxaparin).toMatchObject({
      drug_id: 'enoxaparin',
      dose_value: 40,
      route: 'subcutaneous',
      block: 'ward',
    })

    const [aspirin] = standardSupportRows(catalog(ALL), chemo, 28, '2026-10-05', on, 'aspirin')
    expect(aspirin).toMatchObject({ drug_id: 'acetylsalicylic-acid', dose_value: 100 })
  })

  it('adds nothing for a drug the catalog does not have', () => {
    expect(
      standardSupportRows(catalog(['aciclovir']), chemo, 28, '2026-10-05', on, 'apixaban'),
    ).toEqual([])
  })
})

describe('standard rows and the kidneys', () => {
  it('take the ranges the regimens write for the same dose, and none for another', () => {
    const bands = [
      { crcl_min: 0, crcl_max: 9, dose_value: 200, administrations_per_day: 2 },
    ] as unknown as RegimenItem['renal_bands']
    const regimenRow = (dose: number, perDay: number): Partial<RegimenItem> => ({
      role: 'supportive',
      drug_id: 'aciclovir',
      route: 'oral',
      dose_unit: 'mg_flat',
      dose_value: dose,
      administrations_per_day: perDay,
      renal_bands: bands,
    })
    const rowsWith = (items: Partial<RegimenItem>[]) =>
      standardSupportRows(catalog(ALL, items), chemo, 21, '2026-01-05', {
        ...NO_SUPPORT,
        antiviral: true,
      })
    expect(rowsWith([regimenRow(400, 2)])[0]!.renal_bands).toBe(bands)
    expect(rowsWith([regimenRow(200, 3)])[0]!.renal_bands).toEqual([])
  })
})

describe('valaciclovir and levofloxacin', () => {
  const drugs = catalog([...ALL, 'valaciclovir', 'levofloxacin'])

  it('gives valaciclovir 500 mg twice a day in place of aciclovir, once a day below CrCl 30', () => {
    const rows = standardSupportRows(
      drugs,
      chemo,
      21,
      '2026-10-05',
      { ...NO_SUPPORT, antiviral: true },
      'aspirin',
      'valaciclovir',
    )
    expect(rows.map((row) => row.drug_id)).toEqual(['valaciclovir'])
    expect(rows[0]).toMatchObject({ dose_value: 500, administrations_per_day: 2 })
    expect(rows[0]!.renal_bands).toMatchObject([
      { crcl_min: 0, crcl_max: 29, dose_value: 500, administrations_per_day: 1 },
    ])
  })

  it('gives levofloxacin 500 mg a day with the label first dose in full when the kidneys fail', () => {
    const rows = standardSupportRows(drugs, chemo, 21, '2026-10-05', {
      ...NO_SUPPORT,
      antibacterial: true,
    })
    expect(rows).toHaveLength(1)
    expect(rows[0]).toMatchObject({ drug_id: 'levofloxacin', dose_value: 500 })
    expect(rows[0]!.renal_bands).toMatchObject([
      { crcl_min: 20, crcl_max: 50, dose_value: 250, first_dose_full: true },
      { crcl_min: 0, crcl_max: 19, dose_value: 125, first_dose_full: true },
    ])
  })
})

describe('gastroprotection and allopurinol', () => {
  const drugs = catalog([...ALL, 'omeprazole', 'allopurinol'])
  const withSteroid = [
    ...chemo,
    entry('r.dexamethasone', 'dexamethasone', 'premedication', 'oral', [1, 2, 8]),
  ]

  it('gives omeprazole 20 mg by mouth every day of the cycle', () => {
    const rows = standardSupportRows(drugs, chemo, 21, '2026-10-05', {
      ...NO_SUPPORT,
      gastroprotection: true,
    })
    expect(rows).toHaveLength(1)
    expect(rows[0]).toMatchObject({ drug_id: 'omeprazole', route: 'oral', dose_value: 20 })
    expect(rows[0]!.days).toHaveLength(21)
    expect(rows[0]!.block).toBe('ward')
  })

  it('gives omeprazole 40 mg intravenously every day, on the inpatient list', () => {
    const rows = standardSupportRows(
      drugs,
      chemo,
      14,
      '2026-10-05',
      { ...NO_SUPPORT, gastroprotection: true },
      'aspirin',
      'aciclovir',
      'iv_daily',
    )
    expect(rows[0]).toMatchObject({ route: 'iv_bolus', dose_value: 40, block: 'ward' })
    expect(rows[0]!.days).toHaveLength(14)
  })

  it('gives omeprazole 40 mg intravenously only on the days a steroid is given', () => {
    const on = { ...NO_SUPPORT, gastroprotection: true }
    const rows = standardSupportRows(
      drugs,
      withSteroid,
      21,
      '2026-10-05',
      on,
      'aspirin',
      'aciclovir',
      'iv_steroid',
    )
    expect(rows[0]).toMatchObject({ route: 'iv_bolus', dose_value: 40, anchor_offset_min: -30 })
    // Prednisolone of the regimen on days 1-5 and the premedication dexamethasone on 1, 2, 8.
    expect(rows[0]!.days).toEqual([1, 2, 3, 4, 5, 8])
    // No steroid in the course, no row.
    const noSteroid = chemo.filter((entry) => entry.item.drug_id !== 'prednisolone')
    expect(
      standardSupportRows(
        drugs,
        noSteroid,
        21,
        '2026-10-05',
        on,
        'aspirin',
        'aciclovir',
        'iv_steroid',
      ),
    ).toEqual([])
  })

  it('gives allopurinol 300 mg for the first seven days', () => {
    const rows = standardSupportRows(drugs, chemo, 21, '2026-10-05', {
      ...NO_SUPPORT,
      allopurinol: true,
    })
    expect(rows[0]).toMatchObject({ drug_id: 'allopurinol', dose_value: 300, block: 'ward' })
    expect(rows[0]!.days).toEqual([1, 2, 3, 4, 5, 6, 7])
  })

  it('leaves the kind to the regimen that writes its own', () => {
    const own = [...chemo, entry('r.allopurinol', 'allopurinol', 'supportive', 'oral', [1, 2])]
    expect(
      standardSupportRows(drugs, own, 21, '2026-10-05', { ...NO_SUPPORT, allopurinol: true }),
    ).toEqual([])
  })
})
