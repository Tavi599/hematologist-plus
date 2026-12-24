import { describe, expect, it } from 'vitest'

import { RISK_AREAS, scoreById } from './areas'
import { acuteGvhdGrade } from './cell-therapy'
import { GENERAL_SCORES } from './general'
import { ipssmPoints } from './leukaemia'
import { RISK_SCORES } from './risk'
import type { Field, Values } from './types'

const run = (id: string, values: Values) => scoreById(id)!.compute(values)
const label = (id: string, values: Values) => run(id, values)!.group!.label.en
const amount = (id: string, values: Values) => run(id, values)!.value!.amount
const ALL = [...GENERAL_SCORES, ...RISK_SCORES]

/** Every field at one end: first or last option, a low or high number, all ticks or none. */
const extreme = (fields: Field[], high: boolean): Values =>
  Object.fromEntries(
    fields.map((field) => {
      if (field.kind === 'check') return [field.key, high]
      if (field.kind === 'select') return [field.key, field.options.at(high ? -1 : 0)!.value]
      return [field.key, high ? (field.max ?? 90) : (field.min ?? 0) || 1]
    }),
  )

describe('every score, end to end', () => {
  it.each(ALL.map((score) => [score.id, score] as const))(
    '%s answers both extremes',
    (_, score) => {
      for (const high of [false, true]) {
        const outcome = score.compute(extreme(score.fields, high))
        if (!outcome) continue
        if (outcome.value) expect(Number.isFinite(outcome.value.amount)).toBe(true)
        for (const text of [...outcome.notes, ...(outcome.group ? [outcome.group.label] : [])]) {
          expect(text.uk).not.toMatch(/undefined|NaN/)
          expect(text.uk.length).toBeGreaterThan(0)
          expect(text.en.length).toBeGreaterThan(0)
        }
      }
    },
  )

  it('has unique field keys, option values and source links', () => {
    for (const score of ALL) {
      const keys = score.fields.map((field) => field.key)
      expect(new Set(keys).size, score.id).toBe(keys.length)
      const urls = score.sources.map((item) => item.url)
      expect(new Set(urls).size, score.id).toBe(urls.length)
      for (const field of score.fields) {
        if (field.kind !== 'select') continue
        const options = field.options.map((option) => option.value)
        expect(new Set(options).size, `${score.id}.${field.key}`).toBe(options.length)
      }
    }
  })

  it('lists no unknown score in an area', () => {
    for (const id of RISK_AREAS.flatMap((area) => area.scoreIds))
      expect(scoreById(id)).toBeDefined()
  })
})

describe('everyday formulas', () => {
  it('Child-Pugh', () => {
    const well = { ascites: '1', bilirubin: 20, albumin: 40, inr: 1, encephalopathy: '1' }
    expect(amount('child-pugh', well)).toBe(5)
    expect(label('child-pugh', { ...well, bilirubin: 40, albumin: 30 })).toBe('Class B')
    expect(
      label('child-pugh', {
        ascites: '3',
        bilirubin: 60,
        albumin: 25,
        inr: 2.5,
        encephalopathy: '1',
      }),
    ).toBe('Class C')
  })

  it('corrected count increment', () => {
    // (30 − 10) × 1.8 / 3 = 12.
    expect(amount('cci', { before: 10, after: 30, bsa: 1.8, dose: 3 })).toBeCloseTo(12)
    expect(label('cci', { before: 10, after: 15, bsa: 1.8, dose: 3 })).toBe('Poor increment')
    expect(label('cci', { before: 10, after: 20, bsa: 1.8, dose: 3 })).toBe('Borderline increment')
  })

  it('QTc, ideal weight, iron deficit and plasma volume', () => {
    expect(amount('qtc-fridericia', { qt: 400, rate: 60 })).toBeCloseTo(400)
    expect(amount('qtc-fridericia', { qt: 360, rate: 90 })).toBeCloseTo(412.1, 1)
    // Six inches above five feet: 50 + 13.8.
    expect(amount('ideal-weight', { sex: 'male', heightCm: 167.64, weightKg: 100 })).toBeCloseTo(
      63.8,
    )
    expect(
      run('ideal-weight', { sex: 'male', heightCm: 167.64, weightKg: 100 })!.notes[0]!.en,
    ).toContain('78.3')
    expect(
      run('ideal-weight', { sex: 'female', heightCm: 150, weightKg: 50 })!.value,
    ).toBeUndefined()
    expect(
      run('ideal-weight', { sex: 'female', heightCm: 170, weightKg: 50 })!.notes[0]!.en,
    ).toContain('no adjustment')
    // 70 kg, Hb 80 to 150 g/L: 70 × 7 × 2.4 + 500 = 1676 mg.
    expect(amount('ganzoni', { weightKg: 70, haemoglobin: 80, target: '150' })).toBeCloseTo(1676)
    expect(amount('ganzoni', { weightKg: 20, haemoglobin: 150, target: '150' })).toBe(300)
    expect(amount('plasma-volume', { weightKg: 70, haematocrit: 40 })).toBeCloseTo(2.73)
    expect(run('plasma-volume', { weightKg: 70, haematocrit: 100 })).toBeNull()
  })
})

