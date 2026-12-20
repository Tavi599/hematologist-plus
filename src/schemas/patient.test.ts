import { describe, expect, it } from 'vitest'

import { ageFromBirthDate, emptyPatientForm, patientFormSchema } from './patient'

const today = new Date(2026, 11, 20)

describe('ageFromBirthDate', () => {
  it('counts full years, a birthday not yet reached this year not counted', () => {
    expect(ageFromBirthDate('1957-05-12', today)).toBe(69)
    expect(ageFromBirthDate('1957-12-21', today)).toBe(68)
    expect(ageFromBirthDate('1957-12-20', today)).toBe(69)
  })

  it('takes no age from a year still being typed, a date to come or no date', () => {
    // What a date field reports at each keystroke of the year 1957.
    for (const partial of ['0001-05-12', '0019-05-12', '0195-05-12', '1899-05-12']) {
      expect(ageFromBirthDate(partial, today)).toBeNull()
    }
    expect(ageFromBirthDate('2027-01-01', today)).toBeNull()
    expect(ageFromBirthDate('1957-02-30', today)).toBeNull()
    expect(ageFromBirthDate('', today)).toBeNull()
  })
})

describe('patientFormSchema birth date', () => {
  it('refuses a half-typed year but takes a whole date or none', () => {
    const parse = (birthDate: string) =>
      patientFormSchema.safeParse({ ...emptyPatientForm(), birthDate }).success
    expect(parse('0195-05-12')).toBe(false)
    expect(parse('1957-05-12')).toBe(true)
    expect(parse('')).toBe(true)
  })
})
