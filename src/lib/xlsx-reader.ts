/**
 * Minimal .xlsx reader, the counterpart of `xlsx-writer`: enough to read the text of every cell
 * of a workbook a colleague uploads to the library — a sheet the app made and the ward corrected
 * by hand, or one exported from Google Sheets. Formatting is not read; the file itself is kept
 * as it was uploaded, so nothing here has to survive a round trip.
 *
 * Entries are inflated with the browser's own `DecompressionStream`, so no spreadsheet
 * dependency is needed.
 */

export interface ReadSheet {
  name: string
  /** Cell text by row and column, from A1; a missing cell is an empty string. */
  rows: string[][]
}

export class XlsxReadError extends Error {}

/** The worksheets of a workbook, in tab order, as text. */
export async function readXlsx(bytes: Uint8Array): Promise<ReadSheet[]> {
  const entries = unzip(bytes)
  const text = async (name: string): Promise<string | null> => {
    const entry = entries.get(name)
    return entry ? new TextDecoder().decode(await inflate(entry)) : null
  }

  const workbookXml = await text('xl/workbook.xml')
  if (workbookXml === null) throw new XlsxReadError('not a workbook')
  const relationsXml = (await text('xl/_rels/workbook.xml.rels')) ?? ''
  const shared = sharedStrings((await text('xl/sharedStrings.xml')) ?? '')

  const targets = new Map<string, string>()
  for (const relation of elements(parse(relationsXml), 'Relationship')) {
    const id = relation.getAttribute('Id')
    const target = relation.getAttribute('Target')
    if (id && target) targets.set(id, resolveTarget(target))
  }

  const sheets: ReadSheet[] = []
  for (const sheet of elements(parse(workbookXml), 'sheet')) {
    const name = sheet.getAttribute('name') ?? ''
    const relation = attributeByLocalName(sheet, 'id')
    const path = relation ? targets.get(relation) : undefined
    const xml = path ? await text(path) : null
    if (xml === null) continue
    sheets.push({ name, rows: sheetRows(xml, shared) })
  }
  return sheets
}

/* ------------------------------------------------------------------------- the zip --------- */

interface ZipEntry {
  method: number
  data: Uint8Array
}

/** The entries of a zip archive by name, read from its central directory. */
function unzip(bytes: Uint8Array): Map<string, ZipEntry> {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  let end = -1
  for (let at = bytes.length - 22; at >= Math.max(0, bytes.length - 65557); at--) {
    if (view.getUint32(at, true) === 0x06054b50) {
      end = at
      break
    }
  }
  if (end < 0) throw new XlsxReadError('not a zip archive')
  const count = view.getUint16(end + 10, true)
  let at = view.getUint32(end + 16, true)
  const entries = new Map<string, ZipEntry>()
  for (let index = 0; index < count; index++) {
    if (view.getUint32(at, true) !== 0x02014b50) throw new XlsxReadError('broken zip directory')
    const method = view.getUint16(at + 10, true)
    const size = view.getUint32(at + 20, true)
    const nameLength = view.getUint16(at + 28, true)
    const extraLength = view.getUint16(at + 30, true)
    const commentLength = view.getUint16(at + 32, true)
    const local = view.getUint32(at + 42, true)
    const name = new TextDecoder().decode(bytes.subarray(at + 46, at + 46 + nameLength))
    const localName = view.getUint16(local + 26, true)
    const localExtra = view.getUint16(local + 28, true)
    const start = local + 30 + localName + localExtra
    entries.set(name, { method, data: bytes.subarray(start, start + size) })
    at += 46 + nameLength + extraLength + commentLength
  }
  return entries
}

async function inflate(entry: ZipEntry): Promise<Uint8Array> {
  if (entry.method === 0) return entry.data
  if (entry.method !== 8) throw new XlsxReadError(`unsupported compression ${entry.method}`)
  const data = entry.data
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(data)
      controller.close()
    },
  }).pipeThrough(
    new DecompressionStream('deflate-raw') as unknown as TransformStream<Uint8Array, Uint8Array>,
  )
  return new Uint8Array(await new Response(stream).arrayBuffer())
}

/* ------------------------------------------------------------------------- the xml --------- */

function parse(xml: string): Document {
  return new DOMParser().parseFromString(xml, 'application/xml')
}

/** Elements by local name, whatever prefix the file gives the namespace. */
function elements(root: Document | Element, localName: string): Element[] {
  return Array.from(root.getElementsByTagNameNS('*', localName))
}

function attributeByLocalName(element: Element, localName: string): string | null {
  for (const attribute of Array.from(element.attributes)) {
    if (attribute.localName === localName && attribute.prefix !== null) return attribute.value
  }
  return null
}

/** «worksheets/sheet1.xml», «/xl/worksheets/sheet1.xml» → «xl/worksheets/sheet1.xml». */
function resolveTarget(target: string): string {
  return target.startsWith('/') ? target.slice(1) : `xl/${target}`
}

/** The text of an element: all its <t> runs, or its own text when it has none. */
function runs(element: Element): string {
  const parts = elements(element, 't')
  return parts.length > 0
    ? parts.map((part) => part.textContent ?? '').join('')
    : (element.textContent ?? '')
}

function sharedStrings(xml: string): string[] {
  if (xml === '') return []
  return elements(parse(xml), 'si').map(runs)
}

/** «AB12» → [11, 27]: zero-based row and column. */
function cellPosition(reference: string): [number, number] | null {
  const match = /^([A-Z]+)(\d+)$/.exec(reference)
  if (!match) return null
  let column = 0
  for (const letter of match[1]!) column = column * 26 + (letter.charCodeAt(0) - 64)
  return [Number(match[2]) - 1, column - 1]
}

function sheetRows(xml: string, shared: string[]): string[][] {
  const rows: string[][] = []
  for (const cell of elements(parse(xml), 'c')) {
    const position = cellPosition(cell.getAttribute('r') ?? '')
    if (!position) continue
    const type = cell.getAttribute('t')
    const value = elements(cell, 'v')[0]?.textContent ?? ''
    const text =
      type === 's'
        ? (shared[Number(value)] ?? '')
        : type === 'inlineStr'
          ? runs(elements(cell, 'is')[0] ?? cell)
          : value
    if (text === '') continue
    const [row, column] = position
    while (rows.length <= row) rows.push([])
    const line = rows[row]!
    while (line.length <= column) line.push('')
    line[column] = text
  }
  return rows
}
