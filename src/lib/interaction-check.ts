import type { Interaction as AntibacterialInteraction } from '../features/antibacterials/interactions'
import type { Drug, DrugInteractionRow } from '../schemas/catalog'
import type { CheckerLevel, Source } from '../schemas/common'
import type { LocalizedText } from './localized'

/** What one source says of a pair. */
export interface Finding {
  key: string
  origin: 'card' | 'antibacterials' | 'label' | 'fest'
  /** Null when the source gives no grade: the text is shown, and no grade is made up for it. */
  level: CheckerLevel | null
  effect: LocalizedText
  mechanism: LocalizedText | null
  action: LocalizedText | null
  original: DrugInteractionRow['original']
  evidence: DrugInteractionRow['evidence']
  /** False only for a translation no physician has compared with the source yet. */
  textChecked: boolean
  sources: Source[]
}

export interface PairResult {
  a: Drug
  b: Drug
  /** The strictest level any source gives. */
  level: CheckerLevel | null
  /** The sources grade the pair differently. */
  disagree: boolean
  findings: Finding[]
}

export interface CheckResult {
  /** Pairs at least one source speaks of, the most serious first. */
  pairs: PairResult[]
  /** Pairs no source speaks of: unknown, not safe. */
  noData: [Drug, Drug][]
}

/** An ungraded warning stands above "nothing to do": it may never be hidden by it. */
const RANK: Record<CheckerLevel | 'ungraded', number> = {
  contraindicated: 0,
  avoid: 1,
  dose_adjust: 2,
  caution: 3,
  ungraded: 4,
  no_action: 5,
}
const rank = (level: CheckerLevel | null) => RANK[level ?? 'ungraded']

/** The department's own records first, then labels, then FEST. */
const ORIGIN: Record<Finding['origin'], number> = { card: 0, antibacterials: 0, label: 1, fest: 2 }

/** Checks every pair of the chosen drugs against all the records the app has. */
export function checkInteractions(
  chosen: Drug[],
  records: readonly DrugInteractionRow[],
  antibacterials: readonly AntibacterialInteraction[],
): CheckResult {
  const drugs = [...new Map(chosen.map((drug) => [drug.id, drug])).values()]
  const pairs: PairResult[] = []
  const noData: [Drug, Drug][] = []

  drugs.forEach((a, index) => {
    for (const b of drugs.slice(index + 1)) {
      const joins = (left: readonly string[], right: readonly string[]) =>
        (left.includes(a.id) && right.includes(b.id)) ||
        (left.includes(b.id) && right.includes(a.id))
      const findings: Finding[] = [
        ...fromCard(a, b),
        ...fromCard(b, a),
        ...antibacterials
          .filter((row) => joins(row.antibacterialIds, row.partnerIds))
          .map(fromAntibacterials),
        ...records.filter((row) => joins(row.side_a, row.side_b)).map(fromRecord),
      ]
      if (findings.length === 0) {
        noData.push([a, b])
        continue
      }
      findings.sort((x, y) => ORIGIN[x.origin] - ORIGIN[y.origin] || rank(x.level) - rank(y.level))
      const levels = findings.map((finding) => finding.level)
      const graded = new Set(levels.filter((level) => level !== null))
      pairs.push({
        a,
        b,
        level: levels.reduce((worst, level) => (rank(level) < rank(worst) ? level : worst)),
        disagree: graded.size > 1,
        findings,
      })
    }
  })
  pairs.sort((x, y) => rank(x.level) - rank(y.level))
  return { pairs, noData }
}

function fromCard(drug: Drug, other: Drug): Finding[] {
  return (drug.interactions ?? []).flatMap((interaction, index) =>
    interaction.with.includes(other.id)
      ? [
          {
            key: `${drug.id}-${index}`,
            origin: 'card' as const,
            level: interaction.level,
            effect: interaction.notes,
            mechanism: null,
            action: null,
            original: null,
            evidence: null,
            textChecked: true,
            sources: [interaction.source],
          },
        ]
      : [],
  )
}

function fromAntibacterials(row: AntibacterialInteraction): Finding {
  return {
    key: row.id,
    origin: 'antibacterials',
    level: null,
    effect: { uk: row.effect },
    mechanism: null,
    action: row.action === undefined ? null : { uk: row.action },
    original: null,
    evidence: null,
    textChecked: true,
    sources: row.sources,
  }
}

function fromRecord(row: DrugInteractionRow): Finding {
  return {
    key: row.id,
    origin: row.source,
    level: row.level,
    effect: row.effect,
    mechanism: row.mechanism,
    action: row.action,
    original: row.original,
    evidence: row.evidence,
    textChecked: row.text_checked,
    sources: row.sources,
  }
}
