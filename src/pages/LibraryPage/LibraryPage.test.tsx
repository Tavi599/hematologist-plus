import { act, fireEvent, screen, waitFor, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import i18n from '../../lib/i18n'
import { renderWithProviders } from '../../test/render'
import { LibraryPage } from './LibraryPage'

const state = vi.hoisted(() => ({
  user: null as { id: string; email: string } | null,
  rows: [] as unknown[],
  mutateAsync: null as unknown as (upload: unknown) => Promise<void>,
  saveDetails: null as unknown as (change: unknown) => Promise<void>,
  removeVersion: null as unknown as (example: unknown) => void,
}))

vi.mock('../../lib/auth', () => ({
  useSessionUser: () => ({ user: state.user, loading: false }),
  signIn: vi.fn(),
  isAuthConfigured: true,
}))

vi.mock('../../lib/proposals', () => ({
  useIsAdmin: () => ({ data: false }),
}))

vi.mock('../../lib/sheet-examples', () => ({
  useSheetExamples: () => ({ data: state.rows, isError: false, error: null }),
  useCreateSheetExample: () => ({ mutateAsync: state.mutateAsync }),
  useDeleteSheetExample: () => ({ mutate: vi.fn(), isPending: false }),
  useDeleteSheetExampleVersion: () => ({ mutate: state.removeVersion, isPending: false }),
  useUpdateSheetExampleDetails: () => ({ mutateAsync: state.saveDetails, isPending: false }),
  downloadSheetExample: vi.fn(),
  fetchGoogleSheet: vi.fn(),
  SheetExampleError: class extends Error {},
}))

const xlsx = (name: string) => new File(['PK'], name)

function drop(target: Element, file: File) {
  const dataTransfer = { files: [file], types: ['Files'], dropEffect: 'none' }
  fireEvent.dragOver(target, { dataTransfer })
  fireEvent.drop(target, { dataTransfer })
}

describe('LibraryPage', () => {
  beforeEach(async () => {
    await act(() => i18n.changeLanguage('uk'))
    state.user = null
    state.rows = []
    state.mutateAsync = vi.fn(async () => {})
    state.saveDetails = vi.fn(async () => {})
    state.removeVersion = vi.fn()
  })

  it('asks for a sign-in before the library is shown', () => {
    renderWithProviders(<LibraryPage />)
    expect(screen.getByText('Бібліотека доступна після входу акаунтом відділення.')).toBeVisible()
  })

  it('takes a file dragged onto the form and names the course after it', () => {
    state.user = { id: '22222222-2222-4222-8222-222222222222', email: 'doctor@example.com' }
    renderWithProviders(<LibraryPage />)
    expect(screen.getByText(/doctor@example\.com/)).toBeVisible()

    drop(screen.getByRole('button', { name: /Перетягніть сюди файл/ }), xlsx('R-CHOP Амєлін.xlsx'))

    expect(screen.getByText('R-CHOP Амєлін.xlsx')).toBeVisible()
    expect(screen.getByLabelText(/Назва курсу/)).toHaveValue('R-CHOP Амєлін')
    expect(screen.getByRole('button', { name: 'Додати в бібліотеку' })).toBeEnabled()

    fireEvent.click(screen.getByRole('button', { name: 'Прибрати файл' }))
    expect(screen.queryByText('R-CHOP Амєлін.xlsx')).toBeNull()
  })

  it('refuses a file that is not .xlsx', () => {
    state.user = { id: '22222222-2222-4222-8222-222222222222', email: 'doctor@example.com' }
    renderWithProviders(<LibraryPage />)
    drop(screen.getByRole('button', { name: /Перетягніть сюди файл/ }), xlsx('лист.pdf'))
    expect(screen.getByText('Це не файл .xlsx або його не вдалося прочитати.')).toBeVisible()
  })

  it('makes a new version of an example, starting from what it says now', async () => {
    state.user = { id: AUTHOR, email: 'doctor@example.com' }
    state.rows = [version(1, 'Амєлін К.В.', 'перша'), version(2, 'Амєлін К.В.', 'друга')]
    renderWithProviders(<LibraryPage />)

    fireEvent.click(screen.getByRole('button', { name: 'Оновити' }))
    expect(screen.getByLabelText(/Назва курсу/)).toHaveValue('R-CHOP-21')
    expect(screen.getByLabelText('Примітка')).toHaveValue('друга')

    drop(screen.getByRole('button', { name: /Перетягніть сюди файл/ }), xlsx('новий.xlsx'))
    fireEvent.click(screen.getByRole('button', { name: 'Зберегти нову версію' }))
    await waitFor(() => expect(state.mutateAsync).toHaveBeenCalledTimes(1))
    const upload = vi.mocked(state.mutateAsync).mock.calls[0]![0] as {
      update: { exampleId: string; latest: { version: number } }
    }
    expect(upload.update.exampleId).toBe(EXAMPLE)
    expect(upload.update.latest.version).toBe(2)
  })

  it('corrects the patient and note of a saved version without a new file', async () => {
    state.user = { id: AUTHOR, email: 'doctor@example.com' }
    state.rows = [version(1, 'Амєлін', 'перша')]
    renderWithProviders(<LibraryPage />)

    fireEvent.click(screen.getByRole('button', { name: 'Змінити опис' }))
    const card = screen.getByText('Зберегти').closest('div.mantine-Stack-root') as HTMLElement
    fireEvent.change(within(card).getByLabelText('ПІБ'), {
      target: { value: 'Амєлін Костянтин Вікторович' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Зберегти' }))
    await waitFor(() => expect(state.saveDetails).toHaveBeenCalledTimes(1))
    expect(vi.mocked(state.saveDetails).mock.calls[0]![0]).toEqual({
      id: '33333333-3333-4333-8333-333333333331',
      draft: { courseName: 'R-CHOP-21', patientName: 'Амєлін Костянтин Вікторович', note: 'перша' },
    })
  })

  it('offers no correction of a version to a colleague who neither made it nor started it', () => {
    state.user = { id: '44444444-4444-4444-8444-444444444444', email: 'colleague@example.com' }
    state.rows = [version(1, 'Амєлін', 'перша')]
    renderWithProviders(<LibraryPage />)
    expect(screen.queryByRole('button', { name: 'Змінити опис' })).not.toBeInTheDocument()
  })

  it('removes the version shown on its own, the others kept', () => {
    state.user = { id: AUTHOR, email: 'doctor@example.com' }
    state.rows = [version(1, 'Амєлін К.В.', 'перша'), version(2, 'Амєлін К.В.', 'друга')]
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    renderWithProviders(<LibraryPage />)

    expect(screen.getByRole('button', { name: 'Видалити весь приклад' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Видалити версію 2' }))
    expect(vi.mocked(state.removeVersion).mock.calls[0]![0]).toMatchObject({ version: 2 })
  })

  it('shows every version of an example, the earlier one marked, and what changed', () => {
    state.user = { id: AUTHOR, email: 'doctor@example.com' }
    state.rows = [version(1, 'Амєлін К.В.', 'перша'), version(2, 'Амєлін К.В.', 'друга')]
    renderWithProviders(<LibraryPage />)

    expect(screen.getByText('Версія 2 · поточна')).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: 'Що змінилось від версії 1' }))
    expect(screen.getByText(/− .*Преднізолон 100 мг/)).toBeInTheDocument()
    expect(screen.getByText(/\+ .*Преднізолон 90 мг/)).toBeInTheDocument()
  })
})

const AUTHOR = '22222222-2222-4222-8222-222222222222'
const EXAMPLE = '33333333-3333-4333-8333-333333333331'

/** A row of the table: version 1 carries its own id as the example's. */
function version(number: number, patient: string, note: string) {
  return {
    id: `33333333-3333-4333-8333-33333333333${number}`,
    created_at: `2026-12-2${number}T10:00:00Z`,
    author_id: AUTHOR,
    author_email: 'doctor@example.com',
    course_name: 'R-CHOP-21',
    patient_name: patient,
    note,
    file_name: `v${number}.xlsx`,
    file_path: `${AUTHOR}/v${number}.xlsx`,
    file_size: 100,
    source_url: null,
    parsed: {
      version: 1,
      startDate: '2026-12-22',
      sheets: [
        {
          name: 'д1',
          kind: 'infusion',
          date: '2026-12-22',
          orders: [
            {
              what: number === 1 ? 'Преднізолон 100 мг' : 'Преднізолон 90 мг',
              how: 'в/в',
              hours: [11],
              days: [1],
            },
          ],
        },
      ],
    },
    example_id: EXAMPLE,
    version: number,
  }
}
