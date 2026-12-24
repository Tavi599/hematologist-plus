import { act, fireEvent, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import i18n from '../../lib/i18n'
import { renderWithProviders } from '../../test/render'
import { DrugPage } from '../DrugPage/DrugPage'
import { DrugsPage } from './DrugsPage'

const index = {
  updated: '2026-12-24',
  products: 2,
  drugs: [
    {
      id: 'reg.apixaban',
      uk: 'Апіксабан',
      en: 'Apixaban',
      atc: 'B01AF02',
      brands: ['Еліквіс'],
      packs: [],
      file: 'b01',
    },
    {
      id: 'reg.dalteparin',
      uk: 'Далтепарин',
      en: 'Dalteparin',
      national: true,
      brands: [],
      packs: [],
      file: 'other',
    },
  ],
}
const files: Record<string, unknown> = {
  index,
  b01: {
    'reg.apixaban': {
      products: [
        {
          trade: 'ЕЛІКВІС®',
          form: 'таблетки по 5 мг',
          maker: 'Пфайзер',
          number: 'UA/1/01/01',
          label: '6DA2101BEEC0C22742258DFF0052ED38/$file/x.pdf',
        },
      ],
    },
  },
  'register-notes': {
    notes: [
      {
        id: 'reg.apixaban',
        adult: ['5 мг 2 рази на добу'],
        warning: 'Контроль',
        source: {
          trade: 'ЕЛІКВІС®',
          number: 'UA/1/01/01',
          label: '6DA2101BEEC0C22742258DFF0052ED38/$file/x.mht',
          checked: '2026-12-24',
        },
      },
    ],
  },
  other: { 'reg.dalteparin': { national: ["ін'єкції: 2500 МО"], products: [] } },
}

describe('the register pages', () => {
  beforeEach(async () => {
    await act(() => i18n.changeLanguage('uk'))
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => {
        const name = /([\w-]+)\.json/.exec(url)?.[1] ?? ''
        return new Response(JSON.stringify(files[name]), { status: files[name] ? 200 : 404 })
      }),
    )
  })
  afterEach(() => vi.unstubAllGlobals())

  it('finds a substance by its brand', async () => {
    renderWithProviders(<DrugsPage />)
    const field = await screen.findByLabelText('Діюча речовина або торгова назва')
    expect(screen.getByText('Далтепарин')).toBeInTheDocument()
    fireEvent.change(field, { target: { value: 'елікв' } })
    expect(await screen.findByText('Апіксабан')).toBeInTheDocument()
    expect(screen.queryByText('Далтепарин')).not.toBeInTheDocument()
  })

  it('shows the products with a link to the label', async () => {
    renderWithProviders(<DrugPage />, { route: '/drugs/reg.apixaban', path: '/drugs/:id' })
    const link = await screen.findByRole('link', { name: /Інструкція: ЕЛІКВІС/ })
    expect(link).toHaveAttribute(
      'href',
      'https://www.drlz.com.ua/ibp/lz_www.nsf/id/6DA2101BEEC0C22742258DFF0052ED38/$file/x.pdf',
    )
  })

  it('leads from a product to its search on Ліки Контроль', async () => {
    renderWithProviders(<DrugPage />, { route: '/drugs/reg.apixaban', path: '/drugs/:id' })
    const link = await screen.findByRole('link', { name: 'Ліки Контроль: ЕЛІКВІС®' })
    expect(decodeURI(link.getAttribute('href')!)).toBe(
      'https://likicontrol.com.ua/пошук-ліків/?ЕЛІКВІС',
    )
  })

  it('shows what the label says on dosing, named as unchecked and with its source', async () => {
    renderWithProviders(<DrugPage />, { route: '/drugs/reg.apixaban', path: '/drugs/:id' })
    expect(await screen.findByText('5 мг 2 рази на добу')).toBeInTheDocument()
    expect(screen.getByText(/лікар не перевіряв/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'ЕЛІКВІС®, UA/1/01/01' })).toHaveAttribute(
      'href',
      'https://www.drlz.com.ua/ibp/lz_www.nsf/id/6DA2101BEEC0C22742258DFF0052ED38',
    )
  })

  it('does not call a listed medicine unregistered when the register has no such name', async () => {
    renderWithProviders(<DrugPage />, { route: '/drugs/reg.dalteparin', path: '/drugs/:id' })
    expect(await screen.findByText(/може бути записаний там інакше/)).toBeInTheDocument()
    expect(screen.getByText("ін'єкції: 2500 МО")).toBeInTheDocument()
  })
})
