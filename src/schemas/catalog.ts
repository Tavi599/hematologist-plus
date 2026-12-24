import { z } from 'zod'

import {
  amountUnitSchema,
  clinicalGroupSchema,
  rampSequenceRowSchema,
  rateRampSchema,
  scheduleBlockSchema,
  doseModifiersSchema,
  doseOptionsSchema,
  renalBandsSchema,
  doseUnitSchema,
  drugAvailabilitySchema,
  diseaseReferencesSchema,
  reviewedSchema,
  evidenceSchema,
  referenceSchema,
  idSchema,
  itemRoleSchema,
  localizedTextSchema,
  nonEmptyTextSchema,
  nonNegativeIntSchema,
  positiveNumberSchema,
  presentationFormSchema,
  reviewRulesSchema,
  routeSchema,
  sourcesSchema,
  solventSchema,
  sortOrderSchema,
  articleSectionSchema,
  emergencyArticleSectionSchema,
  treatmentNodeKindSchema,
  pathwayStepRowSchema,
  recommendationPreferenceSchema,
  evidenceCategorySchema,
  routeAlternativeSchema,
  drugCautionSchema,
  drugMonitoringSchema,
  drugPreparationSchema,
  drugInteractionSchema,
  CHECKER_LEVELS,
  INTERACTION_EVIDENCE,
  INTERACTION_SOURCES,
  regimenCourseSchema,
  unitEquivalenceSchema,
} from './common'
import { printFormsRowSchema } from './print-forms'

/**
 * Row schemas of the catalog tables, exactly as returned by Supabase.
 * Keys must match the columns in supabase/migrations (checked by catalog.test.ts).
 *
 * Deliberately NOT strict: the database is shared with app versions that are already
 * installed. A migration that adds a column must not make every older client reject
 * every row — unknown columns are dropped instead.
 */

export const hospitalRowSchema = z.object({
  id: idSchema,
  institution_name: nonEmptyTextSchema,
  department_name: nonEmptyTextSchema,
  head_of_department: z.string().nullable(),
  doctors: z.array(nonEmptyTextSchema),
  address: z.string().nullable(),
  is_default: z.boolean(),
  sort_order: sortOrderSchema,
  /** Defaulted so this build can read a database where the migration has not run yet. */
  registry_code: z.string().nullable().default(null),
})

export const drugRowSchema = z.object({
  id: idSchema,
  name: localizedTextSchema,
  trade_names: z.array(nonEmptyTextSchema),
  atc_code: z
    .string()
    .regex(/^[A-Z][0-9]{2}[A-Z]{2}[0-9]{2}$/, 'ATC code like L01XC02')
    .nullable(),
  review_rules: reviewRulesSchema.nullable(),
  notes: localizedTextSchema.nullable(),
  sort_order: sortOrderSchema,
  sources: sourcesSchema,
  /** Label and filter only: an unknown value shows the drug rather than hiding it. */
  availability: drugAvailabilitySchema.catch('registered'),
  /** Unit the pack strengths and caps of this drug are in. */
  amount_unit: amountUnitSchema,
  /** Dose units this drug is officially prescribed in; empty means unrestricted. */
  dose_units: z.array(doseUnitSchema),
  /** Maximum absolute dose per administration, in `amount_unit`. */
  max_single_dose_amount: positiveNumberSchema.nullable(),
  /** What the label says this drug's mass is worth in activity; null for all but a few drugs. */
  unit_equivalence: unitEquivalenceSchema.nullable().default(null),
  /** Routes the label allows at the same dose. Unreadable or absent means no switch at all,
   *  which is what the drug had before the column existed. */
  route_alternatives: z.array(routeAlternativeSchema).nullable().catch(null).default(null),
  cautions: z.array(drugCautionSchema).nullable().catch(null).default(null),
  /** Which weight a dose per kilogram is given on: the actual one, or the aminoglycoside rule. */
  dosing_weight: z.enum(['actual', 'aminoglycoside']).catch('actual').default('actual'),
  /** Rounding step of a dose of this drug, in `amount_unit` (vancomycin 250 mg). */
  dose_rounding_step: positiveNumberSchema.nullable().catch(null).default(null),
  /** What to watch while the drug is given; a reminder in the calculator, no dose change. */
  monitoring: z.array(drugMonitoringSchema).nullable().catch(null).default(null),
  /** What the label says of giving the drug with others in the catalog; shown, never applied. */
  interactions: z.array(drugInteractionSchema).nullable().catch(null).default(null),
  /** How the label says to reconstitute and dilute the drug for each route; shown, never applied. */
  preparation: z.array(drugPreparationSchema).nullable().catch(null).default(null),
})