describe('critical illness and infection', () => {
  it('qSOFA and SOFA', () => {
    expect(label('qsofa', { respiration: 22, systolic: 100 })).toBe('High risk')
    expect(label('qsofa', { respiration: 21, systolic: 100 })).toBe('Fewer than two signs')
    const organs = {
      lungs: '0',
      platelets: '1',
      bilirubin: '0',
      circulation: '0',
      coma: '0',
      kidneys: '0',
    }
    expect(label('sofa', organs)).toBe('Below 2 points')
    expect(label('sofa', { ...organs, coma: '1' })).toBe('2 points or more')
  })

  it('NEWS2, both saturation scales and the single 3', () => {
    const well = {
      respiration: 16,
      saturation: 97,
      scale: '1',
      oxygen: '0',
      systolic: 120,
      pulse: 70,
      temperature: 37,
    }
    expect(amount('news2', well)).toBe(0)
    expect(amount('news2', { ...well, saturation: 91 })).toBe(3)
    expect(run('news2', { ...well, saturation: 91 })!.notes).toHaveLength(2)
    // 25/min 3 + 93% 2 + oxygen 2 + 100 mmHg 2 + pulse 115 2 + 38.5 °C 1 = 12.
    expect(
      amount('news2', {
        respiration: 25,
        saturation: 93,
        scale: '1',
        oxygen: '2',
        systolic: 100,
        pulse: 115,
        temperature: 38.5,
      }),
    ).toBe(12)
    const two = { ...well, scale: '2' }
    const spo2 = (saturation: number, oxygen: string) =>
      amount('news2', { ...two, saturation, oxygen }) - Number(oxygen)
    expect([83, 85, 87, 90, 97].map((value) => spo2(value, '0'))).toEqual([3, 2, 1, 0, 0])
    expect([92, 94, 96, 97].map((value) => spo2(value, '2'))).toEqual([0, 1, 2, 3])
    // The other ends of the bands.
    expect(
      amount('news2', {
        ...well,
        respiration: 8,
        systolic: 220,
        pulse: 40,
        temperature: 35,
        notAlert: true,
      }),
    ).toBe(15)
    expect(
      amount('news2', { ...well, respiration: 10, systolic: 105, pulse: 45, temperature: 36 }),
    ).toBe(4)
    expect(
      amount('news2', { ...well, respiration: 22, systolic: 90, pulse: 100, temperature: 39.1 }),
    ).toBe(8)
    expect(amount('news2', { ...well, pulse: 131, saturation: 95 })).toBe(4)
  })

  it('CISNE and G8', () => {
    expect(label('cisne', {})).toBe('Low')
    expect(label('cisne', { ecog: true })).toBe('Intermediate')
    expect(label('cisne', { ecog: true, copd: true })).toBe('High')
    const best = {
      intake: '2',
      weightLoss: '3',
      mobility: '2',
      mind: '2',
      bmi: 25,
      drugs: '1',
      peers: '2',
      age: '2',
    }
    expect(amount('g8', best)).toBe(17)
    expect(label('g8', { ...best, peers: '0.5', age: '1', bmi: 22 })).toBe(
      'Full geriatric assessment needed',
    )
    expect(label('g8', { ...best, peers: '0.5' })).toBe('No sign of hidden frailty')
  })
})

