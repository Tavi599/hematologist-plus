import { act, fireEvent, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { demoCatalog } from '../../lib/catalog.fixture'
import i18n from '../../lib/i18n'
import { renderWithProviders } from '../../test/render'
import { DiseaseDetailPage } from './DiseaseDetailPage'

const source = vi.hoisted(() => ({ fetchTable: vi.fn() }))
vi.mock('../../lib/catalog-source', () => ({ catalogFetcher: source.fetchTable }))
vi.mock('../../lib/auth', () => ({
  isAuthConfigured: true,
  useSessionUser: () => ({ user: { id: 'u' }, loading: false }),
  signIn: vi.fn(),
  signOut: vi.fn(),
}))

const rows = vi.hoisted(() => [
  {
    id: 'dlbcl.uk',
    disease_id: 'dlbcl',
    language: 'uk',
    section: 'own',
    sort_order: 0,
    body: '# ДВКЛ у відділенні\n\nЗа джерелами.\n\n## Діагноз\n- біопсія вузла\n\n## Дози\n- ритуксимаб 375 мг/м²',
  },
  {
    id: 'dlbcl.nccn.uk',
    disease_id: 'dlbcl',
    language: 'uk',
    section: 'nccn',
    sort_order: 2,
    body: '# ДВКЛ за NCCN\n\n## Обстеження\n- ПЕТ/КТ',
  },
])
vi.mock('../../lib/articles', () => ({
  useDiseaseArticles: () => ({ data: rows, error: null }),
}))

const open = () =>
  renderWithProviders(<DiseaseDetailPage />, { route: '/diseases/dlbcl', path: '/diseases/:slug' })
const section = (name: string) =>
  screen
    .getAllByText(name)
    .map((element) => element.closest('details'))
    .find((element) => element !== null)!

describe('the article of a disease', () => {
  beforeEach(async () => {
    Element.prototype.scrollIntoView = vi.fn()
    await act(() => i18n.changeLanguage('uk'))
    const catalog = demoCatalog()
    for (const disease of catalog.diseases)
      if (disease.id === 'dlbcl') disease.reviewed_json = { nccn: '2026-10-24' }
    source.fetchTable.mockReset()
    source.fetchTable.mockImplementation(async (table: keyof typeof catalog) => catalog[table])
  })

  it('switches between the articles from the buttons under the name of the disease', async () => {
    open()
    const materials = await screen.findByRole('navigation', { name: 'Матеріали' })
    expect(within(materials).getByRole('button', { name: /Наша стаття/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    const nccn = within(materials).getByRole('button', { name: /NCCN/ })
    expect(nccn).toHaveTextContent('Переглянуто 24.10.2026')
    expect(nccn).toHaveTextContent('1 розділ')

    fireEvent.click(nccn)
    expect(screen.getByRole('heading', { name: 'ДВКЛ за NCCN' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'ДВКЛ у відділенні' })).not.toBeInTheDocument()
  })

  it('opens folded and remembers what was unfolded', async () => {
    const view = open()
    await screen.findByRole('heading', { name: 'ДВКЛ у відділенні' })
    expect(section('Діагноз').open).toBe(false)

    fireEvent.click(within(section('Діагноз')).getByText('Діагноз'))
    expect(section('Діагноз').open).toBe(true)
    view.unmount()

    open()
    await screen.findByRole('heading', { name: 'ДВКЛ у відділенні' })
    expect(section('Діагноз').open).toBe(true)
    fireEvent.click(within(section('Діагноз')).getByText(/Згорнути розділ/))
    expect(section('Діагноз').open).toBe(false)
  })

  it('unfolds a section from the contents, and all of them at once', async () => {
    open()
    const contents = await screen.findByRole('navigation', { name: 'Зміст' })
    fireEvent.click(within(contents).getByRole('button', { name: 'Дози' }))
    expect(section('Дози').open).toBe(true)
    // The introduction is not a section of the article and is not in its contents.
    expect(within(contents).getAllByRole('button')).toHaveLength(2)

    const bar = screen.getByRole('textbox', { name: 'Знайти в статті' }).closest('section')!
    fireEvent.click(within(bar).getByRole('button', { name: 'Розгорнути всі' }))
    expect(section('Про статтю: джерела і скорочення').open).toBe(true)
    fireEvent.click(within(bar).getByRole('button', { name: 'Згорнути всі' }))
    expect(section('Дози').open).toBe(false)
  })

  it('leaves only the sections with the searched word, unfolded and marked', async () => {
    open()
    const search = await screen.findByRole('textbox', { name: 'Знайти в статті' })
    fireEvent.change(search, { target: { value: 'РИТУКСИМАБ' } })
    expect(section('Дози').open).toBe(true)
    expect(document.querySelector('mark')).toHaveTextContent('ритуксимаб')
    expect(screen.queryByText('Діагноз')).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Збігів: 1, розділів: 1')

    fireEvent.change(search, { target: { value: 'метотрексат' } })
    expect(screen.getByRole('status')).toHaveTextContent('нічого не знайдено')
    fireEvent.click(screen.getByRole('button', { name: 'Очистити пошук' }))
    expect(section('Дози').open).toBe(false)
  })
})
