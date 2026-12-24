import { describe, expect, it } from 'vitest'

import { kidneyStage } from './acute-complications'
import { scoreById } from './areas'
import { vodSeverity } from './transplant-complications'
import type { Values } from './types'

const run = (id: string, values: Values) => scoreById(id)!.compute(values)
const label = (id: string, values: Values) => run(id, values)!.group!.label.en
const amount = (id: string, values: Values) => run(id, values)!.value!.amount

describe('acute complications', () => {
  it('Glasgow runs from 3 to 15', () => {
    expect(amount('glasgow', { eyes: '4', speech: '5', movement: '6' })).toBe(15)
    expect(amount('glasgow', { eyes: '1', speech: '1', movement: '1' })).toBe(3)
  })

  it('KDIGO takes the worse of creatinine and urine', () => {
    const stage = (before: number, now: number, urine = '0', more: Values = {}) =>
      kidneyStage({ before, now, urine, ...more })
    expect(stage(80, 119)).toBe(0)
    expect(stage(80, 120)).toBe(1)
    // A rise of 26.5 µmol/L counts only within 48 hours.
    expect(stage(100, 127)).toBe(0)
    expect(stage(100, 127, '0', { fast: true })).toBe(1)
    expect(stage(80, 160)).toBe(2)
    expect(stage(80, 240)).toBe(3)
    expect(stage(200, 354)).toBe(3)
    // Chronic high creatinine without a rise is not acute injury.
    expect(stage(400, 410)).toBe(0)
    expect(stage(80, 90, '2')).toBe(2)
    expect(stage(80, 90, '0', { dialysis: true })).toBe(3)
    expect(kidneyStage({ before: 0, now: 100, urine: '0' })).toBeNull()
    expect(label('kdigo-aki', { before: 80, now: 80, urine: '0' })).toBe('No acute kidney injury')
    expect(label('kdigo-aki', { before: 80, now: 160, urine: '3' })).toBe('Stage 3')
  })

  it('tumour lysis: laboratory needs two changes, clinical adds an organ', () => {
    const calm = { creatinine: '0', rhythm: '0', seizure: '0' }
    expect(label('tls-definition', { ...calm, creatinine: '4', urate: true })).toBe(
      'Criteria not met',
    )
    expect(label('tls-definition', { ...calm, urate: true, calcium: true })).toBe(
      'Laboratory syndrome',
    )
    expect(
      label('tls-definition', {
        ...calm,
        urate: true,
        potassium: true,
        creatinine: '2',
        seizure: '3',
      }),
    ).toBe('Clinical syndrome, grade 3')
  })

  it('differentiation syndrome by the number of signs', () => {
    expect(label('differentiation-syndrome', {})).toBe('No signs')
    expect(label('differentiation-syndrome', { fever: true })).toBe('Suspected: 1–2 signs')
    const three = { fever: true, weight: true, dyspnoea: true }
    expect(label('differentiation-syndrome', three)).toBe('Moderate')
    expect(label('differentiation-syndrome', { ...three, kidney: true })).toBe('Severe')
  })

  it('Padua, VTE-BLEED and bleeding in ITP', () => {
    expect(label('padua', { cancer: true })).toBe('Low risk')
    expect(label('padua', { cancer: true, infection: true })).toBe('High risk')
    expect(label('vte-bleed', { age: true })).toBe('Low risk')
    expect(label('vte-bleed', { cancer: true })).toBe('Elevated risk')
    expect(label('itp-bleeding', {})).toBe('No bleeding')
    expect(label('itp-bleeding', { minor: true })).toBe('Minor')
    expect(label('itp-bleeding', { minor: true, drop: true })).toBe('Severe')
    expect(label('itp-bleeding', { transfusion: true, site: true })).toBe('Critical')
  })
})

describe('survival in myeloproliferative neoplasms and mastocytosis', () => {
  it('MIPSS-PV and MIPSS-ET', () => {
    expect(label('mipss-pv', { wbc: true })).toBe('Low')
    expect(label('mipss-pv', { age: true })).toBe('Intermediate')
    expect(label('mipss-pv', { SRSF2: true, wbc: true })).toBe('High')
    expect(label('mipss-et', { male: true })).toBe('Low')
    expect(label('mipss-et', { age: true, male: true })).toBe('Intermediate')
    expect(label('mipss-et', { age: true, mutations: true })).toBe('High')
  })

  it('AAA and AAA+', () => {
    const blood = { neutrophils: 5, lymphocytes: 1.7 }
    expect(amount('aaa-et', { ageYears: 49, ...blood })).toBe(0)
    expect(amount('aaa-et', { ageYears: 50, ...blood })).toBe(2)
    expect(label('aaa-et', { ageYears: 70, ...blood })).toBe('Intermediate-1')
    expect(label('aaa-et', { ageYears: 71, ...blood })).toBe('Intermediate-2')
    expect(label('aaa-et', { ageYears: 71, neutrophils: 8, lymphocytes: 1.6 })).toBe('High')
    expect(label('aaa-plus-et', { ageYears: 71, ...blood, monocytes: 0.4 })).toBe('High')
    expect(label('aaa-plus-et', { ageYears: 40, ...blood, monocytes: 0.5 })).toBe('Ultra-low')
    expect(
      label('aaa-plus-et', { ageYears: 60, ...blood, monocytes: 0.5, male: true, arterial: true }),
    ).toBe('Intermediate')
  })

  it('GIPSS and MARS', () => {
    expect(label('gipss', { karyotype: '0' })).toBe('Low')
    expect(label('gipss', { karyotype: '0', noCalr: true })).toBe('Intermediate-1')
    expect(label('gipss', { karyotype: '2' })).toBe('Intermediate-2')
    expect(label('gipss', { karyotype: '1', noCalr: true, ASXL1: true })).toBe('High')
    expect(label('mars-mastocytosis', { genes: '1' })).toBe('Low')
    expect(label('mars-mastocytosis', { genes: '2' })).toBe('Intermediate')
    expect(label('mars-mastocytosis', { genes: '2', age: true })).toBe('High')
  })
})

