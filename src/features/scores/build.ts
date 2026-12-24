import type { Field, Outcome, Score, Source, Text2, Tone, Values } from './types'

/*
 * What the score files share: short ways to write a field, and `pointScore`, which builds a whole
 * score from a list of items with their points and a list of groups.
 */

export const t = (uk: string, en: string): Text2 => ({ uk, en })

/** A number the physician has entered, or undefined. */
export function num(values: Values, key: string): number | undefined {
  const value = values[key]
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined
}

export const on = (values: Values, key: string): boolean => values[key] === true

export const G9 = t('×10⁹/л', '×10⁹/L')
export const GL = t('г/л', 'g/L')
export const UMOL = t('мкмоль/л', 'µmol/L')
export const PERCENT = t('%', '%')
export const YEARS = t('років', 'years')

type NumberField = Extract<Field, { kind: 'number' }>

export const HEIGHT: NumberField = {
  kind: 'number',
  key: 'heightCm',
  label: t('Зріст', 'Height'),
  unit: t('см', 'cm'),
  min: 50,
  max: 250,
}
export const WEIGHT: NumberField = {
  kind: 'number',
  key: 'weightKg',
  label: t('Маса тіла', 'Weight'),
  unit: t('кг', 'kg'),
  min: 2,
  max: 350,
  step: 0.1,
}
export const AGE: NumberField = {
  kind: 'number',
  key: 'ageYears',
  label: t('Вік', 'Age'),
  unit: t('років', 'years'),
  min: 18,
  max: 120,
}
export const SEX: Field = {
  kind: 'select',
  key: 'sex',
  label: t('Стать', 'Sex'),
  options: [
    { value: 'male', label: t('Чоловіча', 'Male') },
    { value: 'female', label: t('Жіноча', 'Female') },
  ],
}
export const check = (key: string, uk: string, en: string, hint?: Text2): Field => ({
  kind: 'check',
  key,
  label: t(uk, en),
  ...(hint ? { hint } : {}),
})

export const number = (
  key: string,
  uk: string,
  en: string,
  unit?: Text2,
  step = 1,
  hint?: Text2,
): Field => ({
  kind: 'number',
  key,
  label: t(uk, en),
  ...(unit ? { unit } : {}),
  min: 0,
  step,
  ...(hint ? { hint } : {}),
})

export const select = (
  key: string,
  uk: string,
  en: string,
  options: [value: string, uk: string, en: string][],
  hint?: Text2,
): Field => ({
  kind: 'select',
  key,
  label: t(uk, en),
  options: options.map(([value, optionUk, optionEn]) => ({ value, label: t(optionUk, optionEn) })),
  ...(hint ? { hint } : {}),
})

export const source = (name: string, url: string, uk: string, en: string): Source => ({
  name,
  url,
  checked: t(uk, en),
})

export const pubmed = (id: number): string => `https://pubmed.ncbi.nlm.nih.gov/${id}/`
export const pmc = (id: number): string => `https://pmc.ncbi.nlm.nih.gov/articles/PMC${id}/`

export interface Group {
  /** The highest number of points still in the group. */
  upTo: number
  label: Text2
  tone: Tone
  meaning?: Text2
}

export const group = (
  upTo: number,
  uk: string,
  en: string,
  tone: Tone,
  meaning?: Text2,
): Group => ({ upTo, label: t(uk, en), tone, ...(meaning ? { meaning } : {}) })

/** The points of a score and the group they fall in, with what the group means. */
export function grouped(
  points: number,
  groups: { upTo: number; label: Text2; tone: Tone; meaning?: Text2 }[],
  decimals = 0,
): Outcome {
  const found = groups.find((entry) => points <= entry.upTo) ?? groups[groups.length - 1]!
  return {
    value: { amount: points, decimals, label: t('Бали', 'Points') },
    group: { label: found.label, tone: found.tone },
    notes: found.meaning ? [found.meaning] : [],
  }
}

/** The verdict of a list of criteria, with no points to show. */
export const verdict = (uk: string, en: string, tone: Tone, ...notes: Text2[]): Outcome => ({
  group: { label: t(uk, en), tone },
  notes,
})

/** A tick, a choice or a number, and the points it brings. */
export interface Item {
  field: Field
  /** Undefined while the physician has not answered. */
  points: (values: Values) => number | undefined
}

function withPoints(text: Text2, points: number): Text2 {
  const size = String(Math.abs(points))
  const sign = points > 0 ? '+' : points < 0 ? '−' : ''
  return t(`${text.uk} (${sign}${size.replace('.', ',')})`, `${text.en} (${sign}${size})`)
}

/** A tick worth `points`; the points are written in the label. */
export const tick = (key: string, points: number, uk: string, en: string, hint?: Text2): Item => ({
  field: { kind: 'check', key, label: withPoints(t(uk, en), points), ...(hint ? { hint } : {}) },
  points: (values) => (on(values, key) ? points : 0),
})

/**
 * A choice whose value is its points. Two options worth the same are told apart by a letter after
 * the number: `1`, `1b`.
 */
export const pick = (
  key: string,
  uk: string,
  en: string,
  options: [value: string, uk: string, en: string][],
  hint?: Text2,
): Item => ({
  field: {
    kind: 'select',
    key,
    label: t(uk, en),
    options: options.map(([value, optionUk, optionEn]) => ({
      value,
      label: withPoints(t(optionUk, optionEn), parseFloat(value)),
    })),
    ...(hint ? { hint } : {}),
  },
  points: (values) => {
    const value = values[key]
    return typeof value === 'string' && value !== '' ? parseFloat(value) : undefined
  },
})

/** A measurement turned into points; the hint says how. */
export const measure = (
  key: string,
  uk: string,
  en: string,
  unit: Text2 | undefined,
  step: number,
  toPoints: (value: number) => number,
  hint?: Text2,
): Item => ({
  field: number(key, uk, en, unit, step, hint),
  points: (values) => {
    const value = num(values, key)
    return value === undefined ? undefined : toPoints(value)
  },
})

/** The points of all the items, or undefined while one of them is unanswered. */
export function total(items: Item[], values: Values): number | undefined {
  let sum = 0
  for (const item of items) {
    const points = item.points(values)
    if (points === undefined) return undefined
    sum += points
  }
  return sum
}

export function pointScore({
  items,
  groups,
  decimals,
  notes,
  section = 'risk',
  ...rest
}: Omit<Score, 'fields' | 'compute' | 'section'> & {
  section?: Score['section']
  items: Item[]
  /** Left out when the authors give no groups, only the total. */
  groups?: Group[]
  decimals?: number
  /** Notes that depend on more than the group. */
  notes?: (values: Values, points: number) => Text2[]
}): Score {
  return {
    ...rest,
    section,
    fields: items.map((item) => item.field),
    compute: (values) => {
      const points = total(items, values)
      if (points === undefined) return null
      const outcome: Outcome = groups
        ? grouped(points, groups, decimals)
        : {
            value: { amount: points, decimals: decimals ?? 0, label: t('Бали', 'Points') },
            notes: [],
          }
      return { ...outcome, notes: [...outcome.notes, ...(notes?.(values, points) ?? [])] }
    },
  }
}