describe('thrombosis, platelets and HLH', () => {
  it('Wells scores', () => {
    expect(label('wells-dvt', { cancer: true })).toBe('Thrombosis unlikely')
    expect(label('wells-dvt', { cancer: true, calf: true })).toBe('Thrombosis likely')
    expect(label('wells-dvt', { cancer: true, calf: true, alternative: true })).toBe(
      'Thrombosis unlikely',
    )
    expect(label('wells-pe', { signs: true, cancer: true })).toBe('Embolism unlikely')
    expect(label('wells-pe', { signs: true, pulse: true })).toBe('Embolism likely')
  })

  it('4Ts, overt DIC and PLASMIC', () => {
    expect(label('4ts', { fall: '2', timing: '2', thrombosis: '0', other: '0' })).toBe(
      'Intermediate probability',
    )
    expect(label('4ts', { fall: '2', timing: '2', thrombosis: '2', other: '2' })).toBe(
      'High probability',
    )
    expect(label('4ts', { fall: '1', timing: '1', thrombosis: '0', other: '1' })).toBe(
      'Low probability',
    )
    // Platelets 40 (2) + D-dimer 8 × (3) = 5.
    expect(label('isth-dic', { platelets: 40, dimer: 8, prothrombin: 0, fibrinogen: 2 })).toBe(
      'Overt intravascular coagulation',
    )
    expect(amount('isth-dic', { platelets: 50, dimer: 7, prothrombin: 3, fibrinogen: 1 })).toBe(4)
    expect(amount('isth-dic', { platelets: 100, dimer: 3, prothrombin: 6, fibrinogen: 0.9 })).toBe(
      3,
    )
    const six = {
      platelets: true,
      haemolysis: true,
      noCancer: true,
      noTransplant: true,
      mcv: true,
      inr: true,
    }
    expect(label('plasmic', six)).toBe('High probability')
    expect(label('plasmic', { ...six, inr: false })).toBe('Intermediate probability')
  })

  it('HScore adds up to the published maximum', () => {
    expect(
      amount('hscore', {
        immune: true,
        temperature: 40,
        organs: '38',
        lineages: '34',
        ferritin: 7000,
        triglycerides: 5,
        fibrinogen: 2,
        ast: 40,
        marrow: true,
      }),
    ).toBe(337)
    const mild = {
      temperature: 38.4,
      organs: '0',
      lineages: '0',
      ferritin: 2000,
      triglycerides: 1.5,
      fibrinogen: 3,
      ast: 20,
    }
    expect(amount('hscore', mild)).toBe(33 + 35 + 44)
  })

  it('HLH-2024 needs five of seven, HLH-2004 five of eight', () => {
    const four = { fever: true, spleen: true, cytopenia: true, ferritin: true }
    expect(label('hlh-2024', { ...four, lipids: true })).toBe('Criteria met')
    expect(label('hlh-2024', four)).toBe('Criteria not met')
    expect(run('hlh-2024', { ...four, nk: true })!.notes[0]!.en).toContain('2004')
  })

  it('aplastic anaemia', () => {
    const severe = { marrow: 'low', neutrophils: 0.4, platelets: 15, reticulocytes: 70 }
    expect(label('aplastic-camitta', severe)).toBe('Severe')
    expect(label('aplastic-camitta', { ...severe, neutrophils: 0.1 })).toBe('Very severe')
    expect(label('aplastic-camitta', { ...severe, platelets: 20 })).toBe('Not severe')
    expect(label('aplastic-camitta', { ...severe, marrow: 'other' })).toBe('Not severe')
  })
})

