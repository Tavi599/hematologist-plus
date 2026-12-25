import { describe, expect, it } from 'vitest'

import { baselineTests, COMMON_TESTS, DRUG_TESTS, type CourseDose } from './baseline-tests'

const dose = (drugId: string, patch: Partial<CourseDose> = {}): CourseDose => ({
  drugId,
  route: 'iv_infusion',
  doseValue: 1,
  doseUnit: 'mg_m2',
  ...patch,
})
const ids = (main: CourseDose[]) => baselineTests(main).byDrug.map((entry) => entry.id)

const files = new Set(
  Object.keys(import.meta.glob('../../../data/drugs/*.json')).map((path) =>
    path.replace(/^.*\/|\.json$/g, ''),
  ),
)

describe('baseline tests', () => {
  it('names only drugs of the catalog', () => {
    const absent = DRUG_TESTS.flatMap((entry) => entry.drugIds).filter((id) => !files.has(id))
    expect(absent).toEqual([])
  })

  it('writes both languages and a source for every test', () => {
    for (const entry of [...COMMON_TESTS, ...DRUG_TESTS]) {
      expect(entry.sources.length).toBeGreaterThan(0)
      for (const text of [entry.test, entry.why]) {
        expect(text.uk).toMatch(/[а-яіїєґ]/i)
        expect(text.en).not.toMatch(/[а-яіїєґ]/i)
      }
    }
  })

  it('R-CHOP: antibody, anthracycline and steroid', () => {
    const rchop = ['rituximab', 'cyclophosphamide', 'doxorubicin', 'vincristine', 'prednisolone']
    expect(ids(rchop.map((id) => dose(id)))).toEqual(['steroid', 'anti-cd20', 'anthracycline'])
  })

  it('asks for the methotrexate checks at high intravenous doses only', () => {
    expect(ids([dose('methotrexate', { doseValue: 3000 })])).toContain('hd-methotrexate')
    expect(ids([dose('methotrexate', { doseValue: 20 })])).toEqual([])
    expect(
      ids([dose('methotrexate', { route: 'intrathecal', doseValue: 12, doseUnit: 'mg' })]),
    ).toEqual([])
  })

  it('lists nothing for a course that treats no tumour', () => {
    expect(baselineTests([dose('immunoglobulin-human-iv')]).common).toEqual([])
    expect(baselineTests([dose('dexamethasone')]).common).toEqual([])
  })
})