export const drugPresentationRowSchema = z.object({
  id: idSchema,
  drug_id: idSchema,
  form: presentationFormSchema,
  volume_ml: positiveNumberSchema.nullable(),
  label: localizedTextSchema.nullable(),
  sort_order: sortOrderSchema,
  strength_amount: positiveNumberSchema,
  strength_unit: amountUnitSchema,
})

export const drugInfusionParamsRowSchema = z
  .object({
    id: idSchema,
    drug_id: idSchema,
    solvent: solventSchema,
    concentration_min_mg_ml: positiveNumberSchema.nullable(),
    concentration_max_mg_ml: positiveNumberSchema.nullable(),
    stock_concentration_mg_ml: positiveNumberSchema.nullable(),
    bag_volumes_ml: z.array(positiveNumberSchema),
    duration_min: nonNegativeIntSchema.nullable(),
    is_default: z.boolean(),
    notes: localizedTextSchema.nullable(),
    sort_order: sortOrderSchema,
    sources: sourcesSchema,
    rate_ramp: rateRampSchema.nullable(),
    /** Defaulted so this build can read a database where the migration has not run yet. */
    ramp_sequence: rampSequenceRowSchema.nullable().catch(null).default(null),
    /** Fastest pace, mg/min; a client older than the column reads null and keeps the duration. */
    max_rate_mg_min: positiveNumberSchema.nullable().catch(null).default(null),
    /** Recommended durations the calculator offers; empty when the label names one. */
    duration_options: z
      .array(z.object({ duration_min: positiveNumberSchema.int(), extended: z.boolean() }))
      .catch([])
      .default([]),
    /** Shortest infusion the label allows, min. */
    min_duration_min: positiveNumberSchema.int().nullable().catch(null).default(null),
  })
  .refine(
    (row) =>
      row.concentration_min_mg_ml === null ||
      row.concentration_max_mg_ml === null ||
      row.concentration_min_mg_ml <= row.concentration_max_mg_ml,
    { message: 'concentration_min_mg_ml must not exceed concentration_max_mg_ml' },
  )

/**
 * Rows are read with `z.object`, so a column this copy of the app does not know about is simply
 * ignored and a new column cannot break an installed copy. A new *value* of an existing enum used
 * to break one all the same: one unknown `treatment_nodes.kind` failed the whole catalog load and
 * left the app with nothing to show. So the enums below that only decide how something is labelled
 * fall back to a known value instead of failing.
 *
 * This is deliberately limited to labels. An unknown dose unit, amount unit, route, solvent or
 * schedule block must still fail the load: those drive arithmetic and the printed sheets, and
 * guessing at them could put a wrong number in front of a physician. Failing loudly leaves the
 * previous cached catalog in use and offers the reinstall button; guessing would not.
 */
export const regimenRowSchema = z.object({
  id: idSchema,
  short_name: nonEmptyTextSchema,
  name: localizedTextSchema,
  description: localizedTextSchema.nullable(),
  cycle_length_days: positiveNumberSchema.int().nullable(),
  default_cycles: positiveNumberSchema.int().nullable(),
  print_forms: printFormsRowSchema,
  sort_order: sortOrderSchema,
  sources: sourcesSchema,
  /** The study behind a trial regimen; defaulted so a client reads a database without the
   *  column, and null for every regimen that comes from a protocol or a label. */
  evidence: evidenceSchema.nullable().default(null),
  /** A course described but not calculated; defaulted for the same reason as `evidence`. */
  reference: referenceSchema.nullable().default(null),
  /** The phase of a course this regimen is; a client older than the column reads null. */
  course: regimenCourseSchema.nullable().catch(null).default(null),
})

export const regimenItemRowSchema = z.object({
  id: idSchema,
  regimen_id: idSchema,
  drug_id: idSchema,
  role: itemRoleSchema,
  route: routeSchema,
  /** Dose per administration. */
  dose_value: positiveNumberSchema,
  dose_unit: doseUnitSchema,
  days: z.array(nonNegativeIntSchema).min(1),
  administrations_per_day: positiveNumberSchema.int(),
  infusion_params_id: idSchema.nullable(),
  duration_min: nonNegativeIntSchema.nullable(),
  fallback_solvent: solventSchema.nullable(),
  fallback_volume_ml: positiveNumberSchema.nullable(),
  gap_before_min: nonNegativeIntSchema.nullable(),
  notes: localizedTextSchema.nullable(),
  sort_order: sortOrderSchema,
  dose_options: doseOptionsSchema,
  /** Maximum absolute dose per administration, in the dose's amount unit. */
  cap_amount: positiveNumberSchema.nullable(),
  /** Which sheet the row belongs to and how its time is set. */
  block: scheduleBlockSchema,
  /** Minutes between administrations within a day (q8h = 480). */
  interval_min: positiveNumberSchema.int().nullable(),
  /** day_support: minutes from the start of the day's first chained drug; negative is before it. */
  anchor_offset_min: z.number().int().nullable(),
  /** Circumstances that change this dose, switched on per patient; defaulted for a database
   *  where the migration has not run yet. */
  dose_modifiers: doseModifiersSchema.default([]),
  /** The label's dose and interval by creatinine clearance; defaulted for an older database. */
  renal_bands: renalBandsSchema.default([]),
})

