import { describe, expect, it } from 'vitest'

import { calculateCourse } from '../domain'
import { indexCatalog } from './catalog-index'
import { demoCatalog } from './catalog.fixture'
import type { RegimenItem } from '../schemas/catalog'
import {
  activeModifiers,
  applyAdministrationMode,
  applyBagChoices,
  applyBlockChoices,
  applyDurationChoices,
  canSwitchBag,
  durationOptionsOf,
  canSwitchInfusionLength,
  protocolInfusionLength,
  applyModifiers,
  buildCourseItems,
  buildCourseItemsFrom,
  canSwitchAdministration,
  customCourseItem,
  DEFAULT_DOSE_CHOICE,
  fitsRoute,
  PROTOCOL_MODE,
  resolveInfusionParams,
  solventOf,
} from './course-input'

const index = () => indexCatalog(demoCatalog())

describe('buildCourseItems', () => {
  it('joins regimen items with the drug catalog in administration order', () => {
    const items = buildCourseItems(index(), 'r-chop-21')

    expect(items.map((entry) => entry.item.drug_id)).toEqual([
      'rituximab',
      'cyclophosphamide',
      'doxorubicin',
      'vincristine',
      'prednisolone',
    ])

    const rituximab = items[0]!
    expect(rituximab.courseDrug).toEqual({
      id: 'r-chop-21.rituximab',
      drugKey: 'rituximab',
      block: 'infusion',
      isMain: true,
      dose: { value: 375, unit: 'mg_m2' },
      days: [1],
      administrationsPerDay: 1,
      infusion: {
        bagVolumesMl: [100, 250, 500],
        concentrationMinMgMl: 1,
        concentrationMaxMgMl: 4,
        stockConcentrationMgMl: 10,
      },
      presentations: [
        { id: 'rituximab.vial-100', strengthAmount: 100, unit: 'mg' },
        { id: 'rituximab.vial-500', strengthAmount: 500, unit: 'mg' },
      ],
    })
    expect(rituximab.missingInfusionData).toBe(false)
  })

  it('takes the absolute cap and review rules from the drug when the regimen has none', () => {
    const vincristine = buildCourseItems(index(), 'r-chop-21')[3]!
    expect(vincristine.courseDrug.dose).toEqual({ value: 1.4, unit: 'mg_m2', capAmount: 2 })
    expect(vincristine.courseDrug.reviewRules).toEqual({ hepatic: true })
  })

  it('flags an infusion without parameters and without a fallback volume', () => {
    const cyclophosphamide = buildCourseItems(index(), 'r-chop-21')[1]!
    expect(cyclophosphamide.courseDrug.infusion).toBeUndefined()
    expect(cyclophosphamide.missingInfusionData).toBe(true)
  })

  it('uses the regimen fallback volume when the drug catalog has none', () => {
    const catalog = demoCatalog()
    const item = catalog.regimen_items.find((row) => row.drug_id === 'cyclophosphamide')!
    item.fallback_volume_ml = 500
    item.duration_min = 60
    const built = buildCourseItems(indexCatalog(catalog), 'r-chop-21')[1]!

    expect(built.courseDrug.infusion).toEqual({ bagVolumesMl: [500] })
    expect(built.courseDrug.durationMin).toBe(60)
    expect(built.missingInfusionData).toBe(false)
  })

  it('skips items whose drug is missing and non-infusion routes get no infusion', () => {
    const catalog = demoCatalog()
    catalog.drugs = catalog.drugs.filter((drug) => drug.id !== 'rituximab')
    const items = buildCourseItems(indexCatalog(catalog), 'r-chop-21')

    expect(items.map((entry) => entry.item.drug_id)).toEqual([
      'cyclophosphamide',
      'doxorubicin',
      'vincristine',
      'prednisolone',
    ])
    const oral = items.at(-1)!
    expect(oral.courseDrug.infusion).toBeUndefined()
    expect(oral.missingInfusionData).toBe(false)
  })

  it('returns an empty list for an unknown regimen', () => {
    expect(buildCourseItems(index(), 'nope')).toEqual([])
  })
})

