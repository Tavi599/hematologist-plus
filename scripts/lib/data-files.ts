import type { DrugInteractionRow } from '../../src/schemas/catalog'
import { z } from 'zod'

import {
  amountUnitSchema,
  type ArticleSection,
  type EmergencyArticleSection,
  clinicalGroupSchema,
  rampSequenceSchema,
  rateRampSchema,
  scheduleBlockSchema,
  diseaseReferencesSchema,
  reviewedSchema,
  doseModifiersSchema,
  doseOptionsSchema,
  renalBandsSchema,
  doseUnitSchema,
  drugAvailabilitySchema,
  evidenceSchema,
  idSchema,
  itemRoleSchema,
  keySchema,
  localizedTextSchema,
  nonEmptyTextSchema,
  nonNegativeIntSchema,
  positiveNumberSchema,
  presentationFormSchema,
  referenceSchema,
  reviewRulesSchema,
  routeSchema,
  solventSchema,
  sortOrderSchema,
  sourcesSchema,
  treatmentNodeKindSchema,
  pathwayStepKindSchema,
  pathwayColumnSchema,
  recommendationPreferenceSchema,
  evidenceCategorySchema,
  routeAlternativeSchema,
  drugCautionSchema,
  drugMonitoringSchema,
  drugPreparationSchema,
  drugInteractionSchema,
  regimenCourseSchema,
  unitEquivalenceSchema,
} from '../../src/schemas/common'
import { EMPTY_PRINT_FORMS, printFormsFileSchema } from '../../src/schemas/print-forms'

/**
 * Authoring format of data/ (see docs/data-format.md).
 * Children use local `key`s; flatten.ts turns them into full ids and table rows.
 * Optional fields get explicit defaults so every row is complete.
 */

const optionalText = z.string().nullable().default(null)
const optionalLocalized = localizedTextSchema.nullable().default(null)
const optionalPositive = positiveNumberSchema.nullable().default(null)
const optionalNonNegativeInt = nonNegativeIntSchema.nullable().default(null)
const optionalPositiveInt = positiveNumberSchema.int().nullable().default(null)
const sortOrder = sortOrderSchema.default(0)

export const hospitalsFileSchema = z.array(
  z.strictObject({
    $comment: z.string().optional(),
    id: idSchema,
    institution_name: nonEmptyTextSchema,
    department_name: nonEmptyTextSchema,
    head_of_department: optionalText,
    doctors: z.array(nonEmptyTextSchema).default([]),
    address: optionalText,
    is_default: z.boolean().default(false),
    sort_order: sortOrder,
    /** Код за ЄДРПОУ, printed in the header of the blanks. */
    registry_code: optionalText,
  }),
)

export const classificationSystemsFileSchema = z.array(
  z.strictObject({
    id: idSchema,
    name: localizedTextSchema,
    version: optionalText,
    url: z.url().nullable().default(null),
    sort_order: sortOrder,
  }),
)