export const classificationSystemRowSchema = z.object({
  id: idSchema,
  name: localizedTextSchema,
  version: z.string().nullable(),
  url: z.url().nullable(),
  sort_order: sortOrderSchema,
})

export const diseaseRowSchema = z.object({
  id: idSchema,
  name: localizedTextSchema,
  summary: localizedTextSchema.nullable(),
  sort_order: sortOrderSchema,
  /** Defaulted so a client that already knows the column can still read a database without it. */
  references_json: diseaseReferencesSchema.default([]),
  /**
   * Clinical group the list of diseases is grouped by. It decides a heading and nothing else,
   * so a group this copy of the app does not know yet falls back to null — the disease is shown
   * under "Other" instead of failing the whole catalog load.
   */
  clinical_group: clinicalGroupSchema.nullable().catch(null).default(null),
  /** Dates on the buttons of the materials; they label and decide nothing, so a kind this copy
   *  does not know yet leaves the buttons undated instead of failing the catalog load. */
  reviewed_json: reviewedSchema.default({}).catch({}),
})

/**
 * Article text of a disease. Read only with a signed-in session (see the RLS policy), so it is
 * never part of the public catalog and never persisted next to it.
 */
export const diseaseArticleRowSchema = z.object({
  id: idSchema,
  disease_id: idSchema,
  language: z.enum(['uk', 'en']),
  body: nonEmptyTextSchema,
  sort_order: sortOrderSchema,
  /** Which source this text was written from; defaulted for a database without the column,
   *  and for a source this copy does not know the article is still shown. */
  section: articleSectionSchema.default('own').catch('own'),
})

/**
 * Closed text of an emergency: official documents quoted in full and what the department wrote
 * from the others. The emergency itself is static content of the app, so `emergency_id` is the
 * name of its file and not a foreign key. Read only with a session, like the disease articles.
 */
export const emergencyArticleRowSchema = z.object({
  id: idSchema,
  emergency_id: idSchema,
  language: z.enum(['uk', 'en']),
  body: nonEmptyTextSchema,
  sort_order: sortOrderSchema,
  /** A source this copy does not know yet is still shown, under a general name. */
  section: emergencyArticleSectionSchema.catch('other'),
})

/**
 * One record of the interaction checker: any drug of one side given with any drug of the other.
 * Closed while the checker is being polished — RLS lets only the named readers see it. The level
 * is strict: a level this copy does not know must not be shown as a milder one.
 */
export const drugInteractionRowSchema = z.object({
  id: idSchema,
  source: z.enum(INTERACTION_SOURCES),
  side_a: z.array(idSchema).min(1),
  side_b: z.array(idSchema).min(1),
  level: z.enum(CHECKER_LEVELS),
  effect: localizedTextSchema,
  mechanism: localizedTextSchema.nullable(),
  action: localizedTextSchema.nullable(),
  original: z
    .object({
      effect: z.string().optional(),
      mechanism: z.string().optional(),
      action: z.string().optional(),
    })
    .nullable(),
  evidence: z.enum(INTERACTION_EVIDENCE).nullable().catch(null),
  /** Whether a physician has compared the Ukrainian text with the source. */
  text_checked: z.boolean(),
  sources: sourcesSchema.min(1),
})
export type DrugInteractionRow = z.infer<typeof drugInteractionRowSchema>

/**
 * Tables the app itself writes to: the proposals a colleague sends, the list of who may review
 * them and the library of finished sheets. They are never synced from data/ and never cached
 * offline.
 */
export const APP_TABLES = ['admins', 'proposals', 'sheet_examples', 'interaction_readers'] as const
export type AppTable = (typeof APP_TABLES)[number]

/** Tables that require a session; they are not part of the catalog and are not cached offline. */
export const PRIVATE_TABLES = [
  'disease_articles',
  'emergency_articles',
  'drug_interactions',
] as const
export type PrivateTable = (typeof PRIVATE_TABLES)[number]
export type DiseaseArticle = z.infer<typeof diseaseArticleRowSchema>
export type EmergencyArticle = z.infer<typeof emergencyArticleRowSchema>