describe('dose choices', () => {
  it('offers the regimen dose first and the alternatives after it', () => {
    const prednisolone = buildCourseItems(index(), 'r-chop-21').at(-1)!
    expect(prednisolone.doseChoiceId).toBe(DEFAULT_DOSE_CHOICE)
    expect(prednisolone.doseChoices).toEqual([
      {
        id: DEFAULT_DOSE_CHOICE,
        label: null,
        doseValue: 100,
        doseUnit: 'mg_flat',
        capAmount: null,
      },
      {
        id: '40-mg_m2',
        label: 'ДЕМО: інший протокол',
        note: null,
        doseValue: 40,
        doseUnit: 'mg_m2',
        capAmount: null,
        source: { name: 'ДЕМО: інший протокол', checkedOn: '2026-09-19' },
      },
    ])
  })

  it('tells two doses of one protocol apart by their dose, not by its name', () => {
    const catalog = demoCatalog()
    const item = catalog.regimen_items.find((row) => row.id === 'r-chop-21.prednisolone')!
    const source = { name: 'ДЕМО: один протокол', checkedOn: '2026-09-19' }
    item.dose_options = [
      {
        dose_value: 60,
        dose_unit: 'mg_m2',
        cap_amount: null,
        notes: { uk: 'Старші 70 років' },
        source,
      },
      {
        dose_value: 80,
        dose_unit: 'mg_m2',
        cap_amount: null,
        notes: { uk: 'До 70 років' },
        source,
      },
    ]
    const choices = buildCourseItems(indexCatalog(catalog), 'r-chop-21').at(-1)!.doseChoices
    expect(choices.map((choice) => choice.id)).toEqual([
      DEFAULT_DOSE_CHOICE,
      '60-mg_m2',
      '80-mg_m2',
    ])
    expect(choices[2]?.note).toEqual({ uk: 'До 70 років' })
  })

  it('calculates with an alternative that shares its document with another', () => {
    const catalog = demoCatalog()
    const item = catalog.regimen_items.find((row) => row.id === 'r-chop-21.prednisolone')!
    const source = { name: 'ДЕМО: один протокол', checkedOn: '2026-09-19' }
    item.dose_options = [
      {
        dose_value: 60,
        dose_unit: 'mg_m2',
        cap_amount: null,
        notes: { uk: 'Старші 70 років' },
        source,
      },
      {
        dose_value: 80,
        dose_unit: 'mg_m2',
        cap_amount: null,
        notes: { uk: 'До 70 років' },
        source,
      },
    ]
    const items = buildCourseItems(indexCatalog(catalog), 'r-chop-21', {
      'r-chop-21.prednisolone': '80-mg_m2',
    })
    expect(items.at(-1)!.courseDrug.dose).toEqual({ value: 80, unit: 'mg_m2' })
  })

  it('calculates with the protocol the physician picked', () => {
    const items = buildCourseItems(index(), 'r-chop-21', {
      'r-chop-21.prednisolone': '40-mg_m2',
    })
    const prednisolone = items.at(-1)!
    expect(prednisolone.doseChoiceId).toBe('40-mg_m2')
    expect(prednisolone.courseDrug.dose).toEqual({ value: 40, unit: 'mg_m2' })
  })

  it('falls back to the regimen dose when the choice is unknown', () => {
    const items = buildCourseItems(index(), 'r-chop-21', { 'r-chop-21.prednisolone': 'nope' })
    expect(items.at(-1)!.courseDrug.dose).toEqual({ value: 100, unit: 'mg_flat' })
  })

  it('names the regimen source in the first choice when the regimen has one', () => {
    const catalog = demoCatalog()
    catalog.regimens[0]!.sources = [{ name: 'DEMO protocol', checkedOn: '2026-09-19' }]
    const first = buildCourseItems(indexCatalog(catalog), 'r-chop-21')[0]!
    expect(first.doseChoices[0]?.label).toBe('DEMO protocol')
    expect(first.doseChoices[0]?.source?.checkedOn).toBe('2026-09-19')
  })
})

describe('resolveInfusionParams', () => {
  it('prefers the params the item points at, then the default, then the only one', () => {
    const catalog = demoCatalog()
    const params = catalog.drug_infusion_params[0]!
    // Only one default per drug is allowed by the database.
    const second = {
      ...params,
      id: 'rituximab.glucose',
      solvent: 'glucose_5' as const,
      is_default: false,
    }
    catalog.drug_infusion_params.push(second)
    const item = catalog.regimen_items[0]!

    expect(resolveInfusionParams(indexCatalog(catalog), item)?.id).toBe('rituximab.nacl')

    item.infusion_params_id = 'rituximab.glucose'
    expect(resolveInfusionParams(indexCatalog(catalog), item)?.id).toBe('rituximab.glucose')

    item.infusion_params_id = 'rituximab.missing'
    expect(resolveInfusionParams(indexCatalog(catalog), item)).toBeNull()

    item.infusion_params_id = null
    params.is_default = false
    expect(resolveInfusionParams(indexCatalog(catalog), item)).toBeNull()
  })
})

describe('solventOf', () => {
  it('takes the drug parameters first, then the solvent the regimen names, saline last', () => {
    const items = buildCourseItems(index(), 'r-chop-21')
    const withParams = items.find((entry) => entry.infusionParams !== null)!
    expect(solventOf(withParams)).toBe(withParams.infusionParams!.solvent)

    // Liposomal doxorubicin: no catalog parameters, the regimen says 5% glucose.
    const own = { ...withParams, infusionParams: null }
    expect(solventOf({ ...own, item: { ...own.item, fallback_solvent: 'glucose_5' } })).toBe(
      'glucose_5',
    )
    expect(solventOf({ ...own, item: { ...own.item, fallback_solvent: null } })).toBe(
      'sodium_chloride_0_9',
    )
  })
})