describe('leukaemia', () => {
  const eln = (values: Values) => label('eln-2022', values)

  it('ELN 2022', () => {
    expect(eln({ cbf: true, flt3: true, mdsGenes: true })).toBe('Favourable')
    expect(eln({ npm1: true })).toBe('Favourable')
    expect(eln({ npm1: true, mdsGenes: true })).toBe('Favourable')
    expect(eln({ npm1: true, flt3: true })).toBe('Intermediate')
    expect(eln({ flt3: true })).toBe('Intermediate')
    expect(eln({ flt3: true, mdsGenes: true })).toBe('Adverse')
    expect(eln({ cebpa: true, flt3: true })).toBe('Favourable')
    expect(eln({ t911: true, tp53: true })).toBe('Intermediate')
    expect(eln({ npm1: true, karyotype: true })).toBe('Adverse')
    expect(eln({ rearrangement: true })).toBe('Adverse')
    expect(eln({ tp53: true })).toBe('Adverse')
    expect(eln({ mdsGenes: true })).toBe('Adverse')
    expect(run('eln-2022', {})!.notes).toHaveLength(2)
    for (const values of [
      { cbf: true, tp53: true },
      { cebpa: true, karyotype: true },
      { npm1: true, tp53: true },
      { npm1: true, flt3: true, mdsGenes: true },
    ])
      expect(eln(values)).toBe('The recommendation does not name a group')
  })

  it('ELN 2024 for less intensive treatment', () => {
    const group = (values: Values) => label('eln-2024', values)
    expect(group({ npm1: true })).toBe('Favourable')
    expect(group({ npm1: true, signal: true })).toBe('Intermediate')
    expect(group({ idh1: true })).toBe('Intermediate')
    expect(group({ idh1: true, ivosidenib: true, signal: true })).toBe('Favourable')
    expect(group({ ddx41: true, tp53: true })).toBe('Favourable')
    expect(group({ idh2: true, tp53: true })).toBe('Adverse')
  })

  it('fitness, APL and CMML', () => {
    expect(label('ferrara-fitness', {})).toBe('No criterion of unfitness')
    expect(label('ferrara-fitness', { lungs: true })).toBe('Unfit for intensive chemotherapy')
    expect(label('apl-sanz', { wbc: 10, platelets: 41 })).toBe('Low')
    expect(label('apl-sanz', { wbc: 10, platelets: 40 })).toBe('Intermediate')
    expect(label('apl-sanz', { wbc: 10.1, platelets: 100 })).toBe('High')
    // RUNX1 (2) + ASXL1 (1) + complex karyotype (2) are capped at 3 genetic points.
    expect(amount('cpss-mol', { karyotype: '2', RUNX1: true, ASXL1: true, wbc: true })).toBe(4)
    expect(label('cpss-mol', { karyotype: '0' })).toBe('Low')
    expect(label('mayo-cmml', { ASXL1: true, platelets: true })).toBe('Intermediate-2')
  })

  it('IPSS-M gives the results of the authors’ three examples', () => {
    const none = { tp53: 'none', residual: '0' }
    // zeroScore: Hb 10, platelets 10, blasts 10, very good, one residual gene.
    const zero = { ...none, haemoglobin: 100, platelets: 10, blasts: 10, cytogenetics: '0' }
    expect(ipssmPoints({ ...zero, residual: '1' })).toBeCloseTo(0, 6)
    // pp564: very poor, TP53 with loss of the other copy, one residual gene.
    const second = {
      haemoglobin: 75,
      platelets: 23,
      blasts: 16,
      cytogenetics: '4',
      tp53: 'multi',
      residual: '1',
    }
    expect(ipssmPoints(second)).toBe(4.55)
    // pp347: three genes not tested, so the authors give a range from 0.30 to 0.63.
    const third = {
      ...none,
      haemoglobin: 96,
      platelets: 281,
      blasts: 9,
      cytogenetics: '1',
      ASXL1: true,
      SRSF2: true,
    }
    expect(ipssmPoints({ ...third, residual: '1' })).toBe(0.3)
    expect(ipssmPoints({ ...third, residual: '2' })).toBe(0.63)
    expect(label('ipss-m', second)).toBe('Very high')
    // SF3B1 alone lowers the score, with del(5q) raises it, with a partner gene is neutral.
    const base = ipssmPoints(zero)!
    expect(ipssmPoints({ ...zero, SF3B1: true })!).toBeLessThan(base)
    expect(ipssmPoints({ ...zero, SF3B1: true, isolated5q: true })!).toBeGreaterThan(base)
    expect(ipssmPoints({ ...zero, SF3B1: true, sf3b1Partners: true })).toBe(base)
    expect(ipssmPoints({ ...zero, tp53: undefined })).toBeNull()
  })
})

