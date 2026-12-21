import { describe, expect, it } from 'vitest'

import type { CourseItem } from './course-input'
import { canGiveOnDayZero, onDayZero } from './day-zero'

/** Only what the day-0 rule reads of a row: its drug, role and days. */
const row = (drug_id: string, role: CourseItem['item']['role'], days: number[]) =>
  ({
    item: { id: drug_id, drug_id, role, days },
    courseDrug: { id: drug_id, days },
  }) as unknown as CourseItem

/** The days of each row — the same in the regimen row and in what the calculation reads. */
const daysOf = (items: CourseItem[]) =>
  Object.fromEntries(
    items.map((entry) => {
      expect(entry.courseDrug.days).toEqual(entry.item.days)
      return [entry.item.id, entry.item.days]
    }),
  )

// R-CHOP-21 as the catalog writes it, with weekly rituximab beside it to show the later days stay.
const rChop = [
  row('paracetamol', 'premedication', [1]),
  row('prednisolone', 'main', [1, 2, 3, 4, 5]),
  row('rituximab', 'main', [1]),
  row('doxorubicin', 'main', [1]),
  row('cyclophosphamide', 'main', [1]),
  row('ondansetron', 'supportive', [1, 2]),
  row('allopurinol', 'supportive', [1, 2, 3, 4, 5, 6, 7]),
  row('aciclovir', 'supportive', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]),
]

describe('onDayZero', () => {
  it('moves the antibody and its premedication to day 0, the cytostatics staying', () => {
    const days = daysOf(onDayZero(rChop, '2026-12-22'))
    expect(days.rituximab).toEqual([0])
    expect(days.paracetamol).toEqual([0])
    expect(days.doxorubicin).toEqual([1])
    expect(days.cyclophosphamide).toEqual([1])
    expect(days.prednisolone).toEqual([1, 2, 3, 4, 5])
  })

  it('starts the prophylaxis on day 0, the antiemetic staying with the cytostatics', () => {
    const days = daysOf(onDayZero(rChop, '2026-12-22'))
    expect(days.allopurinol).toEqual([0, 1, 2, 3, 4, 5, 6, 7])
    expect(days.aciclovir?.[0]).toBe(0)
    expect(days.ondansetron).toEqual([1, 2])
  })

  it('moves only the first dose of an antibody given on several days', () => {
    const days = daysOf(onDayZero([row('rituximab', 'main', [1, 8, 15, 22])], '2026-12-22'))
    expect(days.rituximab).toEqual([0, 8, 15, 22])
  })

  it('leaves a course alone when no antibody stands on day 1 by itself', () => {
    const blinatumomab = [
      row('blinatumomab', 'main', [1, 2, 3, 4]),
      row('aciclovir', 'supportive', [1, 2]),
    ]
    expect(canGiveOnDayZero(blinatumomab)).toBe(false)
    expect(onDayZero(blinatumomab, '2026-12-22')).toBe(blinatumomab)
    // An antibody given as support is not the treatment that moves.
    expect(canGiveOnDayZero([row('denosumab', 'main', [1])])).toBe(false)
  })

  it('takes day 0 into co-trimoxazole only when it falls on Monday, Wednesday or Friday', () => {
    const course = [row('rituximab', 'main', [1]), row('co-trimoxazole', 'supportive', [1, 3])]
    // 2026-12-22 is a Tuesday: day 0 is Monday 21st.
    expect(daysOf(onDayZero(course, '2026-12-22'))['co-trimoxazole']).toEqual([0, 1, 3])
    // 2026-12-23 is a Wednesday: day 0 is Tuesday 22nd.
    expect(daysOf(onDayZero(course, '2026-12-23'))['co-trimoxazole']).toEqual([1, 3])
  })
})
