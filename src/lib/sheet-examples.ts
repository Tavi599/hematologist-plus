import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import {
  SHEET_EXAMPLE_MAX_BYTES,
  sheetExampleRowSchema,
  type SheetExample,
  type SheetExampleDraft,
  type SheetExampleHistory,
} from '../schemas/sheet-examples'
import type { SessionUser } from './auth'
import { saveFile } from './save-file'
import { parseExample } from './sheet-example-parse'
import { supabase } from './supabase'
import { XLSX_MEDIA_TYPE } from './xlsx-writer'
import { readXlsx } from './xlsx-reader'

/**
 * The shared library of finished sheets: a row in `public.sheet_examples` and the file itself in
 * the private «sheet-examples» bucket. Read and written only with a session; never persisted to
 * IndexedDB, since it is not reference data and may name a patient.
 */
export const SHEET_EXAMPLES_QUERY_ROOT = 'sheet-examples'
const BUCKET = 'sheet-examples'

export type SheetExampleErrorCode =
  'tooLarge' | 'notXlsx' | 'googleLink' | 'googleFetch' | 'failed' | 'notAllowed'

export class SheetExampleError extends Error {
  readonly code: SheetExampleErrorCode
  constructor(code: SheetExampleErrorCode) {
    super(code)
    this.code = code
  }
}

export function useSheetExamples(user: SessionUser | null) {
  return useQuery({
    queryKey: [SHEET_EXAMPLES_QUERY_ROOT, 'list', user?.id ?? null],
    enabled: user !== null && supabase !== null,
    gcTime: 0,
    queryFn: async (): Promise<SheetExample[]> => {
      const { data, error } = await supabase!
        .from('sheet_examples')
        .select('*')
        .order('created_at', { ascending: false })
        .order('version', { ascending: false })
      if (error) throw new Error(error.message)
      return data.map((row) => sheetExampleRowSchema.parse(row))
    },
  })
}

export interface SheetExampleUpload extends SheetExampleDraft {
  bytes: Uint8Array
  fileName: string
  sourceUrl: string | null
  /** The example this is a new version of; absent for a new example. Its versions stay. */
  update?: SheetExampleHistory
}

/** Reads the workbook first: a file that is not one is refused before anything is uploaded. */
export async function prepareUpload(bytes: Uint8Array) {
  if (bytes.byteLength > SHEET_EXAMPLE_MAX_BYTES) throw new SheetExampleError('tooLarge')
  try {
    return parseExample(await readXlsx(bytes))
  } catch {
    throw new SheetExampleError('notXlsx')
  }
}

export function useCreateSheetExample(user: SessionUser | null) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: async (upload: SheetExampleUpload) => {
      if (!supabase || !user) throw new Error('Not signed in')
      const parsed = await prepareUpload(upload.bytes)
      // The uploader's own folder: the storage policy lets nobody write into another's.
      const path = `${user.id}/${crypto.randomUUID()}.xlsx`
      const stored = await supabase.storage
        .from(BUCKET)
        .upload(path, new Blob([upload.bytes as BlobPart], { type: XLSX_MEDIA_TYPE }), {
          contentType: XLSX_MEDIA_TYPE,
        })
      if (stored.error) throw new Error(stored.error.message)
      // A new example is its own first version; an update is the next version of the old one.
      const id = crypto.randomUUID()
      const { error } = await supabase.from('sheet_examples').insert({
        id,
        example_id: upload.update?.exampleId ?? id,
        version: upload.update ? upload.update.latest.version + 1 : 1,
        author_id: user.id,
        author_email: user.email,
        course_name: upload.courseName.trim(),
        patient_name: upload.patientName.trim() || null,
        note: upload.note.trim() || null,
        file_name: upload.fileName,
        file_path: path,
        file_size: upload.bytes.byteLength,
        source_url: upload.sourceUrl,
        parsed,
      })
      if (error) {
        // No row without its file, and no file without its row.
        await supabase.storage.from(BUCKET).remove([path])
        throw new Error(error.message)
      }
    },
    onSuccess: () => client.invalidateQueries({ queryKey: [SHEET_EXAMPLES_QUERY_ROOT] }),
  })
}

/**
 * The whole example, every version of it: by whoever started it or the owner of the project; for
 * anyone else the policies remove nothing. The files go first, while the rows naming them exist.
 */