describe('myeloproliferative neoplasms', () => {
  it('thrombosis risk in PV and ET', () => {
    expect(label('pv-risk', { ageYears: 59 })).toBe('Low')
    expect(label('pv-risk', { ageYears: 60 })).toBe('High')
    expect(label('pv-risk', { ageYears: 40, thrombosis: true })).toBe('High')
    expect(label('ipset-thrombosis', { ageYears: 60 })).toBe('Very low')
    expect(label('ipset-thrombosis', { ageYears: 60, jak2: true })).toBe('Low')
    expect(label('ipset-thrombosis', { ageYears: 61 })).toBe('Intermediate')
    expect(label('ipset-thrombosis', { ageYears: 61, jak2: true })).toBe('High')
    expect(label('ipset-thrombosis', { ageYears: 30, thrombosis: true })).toBe('High')
  })

  it('myelofibrosis', () => {
    expect(label('dipss-plus', { dipss: '1', platelets: true })).toBe('Intermediate-2')
    expect(label('dipss-plus', { dipss: '3', transfusion: true })).toBe('High')
    expect(label('mipss70-plus', { anaemia: '1', hmr: '2', karyotype: '0' })).toBe('Intermediate')
    expect(
      amount('mipss70-plus', {
        anaemia: '2',
        blasts: true,
        symptoms: true,
        noCalr: true,
        hmr: '3',
        karyotype: '4',
      }),
    ).toBe(14)
    // 70 years = 10.5; with anaemia (2) and symptoms (1) = 13.5.
    expect(amount('mysec-pm', { ageYears: 70, haemoglobin: true, symptoms: true })).toBeCloseTo(
      13.5,
    )
    expect(label('mysec-pm', { ageYears: 70 })).toBe('Low')
    expect(label('mysec-pm', { ageYears: 70, haemoglobin: true, symptoms: true })).toBe(
      'Intermediate-1',
    )
    expect(label('mysec-pm', { ageYears: 70, haemoglobin: true, blasts: true })).toBe(
      'Intermediate-2',
    )
    expect(label('mysec-pm', { ageYears: 70, haemoglobin: true, blasts: true, noCalr: true })).toBe(
      'High',
    )
  })
})

