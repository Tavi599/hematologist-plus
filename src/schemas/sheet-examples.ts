import { z } from 'zod'

import { nonEmptyTextSchema } from './common'

/**
 * One order line read out of an uploaded sheet: what is given, how, and where it is marked —
 * the hours of an hourly day sheet, or the course days of the inpatient list.
 */
export const parsedOrderSchema = z.object({
  what: z.string(),
  how: z.string(),
  /** Hours (0–23) marked with «+» on an hourly sheet. */
  hours: z.array(z.number().int().min(0).max(23)),
  /** Course days the line is given on, counted from the first date of the workbook. */
  days: z.array(z.number().int().min(1)),
})

/** A tab of the uploaded workbook, as the library understood it. */
export const parsedSheetSchema = z.object({
  name: z.string(),
  /** The hourly day sheet, the inpatient list of form №003-4/о, or a tab of some other kind. */
  kind: z.enum(['infusion', 'ward', 'other']),
  /** The date the tab is for (ISO), when it carries one. */
  date: z.string().nullable(),
  orders: z.array(parsedOrderSchema),
})

export const parsedExampleSchema = z.object({
  version: z.literal(1),
  /** The first date of the course the workbook covers (ISO), when one could be read. */
  startDate: z.string().nullable(),
  sheets: z.array(parsedSheetSchema),
})

export type ParsedOrder = z.infer<typeof parsedOrderSchema>
export type ParsedSheet = z.infer<typeof parsedSheetSchema>
export type ParsedExample = z.infer<typeof parsedExampleSchema>

/**
 * A row of `public.sheet_examples`: shared with every colleague who is signed in. The author is
 * filled from the session and checked by the insert policy; see the migration.
 */
export const sheetExampleRowSchema = z.object({
  id: z.uuid(),
  created_at: z.string(),
  author_id: z.uuid(),
  author_email: nonEmptyTextSchema,
  course_name: nonEmptyTextSchema,
  patient_name: z.string().nullable(),
  note: z.string().nullable(),
  file_name: nonEmptyTextSchema,
  file_path: nonEmptyTextSchema,
  file_size: z.number().int().positive(),
  source_url: z.string().nullable(),
  // A row a later version cannot read is still listed and downloadable, just not previewed.
  parsed: parsedExampleSchema.nullable().catch(null),
  /** The example this row is a version of: the id of its first version. */
  example_id: z.uuid(),
  /** 1 for the first upload, then one more with every update; earlier versions are kept. */
  version: z.number().int().positive(),
})

export type SheetExample = z.infer<typeof sheetExampleRowSchema>

/** An example with all its versions, the latest first. */
export interface SheetExampleHistory {
  exampleId: string
  latest: SheetExample
  versions: SheetExample[]
}

/** Rows of the table gathered into examples, the most recently changed first. */
export function groupVersions(rows: SheetExample[]): SheetExampleHistory[] {
  const byExample = new Map<string, SheetExample[]>()
  for (const row of rows) {
    const list = byExample.get(row.example_id) ?? []
    list.push(row)
    byExample.set(row.example_id, list)
  }
  return [...byExample.entries()]
    .map(([exampleId, versions]) => {
      versions.sort((a, b) => b.version - a.version)
      return { exampleId, latest: versions[0]!, versions }
    })
    .sort((a, b) => b.latest.created_at.localeCompare(a.latest.created_at))
}

/** What the upload form sends; the file, the author and the rest come from elsewhere. */
export const sheetExampleDraftSchema = z.object({
  courseName: z.string().trim().min(1).max(200),
  patientName: z.string().trim().max(200),
  note: z.string().trim().max(5000),
})

export type SheetExampleDraft = z.infer<typeof sheetExampleDraftSchema>

/** The largest file the library keeps; the bucket refuses anything bigger. */
export const SHEET_EXAMPLE_MAX_BYTES = 10 * 1024 * 1024