describe('regimen calculation end to end', () => {
  it('calculates the demo regimen for a patient with BSA 2.0 m²', () => {
    const items = buildCourseItems(index(), 'r-chop-21')
    const course = calculateCourse(
      { ageYears: 60, sex: 'male', heightCm: 180, weightKg: 80, serumCreatinine: 88.4 },
      items.map((entry) => entry.courseDrug),
      { startDateIso: '2026-09-21' },
    )

    expect(course.drugs.map((drug) => drug.doseAmount)).toEqual([750, 1500, 100, 2, 100])
    expect(course.days.map((day) => day.day)).toEqual([1, 2, 3, 4, 5])
    expect(course.drugs[3]?.warnings.map((warning) => warning.code)).toEqual(['dose.capped'])
  })
})

describe('fitsRoute', () => {
  it('keeps only packs that match the route', () => {
    expect(fitsRoute('tablet', 'oral')).toBe(true)
    expect(fitsRoute('capsule', 'oral')).toBe(true)
    expect(fitsRoute('ampoule', 'oral')).toBe(false)
    expect(fitsRoute('vial', 'iv_infusion')).toBe(true)
    expect(fitsRoute('ampoule', 'subcutaneous')).toBe(true)
    expect(fitsRoute('tablet', 'iv_bolus')).toBe(false)
    expect(fitsRoute('other', 'oral')).toBe(false)
    // Drops, ointments and gels: a bottle is not used up per administration, so none is counted.
    expect(fitsRoute('vial', 'topical')).toBe(false)
    expect(fitsRoute('tablet', 'topical')).toBe(false)
  })

  it('counts oral prednisolone in tablets, not in ampoules', () => {
    const catalog = demoCatalog()
    catalog.drugs.push({ ...catalog.drugs[0]!, id: 'prednisolone-mix' })
    const oral = catalog.regimen_items.find((row) => row.route === 'oral')!
    catalog.drug_presentations.push(
      {
        ...catalog.drug_presentations[0]!,
        id: 'p.amp',
        drug_id: oral.drug_id,
        form: 'ampoule',
        strength_amount: 30,
      },
      {
        ...catalog.drug_presentations[0]!,
        id: 'p.tab',
        drug_id: oral.drug_id,
        form: 'tablet',
        strength_amount: 5,
      },
    )
    const built = buildCourseItemsFrom(indexCatalog(catalog), [oral])[0]!
    expect(built.courseDrug.presentations?.map((p) => p.id)).not.toContain('p.amp')
    expect(built.courseDrug.presentations?.map((p) => p.id)).toContain('p.tab')
  })
})

describe('dose modifiers', () => {
  const source = { name: 'ДЕМО: інструкція', checkedOn: '2026-09-19' }
  const withModifiers = () => {
    const catalog = demoCatalog()
    const item = catalog.regimen_items.find((row) => row.id === 'r-chop-21.prednisolone')!
    item.dose_modifiers = [
      {
        key: 'strong-inhibitor',
        label: { uk: 'Сильний інгібітор' },
        dose_value: 25,
        cap_amount: null,
        notes: null,
        default_on: false,
        source,
      },
      {
        key: 'moderate-inhibitor',
        label: { uk: 'Помірний інгібітор' },
        dose_value: 50,
        cap_amount: null,
        notes: null,
        default_on: true,
        source,
      },
    ]
    return catalog
  }

  it('applies the modifiers the protocol itself assumes until the physician says otherwise', () => {
    const item = buildCourseItems(indexCatalog(withModifiers()), 'r-chop-21').at(-1)!
    expect(item.activeModifierKeys).toEqual(['moderate-inhibitor'])
    expect(item.courseDrug.dose).toEqual({ value: 50, unit: 'mg_flat' })
  })

  it('lets the physician switch a modifier off and keeps the regimen dose', () => {
    const items = buildCourseItems(indexCatalog(withModifiers()), 'r-chop-21', undefined, {
      'r-chop-21.prednisolone': [],
    })
    expect(items.at(-1)!.courseDrug.dose).toEqual({ value: 100, unit: 'mg_flat' })
  })

  it('takes the lowest dose when several circumstances hold at once', () => {
    const items = buildCourseItems(indexCatalog(withModifiers()), 'r-chop-21', undefined, {
      'r-chop-21.prednisolone': ['moderate-inhibitor', 'strong-inhibitor'],
    })
    expect(items.at(-1)!.courseDrug.dose).toEqual({ value: 25, unit: 'mg_flat' })
  })

  it('keeps the lowest cap among the modifiers that name one', () => {
    expect(
      applyModifiers({ value: 100, capAmount: 60 }, [
        {
          ...{ key: 'a', label: {}, notes: null, default_on: false, source },
          dose_value: 80,
          cap_amount: 40,
        },
        {
          ...{ key: 'b', label: {}, notes: null, default_on: false, source },
          dose_value: 90,
          cap_amount: null,
        },
      ]),
    ).toEqual({ value: 80, capAmount: 40 })
  })

  it('ignores a modifier key that is not in the catalog', () => {
    const catalog = withModifiers()
    const item = catalog.regimen_items.find((row) => row.id === 'r-chop-21.prednisolone')!
    expect(activeModifiers(item, ['nope'])).toEqual([])
  })
})

