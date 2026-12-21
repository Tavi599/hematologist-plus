import { act, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'

import { App } from '../../app/App'
import i18n from '../../lib/i18n'
import { renderWithProviders } from '../../test/render'
import { EmergencyView } from './EmergencyView'
import { emergenciesByGroup } from './registry'
import { text, type Emergency } from './types'

const point = (uk: string, en: string) => ({ text: text(uk, en), sources: ['s'] })

const ENTRY: Emergency = {
  id: 'example',
  group: 'metabolic',
  title: text('Приклад', 'Example'),
  summary: text('Для перевірки.', 'For the test.'),
  keywords: ['EX'],
  suspect: [point('ознака', 'a sign')],
  workup: [point('аналіз', 'a test')],
  algorithm: [
    {
      id: 'first',
      title: text('Перше', 'First'),
      timing: text('негайно', 'at once'),
      actions: [point('дія', 'an action')],
      branches: [
        { condition: text('якщо гірше', 'if worse'), actions: [], next: 'second' },
        { condition: text('якщо краще', 'if better'), actions: [point('чекати', 'wait')] },
      ],
    },
    { id: 'second', title: text('Друге', 'Second'), actions: [point('ще дія', 'more')] },
  ],
  drugs: [{ name: text('Засіб', 'Agent'), dose: null, sources: ['s'] }],
  escalate: [point('ВРІТ', 'ICU')],
  avoid: [point('не це', 'not this')],
  sources: [{ id: 's', name: 'Source', url: 'https://example.org', checkedOn: '2026-12-21' }],
}

describe('EmergencyView', () => {
  beforeEach(async () => {
    await act(() => i18n.changeLanguage('uk'))
  })

  it('shows the steps in order, a fork with its arrow and a drug without a dose', () => {
    renderWithProviders(<EmergencyView entry={ENTRY} />)
    expect(screen.getByRole('heading', { name: 'Приклад' })).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Перше',
      'Друге',
    ])
    expect(screen.getByText('негайно')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '→ крок 2' })).toBeInTheDocument()
    expect(screen.getByText(/без розрахунку/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Source' })).toHaveAttribute(
      'href',
      'https://example.org',
    )
  })
})

describe('emergency pages', () => {
  beforeEach(async () => {
    await act(() => i18n.changeLanguage('uk'))
  })

  it('lists the emergencies and links the febrile neutropenia algorithm', () => {
    renderWithProviders(<App />, { route: '/emergencies' })
    expect(screen.getByRole('heading', { name: 'Невідкладні стани' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Фебрильна нейтропенія/ })).toHaveAttribute(
      'href',
      '/diseases?section=febrile-neutropenia',
    )
  })

  it('says so when the address names no known emergency', () => {
    renderWithProviders(<App />, { route: '/emergencies/nope' })
    expect(screen.getByText('Такого стану в переліку немає.')).toBeInTheDocument()
  })

  it('groups entries in the order of the groups', () => {
    const other: Emergency = { ...ENTRY, id: 'other', group: 'transfusion' }
    expect(emergenciesByGroup([other, ENTRY], 'uk').map(({ group }) => group)).toEqual([
      'metabolic',
      'transfusion',
    ])
  })
})
