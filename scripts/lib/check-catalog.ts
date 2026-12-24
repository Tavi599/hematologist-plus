import { amountUnitOf, isMassUnit, sameFamily } from '../../src/domain'
import { SYNC_TABLES, syncRowSchemas, type SyncRows } from '../../src/schemas/catalog'
import { articleHeadings } from '../../src/pages/DiseaseDetailPage/headings'
import type { DoseUnit } from '../../src/domain'

export interface CatalogIssue {
  severity: 'error' | 'warning'
  table: string
  id: string
  message: string
}

/**
 * Validates rows against the row schemas and checks what the database would reject
 * (references, uniqueness) plus gaps that block a full calculation (warnings).
 */
export function checkCatalog(
  rows: SyncRows,
  /** Chapters of the EBMT handbook a step may open; left out, the chapter is not checked. */
  handbookChapters?: ReadonlySet<number>,
): CatalogIssue[] {
  const issues: CatalogIssue[] = []
  const error = (table: string, id: string, message: string) =>
    issues.push({ severity: 'error', table, id, message })
  const warning = (table: string, id: string, message: string) =>
    issues.push({ severity: 'warning', table, id, message })

  for (const table of SYNC_TABLES) {
    const seen = new Set<string>()
    for (const row of rows[table]) {
      const result = syncRowSchemas[table].safeParse(row)
      if (!result.success) {
        for (const issue of result.error.issues) {
          error(table, row.id, `${issue.path.join('.') || '(row)'}: ${issue.message}`)
        }
      }
      if (seen.has(row.id)) error(table, row.id, 'duplicate id')
      seen.add(row.id)
    }
  }

  const ids = <T extends { id: string }>(list: T[]) => new Map(list.map((row) => [row.id, row]))
  const drugs = ids(rows.drugs)
  const infusionParams = ids(rows.drug_infusion_params)
  const regimens = ids(rows.regimens)
  const items = ids(rows.regimen_items)
  const systems = ids(rows.classification_systems)
  const diseases = ids(rows.diseases)
  const nodes = ids(rows.treatment_nodes)

  const missing = (table: string, id: string, column: string, target: string, value: string) =>
    error(table, id, `${column} "${value}" does not exist in ${target}`)

  const defaultHospitals = rows.hospitals.filter((hospital) => hospital.is_default)
  if (defaultHospitals.length > 1) {
    error('hospitals', defaultHospitals.map((h) => h.id).join(', '), 'only one default hospital')
  }

  for (const row of rows.drug_presentations) {
    if (!drugs.has(row.drug_id))
      missing('drug_presentations', row.id, 'drug_id', 'drugs', row.drug_id)
  }

  const defaultParamsByDrug = new Map<string, number>()
  for (const row of rows.drug_infusion_params) {
    if (!drugs.has(row.drug_id)) {
      missing('drug_infusion_params', row.id, 'drug_id', 'drugs', row.drug_id)
    }
    if (row.is_default) {
      defaultParamsByDrug.set(row.drug_id, (defaultParamsByDrug.get(row.drug_id) ?? 0) + 1)
    }
  }
  for (const [drugId, count] of defaultParamsByDrug) {
    if (count > 1) error('drug_infusion_params', drugId, 'only one default per drug')
  }

  const presentationCount = countBy(rows.drug_presentations, (row) => row.drug_id)
  for (const drug of rows.drugs) {
    if (!presentationCount.has(drug.id)) {
      warning('drugs', drug.id, 'no presentations: vial/tablet counts cannot be calculated')
    }
  }

  // Units must line up: a pack in IU cannot fill a dose in mg, and mg/mL dilution limits
  // say nothing about a drug measured in units of biological activity.
  for (const row of rows.drug_presentations) {
    const drug = drugs.get(row.drug_id)
    if (drug && !sameFamily(row.strength_unit, drug.amount_unit) && !drug.unit_equivalence) {
      error(
        'drug_presentations',
        row.id,
        `strength in ${row.strength_unit}, but ${drug.id} is measured in ${drug.amount_unit} and states no equivalence between mass and activity`,
      )
    }
  }
  for (const row of rows.drug_infusion_params) {
    const drug = drugs.get(row.drug_id)
    const usesMgPerMl =
      row.concentration_min_mg_ml !== null ||
      row.concentration_max_mg_ml !== null ||
      row.stock_concentration_mg_ml !== null
    if (drug && usesMgPerMl && !isMassUnit(drug.amount_unit)) {
      error(
        'drug_infusion_params',
        row.id,
        `mg/mL parameters cannot describe ${drug.id}, which is measured in ${drug.amount_unit}`,
      )
    }
  }
  const checkDoseUnit = (itemId: string, field: string, unit: DoseUnit, drugId: string) => {
    const drug = drugs.get(drugId)
    if (!drug) return
    if (drug.dose_units.length > 0 && !drug.dose_units.includes(unit)) {
      error(
        'regimen_items',
        itemId,
        `${field} "${unit}" is not one of the units ${drug.id} is prescribed in (${drug.dose_units.join(', ')})`,
      )
      return
    }
    if (unit === 'auc') {
      if (drug.amount_unit !== 'mg') {
        error('regimen_items', itemId, `${field}: the Calvert formula is milligrams only`)
      }
      return
    }
    if (!sameFamily(amountUnitOf(unit), drug.amount_unit) && !drug.unit_equivalence) {
      error(
        'regimen_items',
        itemId,
        `${field} "${unit}" does not match ${drug.id}, which is measured in ${drug.amount_unit} and states no equivalence between mass and activity`,
      )
    }
  }
  for (const item of rows.regimen_items) {
    checkDoseUnit(item.id, 'dose_unit', item.dose_unit, item.drug_id)
    item.dose_options.forEach((option, index) => {
      checkDoseUnit(item.id, `dose_options.${index}.dose_unit`, option.dose_unit, item.drug_id)
    })
  }

  for (const item of rows.regimen_items) {
    if (!regimens.has(item.regimen_id)) {
      missing('regimen_items', item.id, 'regimen_id', 'regimens', item.regimen_id)
    }
    if (!drugs.has(item.drug_id)) {
      missing('regimen_items', item.id, 'drug_id', 'drugs', item.drug_id)
    }
    if (item.infusion_params_id !== null) {
      const params = infusionParams.get(item.infusion_params_id)
      if (!params) {
        missing(
          'regimen_items',
          item.id,
          'infusion_params_id',
          'drug_infusion_params',
          item.infusion_params_id,
        )
      } else if (params.drug_id !== item.drug_id) {
        error('regimen_items', item.id, `infusion params belong to drug "${params.drug_id}"`)
      }
    }
    if (item.route === 'iv_infusion') {
      const drugParams = rows.drug_infusion_params.filter((p) => p.drug_id === item.drug_id)
      const hasParams =
        item.infusion_params_id !== null ||
        drugParams.some((p) => p.is_default) ||
        drugParams.length === 1
      if (!hasParams && drugParams.length > 1) {
        warning('regimen_items', item.id, 'drug has several infusion params but none is default')
      } else if (!hasParams && item.fallback_volume_ml === null) {
        warning(
          'regimen_items',
          item.id,
          'no infusion params and no fallback_volume_ml: solvent volume cannot be calculated',
        )
      }
    }
  }

  // A supportive row of one drug, dose and frequency is corrected for the kidneys the same way in
  // every regimen: the standard support switch copies the ranges from any of them.
  const supportBands = new Map<string, { id: string; bands: string }>()
  for (const item of rows.regimen_items) {
    if (item.role !== 'supportive') continue
    const key = [
      item.drug_id,
      item.route,
      item.dose_unit,
      item.dose_value,
      item.administrations_per_day,
    ].join('|')
    const bands = JSON.stringify(item.renal_bands)
    const first = supportBands.get(key)
    if (!first) supportBands.set(key, { id: item.id, bands })
    else if (first.bands !== bands) {
      error(
        'regimen_items',
        item.id,
        `renal_bands: differ from ${first.id}, the same supportive dose`,
      )
    }
  }

  for (const item of rows.regimen_items) {
    // One document often writes several doses for one drug — a phase of the disease, a platelet
    // count, another indication. What must not repeat is the dose itself: the physician picks an
    // alternative by its value, and two equal values would be the same line twice.
    const doses = item.dose_options.map((option) => `${option.dose_value} ${option.dose_unit}`)
    if (new Set(doses).size !== doses.length) {
      error('regimen_items', item.id, 'dose_options: the same dose listed twice')
    }
    if (doses.includes(`${item.dose_value} ${item.dose_unit}`)) {
      error('regimen_items', item.id, "dose_options: an alternative repeats the item's own dose")
    }
    // An option that splits the day differently states its whole schedule, like a renal range.
    for (const option of item.dose_options) {
      const perDay = option.administrations_per_day
      if (perDay === undefined) {
        if (option.interval_min !== undefined || option.duration_min !== undefined) {
          error(
            'regimen_items',
            item.id,
            'dose_options: interval_min and duration_min need administrations_per_day',
          )
        }
      } else if (perDay > 1 && option.interval_min === undefined) {
        error('regimen_items', item.id, 'dose_options: several a day need an interval_min')
      } else if ((option.interval_min ?? 0) * (perDay - 1) >= 24 * 60) {
        error('regimen_items', item.id, 'dose_options: the administrations do not fit in a day')
      }
      if (option.same_renal_bands && item.renal_bands.length === 0) {
        error('regimen_items', item.id, 'dose_options: same_renal_bands without renal_bands')
      }
    }
    // Modifiers are ticked, not picked, so each needs an identity of its own. Their doses may
    // coincide — two circumstances can lead to the same milligrams — but the keys may not.
    // Ranges of creatinine clearance: from 0 up without a gap or an overlap, so that every
    // clearance below the highest one falls in exactly one; above it the item's dose stands.
    const bands = [...item.renal_bands].sort((a, b) => a.crcl_min - b.crcl_min)
    bands.forEach((band, index) => {
      if (band.crcl_min > band.crcl_max) {
        error('regimen_items', item.id, `renal_bands: ${band.crcl_min}-${band.crcl_max} is empty`)
      }
      const expected = index === 0 ? 0 : bands[index - 1]!.crcl_max + 1
      if (band.crcl_min !== expected) {
        error(
          'regimen_items',
          item.id,
          `renal_bands: ${band.crcl_min}-${band.crcl_max} should start at ${expected} mL/min`,
        )
      }
      const dosed = band.dose_value !== null && band.administrations_per_day !== null
      if (dosed === (band.withhold !== null)) {
        error(
          'regimen_items',
          item.id,
          `renal_bands: ${band.crcl_min}-${band.crcl_max} needs either a dose with administrations_per_day or a withhold`,
        )
      }
      if ((band.dose_min === null) !== (band.dose_max === null)) {
        error('regimen_items', item.id, 'renal_bands: dose_min and dose_max go together')
      }
      if (
        band.dose_min !== null &&
        band.dose_max !== null &&
        (band.dose_value === null ||
          band.dose_min >= band.dose_max ||
          (band.dose_value !== band.dose_min && band.dose_value !== band.dose_max))
      ) {
        error(
          'regimen_items',
          item.id,
          `renal_bands: ${band.crcl_min}-${band.crcl_max} dose_value must be one end of dose_min-dose_max`,
        )
      }
      if (band.every_other_day_full && band.administrations_per_day !== 1) {
        error(
          'regimen_items',
          item.id,
          'renal_bands: every_other_day_full only for a range once a day',
        )
      }
      if (band.first_dose_full && band.administrations_per_day !== 1) {
        error('regimen_items', item.id, 'renal_bands: first_dose_full only for a range once a day')
      }
      if ((band.administrations_per_day ?? 1) > 1 && band.interval_min === null) {
        error('regimen_items', item.id, 'renal_bands: several a day need an interval_min')
      }
      if (
        band.interval_min !== null &&
        band.interval_min * ((band.administrations_per_day ?? 1) - 1) >= 24 * 60
      ) {
        error('regimen_items', item.id, 'renal_bands: the administrations do not fit in a day')
      }
    })
    const modifierKeys = item.dose_modifiers.map((modifier) => modifier.key)
    if (new Set(modifierKeys).size !== modifierKeys.length) {
      error('regimen_items', item.id, 'dose_modifiers: two modifiers share a key')
    }
    // Two doses from one document are told apart by their note; without it the picker shows the
    // name of that document twice.
    const byName = new Map<string, number>()
    for (const option of item.dose_options) {
      byName.set(option.source.name, (byName.get(option.source.name) ?? 0) + 1)
    }
    for (const option of item.dose_options) {
      if ((byName.get(option.source.name) ?? 0) > 1 && option.notes === null) {
        error(
          'regimen_items',
          item.id,
          `dose_options: "${option.source.name}" gives several doses, each needs a note to tell them apart`,
        )
      }
    }
  }

  // A regimen is kept even when a drug cannot be obtained; the report says which ones.
  const drugById = new Map(rows.drugs.map((drug) => [drug.id, drug]))
  // An interaction names drugs of the catalog, never the drug itself: a misspelt id would
  // silently never show.
  for (const drug of rows.drugs) {
    for (const interaction of drug.interactions ?? []) {
      for (const other of interaction.with) {
        if (other === drug.id || !drugById.has(other)) {
          error('drugs', drug.id, `interactions: "${other}" is not another drug of the catalog`)
        }
      }
    }
  }
  const blockedByRegimen = new Map<string, string[]>()
  for (const item of rows.regimen_items) {
    if (drugById.get(item.drug_id)?.availability !== 'unavailable') continue
    blockedByRegimen.set(item.regimen_id, [
      ...(blockedByRegimen.get(item.regimen_id) ?? []),
      item.drug_id,
    ])
  }
  for (const [regimenId, drugIds] of blockedByRegimen) {
    warning('regimens', regimenId, `drugs not obtainable: ${[...new Set(drugIds)].join(', ')}`)
  }

  // The trial section is a shortlist of what can actually be given here: a study regimen with a
  // drug that cannot be obtained in Ukraine does not belong in it, however good the study.
  const nodeById = new Map(rows.treatment_nodes.map((node) => [node.id, node]))
  const inTrialSection = (nodeId: string): boolean => {
    // A broken tree can loop; the cycle is reported below, here it only must not hang.
    const seen = new Set<string>()
    for (let node = nodeById.get(nodeId); node && !seen.has(node.id);) {
      if (node.kind === 'trial') return true
      seen.add(node.id)
      node = nodeById.get(node.parent_id ?? '')
    }
    return false
  }
  for (const link of rows.treatment_node_regimens) {
    const blocked = blockedByRegimen.get(link.regimen_id)
    if (blocked && inTrialSection(link.node_id)) {
      error(
        'treatment_node_regimens',
        link.id,
        `trial section lists "${link.regimen_id}" with drugs not obtainable: ${[...new Set(blocked)].join(', ')}`,
      )
    }
  }

  // The disease pages are the only way into a regimen, so one that hangs off no node is
  // invisible: it exists, it validates, and no physician can reach it. The same the other way
  // round — an empty line in the tree reads as "nothing is used here", which is never true.
  const linkedRegimens = new Set(rows.treatment_node_regimens.map((link) => link.regimen_id))
  for (const regimen of rows.regimens) {
    if (!linkedRegimens.has(regimen.id)) {
      warning('regimens', regimen.id, 'reachable from no treatment node')
    }
  }
  const nodesWithRegimens = new Set(rows.treatment_node_regimens.map((link) => link.node_id))
  const parentNodes = new Set(
    rows.treatment_nodes.map((node) => node.parent_id).filter((id) => id !== null),
  )
  for (const node of rows.treatment_nodes) {
    // A `group` is a heading or a block of advice — monitoring targets, what every patient gets —
    // and carries its content in its description, so it owes no regimen. Every other kind names a
    // line or a stage of treatment, and an empty one reads as "nothing is used here".
    if (node.kind === 'group') continue
    // A pathway page can hold only steps (a transplant, a trial, observation): that is content too.
    if (!nodesWithRegimens.has(node.id) && !parentNodes.has(node.id) && node.steps.length === 0) {
      warning('treatment_nodes', node.id, 'has neither regimens nor child nodes')
    }
  }

  // A branch of NCCN pathways restates a guideline, and a guideline is only meaningful with its
  // version: without it nobody can tell whether the branch is current. The disease must cite the
  // guideline with the version the branch was written from.
  const diseaseById = new Map(rows.diseases.map((disease) => [disease.id, disease]))
  for (const node of rows.treatment_nodes) {
    if (node.kind !== 'pathway' || node.parent_id !== null) continue
    if (!node.id.slice(node.disease_id.length + 1).startsWith('nccn')) continue
    const cited = diseaseById
      .get(node.disease_id)
      ?.references_json.some((ref) => ref.kind === 'nccn' && ref.version)
    if (!cited) {
      error(
        'treatment_nodes',
        node.id,
        'an NCCN pathway branch needs an nccn reference with a version on its disease',
      )
    }
  }

  // A note that says a drug is not in the catalog is advice to go and prescribe it elsewhere.
  // Once the drug is added, that sentence quietly becomes a lie, and nothing else would catch it:
  // the note is prose, and prose validates. So: a sentence claiming something is missing must not
  // name a drug the catalog has.
  const ABSENT_CLAIM =
    /(у|в) довіднику[^.;]{0,40}(нема|відсутн)|(нема|відсутн)[^.;]{0,30}(у|в) довіднику|not in the catalog|is not in the catalog/i
  const drugNames = rows.drugs.flatMap((drug) =>
    Object.values(drug.name as Record<string, string>)
      .filter((name) => name.length >= 5)
      .map((name) => ({ id: drug.id, name: name.toLowerCase() })),
  )
  // Two things are said in the same breath and must not be mistaken for the claim: that the drug
  // is there but has no regimen yet, and that a form of it is missing — eye drops of a steroid the
  // catalog carries as an injection. Nor is a missing regimen of drugs the catalog has.
  const NOT_THE_CLAIM =
    /довіднику є|довідник\w* відділення є|in the catalog\w*,? but|крапл|drops|немає схем|has no [^.;]*regimen/i
  for (const { table, id, text } of localizedTexts(rows)) {
    for (const sentence of text.split(/(?<=[.;])\s+/)) {
      if (!ABSENT_CLAIM.test(sentence) || NOT_THE_CLAIM.test(sentence)) continue
      const lower = sentence.toLowerCase()
      for (const drug of drugNames) {
        if (lower.includes(drug.name)) {
          warning(table, id, `says ${drug.id} is not in the catalog, but it is`)
        }
      }
    }
  }

  // Article text lives outside this repository, so nothing else looks at it. These checks run
  // wherever it is loaded — a local run with --content, and the demo set in CI.
  const LONG_ENOUGH_TO_NEED_CONTENTS = 2000
  const articleLanguages = new Map<string, string[]>()
  for (const article of rows.disease_articles) {
    const key = `${article.disease_id}.${article.section}`
    articleLanguages.set(key, [...(articleLanguages.get(key) ?? []), article.language])

    const headings = articleHeadings(article.body)
    if (article.body.length >= LONG_ENOUGH_TO_NEED_CONTENTS && headings.length < 2) {
      warning(
        'disease_articles',
        article.id,
        'long article with fewer than two headings: no contents is built for it',
      )
    }
  }
  for (const article of rows.emergency_articles) {
    if (
      article.body.length >= LONG_ENOUGH_TO_NEED_CONTENTS &&
      articleHeadings(article.body).length < 2
    ) {
      warning(
        'emergency_articles',
        article.id,
        'long article with fewer than two headings: no contents is built for it',
      )
    }
  }
  const drugIds = new Set(rows.drugs.map((drug) => drug.id))
  const interactionIds = new Set<string>()
  for (const record of rows.drug_interactions) {
    if (interactionIds.has(record.id)) error('drug_interactions', record.id, 'duplicate id')
    interactionIds.add(record.id)
    for (const id of [...record.side_a, ...record.side_b]) {
      if (!drugIds.has(id)) error('drug_interactions', record.id, `unknown drug "${id}"`)
    }
  }
  for (const [key, languages] of articleLanguages) {
    if (languages.length === 1) {
      warning('disease_articles', key, `written in ${languages[0]} only`)
    }
  }

  for (const regimen of rows.regimens) {
    if (regimen.reference !== null && regimen.reference !== undefined) {
      if (regimen.sources.length === 0) {
        error('regimens', regimen.id, 'a described course must cite its source')
      }
      if (rows.regimen_items.some((item) => item.regimen_id === regimen.id)) {
        error('regimens', regimen.id, 'a described course carries no items')
      }
      for (const drug of regimen.reference.drugs) {
        if (drug.drug_id !== undefined && !drugById.has(drug.drug_id)) {
          error('regimens', regimen.id, `reference drug "${drug.drug_id}" is not in the catalog`)
        }
        // A card written before its drug was added names it as text only; the card then shows no
        // link and its gap still says the drug is missing.
        if (drug.drug_id === undefined) {
          const names = Object.values(drug.name as Record<string, string>).map((name) =>
            name.toLowerCase(),
          )
          for (const known of rows.drugs) {
            const knownNames = Object.values(known.name as Record<string, string>).map((name) =>
              name.toLowerCase(),
            )
            if (names.some((name) => knownNames.includes(name))) {
              warning('regimens', regimen.id, `names ${known.id} without linking it (drug_id)`)
            }
          }
        }
      }
    }
    const forms = regimen.print_forms?.forms ?? []
    for (const form of forms) {
      for (const itemId of form.itemIds) {
        const item = items.get(itemId)
        if (!item || item.regimen_id !== regimen.id) {
          error(
            'regimens',
            regimen.id,
            `print form "${form.id}" references unknown item "${itemId}"`,
          )
        }
      }
    }
    // A regimen that comes from a study has to name the study and say how good it is: it is
    // given off-label, and the physician decides on exactly these two things.
    if (regimen.evidence !== null && regimen.evidence !== undefined) {
      if (regimen.sources.length === 0) {
        error('regimens', regimen.id, 'a regimen from a study must cite its source')
      }
      if (regimen.evidence.appraisal.length === 0) {
        warning('regimens', regimen.id, 'no appraisal of the publication behind this regimen')
      }
      for (const entry of regimen.evidence.appraisal) {
        if (entry.sources.length === 0) {
          warning(
            'regimens',
            regimen.id,
            `appraisal of "${entry.publication}" does not say where its indicators were read`,
          )
        }
      }
      if (regimen.evidence.settings.length === 0) {
        warning('regimens', regimen.id, 'no clinical setting: a search by situation misses it')
      }
      // A refuted combination is a warning, not a course: the calculator must never offer it.
      if (regimen.evidence.verdict === 'avoid' && (regimen.reference ?? null) === null) {
        error('regimens', regimen.id, 'a regimen to avoid must be a reference card, not a course')
      }
    }
  }

  const naturalCodeKeys = new Set<string>()
  for (const code of rows.disease_codes) {
    if (!diseases.has(code.disease_id)) {
      missing('disease_codes', code.id, 'disease_id', 'diseases', code.disease_id)
    }
    if (!systems.has(code.system_id)) {
      missing('disease_codes', code.id, 'system_id', 'classification_systems', code.system_id)
    }
    const key = `${code.disease_id}|${code.system_id}|${code.code}`
    if (naturalCodeKeys.has(key)) error('disease_codes', code.id, 'duplicate code for disease')
    naturalCodeKeys.add(key)
  }

  for (const node of rows.treatment_nodes) {
    if (!diseases.has(node.disease_id)) {
      missing('treatment_nodes', node.id, 'disease_id', 'diseases', node.disease_id)
    }
    if (node.parent_id !== null) {
      const parent = nodes.get(node.parent_id)
      if (!parent) {
        missing('treatment_nodes', node.id, 'parent_id', 'treatment_nodes', node.parent_id)
      } else if (parent.disease_id !== node.disease_id) {
        error('treatment_nodes', node.id, 'parent belongs to another disease')
      }
    }
    if (hasCycle(node.id, nodes)) error('treatment_nodes', node.id, 'parent chain forms a cycle')
    for (const step of node.steps) {
      if (
        step.handbook_chapter !== undefined &&
        handbookChapters !== undefined &&
        !handbookChapters.has(step.handbook_chapter)
      ) {
        error(
          'treatment_nodes',
          node.id,
          `steps.handbook_chapter ${step.handbook_chapter} is not a chapter of the handbook`,
        )
      }
      if (
        step.handbook_chapter !== undefined &&
        (step.disease_id !== undefined || step.target_id !== null)
      ) {
        error(
          'treatment_nodes',
          node.id,
          'a step opens a handbook chapter and another page at once',
        )
      }
      if (step.disease_id === undefined) continue
      if (!diseases.has(step.disease_id)) {
        missing('treatment_nodes', node.id, 'steps.disease_id', 'diseases', step.disease_id)
      } else if (step.disease_id === node.disease_id) {
        error('treatment_nodes', node.id, 'a step leads to its own disease: use target instead')
      }
    }
  }

  const linkKeys = new Set<string>()
  for (const link of rows.treatment_node_regimens) {
    if (!nodes.has(link.node_id)) {
      missing('treatment_node_regimens', link.id, 'node_id', 'treatment_nodes', link.node_id)
    }
    if (!regimens.has(link.regimen_id)) {
      missing('treatment_node_regimens', link.id, 'regimen_id', 'regimens', link.regimen_id)
    }
    const key = `${link.node_id}|${link.regimen_id}`
    if (linkKeys.has(key)) error('treatment_node_regimens', link.id, 'regimen linked twice')
    linkKeys.add(key)
  }

  // The phases of one course: one title, one place each in the sequence, and cycle ranges that
  // do not overlap — the calculator picks the phase by the cycle, so two may not claim it.
  const courses = new Map<string, typeof rows.regimens>()
  for (const regimen of rows.regimens) {
    if (!regimen.course) continue
    courses.set(regimen.course.id, [...(courses.get(regimen.course.id) ?? []), regimen])
  }
  for (const [courseId, phases] of courses) {
    if (phases.length < 2) error('regimens', phases[0]!.id, `course "${courseId}" has one phase`)
    const titles = new Set(phases.map((phase) => JSON.stringify(phase.course!.title)))
    if (titles.size > 1) error('regimens', phases[0]!.id, `course "${courseId}" has two titles`)
    const orders = phases.map((phase) => phase.course!.order)
    if (new Set(orders).size !== orders.length) {
      error('regimens', phases[0]!.id, `course "${courseId}" repeats a phase order`)
    }
    const ranged = phases
      .filter((phase) => phase.course!.cycles !== null)
      .sort((a, b) => a.course!.cycles!.from - b.course!.cycles!.from)
    ranged.forEach((phase, index) => {
      const { from, to } = phase.course!.cycles!
      if (to !== null && to < from)
        error('regimens', phase.id, 'course cycles end before they start')
      const next = ranged[index + 1]
      if (next && (to === null || to >= next.course!.cycles!.from)) {
        error('regimens', phase.id, `course "${courseId}" cycles overlap ${next.id}`)
      }
    })
  }

  return issues
}