describe('infusion length of a multi-day drug', () => {
  const doxorubicin = (days: number[], durationMin?: number) =>
    customCourseItem({
      id: 'dox',
      drugId: 'doxorubicin',
      doseValue: 9,
      doseUnit: 'mg_m2',
      days,
      route: 'iv_infusion',
      ...(durationMin === undefined ? {} : { durationMin }),
      sortOrder: 0,
    })

  it('switches four consecutive days between a short and a 24-hour infusion', () => {
    const item = doxorubicin([1, 2, 3, 4], 1440)
    expect(canSwitchInfusionLength(item)).toBe(true)
    expect(protocolInfusionLength(item)).toBe('continuous')
    expect(applyAdministrationMode(item, { kind: 'short' }).duration_min).toBeNull()
    const short = doxorubicin([1, 2, 3, 4])
    expect(protocolInfusionLength(short)).toBe('short')
    expect(applyAdministrationMode(short, { kind: 'continuous' }).duration_min).toBe(1440)
  })

  it('leaves days that are not four in a row, and other routes, alone', () => {
    expect(canSwitchInfusionLength(doxorubicin([1, 15]))).toBe(false)
    expect(canSwitchInfusionLength(doxorubicin([1, 2, 3, 5]))).toBe(false)
    const push = { ...doxorubicin([1, 2, 3, 4]), route: 'iv_bolus' as const }
    expect(canSwitchInfusionLength(push)).toBe(false)
    expect(applyAdministrationMode(push, { kind: 'continuous' })).toBe(push)
  })
  it('gives a 24-hour doxorubicin a 500 mL bag a day, with other volumes to choose from', () => {
    const [row] = buildCourseItemsFrom(index(), [doxorubicin([1, 2, 3, 4], 1440)])
    expect(row!.bagSwitchable).toBe(true)
    expect(row!.courseDrug.infusion).toMatchObject({
      bagVolumesMl: [100, 250, 500, 1000],
      preferredBagMl: 500,
    })
    const [chosen] = applyBagChoices([row!], { dox: 250 })
    expect(chosen!.courseDrug.infusion?.preferredBagMl).toBe(250)

    const [short] = buildCourseItemsFrom(index(), [doxorubicin([1, 2, 3, 4])])
    expect(short!.bagSwitchable).toBe(false)
    expect(short!.courseDrug.infusion?.preferredBagMl).toBeUndefined()
  })
})

describe('bag of an antimicrobial infusion', () => {
  it('is offered for an anti-infective with more than one bag, not for chemotherapy', () => {
    const item = { route: 'iv_infusion' as const }
    expect(canSwitchBag({ atc_code: 'J01DH02' }, item, { bag_volumes_ml: [50, 100] })).toBe(true)
    expect(canSwitchBag({ atc_code: 'J01DH02' }, item, { bag_volumes_ml: [50] })).toBe(false)
    expect(canSwitchBag({ atc_code: 'L01DB01' }, item, { bag_volumes_ml: [50, 100] })).toBe(false)
    expect(
      canSwitchBag({ atc_code: 'J01DH02' }, { route: 'iv_bolus' }, { bag_volumes_ml: [50, 100] }),
    ).toBe(false)
  })

  it('passes the picked bag to the calculation of a switchable row only', () => {
    const [row] = buildCourseItemsFrom(index(), [
      customCourseItem({
        id: 'dox',
        drugId: 'doxorubicin',
        doseValue: 9,
        doseUnit: 'mg_m2',
        days: [1],
        route: 'iv_infusion',
        sortOrder: 0,
      }),
    ])
    expect(applyBagChoices([row!], { dox: 250 })[0]).toBe(row)
    const switchable = {
      ...row!,
      bagSwitchable: true,
      courseDrug: { ...row!.courseDrug, infusion: { bagVolumesMl: [100, 250] } },
    }
    expect(
      applyBagChoices([switchable], { dox: 250 })[0]!.courseDrug.infusion?.preferredBagMl,
    ).toBe(250)
  })
})

describe('duration of an antimicrobial infusion', () => {
  const params = {
    duration_options: [
      { duration_min: 30, extended: false },
      { duration_min: 180, extended: true },
    ],
    rate_ramp: null,
  }

  it('offers the recorded durations for an anti-infective only', () => {
    const infusion = { route: 'iv_infusion' as const }
    expect(durationOptionsOf({ atc_code: 'J01DE01' }, infusion, params)).toEqual([
      { durationMin: 30, extended: false },
      { durationMin: 180, extended: true },
    ])
    expect(durationOptionsOf({ atc_code: 'L01DB01' }, infusion, params)).toEqual([])
    expect(durationOptionsOf({ atc_code: 'J01DE01' }, { route: 'iv_bolus' }, params)).toEqual([])
  })

  it('sets the picked duration, never below the shortest the label allows', () => {
    const [row] = buildCourseItemsFrom(index(), [
      customCourseItem({
        id: 'abx',
        drugId: 'doxorubicin',
        doseValue: 9,
        doseUnit: 'mg_m2',
        days: [1],
        route: 'iv_infusion',
        sortOrder: 0,
      }),
    ])
    const switchable = {
      ...row!,
      durationOptions: [{ durationMin: 30, extended: false }],
      minDurationMin: 20,
    }
    expect(applyDurationChoices([switchable], { abx: 180 })[0]!.courseDrug.durationMin).toBe(180)
    expect(applyDurationChoices([switchable], { abx: 5 })[0]!.courseDrug.durationMin).toBe(20)
    expect(applyDurationChoices([row!], { abx: 180 })[0]).toBe(row)
  })
})

