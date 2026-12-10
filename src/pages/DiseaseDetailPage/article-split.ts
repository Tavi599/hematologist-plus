import { headingId } from './headings'

/**
 * An article cut at its `##` headings, so each section folds on its own. The articles are written
 * as one title, a few lines about the sources, and then the sections; what stands between the
 * title and the first section is the introduction.
 */
export interface ArticlePart {
  id: string
  title: string
  body: string
}

export interface SplitArticle {
  title: string | null
  intro: string
  sections: ArticlePart[]
}

const FENCE = /^\s*(```|~~~)/
const TITLE = /^#\s+(.+?)\s*#*$/
const SECTION = /^##\s+(.+?)\s*#*$/

export function splitArticle(markdown: string): SplitArticle {
  let title: string | null = null
  const intro: string[] = []
  const sections: { title: string; lines: string[] }[] = []
  let fenced = false

  for (const line of markdown.split(/\r?\n/)) {
    if (FENCE.test(line)) fenced = !fenced
    const section = fenced ? null : SECTION.exec(line)
    if (section) {
      sections.push({ title: section[1]!, lines: [] })
      continue
    }
    const heading = fenced || title !== null || sections.length > 0 ? null : TITLE.exec(line)
    if (heading) {
      title = plainText(heading[1]!)
      continue
    }
    const target = sections.at(-1)?.lines ?? intro
    target.push(line)
  }

  const used = new Map<string, number>()
  return {
    title,
    intro: intro.join('\n').trim(),
    sections: sections.map((section) => {
      const base = `article-${headingId(section.title)}`
      const seen = (used.get(base) ?? 0) + 1
      used.set(base, seen)
      return {
        // Two sections may carry one heading; each still folds and is jumped to on its own.
        id: seen === 1 ? base : `${base}-${seen}`,
        title: plainText(section.title),
        body: section.lines.join('\n').trim(),
      }
    }),
  }
}

/** Points of a list in a section: how much there is to read before opening it. */
export function countItems(body: string): number {
  return body.split('\n').filter((line) => /^\s*([-*+]|\d+[.)])\s/.test(line)).length
}

/** A section that lists where the sources disagree; it is drawn so it cannot be missed. */
export function isDiscrepancy(title: string): boolean {
  return /розбіжн|розходяться|discrepan|differ|disagree/i.test(title)
}

/** The words of a piece of Markdown as the reader sees them, for searching. */
export function plainText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*`~]/g, '')
    .replace(/\\([^\p{L}\p{N}\s])/gu, '$1')
}

/** How many times a query occurs, without regard to case. */
export function countMatches(text: string, query: string): number {
  if (query === '') return 0
  return text.toLowerCase().split(query.toLowerCase()).length - 1
}
