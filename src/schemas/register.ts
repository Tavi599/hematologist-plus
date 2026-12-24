import { z } from 'zod'

import { idSchema, nonEmptyTextSchema, positiveNumberSchema } from './common'

/**
 * The State Register of Medicines as the app carries it: static files under `public/register/`,
 * written by `scripts/import-sources/register.ts`. A reference of names, forms and labels — it
 * holds no dose and no dilution, and it is not part of the clinical catalog in the database.
 */

/** Every label link in the open data starts with this; the files keep only what follows. */
export const REGISTER_LABEL_URL = 'http://www.drlz.com.ua/ibp/lz_www.nsf/id/'

export const registerPackSchema = z.object({
  form: z.enum(['tablet', 'capsule', 'vial', 'ampoule', 'syringe']),
  /** Milligrams in one tablet, ampoule or vial. */
  amount: positiveNumberSchema,
  /** Millilitres; absent for a powder and for tablets. */
  volume: positiveNumberSchema.optional(),
})
export type RegisterPack = z.infer<typeof registerPackSchema>

export const registerDrugSchema = z.object({
  /** `reg.<name>`: never the id of a catalog card, so a rule about a card cannot meet it. */
  id: idSchema,
  uk: nonEmptyTextSchema.optional(),
  /** English INN; absent for a combination the register gives no INN for. */
  en: nonEmptyTextSchema.optional(),
  atc: z.string().optional(),
  /** The catalog card of the same substance: it has the doses, this has the brands. */
  card: idSchema.optional(),
  /** In the National List of Essential Medicines. */
  national: z.boolean().optional(),
  homeopathic: z.boolean().optional(),
  brands: z.array(nonEmptyTextSchema),
  packs: z.array(registerPackSchema),
  /** Name of the file with its products. */
  file: z.string().regex(/^[a-z0-9]+$/),
})
export type RegisterDrug = z.infer<typeof registerDrugSchema>

export const registerIndexSchema = z.object({
  updated: z.iso.date(),
  products: z.number().int(),
  drugs: z.array(registerDrugSchema),
})
export type RegisterIndex = z.infer<typeof registerIndexSchema>

export const registerProductSchema = z.object({
  trade: z.string(),
  form: z.string(),
  contents: z.string().optional(),
  maker: z.string(),
  country: z.string().optional(),
  number: z.string(),
  until: z.string().optional(),
  dispensing: z.string().optional(),
  label: z.string().optional(),
})
export type RegisterProduct = z.infer<typeof registerProductSchema>

export const registerDetailsSchema = z.record(
  z.string(),
  z.object({
    /** Forms and strengths the National List names. */
    national: z.array(z.string()).optional(),
    products: z.array(registerProductSchema),
  }),
)
export type RegisterDetails = z.infer<typeof registerDetailsSchema>

/**
 * What the label of one product says about dosing, retold briefly by hand
 * (`public/register-notes.json`). Text to read, never a number to calculate with.
 */
export const registerNoteSchema = z.object({
  id: idSchema,
  adult: z.array(nonEmptyTextSchema).min(1),
  /** Diluent, volume and rate. */
  giving: nonEmptyTextSchema.optional(),
  /** Impaired kidneys or liver. */
  organ: nonEmptyTextSchema.optional(),
  warning: nonEmptyTextSchema.optional(),
  /** The product whose label was read; another brand may say otherwise. */
  source: z.object({
    trade: nonEmptyTextSchema,
    number: nonEmptyTextSchema,
    label: nonEmptyTextSchema,
    checked: z.iso.date(),
  }),
})
export type RegisterNote = z.infer<typeof registerNoteSchema>

export const registerNotesSchema = z.object({ notes: z.array(registerNoteSchema) })