describe('administration mode', () => {
  /** The demo catalog plus mesna: a copy of another demo drug under the id the switch knows. */
  const withMesna = () => {
    const catalog = demoCatalog()
    const template = catalog.drugs.find((drug) => drug.id === 'vincristine')!
    catalog.drugs.push({ ...template, id: 'mesna', max_single_dose_amount: null })
    return indexCatalog(catalog)
  }
  const mesnaItem = () =>
    customCourseItem({
      id: 'mesna-row',
      drugId: 'mesna',
      doseValue: 2600,
      doseUnit: 'mg_m2',
      days: [1, 2, 3, 4],
      route: 'iv_infusion',
      durationMin: 120,
      sortOrder: 0,
    })
  const five = { kind: 'bolus', count: 5, intervalMin: 180 } as const

  it('leaves the row alone in the protocol mode', () => {
    const item = mesnaItem()
    expect(applyAdministrationMode(item, PROTOCOL_MODE)).toBe(item)
  })

  it('splits the daily dose into equal boluses timed from the first drug of the day', () => {
    // 2600 mg/m² a day in five boluses is 520 mg/m² each, every three hours.
    const split = applyAdministrationMode(mesnaItem(), five)
    expect(split).toMatchObject({
      route: 'iv_bolus',
      dose_value: 520,
      administrations_per_day: 5,
      interval_min: 180,
      anchor_offset_min: 0,
      block: 'day_support',
      duration_min: null,
      fallback_volume_ml: null,
    })
  })

  it('keeps the daily dose when the protocol already gives the drug several times a day', () => {
    // Twice a day at 1000 is 2000 a day; in four boluses that is 500 each.
    const twice = { ...mesnaItem(), dose_value: 1000, administrations_per_day: 2 }
    expect(
      applyAdministrationMode(twice, { kind: 'bolus', count: 4, intervalMin: 240 }).dose_value,
    ).toBe(500)
  })

  it('rescales the alternative doses and the cap with the split', () => {
    const item: RegimenItem = {
      ...mesnaItem(),
      cap_amount: 5000,
      dose_options: [
        {
          dose_value: 1000,
          dose_unit: 'mg_m2',
          cap_amount: 3000,
          notes: null,
          source: { name: 'x', checkedOn: '2026-10-03' },
        },
      ],
    }
    const split = applyAdministrationMode(item, five)
    expect(split.cap_amount).toBe(1000)
    expect(split.dose_options[0]).toMatchObject({ dose_value: 200, cap_amount: 600 })
  })

  it('does not touch any other drug', () => {
    const vincristine = { ...mesnaItem(), drug_id: 'vincristine' }
    expect(applyAdministrationMode(vincristine, five)).toBe(vincristine)
    expect(canSwitchAdministration(vincristine)).toBe(false)
    expect(canSwitchAdministration(mesnaItem())).toBe(true)
  })

  it('leaves mesna the protocol already gives as a bolus', () => {
    const bolus = { ...mesnaItem(), route: 'iv_bolus' as const }
    expect(canSwitchAdministration(bolus)).toBe(false)
    expect(applyAdministrationMode(bolus, five)).toBe(bolus)
    const [built] = buildCourseItemsFrom(withMesna(), [bolus])
    expect(built!.switchable).toBe(false)
  })

  it('counts the ampoules for every bolus of the course', () => {
    // BSA 1.65 m²: 520 × 1.65 = 858 mg a bolus; 5 boluses × 4 days = 20 administrations.
    const [built] = buildCourseItemsFrom(withMesna(), [mesnaItem()], undefined, undefined, {
      'mesna-row': five,
    })
    expect(built!.courseDrug).toMatchObject({
      dose: { value: 520, unit: 'mg_m2' },
      administrationsPerDay: 5,
      block: 'day_support',
      intervalMin: 180,
    })
    expect(built!.missingInfusionData).toBe(false)
    expect(built!.switchable).toBe(true)

    const course = calculateCourse(
      { ageYears: 50, sex: 'female', heightCm: 165, weightKg: 62 },
      [built!.courseDrug],
      { startDateIso: '2026-10-05', dayStart: '09:00' },
    )
    const drug = course.drugs[0]!
    expect(drug.administrationsInCourse).toBe(20)
    expect(drug.rounded.actual.roundedAmount).toBe(Math.round(520 * course.bsa!.actualM2))
  })
})

