import { readFileSync } from 'node:fs'

/**
 * Numbers of the EBMT handbook chapters the app serves, read from `public/ebmt/index.json`.
 * A pathway step that opens a chapter is checked against this list.
 */
export function handbookChapters(file = 'public/ebmt/index.json'): Set<number> {
  const index = JSON.parse(readFileSync(file, 'utf8')) as { number: number }[]
  return new Set(index.map((chapter) => chapter.number))
}