export const drugFileSchema = z.strictObject({
  $comment: z.string().optional(),
  id: idSchema,
  name: localizedTextSchema,
  trade_names: z.array(nonEmptyTextSchema).default([]),
  atc_code: z
    .string()
    .regex(/^[A-Z][0-9]{2}[A-Z]{2}[0-9]{2}$/, 'ATC code like L01XC02')
    .nullable()
    .default(null),
  /** Unit this drug is measured in: its pack strengths, caps and doses. */
  amount_unit: amountUnitSchema.default('mg'),
  /** Dose units the drug is officially prescribed in; empty means every unit of its kind. */
  dose_units: z.array(doseUnitSchema).default([]),
  max_single_dose_amount: optionalPositive,
  /** Only for a drug sold and prescribed both by mass and by activity, e.g. filgrastim. */
  unit_equivalence: unitEquivalenceSchema.nullable().default(null),
  /** Routes the label allows at the same dose; see routeAlternativeSchema. */
  route_alternatives: z.array(routeAlternativeSchema).nullable().default(null),
  /** What the label says for kidney or liver impairment, heart disease, neuropathy. */
  cautions: z.array(drugCautionSchema).nullable().default(null),
  /** What to watch while the drug is given: levels, kidneys, blood count, hearing. */
  monitoring: z.array(drugMonitoringSchema).nullable().default(null),
  /** How the label says to reconstitute and dilute the drug for each route. */
  preparation: z.array(drugPreparationSchema).nullable().default(null),
  /** What the label says of giving the drug with others in the catalog. */
  interactions: z.array(drugInteractionSchema).nullable().default(null),
  review_rules: reviewRulesSchema.nullable().default(null),
  /** Weight a dose per kilogram goes on: actual, or ideal/adjusted for an aminoglycoside. */
  dosing_weight: z.enum(['actual', 'aminoglycoside']).default('actual'),
  /** Rounding step of a dose, in amount_unit (vancomycin 250 mg). */
  dose_rounding_step: optionalPositive,
  notes: optionalLocalized,
  sort_order: sortOrder,
  sources: sourcesSchema.default([]),
  availability: drugAvailabilitySchema.default('registered'),
  presentations: z
    .array(
      z.strictObject({
        key: keySchema,
        form: presentationFormSchema,
        strength_amount: positiveNumberSchema,
        /** Defaults to the drug's amount_unit; set it only for a pack labelled differently. */
        strength_unit: amountUnitSchema.optional(),
        volume_ml: optionalPositive,
        label: optionalLocalized,
      }),
    )
    .default([]),
  infusion_params: z
    .array(
      z.strictObject({
        key: keySchema,
        solvent: solventSchema,
        concentration_min_mg_ml: optionalPositive,
        concentration_max_mg_ml: optionalPositive,
        stock_concentration_mg_ml: optionalPositive,
        /** Fastest pace, mg/min (vancomycin 10): a larger dose runs longer than duration_min. */
        max_rate_mg_min: optionalPositive,
        /** Recommended durations offered in the calculator; extended = prolonged infusion. */
        duration_options: z
          .array(
            z.strictObject({
              duration_min: positiveNumberSchema.int(),
              extended: z.boolean().default(false),
            }),
          )
          .default([]),
        /** Shortest infusion the label allows, min. */
        min_duration_min: optionalPositiveInt,
        /** Rate raised in steps (mL/h) instead of one speed; see rateRampSchema. */
        rate_ramp: rateRampSchema.nullable().default(null),
        /** Second-infusion steps, first-dose bag, split first dose; see rampSequenceSchema. */
        ramp_sequence: rampSequenceSchema.nullable().default(null),
        bag_volumes_ml: z.array(positiveNumberSchema).default([]),
        duration_min: optionalNonNegativeInt,
        is_default: z.boolean().default(false),
        notes: optionalLocalized,
        sources: sourcesSchema.default([]),
      }),
    )
    .default([]),
})

