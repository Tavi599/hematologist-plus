import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { renderWithProviders } from '../../test/render'

import type { HandbookBlock, HandbookTranslation } from './handbook'
import { HandbookBlocks } from './HandbookBlocks'

/** A table the PDF gave as a run of text, with no grid to rebuild it from. */
const gridless: HandbookBlock = {
  id: 't9',
  type: 'table',
  num: '9.9',
  en: 'Table 9.9 Salvage regimens',
  raw_en: 'Table 9.9 Salvage regimens DHAPORR 89%, CR 21%ICEORR 88%, CR 67%',
}

const translation = (rows: HandbookTranslation['rows']): HandbookTranslation => ({
  title: 'Розділ',
  blocks: { t9: 'Таблиця 9.9 Сальвадж-режими' },
  rows,
  references: {},
})

describe('HandbookBlocks, a table the PDF gave no grid for', () => {
  it('still shows the original text, so there is something to check against', () => {
    renderWithProviders(
      <HandbookBlocks blocks={[gridless]} translation={translation({})} view="en" />,
    )

    expect(screen.getByText(/DHAPORR 89%/)).toBeInTheDocument()
  })

  it('leaves that text out under a Ukrainian grid of the same table', () => {
    const rows = {
      t9: [
        ['Режим', 'Відповідь'],
        ['DHAP', 'ORR 89 %, CR 21 %'],
      ],
    }
    renderWithProviders(
      <HandbookBlocks blocks={[gridless]} translation={translation(rows)} view="uk" />,
    )

    expect(screen.getByText('ORR 89 %, CR 21 %')).toBeInTheDocument()
    expect(screen.queryByText(/DHAPORR 89%/)).not.toBeInTheDocument()
  })

  it('keeps it alongside the Ukrainian grid when both languages are shown', () => {
    const rows = {
      t9: [
        ['Режим', 'Відповідь'],
        ['DHAP', 'ORR 89 %, CR 21 %'],
      ],
    }
    renderWithProviders(
      <HandbookBlocks blocks={[gridless]} translation={translation(rows)} view="both" />,
    )

    expect(screen.getByText(/DHAPORR 89%/)).toBeInTheDocument()
  })
})

/** Table 22.1 as the book prints it: a first page and a «(continued)» page. */
const pages: HandbookBlock[] = [
  {
    id: 'p1',
    type: 'table',
    num: '22.1',
    en: 'Table 22.1 Organ-specific monitoring',
    rows_en: [
      ['Recommended screening', 'Comments'],
      ['Ocular', 'Immediate examination'],
      ['', '(continued)'],
    ],
  },
  {
    id: 'p2',
    type: 'table',
    num: '22.1',
    en: 'Table 22.1 (continued)',
    rows_en: [
      ['Recommended screening', 'Comments'],
      ['Thyroid', 'TSH yearly'],
    ],
  },
]

const bothPages = (rows: HandbookTranslation['rows']): HandbookTranslation => ({
  title: 'Розділ',
  blocks: { p1: 'Таблиця 22.1 Моніторинг за органами', p2: 'Таблиця 22.1 (продовження)' },
  rows,
  references: {},
})

describe('HandbookBlocks, a table the book broke across pages', () => {
  it('shows it as one table, without the page seam', () => {
    renderWithProviders(<HandbookBlocks blocks={pages} translation={bothPages({})} view="en" />)

    const tables = screen.getAllByRole('table')
    expect(tables).toHaveLength(1)
    expect(screen.getByText('Ocular')).toBeInTheDocument()
    expect(screen.getByText('Thyroid')).toBeInTheDocument()
    // The header is in the book on both pages; the reader needs it once.
    expect(screen.getAllByText('Recommended screening')).toHaveLength(1)
    expect(screen.queryByText('(continued)')).not.toBeInTheDocument()
    expect(screen.queryByText(/Table 22.1 \(continued\)/)).not.toBeInTheDocument()
  })

  it('keeps every page reachable by its own id', () => {
    const { container } = renderWithProviders(
      <HandbookBlocks blocks={pages} translation={bothPages({})} view="en" />,
    )

    expect(container.querySelector('#b-p1')).not.toBeNull()
    expect(container.querySelector('#b-p2')).not.toBeNull()
  })

  it('leaves the pages apart while only one of them is translated', () => {
    const rows = {
      p2: [
        ['Рекомендований скринінг', 'Коментарі'],
        ['Око', 'Негайний огляд'],
        ['Щитоподібна залоза', 'ТТГ щороку'],
      ],
    }
    renderWithProviders(<HandbookBlocks blocks={pages} translation={bothPages(rows)} view="uk" />)

    // Two tables, not one: the Ukrainian grid of the continuation covers the
    // whole table, and merging it with the English first page would print the
    // same rows twice.
    expect(screen.getAllByRole('table')).toHaveLength(2)
    expect(screen.getByText('Око')).toBeInTheDocument()
    expect(screen.getByText('Ocular')).toBeInTheDocument()
  })

  it('stitches the pages once both are translated', () => {
    const rows = {
      p1: [
        ['Рекомендований скринінг', 'Коментарі'],
        ['Око', 'Негайний огляд'],
        ['', '(продовження)'],
      ],
      p2: [
        ['Рекомендований скринінг', 'Коментарі'],
        ['Щитоподібна залоза', 'ТТГ щороку'],
      ],
    }
    renderWithProviders(<HandbookBlocks blocks={pages} translation={bothPages(rows)} view="uk" />)

    expect(screen.getAllByRole('table')).toHaveLength(1)
    expect(screen.getByText('Око')).toBeInTheDocument()
    expect(screen.getByText('Щитоподібна залоза')).toBeInTheDocument()
    expect(screen.queryByText('(продовження)')).not.toBeInTheDocument()
  })
})