describe('lymphoma and CLL', () => {
  it('stage and PET response', () => {
    expect(label('lugano-stage', { extent: 'three' })).toBe('Stage III, advanced')
    expect(run('lugano-stage', { extent: 'two', bulky: true })!.notes).toHaveLength(1)
    expect(run('lugano-stage', { extent: 'four', bulky: true })!.notes).toHaveLength(0)
    expect(label('deauville', { uptake: 'X' })).toBe('X: not lymphoma')
    expect(run('deauville', { uptake: '9' })).toBeNull()
  })

  it('GELF and early Hodgkin lymphoma', () => {
    expect(label('gelf', {})).toBe('Low tumour burden')
    expect(label('gelf', { mass: true })).toBe('High tumour burden')
    const early = { ageYears: 30, esr: 20, areas: 2, ratio: 0 }
    expect(label('hodgkin-early', early)).toBe('Favourable by all three')
    // Three areas: unfavourable only for GHSG.
    const three = run('hodgkin-early', { ...early, areas: 3 })!
    expect(three.notes.map((note) => note.en)).toEqual([
      'GHSG: unfavourable.',
      'EORTC: favourable.',
      'NCCN: favourable.',
    ])
    expect(label('hodgkin-early', { ...early, esr: 35, symptoms: true })).toBe(
      'Unfavourable by all three',
    )
    expect(run('hodgkin-early', { ...early, ageYears: 50 })!.notes[1]!.en).toBe(
      'EORTC: unfavourable.',
    )
  })

  it('CNS lymphoma and Waldenström', () => {
    expect(label('ielsg-pcnsl', { age: true, deep: true })).toBe('Intermediate')
    expect(label('mskcc-pcnsl', { ageYears: 49, karnofsky: 50 })).toBe('Class 1')
    expect(label('mskcc-pcnsl', { ageYears: 50, karnofsky: 70 })).toBe('Class 2')
    expect(label('mskcc-pcnsl', { ageYears: 50, karnofsky: 60 })).toBe('Class 3')
    expect(label('isswm', { haemoglobin: true })).toBe('Low')
    expect(label('isswm', { age: true })).toBe('Intermediate')
    expect(label('isswm', { age: true, haemoglobin: true, b2m: true })).toBe('High')
    expect(label('mss-wm', { ageYears: 65 })).toBe('Low')
    expect(label('mss-wm', { ageYears: 70 })).toBe('Low-intermediate')
    expect(label('mss-wm', { ageYears: 76, albumin: true })).toBe('High')
  })

  it('Rai and Binet', () => {
    expect(label('rai', {})).toBe('Stage 0, low risk')
    expect(label('rai', { nodes: true })).toBe('Stage I, intermediate risk')
    expect(label('rai', { nodes: true, organs: true })).toBe('Stage II, intermediate risk')
    expect(label('rai', { anaemia: true })).toBe('Stage III, high risk')
    expect(label('rai', { anaemia: true, platelets: true })).toBe('Stage IV, high risk')
    expect(label('binet', { haemoglobin: 100, platelets: 100, areas: 'few' })).toBe('Stage A')
    expect(label('binet', { haemoglobin: 100, platelets: 100, areas: 'many' })).toBe('Stage B')
    expect(label('binet', { haemoglobin: 99, platelets: 200, areas: 'few' })).toBe('Stage C')
  })
})