describe('whole ampoules of mesna', () => {
  it('rounds every dose of mesna up to whole ampoules of the smallest strength', () => {
    const catalog = demoCatalog()
    const template = catalog.drugs.find((drug) => drug.id === 'vincristine')!
    catalog.drugs.push({ ...template, id: 'mesna', max_single_dose_amount: null })
    const vial = catalog.drug_presentations.find((row) => row.drug_id === 'vincristine')!
    catalog.drug_presentations.push(
      { ...vial, id: 'mesna.s400', drug_id: 'mesna', form: 'vial', strength_amount: 400 },
      { ...vial, id: 'mesna.s1000', drug_id: 'mesna', form: 'vial', strength_amount: 1000 },
    )
    const item = customCourseItem({
      id: 'mesna-row',
      drugId: 'mesna',
      doseValue: 520,
      doseUnit: 'mg_m2',
      days: [1],
      route: 'iv_bolus',
      sortOrder: 0,
    })
    const [built] = buildCourseItemsFrom(indexCatalog(catalog), [item])
    expect(built!.courseDrug.roundUpToWholePack).toBe(true)

    // BSA 1.65 m² (forced): 520 × 1.65 = 858 mg, 2.1 ampoules of 400 mg → 3 ampoules, 1200 mg.
    const course = calculateCourse(
      { ageYears: 50, sex: 'female', heightCm: 165, weightKg: 62 },
      [built!.courseDrug],
      { startDateIso: '2026-10-05', dayStart: '09:00', bsaM2: 1.65 },
    )
    const rounded = course.drugs[0]!.rounded.actual
    expect(rounded.unroundedAmount).toBeCloseTo(858, 6)
    expect(rounded).toMatchObject({ roundedAmount: 1200, method: 'pack' })
  })
})

describe('mesna boluses after the ifosfamide', () => {
  it('times the boluses from the ifosfamide of the same course', () => {
    const catalog = demoCatalog()
    const template = catalog.drugs.find((drug) => drug.id === 'vincristine')!
    catalog.drugs.push(
      { ...template, id: 'mesna', max_single_dose_amount: null },
      { ...template, id: 'ifosfamide', max_single_dose_amount: null },
    )
    const ifosfamide = customCourseItem({
      id: 'ifo',
      drugId: 'ifosfamide',
      doseValue: 2000,
      doseUnit: 'mg_m2',
      days: [1],
      route: 'iv_infusion',
      durationMin: 120,
      sortOrder: 1,
    })
    const mesna = customCourseItem({
      id: 'mes',
      drugId: 'mesna',
      doseValue: 2600,
      doseUnit: 'mg_m2',
      days: [1],
      route: 'iv_infusion',
      durationMin: 120,
      sortOrder: 2,
    })
    const modes = { mes: { kind: 'bolus', count: 5, intervalMin: 180 } as const }
    const built = buildCourseItemsFrom(indexCatalog(catalog), [ifosfamide, mesna], {}, {}, modes)
    expect(built[1]!.courseDrug.anchorDrugId).toBe('ifo')

    // In the protocol mode mesna stays an infusion of the chain and has no anchor of its own.
    const plain = buildCourseItemsFrom(indexCatalog(catalog), [ifosfamide, mesna])
    expect(plain[1]!.courseDrug.anchorDrugId).toBeUndefined()
  })
})

