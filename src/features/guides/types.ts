import { text, type EmergencySource, type Point, type Text2 } from '../emergencies/types'

/**
 * A reference page for a question that comes up on every round but is not an emergency: what to do
 * with neuropathy, how much heparin at low platelets, which vaccine when. Written by the same rules
 * as the emergencies: our wording in both languages, the source's numbers, a source at each point.
 */

export { text }
export type { Point, Text2 }

export interface GuideRow {
  /** As many as the table has columns; the first one names the row. */
  cells: Text2[]
  /** Ids from the guide's `sources`. */
  sources: string[]
}

export interface GuideTable {
  columns: Text2[]
  rows: GuideRow[]
}

export interface GuideSection {
  id: string
  title: Text2
  points?: Point[]
  table?: GuideTable
  /** What does harm: shown with a red edge. */
  tone?: 'danger'
}

export interface Guide {
  /** The same as the file name in `entries/`. */
  id: string
  title: Text2
  summary: Text2
  /** Other names and abbreviations the search should find it by. */
  keywords: string[]
  sections: GuideSection[]
  links?: { label: Text2; to: string }[]
  sources: EmergencySource[]
}

/** A point with its sources, short enough to keep an entry readable. */
export const point = (uk: string, en: string, ...sources: string[]): Point => ({
  text: text(uk, en),
  sources,
})

/** A table row: pairs of cells in both languages, then the sources. */
export const row = (sources: string[], ...cells: [string, string][]): GuideRow => ({
  cells: cells.map(([uk, en]) => text(uk, en)),
  sources,
})