describe('plasma cell disease', () => {
  it('smouldering myeloma by both IMWG models', () => {
    const model = (values: Values) => run('smm-20-2-20', values)!.notes[0]!.en
    expect(model({ fish: 'unknown' })).toContain('6%')
    expect(model({ fish: 'unknown', marrow: true })).toContain('18%')
    expect(model({ fish: 'unknown', marrow: true, protein: true })).toContain('44%')
    expect(model({ fish: 'normal' })).toContain('6%')
    expect(model({ fish: 'high' })).toContain('23%')
    expect(model({ fish: 'high', marrow: true })).toContain('46%')
    expect(model({ fish: 'high', marrow: true, ratio: true })).toContain('63%')
    const points = (ratio: number, protein: number, marrow: number) =>
      amount('smm-points', { ratio, protein, marrow })
    expect(points(10, 15, 15)).toBe(0)
    expect(points(11, 16, 16)).toBe(7)
    expect(points(26, 31, 21)).toBe(10)
    expect(points(41, 31, 41)).toBe(15)
    expect(points(5, 5, 31)).toBe(5)
  })

  it('diagnosis, ISS, Durie-Salmon and high risk', () => {
    expect(label('slim-crab', { calcium: true })).toBe('Myeloma criteria not met')
    expect(label('slim-crab', { clone: true })).toBe('No sign of active myeloma')
    expect(label('slim-crab', { clone: true, mri: true })).toBe('Active myeloma')
    expect(label('iss', { b2m: 3.4, albumin: 35 })).toBe('Stage I')
    expect(label('iss', { b2m: 3.4, albumin: 34 })).toBe('Stage II')
    expect(label('iss', { b2m: 5.5, albumin: 40 })).toBe('Stage III')
    const mild = { haemoglobin: 120, calcium: 2.4, bones: '0', protein: '0', creatinine: 80 }
    expect(label('durie-salmon', mild)).toBe('Stage I A')
    expect(label('durie-salmon', { ...mild, haemoglobin: 90, creatinine: 177 })).toBe('Stage II B')
    expect(label('durie-salmon', { ...mild, bones: '2' })).toBe('Stage III A')
    const risk = (values: Values) => label('ims-2025-high-risk', { del1p32: 'none', ...values })
    expect(risk({ igh: true })).toBe('Standard risk')
    expect(risk({ gain1q: true })).toBe('Standard risk')
    expect(risk({ del1p32: 'mono' })).toBe('Standard risk')
    expect(risk({ igh: true, gain1q: true })).toBe('High risk')
    expect(risk({ del1p32: 'mono', gain1q: true })).toBe('High risk')
    expect(risk({ del1p32: 'bi' })).toBe('High risk')
    expect(risk({ tp53: true })).toBe('High risk')
    expect(risk({ b2m: true })).toBe('High risk')
  })

  it('frailty, thrombosis and the spine', () => {
    expect(label('imwg-frailty', { ageYears: 75 })).toBe('Fit')
    expect(label('imwg-frailty', { ageYears: 76 })).toBe('Intermediate fitness')
    expect(label('imwg-frailty', { ageYears: 81 })).toBe('Frail')
    expect(label('simplified-frailty', { ageYears: 70, ecog: '1' })).toBe('Not frail')
    expect(label('simplified-frailty', { ageYears: 70, ecog: '2' })).toBe('Frail')
    // Immunomodulator 4 + low-dose dexamethasone 2 = 6; aspirin takes 3 away.
    const vrd = { imid: true, dexamethasone: '2', anticoagulant: '0' }
    expect(label('impede-vte', vrd)).toBe('Intermediate')
    expect(label('impede-vte', { ...vrd, anticoagulant: '-3' })).toBe('Low')
    expect(label('saved-vte', { dexamethasone: '1' })).toBe('Low')
    expect(label('saved-vte', { dexamethasone: '1', age: true })).toBe('High')
    expect(
      amount('sins', {
        location: '3',
        pain: '3',
        bone: '2',
        alignment: '4',
        collapse: '3',
        posterior: '3',
      }),
    ).toBe(18)
    expect(
      label('sins', {
        location: '2',
        pain: '3',
        bone: '2',
        alignment: '0',
        collapse: '0',
        posterior: '0',
      }),
    ).toBe('Potentially unstable')
  })

  it('AL amyloidosis', () => {
    expect(label('al-mayo-2012', { bnp: 1799, chains: 179 })).toBe('Stage I')
    expect(label('al-mayo-2012', { troponin: true, bnp: 1800, chains: 180 })).toBe('Stage IV')
    const stage = (bnp: number, troponin: number, strain = 'better') =>
      label('al-iss-2025', { bnp, troponin, strain })
    expect(stage(331, 49)).toBe('Stage I')
    expect(stage(332, 49)).toBe('Stage II')
    expect(stage(332, 50)).toBe('Stage IIIA')
    expect(stage(8500, 50)).toBe('Stage IIIB')
    expect(stage(8500, 50, 'worse')).toBe('Stage IIIC')
    expect(stage(8500, 50, 'unknown')).toBe('Stage IIIB or IIIC')
  })
})

