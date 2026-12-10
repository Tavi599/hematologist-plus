import type { Disease } from '../schemas/catalog'
import {
  ARTICLE_SECTIONS,
  type ArticleSection,
  type DiseaseReference,
  type MaterialKind,
} from '../schemas/common'

export interface Material {
  kind: MaterialKind
  /** The guideline the material was written from; absent for the department's own article. */
  reference?: DiseaseReference
  /** The day it was last checked in full against its source, when that is recorded. */
  reviewed?: string
}

/** The order the physicians asked for: the guideline, its flowchart, then the rest, ours last. */
const ORDER: readonly MaterialKind[] = [
  'nccn',
  'pathway',
  ...ARTICLE_SECTIONS.filter((section) => section !== 'nccn' && section !== 'own'),
  'own',
]

/**
 * What there is to read about a disease besides its treatment. `written` lists the articles that
 * have text; while it is not known (no session yet, or still loading) the articles with a review
 * date stand in for it, so the buttons are there from the start and lead to the sign-in.
 */
export function diseaseMaterials(
  disease: Disease,
  written: ReadonlySet<ArticleSection> | null,
  hasPathway: boolean,
): Material[] {
  return ORDER.filter((kind) => {
    if (kind === 'pathway') return hasPathway
    return written === null ? disease.reviewed_json[kind] !== undefined : written.has(kind)
  }).map((kind) => ({
    kind,
    reference: disease.references_json.find(
      (reference) => reference.kind === (kind === 'pathway' ? 'nccn' : kind),
    ),
    reviewed: disease.reviewed_json[kind],
  }))
}