export const diseaseCodeRowSchema = z.object({
  id: idSchema,
  disease_id: idSchema,
  system_id: idSchema,
  code: nonEmptyTextSchema,
  is_primary: z.boolean(),
  sort_order: sortOrderSchema,
})

export const treatmentNodeRowSchema = z.object({
  id: idSchema,
  disease_id: idSchema,
  parent_id: idSchema.nullable(),
  /** Badge only: a kind added after this copy was installed reads as a plain group. */
  kind: treatmentNodeKindSchema.catch('group'),
  title: localizedTextSchema,
  description: localizedTextSchema.nullable(),
  sort_order: sortOrderSchema,
  /**
   * Pathway steps that are not regimens. Defaults to none: the code is deployed before the
   * migration that adds the column, and a malformed list only loses labels, never a dose.
   */
  steps: z.array(pathwayStepRowSchema).default([]).catch([]),
})

export const treatmentNodeRegimenRowSchema = z.object({
  id: idSchema,
  node_id: idSchema,
  regimen_id: idSchema,
  notes: localizedTextSchema.nullable(),
  sort_order: sortOrderSchema,
  /** Guideline rank here; a badge only, so an unknown value reads as unranked. */
  preference: recommendationPreferenceSchema.nullable().default(null).catch(null),
  category: evidenceCategorySchema.nullable().default(null).catch(null),
})

/** Tables in dependency order: parents before children (upsert order; delete in reverse). */
export const CATALOG_TABLES = [
  'classification_systems',
  'hospitals',
  'drugs',
  'drug_presentations',
  'drug_infusion_params',
  'regimens',
  'regimen_items',
  'diseases',
  'disease_codes',
  'treatment_nodes',
  'treatment_node_regimens',
] as const

export type CatalogTable = (typeof CATALOG_TABLES)[number]

export const catalogRowSchemas = {
  classification_systems: classificationSystemRowSchema,
  hospitals: hospitalRowSchema,
  drugs: drugRowSchema,
  drug_presentations: drugPresentationRowSchema,
  drug_infusion_params: drugInfusionParamsRowSchema,
  regimens: regimenRowSchema,
  regimen_items: regimenItemRowSchema,
  diseases: diseaseRowSchema,
  disease_codes: diseaseCodeRowSchema,
  treatment_nodes: treatmentNodeRowSchema,
  treatment_node_regimens: treatmentNodeRegimenRowSchema,
} as const satisfies Record<CatalogTable, z.ZodObject>

/** Catalog plus the tables that need a session; what the content pipeline writes. */
export const SYNC_TABLES = [...CATALOG_TABLES, ...PRIVATE_TABLES] as const
export type SyncTable = (typeof SYNC_TABLES)[number]

export const syncRowSchemas = {
  ...catalogRowSchemas,
  disease_articles: diseaseArticleRowSchema,
  emergency_articles: emergencyArticleRowSchema,
  drug_interactions: drugInteractionRowSchema,
} as const satisfies Record<SyncTable, z.ZodObject>

export type CatalogRow<T extends CatalogTable> = z.infer<(typeof catalogRowSchemas)[T]>
export type SyncRow<T extends SyncTable> = z.infer<(typeof syncRowSchemas)[T]>

/** Every table the pipeline fills: the public catalog and the private article text. */
export type SyncRows = { [T in SyncTable]: SyncRow<T>[] }

/** The whole reference catalog: every table as an array of rows. */
export type CatalogRows = { [T in CatalogTable]: CatalogRow<T>[] }

export type Hospital = CatalogRow<'hospitals'>
export type Drug = CatalogRow<'drugs'>
export type DrugPresentation = CatalogRow<'drug_presentations'>
export type DrugInfusionParams = CatalogRow<'drug_infusion_params'>
export type Regimen = CatalogRow<'regimens'>
export type RegimenItem = CatalogRow<'regimen_items'>
export type ClassificationSystem = CatalogRow<'classification_systems'>
export type Disease = CatalogRow<'diseases'>
export type DiseaseCode = CatalogRow<'disease_codes'>
export type TreatmentNode = CatalogRow<'treatment_nodes'>
export type TreatmentNodeRegimen = CatalogRow<'treatment_node_regimens'>

/**
 * Bump when the catalog shape changes incompatibly: invalidates offline caches.
 * Keep in step with new migrations that change columns.
 */
export const CATALOG_SCHEMA_VERSION = '11'

export function emptySyncRows(): SyncRows {
  return { ...emptyCatalog(), disease_articles: [], emergency_articles: [], drug_interactions: [] }
}

export function emptyCatalog(): CatalogRows {
  return Object.fromEntries(CATALOG_TABLES.map((table) => [table, []])) as unknown as CatalogRows
}
