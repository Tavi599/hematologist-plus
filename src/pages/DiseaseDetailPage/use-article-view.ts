import { useState } from 'react'

import { ARTICLE_SECTIONS, type ArticleSection } from '../../schemas/common'

const KEY = 'articleView:'

interface ArticleView {
  /** The source being read; null until the physician picks one. */
  section: ArticleSection | null
  /** Sections unfolded in each source, by their ids. */
  open: Partial<Record<ArticleSection, string[]>>
}

const EMPTY: ArticleView = { section: null, open: {} }

/**
 * Which article of a disease is open and which of its sections are unfolded, kept on this device:
 * the physician comes back to the same place. No patient data is involved.
 */
export function useArticleView(diseaseId: string) {
  const [view, setView] = useState(() => read(diseaseId))
  const update = (change: (view: ArticleView) => ArticleView) =>
    setView((previous) => {
      const next = change(previous)
      if (next !== previous) write(diseaseId, next)
      return next
    })

  return {
    section: view.section,
    pick: (section: ArticleSection) => update((current) => ({ ...current, section })),
    openIn: (section: ArticleSection): readonly string[] => view.open[section] ?? [],
    setOpen: (section: ArticleSection, ids: readonly string[]) =>
      update((current) => ({ ...current, open: { ...current.open, [section]: [...ids] } })),
    toggle: (section: ArticleSection, id: string, opened: boolean) =>
      update((current) => {
        const ids = current.open[section] ?? []
        if (ids.includes(id) === opened) return current
        const next = opened ? [...ids, id] : ids.filter((other) => other !== id)
        return { ...current, open: { ...current.open, [section]: next } }
      }),
  }
}

function read(diseaseId: string): ArticleView {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(KEY + diseaseId) ?? 'null')
    if (parsed === null || typeof parsed !== 'object') return EMPTY
    const stored = parsed as { section?: unknown; open?: unknown }
    const open: ArticleView['open'] = {}
    for (const section of ARTICLE_SECTIONS) {
      const ids = (stored.open as Record<string, unknown> | undefined)?.[section]
      if (Array.isArray(ids))
        open[section] = ids.filter((id): id is string => typeof id === 'string')
    }
    return { section: ARTICLE_SECTIONS.find((name) => name === stored.section) ?? null, open }
  } catch {
    return EMPTY
  }
}

function write(diseaseId: string, view: ArticleView) {
  try {
    window.localStorage.setItem(KEY + diseaseId, JSON.stringify(view))
  } catch {
    // Folding still works for this visit; it is just not remembered.
  }
}