describe('transplantation and cell therapy', () => {
  it('the refined disease risk index', () => {
    expect(label('disease-risk-index', { state: 'L-aml-fav' })).toBe('Low')
    expect(label('disease-risk-index', { state: 'I-all-1' })).toBe('Intermediate')
    expect(label('disease-risk-index', { state: 'H-aml-adv' })).toBe('High')
    expect(label('disease-risk-index', { state: 'V-burkitt' })).toBe('Very high')
    expect(run('disease-risk-index', { state: '' })).toBeNull()
  })

  it('transplant-associated microangiopathy', () => {
    const three = { anaemia: true, platelets: true, schistocytes: true }
    expect(label('ta-tma', three)).toBe('Criteria not met')
    expect(label('ta-tma', { ...three, ldh: true })).toBe('Criteria met, standard risk')
    // Twice normal is above normal too, and it is a high-risk feature.
    expect(label('ta-tma', { ...three, ldhTwice: true })).toBe('Criteria met, high risk')
    expect(label('ta-tma', { biopsy: true })).toBe('Criteria met, standard risk')
    expect(label('ta-tma', { biopsy: true, infection: true })).toBe('Criteria met, high risk')
  })

  it('severity of veno-occlusive disease needs two criteria of a grade', () => {
    const mild = { time: '1', bilirubin: 40, liverTests: '1', weight: 'none', creatinine: '1' }
    expect(vodSeverity(mild)).toBe(1)
    expect(vodSeverity({ ...mild, riskFactors: true })).toBe(2)
    expect(vodSeverity({ ...mild, bilirubin: 60, liverTests: '2' })).toBe(2)
    expect(vodSeverity({ ...mild, bilirubin: 90, weight: '3', riskFactors: true })).toBe(3)
    expect(vodSeverity({ ...mild, bilirubin: 136, weight: '4' })).toBe(4)
    expect(vodSeverity({ ...mild, organs: true })).toBe(4)
    expect(
      vodSeverity({ time: '1', bilirubin: 60, liverTests: '4', weight: '3', creatinine: 'x' }),
    ).toBe(0)
    expect(vodSeverity({ ...mild, bilirubin: undefined })).toBeNull()
    expect(label('vod-severity', { ...mild, doubling: true, weight: '3' })).toBe('Severe')
  })

  it('IEC-HS is not called without ferritin', () => {
    const signs = { grade: '3', fibrinogen: true, cytopenia: true }
    expect(label('iec-hs', signs)).toBe('Criteria not met')
    expect(label('iec-hs', { grade: '1', ferritin: true })).toBe('Ferritin alone is not enough')
    expect(label('iec-hs', { ...signs, ferritin: true })).toBe('IEC-HS suspected, grade 3')
    expect(run('iec-hs', { ...signs, ferritin: true, timing: true })!.notes[0]!.en).toContain(
      'typical',
    )
    expect(run('iec-hs', { ferritin: true })).toBeNull()
  })
})

describe('lymphoid criteria', () => {
  it('active CLL, Burkitt lymphoma and the kidneys in AL amyloidosis', () => {
    expect(label('cll-active-disease', {})).toBe('Observation')
    expect(label('cll-active-disease', { sweats: true })).toBe('Treatment is indicated')
    expect(label('bl-ipi', {})).toBe('Low')
    expect(label('bl-ipi', { age: true })).toBe('Intermediate')
    expect(label('bl-ipi', { age: true, cns: true })).toBe('High')
    expect(label('al-renal', { protein: true })).toBe('Stage II')
    expect(label('al-renal', { protein: true, filtration: true })).toBe('Stage III')
  })

  it('POEMS says what is missing', () => {
    const both = { neuropathy: true, clone: true }
    expect(label('poems-criteria', { ...both, vegf: true, skin: true })).toBe('Criteria met')
    expect(run('poems-criteria', { ...both, vegf: true })!.notes).toHaveLength(1)
    expect(run('poems-criteria', { neuropathy: true, vegf: true, skin: true })!.notes).toHaveLength(
      1,
    )
    expect(run('poems-criteria', {})!.notes).toHaveLength(3)
  })
})