function countBy<T>(list: T[], key: (item: T) => string): Map<string, number> {
  const counts = new Map<string, number>()
  for (const item of list) counts.set(key(item), (counts.get(key(item)) ?? 0) + 1)
  return counts
}

function hasCycle(startId: string, nodes: Map<string, { parent_id: string | null }>): boolean {
  const visited = new Set<string>()
  let current: string | null = startId
  while (current !== null) {
    if (visited.has(current)) return true
    visited.add(current)
    current = nodes.get(current)?.parent_id ?? null
  }
  return false
}

/**
 * Every piece of prose the catalog carries, with the row it belongs to: notes, descriptions and
 * summaries, in every language they are written in. Used to check prose against the data it
 * describes, which nothing else does.
 */
function* localizedTexts(rows: SyncRows): Generator<{ table: string; id: string; text: string }> {
  const fields: [string, { id: string; [key: string]: unknown }[], string[]][] = [
    ['drugs', rows.drugs, ['notes']],
    ['regimens', rows.regimens, ['description']],
    ['regimen_items', rows.regimen_items, ['notes']],
    ['treatment_nodes', rows.treatment_nodes, ['description']],
    ['diseases', rows.diseases, ['summary']],
  ]
  for (const [table, list, keys] of fields) {
    for (const row of list) {
      for (const key of keys) {
        const value = row[key]
        if (value === null || typeof value !== 'object') continue
        for (const text of Object.values(value as Record<string, string>)) {
          if (typeof text === 'string' && text !== '') yield { table, id: row.id, text }
        }
      }
    }
  }
  // A reference card is all prose: what it says is missing is read as closely as a note.
  for (const regimen of rows.regimens) {
    const reference = regimen.reference
    if (reference === null || reference === undefined) continue
    const parts = [reference.summary, reference.gap, ...reference.key_info]
    for (const part of parts) {
      if (part === undefined) continue
      for (const text of Object.values(part as Record<string, string>)) {
        if (typeof text === 'string' && text !== '')
          yield { table: 'regimens', id: regimen.id, text }
      }
    }
  }
}