export const regimenFileSchema = z
  .strictObject({
    $comment: z.string().optional(),
    id: idSchema,
    short_name: nonEmptyTextSchema,
    name: localizedTextSchema,
    description: optionalLocalized,
    cycle_length_days: positiveNumberSchema.int().nullable().default(null),
    default_cycles: positiveNumberSchema.int().nullable().default(null),
    sort_order: sortOrder,
    sources: sourcesSchema.default([]),
    /** The study behind a regimen that comes from one; null for a protocol or a label. */
    evidence: evidenceSchema.nullable().default(null),
    /** A course that is described but not calculated; it then has no items. */
    reference: referenceSchema.nullable().default(null),
    /** The phase of a multi-phase course this record is; null for a course in one record. */
    course: regimenCourseSchema.nullable().default(null),
    /** Administration order = array order. */
    items: z
      .array(
        z.strictObject({
          key: keySchema,
          drug_id: idSchema,
          role: itemRoleSchema.default('main'),
          route: routeSchema,
          dose_value: positiveNumberSchema,
          dose_unit: doseUnitSchema,
          cap_amount: optionalPositive,
          /** Sheet and timing; derived from role and route when omitted (see flatten.ts). */
          block: scheduleBlockSchema.optional(),
          /** Minutes between the repeats within a day (q8h = 480). */
          interval_min: optionalPositiveInt,
          /** day_support: minutes from the day's first chained drug; negative is before it. */
          anchor_offset_min: z.number().int().nullable().default(null),
          days: z.array(nonNegativeIntSchema).min(1),
          administrations_per_day: positiveNumberSchema.int().default(1),
          /** Key of one of the drug's infusion_params; the drug default is used when omitted. */
          infusion_params_key: keySchema.nullable().default(null),
          duration_min: optionalNonNegativeInt,
          fallback_solvent: solventSchema.nullable().default(null),
          fallback_volume_ml: optionalPositive,
          gap_before_min: optionalNonNegativeInt,
          notes: optionalLocalized,
          /** Same dose as written by other protocols; the physician picks one in the calculator. */
          dose_options: doseOptionsSchema.default([]),
          /** Circumstances that change the dose, ticked by the physician in the calculator. */
          dose_modifiers: doseModifiersSchema.default([]),
          /** The label's dose and interval by creatinine clearance, for the item's own dose. */
          renal_bands: renalBandsSchema.default([]),
        }),
      )
      .default([]),
    print_forms: printFormsFileSchema.default(EMPTY_PRINT_FORMS),
  })
  .superRefine((regimen, context) => {
    // A calculated course has items; a described one has none, and says why on its card.
    if (regimen.reference === null && regimen.items.length === 0) {
      context.addIssue({
        code: 'custom',
        path: ['items'],
        message: 'a regimen needs at least one item',
      })
    }
    if (regimen.reference !== null && regimen.items.length > 0) {
      context.addIssue({
        code: 'custom',
        path: ['items'],
        message: 'a reference-only regimen carries no items',
      })
    }
  })

type Localized = z.infer<typeof localizedTextSchema>
type Preference = z.infer<typeof recommendationPreferenceSchema>
type Category = z.infer<typeof evidenceCategorySchema>

/** A pathway step as authored: `target` is the key of a node in the same disease. */
const pathwayStepFileSchema = z.strictObject({
  kind: pathwayStepKindSchema,
  column: pathwayColumnSchema,
  label: localizedTextSchema,
  target: keySchema.nullable().default(null),
  /** Id of another disease whose pathway the step opens. */
  disease: idSchema.nullable().default(null),
  /** Number of the EBMT handbook chapter the step opens. */
  handbook: z.number().int().positive().nullable().default(null),
  preference: recommendationPreferenceSchema.nullable().default(null),
  category: evidenceCategorySchema.nullable().default(null),
  notes: optionalLocalized,
})
export type PathwayStepFile = z.infer<typeof pathwayStepFileSchema>

interface TreatmentNodeFile {
  key: string
  kind: z.infer<typeof treatmentNodeKindSchema>
  title: Localized
  description: Localized | null
  regimens: {
    regimen_id: string
    notes: Localized | null
    preference: Preference | null
    category: Category | null
  }[]
  steps: PathwayStepFile[]
  children: TreatmentNodeFile[]
}

const treatmentNodeFileSchema: z.ZodType<TreatmentNodeFile, unknown> = z.lazy(() =>
  z
    .strictObject({
      key: keySchema,
      kind: treatmentNodeKindSchema,
      title: localizedTextSchema,
      description: optionalLocalized,
      regimens: z
        .array(
          z.strictObject({
            regimen_id: idSchema,
            notes: optionalLocalized,
            preference: recommendationPreferenceSchema.nullable().default(null),
            category: evidenceCategorySchema.nullable().default(null),
          }),
        )
        .default([]),
      steps: z.array(pathwayStepFileSchema).default([]),
      children: z.array(treatmentNodeFileSchema).default([]),
    })
    .superRefine((node, context) => {
      // A situation filters its line's own list, so it can only name regimens the line has.
      const own = new Set(node.regimens.map((link) => link.regimen_id))
      node.children.forEach((child, index) => {
        if (child.kind !== 'situation') return
        if (node.kind === 'situation' || child.children.length > 0) {
          context.addIssue({
            code: 'custom',
            path: ['children', index],
            message: 'a situation is a leaf under a line',
          })
        }
        child.regimens.forEach((link, linkIndex) => {
          if (!own.has(link.regimen_id)) {
            context.addIssue({
              code: 'custom',
              path: ['children', index, 'regimens', linkIndex],
              message: `${link.regimen_id} is not in the line the situation filters`,
            })
          }
        })
      })
    }),
)