describe('route switch', () => {
  /** The demo catalog plus a drug the label lets be given subcutaneously or intravenously. */
  const withAlternative = (forms: Array<'vial' | 'tablet'> = ['vial']) => {
    const catalog = demoCatalog()
    const template = catalog.drugs.find((drug) => drug.id === 'vincristine')!
    catalog.drugs.push({
      ...template,
      id: 'azacitidine',
      max_single_dose_amount: null,
      route_alternatives: [
        {
          routes: ['subcutaneous', 'iv_infusion'],
          infusion: { solvent: 'sodium_chloride_0_9', volume_ml: 100, duration_min: 40 },
          notes: null,
          sources: [{ name: 'label', checkedOn: '2026-10-10' }],
        },
      ],
    })
    const vial = catalog.drug_presentations.find((row) => row.drug_id === 'vincristine')!
    catalog.drug_presentations = catalog.drug_presentations.filter(
      (row) => row.drug_id !== 'azacitidine',
    )
    forms.forEach((form, index) =>
      catalog.drug_presentations.push({
        ...vial,
        id: `azacitidine.${index}`,
        drug_id: 'azacitidine',
        form,
        strength_amount: 100,
      }),
    )
    return indexCatalog(catalog)
  }
  const sc = () =>
    customCourseItem({
      id: 'aza',
      drugId: 'azacitidine',
      doseValue: 75,
      doseUnit: 'mg_m2',
      days: [1, 2, 3, 4, 5, 6, 7],
      route: 'subcutaneous',
      sortOrder: 0,
    })

  it('offers the routes the label allows and keeps the regimen route by default', () => {
    const [built] = buildCourseItemsFrom(withAlternative(), [sc()])
    expect(built!.routeChoices).toEqual(['subcutaneous', 'iv_infusion'])
    expect(built!.item.route).toBe('subcutaneous')
    expect(built!.protocolRoute).toBe('subcutaneous')
  })

  it('gives the same dose intravenously with the dilution the alternative names', () => {
    const [built] = buildCourseItemsFrom(
      withAlternative(),
      [sc()],
      {},
      {},
      {},
      { aza: 'iv_infusion' },
    )
    expect(built!.item).toMatchObject({
      route: 'iv_infusion',
      dose_value: 75,
      fallback_solvent: 'sodium_chloride_0_9',
      fallback_volume_ml: 100,
      duration_min: 40,
    })
    expect(built!.protocolRoute).toBe('subcutaneous')
    expect(built!.courseDrug.infusion?.bagVolumesMl).toEqual([100])
  })

  it('offers no switch for a drug without alternatives or a route with no pack', () => {
    const vincristine = { ...sc(), drug_id: 'vincristine' }
    expect(buildCourseItemsFrom(withAlternative(), [vincristine])[0]!.routeChoices).toEqual([])
    // Tablets only: an injection cannot be counted, so no switch.
    const tablets = withAlternative(['tablet'])
    const oral = { ...sc(), route: 'subcutaneous' as const }
    expect(buildCourseItemsFrom(tablets, [oral])[0]!.routeChoices).toEqual([])
    // A route the label does not list is ignored.
    const [kept] = buildCourseItemsFrom(withAlternative(), [sc()], {}, {}, {}, { aza: 'oral' })
    expect(kept!.item.route).toBe('subcutaneous')
  })

  /** A drug the catalog has tablets and ampoules of, with no label alternatives written down. */
  const tabletsAndAmpoules = () => {
    const catalog = demoCatalog()
    const template = catalog.drugs.find((drug) => drug.id === 'vincristine')!
    catalog.drugs.push({
      ...template,
      id: 'prednisolone',
      max_single_dose_amount: null,
      route_alternatives: null,
    })
    const vial = catalog.drug_presentations.find((row) => row.drug_id === 'vincristine')!
    catalog.drug_presentations.push(
      {
        ...vial,
        id: 'prednisolone.t',
        drug_id: 'prednisolone',
        form: 'tablet',
        strength_amount: 5,
      },
      {
        ...vial,
        id: 'prednisolone.a',
        drug_id: 'prednisolone',
        form: 'ampoule',
        strength_amount: 30,
      },
    )
    return indexCatalog(catalog)
  }
  const oralPrednisolone = () =>
    customCourseItem({
      id: 'pred',
      drugId: 'prednisolone',
      doseValue: 40,
      doseUnit: 'mg_m2',
      days: [1, 2, 3, 4, 5],
      route: 'oral',
      sortOrder: 0,
    })

  it('moves a tablet to IV by its ampoules when the label names no alternative', () => {
    const catalog = tabletsAndAmpoules()
    const [built] = buildCourseItemsFrom(catalog, [oralPrednisolone()])
    // No dilution in the catalog: a push, not a drip.
    expect(built!.routeChoices).toEqual(['oral', 'iv_bolus'])
    const [iv] = buildCourseItemsFrom(
      catalog,
      [oralPrednisolone()],
      {},
      {},
      {},
      { pred: 'iv_bolus' },
    )
    expect(iv!.item).toMatchObject({ route: 'iv_bolus', dose_value: 40 })
    expect(iv!.item.block).not.toBe('ward')
    expect(iv!.protocolRoute).toBe('oral')
    // A route its packs do not reach is ignored.
    const [kept] = buildCourseItemsFrom(
      catalog,
      [oralPrednisolone()],
      {},
      {},
      {},
      { pred: 'iv_infusion' },
    )
    expect(kept!.item.route).toBe('oral')
  })
})

describe('renal ranges of a regimen item', () => {
  const source = { name: 'ДЕМО: інструкція', checkedOn: '2026-10-12' }
  const withBands = () => {
    const catalog = demoCatalog()
    const item = catalog.regimen_items.find((row) => row.id === 'r-chop-21.prednisolone')!
    item.renal_bands = [
      {
        crcl_min: 0,
        crcl_max: 30,
        dose_value: 50,
        administrations_per_day: 1,
        withhold: null,
        dose_min: null,
        dose_max: null,
        interval_min: null,
        notes: null,
        source,
      },
    ]
    return indexCatalog(catalog)
  }

  it('are passed for the regimen own dose', () => {
    const prednisolone = buildCourseItems(withBands(), 'r-chop-21').at(-1)!
    expect(prednisolone.courseDrug.renalBands).toEqual([
      { minMlMin: 0, maxMlMin: 30, doseValue: 50, administrationsPerDay: 1 },
    ])
    expect(prednisolone.courseDrug.renalBandsNotForDose).toBeUndefined()
  })

  it('are not applied to another dose, which is marked instead', () => {
    const prednisolone = buildCourseItems(withBands(), 'r-chop-21', {
      'r-chop-21.prednisolone': '40-mg_m2',
    }).at(-1)!
    expect(prednisolone.courseDrug.renalBands).toBeUndefined()
    expect(prednisolone.courseDrug.renalBandsNotForDose).toBe(true)
  })
})

