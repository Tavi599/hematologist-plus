import type { EmergencyArticleSection } from '../../schemas/common'
import type { Text2 } from '../irradiated/indications'

/**
 * An emergency as a physician needs it at the bedside: what makes one suspect it, what to do step
 * by step, with what doses, when to call intensive care. The wording is ours in both languages;
 * thresholds and doses are the source's, and each one names the source it came from.
 */

export type { Text2 }

/** Two languages side by side, as every entry writes them. */
export const text = (uk: string, en: string): Text2 => ({ uk, en })

export const EMERGENCY_GROUPS = [
  'metabolic',
  'infection',
  'blood',
  'mass-effect',
  'therapy',
  'transfusion',
] as const
export type EmergencyGroup = (typeof EMERGENCY_GROUPS)[number]

/** A document the entry rests on; `id` is what the points and doses refer to. */
export interface EmergencySource {
  id: string
  name: string
  url: string
  /** The day it was read, ISO. */
  checkedOn: string
  /** The date the document itself states as its last update, ISO, when it states one. */
  updatedOn?: string
}

export interface Point {
  text: Text2
  /** The grade as the source gives it; left out when it gives none. */
  grade?: string
  /** Ids from `sources`. */
  sources: string[]
}

/** A fork of the algorithm: under this condition, do this, then go to that step. */
export interface Branch {
  condition: Text2
  actions: Point[]
  /** Id of the step to go on to. */
  next?: string
}

export interface AlgorithmStep {
  id: string
  title: Text2
  /** When it is done, if the source sets a time: "at once", "within 1 h". */
  timing?: Text2
  actions: Point[]
  branches?: Branch[]
}

export interface EmergencyDrug {
  name: Text2
  /** Null when no source read gives a dose: shown as "no dose in the sources", never guessed. */
  dose: Text2 | null
  /** Contraindications, renal limits, what to check before giving it. */
  note?: Text2
  sources: string[]
  /** Id in `data/drugs/`, when the catalog has the drug. */
  drugId?: string
  /** Id in `data/regimens/`, when the calculator can write the course. */
  regimenId?: string
}

export interface EmergencyLink {
  label: Text2
  /** A path inside the app, from `routes`. */
  to: string
}

export interface Emergency {
  /** The same as the file name in `entries/`. */
  id: string
  group: EmergencyGroup
  title: Text2
  /** One or two sentences: what it is and why it cannot wait. */
  summary: Text2
  /** Other names and abbreviations the search should find it by. */
  keywords: string[]
  /** Who gets it and what it looks like. */
  suspect: Point[]
  /** Diagnostic criteria and severity, when the sources define them. */
  criteria?: Point[]
  /** Tests to order at once. */
  workup: Point[]
  algorithm: AlgorithmStep[]
  drugs: EmergencyDrug[]
  /** When to call intensive care, a surgeon, dialysis, radiotherapy. */
  escalate: Point[]
  /** What does harm or is commonly got wrong. */
  avoid: Point[]
  monitoring?: Point[]
  prevention?: Point[]
  /** Where the sources disagree, or Ukrainian availability changes the choice. */
  remarks?: Point[]
  links?: EmergencyLink[]
  /** Closed texts kept in the private repository; listed so the page can say they exist. */
  articles?: readonly EmergencyArticleSection[]
  sources: EmergencySource[]
}
