import { act, fireEvent, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { demoCatalog } from '../../lib/catalog.fixture'
import { indexCatalog } from '../../lib/catalog-index'
import i18n from '../../lib/i18n'
import { withRegister } from '../../lib/register'
import type { RegimenItem } from '../../schemas/catalog'
import { renderWithProviders } from '../../test/render'
import { AddDrugForm } from './AddDrugForm'

const catalog = withRegister(indexCatalog(demoCatalog()), {
  updated: '2026-12-24',
  products: 2,
  drugs: [
    {
      id: 'reg.levothyroxine',
      uk: 'Левотироксин',
      brands: ['Еутирокс'],
      packs: [{ form: 'tablet', amount: 0.05 }],
      file: 'h03',
    },
    {
      id: 'reg.drotaverine',
      uk: 'Дротаверин',
      brands: ['Но-шпа'],
      packs: [{ form: 'ampoule', amount: 40, volume: 2 }],
      file: 'a03',
    },
  ],
})

async function pick(label: string, query: string, option: RegExp) {
  const field = screen.getByRole('combobox', { name: label })
  fireEvent.click(field)
  if (query !== '') fireEvent.change(field, { target: { value: query } })
  fireEvent.click(await screen.findByRole('option', { name: option }))
}

describe('AddDrugForm with a drug of the State Register', () => {
  const onAdd = vi.fn<(item: RegimenItem) => void>()
  const submit = () => screen.getByRole('button', { name: 'Додати' })

  beforeEach(async () => {
    onAdd.mockReset()
    await act(() => i18n.changeLanguage('uk'))
    renderWithProviders(<AddDrugForm catalog={catalog} onAdd={onAdd} sortOrder={0} />)
    fireEvent.click(screen.getByRole('button', { name: /Додати препарат/ }))
  })

  it('finds it by the brand and takes the dose in the unit of its packs', async () => {
    await pick('Препарат', 'еути', /Левотироксин/)
    fireEvent.change(screen.getByLabelText('Доза'), { target: { value: '50' } })
    fireEvent.click(submit())
    expect(onAdd).toHaveBeenCalledWith(
      expect.objectContaining({
        drug_id: 'reg.levothyroxine',
        dose_value: 50,
        dose_unit: 'mcg_flat',
        route: 'oral',
      }),
    )
  })

  it('does not guess the route of an ampoule', async () => {
    await pick('Препарат', 'но-шпа', /Дротаверин/)
    fireEvent.change(screen.getByLabelText('Доза'), { target: { value: '40' } })
    expect(submit()).toBeDisabled()
    await pick('Шлях введення', '', /внутрішньом/)
    fireEvent.click(submit())
    expect(onAdd).toHaveBeenCalledWith(expect.objectContaining({ route: 'intramuscular' }))
  })
})