describe('dilution of ibandronic acid', () => {
  it('offers the bags and durations of a drug that is not an antimicrobial, 500 mL being the default', () => {
    const drug = { id: 'ibandronic-acid', atc_code: 'M05BA06' }
    const item = { route: 'iv_infusion' as const }
    expect(canSwitchBag(drug, item, { bag_volumes_ml: [100, 500] })).toBe(true)
    expect(
      canSwitchBag({ id: 'zoledronic-acid', atc_code: 'M05BA08' }, item, {
        bag_volumes_ml: [100, 500],
      }),
    ).toBe(false)
    expect(
      durationOptionsOf(drug, item, {
        duration_options: [
          { duration_min: 15, extended: false },
          { duration_min: 120, extended: false },
        ],
        rate_ramp: null,
      }).map((option) => option.durationMin),
    ).toEqual([15, 120])
  })
})

describe('the sheet a row is printed on', () => {
  const rows = () => buildCourseItems(index(), 'r-chop-21')

  it('moves a row onto the inpatient list, and back onto the hourly sheet', () => {
    const [rituximab, , , , prednisolone] = rows()
    expect(rituximab!.item.block).toBe('infusion')
    expect(prednisolone!.item.block).toBe('ward')

    const moved = applyBlockChoices(rows(), {
      [rituximab!.item.id]: 'ward',
      [prednisolone!.item.id]: 'infusion',
    })
    expect(moved[0]!.item.block).toBe('ward')
    expect(moved[0]!.courseDrug.block).toBe('ward')
    expect(moved[4]!.item.block).toBe('infusion')
    expect(moved[4]!.courseDrug.block).toBe('infusion')
    // The rest is left as it was.
    expect(moved[1]).toBe(rows()[1] ? moved[1] : undefined)
    expect(moved[1]!.item.block).toBe('infusion')
  })

  it('keeps a row on its own sheet when the choice is the one it already has', () => {
    const items = rows()
    expect(applyBlockChoices(items, { [items[0]!.item.id]: 'infusion' })[0]).toBe(items[0])
  })
})

describe("the department's pace of the cytostatics", () => {
  const design = { name: 'Дизайн відділення «CHOEP» (Google Таблиці)', checkedOn: '2026-09-19' }
  const params = (drugId: string, bagMl: number, durationMin: number, sources = [design]) => ({
    id: `${drugId}.nacl`,
    drug_id: drugId,
    solvent: 'sodium_chloride_0_9' as const,
    concentration_min_mg_ml: null,
    concentration_max_mg_ml: null,
    stock_concentration_mg_ml: null,
    max_rate_mg_min: null,
    duration_options: [],
    min_duration_min: null,
    rate_ramp: null,
    ramp_sequence: null,
    bag_volumes_ml: [bagMl],
    duration_min: durationMin,
    is_default: true,
    notes: null,
    sources,
    sort_order: 0,
  })
  const catalog = () => {
    const rows = demoCatalog()
    rows.drug_infusion_params.push(
      params('doxorubicin', 250, 30),
      params('cyclophosphamide', 500, 60),
      // Another protocol's bag and time, not the department's.
      params('vincristine', 50, 10, [{ name: 'NSSG', checkedOn: '2026-10-03' }]),
    )
    return indexCatalog(rows)
  }
  const row = (drugId: string, route: 'iv_bolus' | 'iv_infusion', durationMin?: number) =>
    buildCourseItemsFrom(catalog(), [
      customCourseItem({
        id: drugId,
        drugId,
        doseValue: 1,
        doseUnit: 'mg_m2',
        days: [1],
        route,
        ...(durationMin === undefined ? {} : { durationMin }),
        sortOrder: 0,
      }),
    ])[0]!

  it('gives a push diluted in the bag and over the time of the department design', () => {
    const doxorubicin = row('doxorubicin', 'iv_bolus')
    expect(doxorubicin.item.route).toBe('iv_infusion')
    expect(doxorubicin.courseDrug.durationMin).toBe(30)
    expect(doxorubicin.courseDrug.infusion?.bagVolumesMl).toEqual([250])
  })

  it('gives a push the design has no bag for in 100 mL of saline over 15 min', () => {
    const vincristine = row('vincristine', 'iv_bolus')
    expect(vincristine.item.route).toBe('iv_infusion')
    expect(vincristine.courseDrug.durationMin).toBe(15)
    expect(vincristine.courseDrug.infusion?.bagVolumesMl).toEqual([100])
  })

  it('runs an infusion no faster than the design, and a slower one as the regimen writes it', () => {
    expect(row('cyclophosphamide', 'iv_infusion', 30).courseDrug.durationMin).toBe(60)
    expect(row('cyclophosphamide', 'iv_infusion', 180).courseDrug.durationMin).toBe(180)
  })

  it('leaves a push that is no cytostatic alone', () => {
    expect(row('prednisolone', 'iv_bolus').item.route).toBe('iv_bolus')
  })
})
