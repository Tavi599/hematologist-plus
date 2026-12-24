/** One assessed interaction of FEST, as the XML has it. */
export interface FestInteraction {
  id: string
  date: string
  level: string
  effect?: string
  mechanism?: string
  action?: string
  evidence?: string
  /** ATC codes of the two sides. */
  sides: string[][]
}

const decode = (text: string) =>
  text
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&apos;', "'")
    .replaceAll('&amp;', '&')
    .trim()

/** The interactions catalogue of the M30 message; drugs listed as "not assessed" are not in it. */
export function parseFest(xml: string): FestInteraction[] {
  const start = xml.indexOf('<KatInteraksjon>')
  const end = xml.indexOf('</KatInteraksjon>')
  if (start < 0 || end < 0) throw new Error('no KatInteraksjon in the file')
  return xml
    .slice(start, end)
    .split('<OppfInteraksjon>')
    .slice(1)
    .flatMap((entry) => {
      const at = entry.indexOf('<Interaksjon>')
      // A withdrawn entry carries another status than "A".
      if (at < 0 || !entry.includes('<Status V="A"')) return []
      const body = entry.slice(at)
      const tag = (name: string, from = body) => {
        const text = from.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1]
        return text === undefined || text.trim() === '' ? undefined : decode(text)
      }
      return [
        {
          id: tag('Id')!,
          date: tag('Tidspunkt', entry)!.slice(0, 10),
          level: body.match(/<Relevans V="(\w+)"/)?.[1] ?? '',
          effect: tag('KliniskKonsekvens'),
          mechanism: tag('Interaksjonsmekanisme'),
          action: tag('Handtering'),
          evidence: body.match(/<Kildegrunnlag [^>]*DN="([^"]*)"/)?.[1],
          sides: body
            .split('<Substansgruppe>')
            .slice(1)
            .map((side) => [...side.matchAll(/<Atc V="([^"]+)"/g)].map((match) => match[1]!)),
        },
      ]
    })
}

/** The headings FEST puts at the start of a line of its advice. */
const HEADINGS: Record<string, string> = {
  Dosetilpasning: 'Доза',
  Monitorering: 'Контроль',
  Legemiddelalternativer: 'Альтернативи',
  JusteringAvDoseringstidspunkt: 'Час приймання',
}

interface Line {
  heading: string | null
  sentences: string[]
}

export function splitText(text: string): Line[] {
  return text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter((line) => line !== '')
    .map((line) => {
      const match = /^(\w+): ?([\s\S]*)$/.exec(line)
      const heading = match && match[1]! in HEADINGS ? HEADINGS[match[1]!]! : null
      const rest = heading === null ? line : match![2]!
      const sentences = rest.split(/(?<=[.!?]) +(?=[A-ZØÅÆ])/).map((sentence) => sentence.trim())
      return { heading, sentences: sentences.filter((sentence) => sentence !== '') }
    })
    .filter((line) => line.sentences.length > 0)
}

export function missingSentences(
  text: string | undefined,
  translations: ReadonlyMap<string, string>,
): string[] {
  if (text === undefined) return []
  return splitText(text)
    .flatMap((line) => line.sentences)
    .filter((sentence) => !translations.has(sentence))
}

export function translateText(text: string, translations: ReadonlyMap<string, string>): string {
  return splitText(text)
    .map(({ heading, sentences }) => {
      const line = sentences.map((sentence) => translations.get(sentence)!).join(' ')
      return heading === null ? line : `${heading}: ${line}`
    })
    .join('\n')
}

export type FestField = 'effect' | 'mechanism' | 'action'
/** Record id → field → [text, replacement], for a mistake of FEST itself in one record. */
export type Corrections = Record<string, Partial<Record<FestField, [string, string]>>>

/** A correction whose text is gone stops the import: FEST may have fixed the mistake itself. */
export function correctText(
  id: string,
  field: FestField,
  text: string,
  corrections: Corrections,
): string {
  const change = corrections[id]?.[field]
  if (!change) return text
  if (!text.includes(change[0])) throw new Error(`${id}: ${field} no longer has «${change[0]}»`)
  return text.replace(change[0], () => change[1])
}
