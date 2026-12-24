import { describe, expect, it } from 'vitest'

import drugFile from '../../data/drugs/amikacin.json'
import regimenFile from '../../data/regimens/amikacin-fn.json'
import { drugFileSchema, regimenFileSchema } from '../../scripts/lib/data-files'
import { flattenDataSet } from '../../scripts/lib/flatten'
import { calculateCourse } from '../domain'
import { indexCatalog } from './catalog-index'
import { buildCourseItems } from './course-input'

const ITEM = 'amikacin-fn.amikacin'
const TWICE = { [ITEM]: '7.5-mg_kg' }
/** The course as the database will give it, built from the real files of the drug and regimen. */
const catalog = indexCatalog(
  flattenDataSet({
    classificationSystems: [],
    hospitals: [],
    drugs: [drugFileSchema.parse(drugFile)],
    regimens: [regimenFileSchema.parse(regimenFile)],
    diseases: [],
    emergencyArticles: [],
    interactions: [],
  }),
)

function amikacin(
  patient: { heightCm: number; weightKg: number; serumCreatinine?: number },
  chosen?: Record<string, string>,
) {
  const [entry] = buildCourseItems(catalog, 'amikacin-fn', chosen)
  const course = calculateCourse(
    { sex: 'male', ageYears: 50, creatinineUnit: 'umol_l', ...patient },
    [entry!.courseDrug],
    { startDateIso: '2026-12-23' },
  )
  return { entry: entry!, drug: course.drugs[0]! }
}

describe('amikacin in febrile neutropenia', () => {
  // 180 cm, male: the ideal weight is 75 kg, below the actual one and within 120% of it.
  const patient = { heightCm: 180, weightKg: 76, serumCreatinine: 80 }

  it('is given once a day at 15 mg/kg over an hour by default', () => {
    const { drug } = amikacin(patient)
    expect(drug.doseAmount).toBeGreaterThan(1100)
    expect(drug.doseAmount).toBeLessThan(1150)
    expect(drug.administrationsPerDay).toBe(1)
    expect(drug.infusion?.durationMin).toBe(60)
    expect(drug.infusion?.issue).toBeNull()
  })

  it('switches to 7.5 mg/kg every 12 hours with the dose, the interval and the duration', () => {
    const { drug, entry } = amikacin(patient, TWICE)
    expect(drug.doseAmount).toBeGreaterThan(550)
    expect(drug.doseAmount).toBeLessThan(575)
    expect(drug.administrationsPerDay).toBe(2)
    expect(entry.courseDrug.intervalMin).toBe(720)
    expect(drug.infusion?.durationMin).toBe(30)
    expect(entry.doseChoices.map((choice) => choice.everyH)).toEqual([24, 12])
  })

  it('never exceeds 1.5 g a day in either regimen', () => {
    const heavy = { heightCm: 205, weightKg: 125, serumCreatinine: 80 }
    expect(amikacin(heavy).drug.doseAmount).toBe(1500)
    expect(amikacin(heavy).drug.infusion?.issue).toBeNull()
    expect(amikacin(heavy, TWICE).drug.doseAmount).toBe(750)
    // The cap for once a day must not let the corrected dose, given twice, over the same limit.
    const impaired = { ...heavy, serumCreatinine: 250 }
    const { drug } = amikacin(impaired)
    expect(drug.administrationsPerDay).toBe(2)
    expect(drug.doseAmount).toBe(750)
  })

  it('corrects both regimens alike when the clearance is low', () => {
    const impaired = { ...patient, serumCreatinine: 150 }
    const once = amikacin(impaired).drug
    const twice = amikacin(impaired, TWICE).drug
    expect(once.administrationsPerDay).toBe(2)
    expect(once.doseAmount).toBeLessThan(575)
    expect(twice.doseAmount).toBe(once.doseAmount)
    expect(twice.administrationsPerDay).toBe(2)
  })
})