export const diseaseFileSchema = z.strictObject({
  $comment: z.string().optional(),
  id: idSchema,
  name: localizedTextSchema,
  summary: optionalLocalized,
  sort_order: sortOrder,
  codes: z
    .array(
      z.strictObject({
        system_id: idSchema,
        code: nonEmptyTextSchema,
        is_primary: z.boolean().default(false),
      }),
    )
    .default([]),
  /** Guideline pages the physician opens next; the app only links out, never copies them. */
  references: diseaseReferencesSchema.default([]),
  /** The day each material was last checked in full against its source. */
  reviewed: reviewedSchema.default({}),
  /** Clinical group the list of diseases is grouped by; absent means shown under "Other". */
  clinical_group: clinicalGroupSchema.nullable().default(null),
  treatment: z
    .array(treatmentNodeFileSchema)
    .default([])
    .refine((nodes) => nodes.every((node) => node.kind !== 'situation'), {
      message: 'a situation needs a line above it',
    })
    .superRefine((roots, context) => {
      // A pathway is a page of its own: only a top-level node can be one, and its arrows must
      // land on a node of the same disease, or the reader clicks into nothing.
      const keys = new Set<string>()
      const walk = (nodes: TreatmentNodeFile[], visit: (node: TreatmentNodeFile) => void) =>
        nodes.forEach((node) => {
          visit(node)
          walk(node.children, visit)
        })
      walk(roots, (node) => keys.add(node.key))
      roots.forEach((root, index) =>
        walk(root.children, (node) => {
          if (node.kind === 'pathway') {
            context.addIssue({
              code: 'custom',
              path: [index],
              message: `pathway ${node.key} must be a top-level node`,
            })
          }
        }),
      )
      walk(roots, (node) =>
        node.steps.forEach((step) => {
          if (step.target !== null && !keys.has(step.target)) {
            context.addIssue({
              code: 'custom',
              message: `step "${step.label.uk ?? step.label.en}" of ${node.key} leads to unknown node ${step.target}`,
            })
          }
        }),
      )
    }),
})

export type HospitalsFile = z.infer<typeof hospitalsFileSchema>
export type ClassificationSystemsFile = z.infer<typeof classificationSystemsFileSchema>
export type DrugFile = z.infer<typeof drugFileSchema>
export type RegimenFile = z.infer<typeof regimenFileSchema>
export type DiseaseFile = z.infer<typeof diseaseFileSchema> & {
  /**
   * Markdown next to disease.json, by source: `own` from article.<lang>.md, the rest from
   * article.<source>.<lang>.md. Department-only text, so it is read from the private content
   * directory, never from this repository.
   */
  article: Partial<Record<ArticleSection, z.infer<typeof localizedTextSchema>>> | null
}
export type { TreatmentNodeFile }

/** Everything read from a data directory, before flattening into table rows. */
export interface DataSet {
  hospitals: HospitalsFile
  classificationSystems: ClassificationSystemsFile
  drugs: DrugFile[]
  regimens: RegimenFile[]
  diseases: DiseaseFile[]
  emergencyArticles: EmergencyArticleFile[]
  /** Records of the interaction checker, from `interactions/*.json` of the private checkout. */
  interactions: DrugInteractionRow[]
}

/** One closed text of an emergency, from `emergencies/<id>/article.<source>.<lang>.md`. */
export interface EmergencyArticleFile {
  emergencyId: string
  section: EmergencyArticleSection
  language: 'uk' | 'en'
  body: string
}