describe('cell therapy and transplantation', () => {
  it('CRS and ICANS by the worst finding', () => {
    expect(label('crs-astct', { pressure: '3', oxygen: '0' })).toBe('Criteria not met')
    expect(label('crs-astct', { fever: true, pressure: '0', oxygen: '0' })).toBe('Grade 1')
    expect(label('crs-astct', { fever: true, pressure: '2', oxygen: '3' })).toBe('Grade 3')
    const well = {
      orientation: '4',
      naming: '3',
      command: true,
      writing: true,
      counting: true,
      consciousness: '0',
      seizure: '0',
      oedema: '0',
    }
    expect(amount('icans-astct', well)).toBe(10)
    expect(label('icans-astct', well)).toBe('No neurotoxicity')
    expect(label('icans-astct', { ...well, writing: false })).toBe('Grade 1')
    expect(label('icans-astct', { ...well, orientation: '0' })).toBe('Grade 2')
    // Awake with global aphasia: ICE 0 is grade 3, not 4.
    const mute = {
      ...well,
      orientation: '0',
      naming: '0',
      command: false,
      writing: false,
      counting: false,
    }
    expect(label('icans-astct', mute)).toBe('Grade 3')
    expect(label('icans-astct', { ...well, motor: true })).toBe('Grade 4')
    expect(label('icans-astct', { ...well, seizure: '3' })).toBe('Grade 3')
  })

  it('CAR-HEMATOTOX, EBMT and EASIX', () => {
    expect(
      label('car-hematotox', {
        neutrophils: 2,
        haemoglobin: 100,
        platelets: 175,
        crp: 30,
        ferritin: 600,
      }),
    ).toBe('Low')
    expect(
      amount('car-hematotox', {
        neutrophils: 1,
        haemoglobin: 80,
        platelets: 74,
        crp: 31,
        ferritin: 2001,
      }),
    ).toBe(7)
    expect(
      amount('car-hematotox', {
        neutrophils: 1.2,
        haemoglobin: 90,
        platelets: 176,
        crp: 1,
        ferritin: 650,
      }),
    ).toBe(1)
    expect(
      amount('ebmt-risk', { age: '2', stage: '2', interval: true, donor: true, sex: true }),
    ).toBe(7)
    // 200 U/L × 1 mg/dL ÷ 100.
    expect(amount('easix', { ldh: 200, creatinine: 88.4, platelets: 100 })).toBeCloseTo(2)
  })

  it('acute graft-versus-host disease, MAGIC', () => {
    const grade = (skin: string, liver: string, upper: string, lower: string) =>
      acuteGvhdGrade({ skin, liver, upper, lower })
    expect(grade('0', '0', '0', '0')).toBe(0)
    expect(grade('2', '0', '0', '0')).toBe(1)
    expect(grade('3', '0', '0', '0')).toBe(2)
    expect(grade('0', '0', '1', '0')).toBe(2)
    expect(grade('1', '1', '0', '1')).toBe(2)
    expect(grade('0', '2', '0', '0')).toBe(3)
    expect(grade('3', '0', '1', '3')).toBe(3)
    expect(grade('4', '0', '0', '0')).toBe(4)
    expect(label('agvhd-magic', { skin: '1', liver: '0', upper: '0', lower: '0' })).toBe('Grade I')
  })

  it('chronic graft-versus-host disease and veno-occlusive disease', () => {
    // The scores of the first organs in the list; the rest are normal.
    const organs = ['skin', 'mouth', 'eyes', 'gut', 'liver', 'joints', 'genitals']
    const chronic = (scores: string, lungs: string) =>
      label('cgvhd-nih', {
        ...Object.fromEntries(organs.map((key, index) => [key, scores[index] ?? '0'])),
        lungs,
      })
    expect(chronic('', '0')).toBe('No disease')
    expect(chronic('11', '0')).toBe('Mild')
    expect(chronic('111', '0')).toBe('Moderate')
    expect(chronic('2', '0')).toBe('Moderate')
    expect(chronic('', '1')).toBe('Moderate')
    expect(chronic('', '2')).toBe('Severe')
    expect(chronic('13', '0')).toBe('Severe')
    expect(label('vod-ebmt', { bilirubin: true })).toBe('Criteria not met')
    expect(label('vod-ebmt', { weight: true, ascites: true })).toBe('Probable')
    expect(label('vod-ebmt', { bilirubin: true, weight: true })).toBe('Probable')
    expect(label('vod-ebmt', { bilirubin: true, weight: true, liver: true })).toBe(
      'Clinical diagnosis',
    )
    expect(label('vod-ebmt', { proven: true })).toBe('Proven')
  })
})
