import { describe, expect, it } from 'vitest'

import { countItems, countMatches, isDiscrepancy, plainText, splitArticle } from './article-split'

describe('splitArticle', () => {
  it('takes the title, the introduction and the sections apart', () => {
    const article = splitArticle(
      '# ГМЛ\n\nДжерела.\n\n## Діагноз\nтекст\n### Мазок\n## **Дози**\n- а',
    )
    expect(article).toEqual({
      title: 'ГМЛ',
      intro: 'Джерела.',
      sections: [
        { id: 'article-діагноз', title: 'Діагноз', body: 'текст\n### Мазок' },
        { id: 'article-дози', title: 'Дози', body: '- а' },
      ],
    })
  })

  it('keeps two sections with one heading apart', () => {
    expect(splitArticle('## Дози\n1\n## Дози\n2').sections.map((part) => part.id)).toEqual([
      'article-дози',
      'article-дози-2',
    ])
  })

  it('does not cut at a heading inside a code block', () => {
    const { sections } = splitArticle('## A\n```\n## not a heading\n```\n## B')
    expect(sections.map((part) => part.title)).toEqual(['A', 'B'])
  })

  it('loses nothing of an article without sections', () => {
    expect(splitArticle('просто текст')).toEqual({
      title: null,
      intro: 'просто текст',
      sections: [],
    })
  })
})

describe('reading helpers', () => {
  it('counts the points of nested and numbered lists', () => {
    expect(countItems('- а\n  - б\n1. в\nтекст - не пункт')).toBe(3)
  })

  it('searches the words as they are read, without the markup', () => {
    expect(plainText('[**Вене**токлакс](https://x.y/z) \\< 5')).toBe('Венетоклакс < 5')
    expect(countMatches('Венетоклакс і ВЕНЕТОКЛАКС', 'венетоклакс')).toBe(2)
    expect(countMatches('текст', '')).toBe(0)
  })

  it('knows a section about disagreeing sources', () => {
    expect(isDiscrepancy('Розбіжності з NCCN')).toBe(true)
    expect(isDiscrepancy('Де ELN 2022 і NCCN 5.2026 розходяться')).toBe(true)
    expect(isDiscrepancy('Where ELN 2022 and NCCN 5.2026 differ')).toBe(true)
    expect(isDiscrepancy('Лікування')).toBe(false)
  })
})
