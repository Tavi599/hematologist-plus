import { fireEvent, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { demoCatalog } from '../../lib/catalog.fixture'
import { indexCatalog } from '../../lib/catalog-index'
import { emptyCatalog } from '../../schemas/catalog'
import { renderWithProviders } from '../../test/render'

import { CycleCheckCard } from './CycleCheck'

function catalog() {
  const demo = demoCatalog()
  const rows = { ...emptyCatalog(), ...demo }
  const regimenId = rows.regimens[0]!.id
  const drugId = rows.regimen_items.find(
    (item) => item.regimen_id === regimenId && item.drug_id !== null,
  )!.drug_id
  rows.drugs = rows.drugs.map((drug) =>
    drug.id === drugId
      ? {
          ...drug,
          cautions: [
            {
              condition: 'hepatic' as const,
              level: 'contraindicated' as const,
              notes: { uk: 'Білірубін > 85 мкмоль/л', en: 'Bilirubin > 85 µmol/L' },
              source: { name: 'Label', url: 'https://example.org/', checkedOn: '2026-12-25' },
            },
          ],
        }
      : drug,
  )
  return { index: indexCatalog(rows), regimenId }
}

describe('CycleCheckCard', () => {
  afterEach(() => window.localStorage.clear())

  it('says a drug is contraindicated, not only at which bilirubin', () => {
    const { index, regimenId } = catalog()
    renderWithProviders(<CycleCheckCard catalog={index} regimenId={regimenId} cycleNumber={1} />)
    fireEvent.click(screen.getByRole('button', { name: /Чи можна починати цикл/ }))
    expect(screen.getByText('протипоказано')).toBeInTheDocument()
    expect(screen.getByText(/Білірубін > 85/)).toBeInTheDocument()
  })

  it('shows nothing until a regimen is chosen', () => {
    const { index } = catalog()
    renderWithProviders(<CycleCheckCard catalog={index} regimenId={null} cycleNumber={1} />)
    expect(screen.queryByText(/Чи можна починати цикл/)).toBeNull()
  })
})
