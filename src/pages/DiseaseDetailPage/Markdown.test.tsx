import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { renderWithProviders } from '../../test/render'
import { Markdown } from './Markdown'

describe('Markdown headings', () => {
  it('keeps every heading id unique, within one part and across the parts of a page', () => {
    renderWithProviders(
      <>
        <Markdown idPrefix="article-глюкокортикоїди">{'### Вибір препарату\n\n### Дози'}</Markdown>
        <Markdown idPrefix="article-тпо-агоністи">
          {'### Вибір препарату\n\n### Вибір препарату'}
        </Markdown>
      </>,
    )
    const ids = screen.getAllByRole('heading').map((heading) => heading.id)
    expect(ids).toEqual([
      'article-глюкокортикоїди-вибір-препарату',
      'article-глюкокортикоїди-дози',
      'article-тпо-агоністи-вибір-препарату',
      'article-тпо-агоністи-вибір-препарату-2',
    ])
  })
})

describe('Markdown tables', () => {
  it('scrolls only a table of three columns or more', () => {
    renderWithProviders(
      <>
        <Markdown>{'| Ознака | Бали |\n|---|---|\n| Вік | 2 |'}</Markdown>
        <Markdown>{'| Стан | Доза | Дні |\n|---|---|---|\n| Сепсис | 2 г | 7 |'}</Markdown>
      </>,
    )
    const widths = screen
      .getAllByRole('table')
      .map((table) =>
        table
          .closest<HTMLElement>('[style*="--table-min-width"]')
          ?.style.getPropertyValue('--table-min-width'),
      )
    expect(widths[0]).toMatch(/^(0|0rem|calc\(0rem.*)$/)
    expect(widths[1]).toContain('26.25rem')
  })
})
