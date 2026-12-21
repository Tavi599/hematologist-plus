import type { CourseItem } from './course-input'
import { supportCategoryOf } from './standard-support'

/**
 * «Антитіла в день 0»: the antibody of a course given the day before its cytostatics.
 *
 * Department practice (decision of 2026-12-21): rituximab, obinutuzumab, brentuximab,
 * pembrolizumab and the like are often given on day 0, and the course switches that on by hand —
 * off by default, a protocol is printed as it is written. With it on:
 *
 * - every antibody the protocol gives on day 1 as a dose of its own (day 2 not given) moves to
 *   day 0; its later days stay where they are, so a weekly rituximab keeps days 8, 15, 22;
 * - the premedication of day 1 moves with it, as it is given before the antibody;
 * - the support that runs from day 1 for days on end (allopurinol, aciclovir, fluconazole and
 *   the like) starts on day 0 too, as the treatment has begun; co-trimoxazole takes day 0 in
 *   when it falls on a Monday, Wednesday or Friday; the antiemetic stays on the days of the
 *   cytostatics;
 * - the standard hydration, given on the days of the course's own drugs, takes day 0 in as well
 *   — it follows the antibody's day through those days, and stays with the cytostatics.
 *
 * Days the physician typed for a row by hand are applied after this and so still have the last
 * word.
 */

/** Antibodies taken by their name: a monoclonal ends in «-mab», a conjugate adds its payload. */
const ANTIBODY = /mab(?:-|$)/

/** Antibodies given as support, never as the treatment the course is about. */
const NOT_TREATMENT: ReadonlySet<string> = new Set([
  'denosumab',
  'tocilizumab',
  'emapalumab',
  'ravulizumab',
  'sutimlimab',
  'nipocalimab',
])

function isAntibody(entry: CourseItem): boolean {
  const drugId = entry.item.drug_id
  return entry.item.role === 'main' && ANTIBODY.test(drugId) && !NOT_TREATMENT.has(drugId)
}

/** Day 1 as a dose of its own, not the first day of a run of days. */
function singleFirstDay(days: number[]): boolean {
  return days.includes(1) && !days.includes(2) && !days.includes(0)
}

/** Days 1, 2, 3 … without a gap: a run that starts with the course. */
function runFromDayOne(days: number[]): boolean {
  if (days.length < 2 || days.includes(0)) return false
  const sorted = [...days].sort((a, b) => a - b)
  return sorted[0] === 1 && sorted.every((day, index) => day === index + 1)
}

/** The row on other days: the regimen row and what the calculation reads alike. */
const withDays = (entry: CourseItem, days: number[]): CourseItem => ({
  ...entry,
  item: { ...entry.item, days },
  courseDrug: { ...entry.courseDrug, days },
})

const dayOneToZero = (days: number[]) =>
  days.map((day) => (day === 1 ? 0 : day)).sort((a, b) => a - b)

/** Whether the course has an antibody that can go on day 0: the switch is offered only then. */
export function canGiveOnDayZero(items: CourseItem[]): boolean {
  return items.some((entry) => isAntibody(entry) && singleFirstDay(entry.item.days))
}

const MONDAY_WEDNESDAY_FRIDAY = new Set([1, 3, 5])

/** Whether day 0 — the day before the start date — is a Monday, Wednesday or Friday. */
function dayZeroOnMondayWednesdayFriday(startDateIso: string): boolean {
  const [year, month, date] = startDateIso.split('-').map(Number)
  if (!year || !month || !date) return false
  return MONDAY_WEDNESDAY_FRIDAY.has(new Date(Date.UTC(year, month - 1, date - 1)).getUTCDay())
}

/** The course with its antibodies on day 0, and with them what goes along (see above). */
export function onDayZero(items: CourseItem[], startDateIso: string): CourseItem[] {
  if (!canGiveOnDayZero(items)) return items
  return items.map((entry) => {
    const { days, role } = entry.item
    if (isAntibody(entry) && singleFirstDay(days)) return withDays(entry, dayOneToZero(days))
    if (role === 'premedication' && singleFirstDay(days)) {
      return withDays(entry, dayOneToZero(days))
    }
    if (role !== 'supportive' || days.includes(0)) return entry
    const category = supportCategoryOf(entry.item)
    if (category === 'antiemetic') return entry
    if (category === 'pneumocystis') {
      return dayZeroOnMondayWednesdayFriday(startDateIso) ? withDays(entry, [0, ...days]) : entry
    }
    return runFromDayOne(days) ? withDays(entry, [0, ...days]) : entry
  })
}
