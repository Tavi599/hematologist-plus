import { act, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import i18n from '../../lib/i18n'
import type { DrugInteractionRow } from '../../schemas/catalog'
import { renderWithProviders } from '../../test/render'
import { InteractionsPage } from './InteractionsPage'

const state = vi.hoisted(() => ({
  user: null as { id: string; email: string } | null,
  allowed: false,
  records: undefined as DrugInteractionRow[] | undefined,
  error: null as Error | null,
}))

vi.mock('../../lib/auth', () => ({
  useSessionUser: () => ({ user: state.user, loading: false }),
}))
vi.mock('../../lib/interaction-records', () => ({
  useInteractionAccess: () => ({ data: state.allowed, isLoading: false }),
  useInteractionRecords: (user: unknown) => ({
    data: user === null ? undefined : state.records,
    isError: state.error !== null,
    error: state.error,
  }),
}))
vi.mock('../../lib/use-catalog', () => {
  const drug = (id: string, uk: string) => ({
    id,
    name: { uk },
    trade_names: [],
    interactions: null,
  })
  const drugs = new Map(
    [drug('x', 'Іксомаб'), drug('y', 'Ігрекназол'), drug('z', 'Зетицин')].map((d) => [d.id, d]),
  )
  return { useCatalog: () => ({ data: { drugs }, isError: false, error: null }) }
})

const record: DrugInteractionRow = {
  id: 'fest.1',
  source: 'fest',
  side_a: ['x'],
  side_b: ['y'],
  level: 'avoid',
  effect: { uk: 'Підвищена концентрація.' },
  mechanism: null,
  action: { uk: 'Доза: уникати.' },
  original: { effect: 'Økt konsentrasjon.' },
  evidence: 'indirect',
  text_checked: false,
  sources: [{ name: 'FEST', checkedOn: '2026-12-24' }],
}
const open = () => renderWithProviders(<InteractionsPage />, { route: '/interactions?drugs=x,y,z' })

describe('InteractionsPage', () => {
  beforeEach(async () => {
    await act(() => i18n.changeLanguage('uk'))
    Object.assign(state, { user: null, allowed: false, records: [record], error: null })
  })

  it('does not exist for a visitor or for a colleague who is not on the list', () => {
    const { unmount } = open()
    expect(screen.queryByText('Взаємодії препаратів')).not.toBeInTheDocument()
    unmount()
    state.user = { id: 'u', email: 'colleague@example.com' }
    open()
    expect(screen.queryByText('Взаємодії препаратів')).not.toBeInTheDocument()
    expect(screen.queryByText(/Підвищена концентрація/)).not.toBeInTheDocument()
  })

  it('shows the found pair, and the others as having no data rather than as safe', () => {
    Object.assign(state, { user: { id: 'u', email: 'reader@example.com' }, allowed: true })
    open()
    expect(screen.getByText('Іксомаб + Ігрекназол')).toBeInTheDocument()
    expect(screen.getByText('уникати')).toBeInTheDocument()
    expect(screen.getByText(/Переклад ще не звірено/)).toBeInTheDocument()
    expect(screen.getByText('Немає даних: 2 пари')).toBeInTheDocument()
    expect(screen.getByText(/не означає, що поєднання безпечне/)).toBeInTheDocument()
  })

  it('gives no answer when the records did not load', () => {
    Object.assign(state, { user: { id: 'u', email: 'reader@example.com' }, allowed: true })
    state.records = undefined
    state.error = new Error('offline')
    open()
    expect(screen.getByText(/Перевірку не виконано/)).toBeInTheDocument()
    expect(screen.queryByText(/Немає даних/)).not.toBeInTheDocument()
  })
})