export function useDeleteSheetExample() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: async (history: SheetExampleHistory) => {
      if (!supabase) throw new Error('Supabase is not configured')
      const files = await supabase.storage
        .from(BUCKET)
        .remove(history.versions.map((version) => version.file_path))
      if (files.error) throw new Error(files.error.message)
      const { error } = await supabase
        .from('sheet_examples')
        .delete()
        .eq('example_id', history.exampleId)
      if (error) throw new Error(error.message)
    },
    onSuccess: () => client.invalidateQueries({ queryKey: [SHEET_EXAMPLES_QUERY_ROOT] }),
  })
}

/**
 * Removes one version of an example: its file first, while the row still names it, then the row.
 * The other versions stay; the last one goes only with the whole example.
 */
export function useDeleteSheetExampleVersion() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: async (example: SheetExample) => {
      if (!supabase) throw new Error('Supabase is not configured')
      const { data, error } = await supabase
        .from('sheet_examples')
        .select('id')
        .eq('id', example.id)
      if (error) throw new Error(error.message)
      if (data.length === 0) return
      const files = await supabase.storage.from(BUCKET).remove([example.file_path])
      if (files.error) throw new Error(files.error.message)
      const removed = await supabase
        .from('sheet_examples')
        .delete()
        .eq('id', example.id)
        .select('id')
      if (removed.error) throw new Error(removed.error.message)
      // A row the policy keeps from this user comes back as nothing removed, not as an error.
      if (removed.data.length === 0) throw new SheetExampleError('notAllowed')
    },
    onSuccess: () => client.invalidateQueries({ queryKey: [SHEET_EXAMPLES_QUERY_ROOT] }),
  })
}

/**
 * Corrects the course name, patient and note of one version. The file and what was read from it
 * stay as uploaded; the database lets nothing else be changed.
 */
export function useUpdateSheetExampleDetails() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, draft }: { id: string; draft: SheetExampleDraft }) => {
      if (!supabase) throw new Error('Supabase is not configured')
      const { data, error } = await supabase
        .from('sheet_examples')
        .update({
          course_name: draft.courseName,
          patient_name: draft.patientName === '' ? null : draft.patientName,
          note: draft.note === '' ? null : draft.note,
        })
        .eq('id', id)
        .select('id')
      if (error) throw new Error(error.message)
      // A row the policy hides from the update comes back as nothing changed, not as an error.
      if (data.length === 0) throw new SheetExampleError('notAllowed')
    },
    onSuccess: () => client.invalidateQueries({ queryKey: [SHEET_EXAMPLES_QUERY_ROOT] }),
  })
}

/** The file exactly as it was uploaded, handed to the browser's download. */
export async function downloadSheetExample(example: SheetExample): Promise<void> {
  if (!supabase) throw new Error('Supabase is not configured')
  const { data, error } = await supabase.storage.from(BUCKET).download(example.file_path)
  if (error) throw new Error(error.message)
  saveFile(example.file_name, new Uint8Array(await data.arrayBuffer()), XLSX_MEDIA_TYPE)
}

/** The id of a Google Sheets document in a link to it, or null for any other link. */
export function googleSheetId(link: string): string | null {
  const match = /^https:\/\/docs\.google\.com\/spreadsheets\/d\/([A-Za-z0-9_-]{20,})/.exec(
    link.trim(),
  )
  return match?.[1] ?? null
}

/**
 * The .xlsx export of a Google Sheets document. It only works for a document shared as «anyone
 * with the link»; for a private one Google answers with its sign-in page, and the physician is
 * told to download the file (Файл → Завантажити → .xlsx) and upload that instead.
 */
export async function fetchGoogleSheet(link: string): Promise<Uint8Array> {
  const id = googleSheetId(link)
  if (id === null) throw new SheetExampleError('googleLink')
  let response: Response
  try {
    response = await fetch(`https://docs.google.com/spreadsheets/d/${id}/export?format=xlsx`)
  } catch {
    throw new SheetExampleError('googleFetch')
  }
  if (!response.ok) throw new SheetExampleError('googleFetch')
  const bytes = new Uint8Array(await response.arrayBuffer())
  // A zip starts with «PK»; the sign-in page does not.
  if (bytes[0] !== 0x50 || bytes[1] !== 0x4b) throw new SheetExampleError('googleFetch')
  return bytes
}
