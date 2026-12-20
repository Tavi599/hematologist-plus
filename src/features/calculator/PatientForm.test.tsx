import { act, fireEvent, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import i18n from '../../lib/i18n'
import { renderWithProviders } from '../../test/render'
import { PatientForm } from './PatientForm'

const birthDate = () => screen.getByLabelText('Дата народження')
const age = () => screen.getByLabelText(/Вік/)

describe('PatientForm age and birth date', () => {
  beforeEach(async () => {
    await act(() => i18n.changeLanguage('uk'))
  })

  it('counts the age from a whole birth date only, and locks it while the date is there', async () => {
    const onChange = vi.fn()
    renderWithProviders(<PatientForm onChange={onChange} />)

    // The year as the date field reports it keystroke by keystroke: no age of 2025 years.
    await act(async () => fireEvent.change(birthDate(), { target: { value: '0001-05-12' } }))
    expect(age()).not.toHaveValue('2025')
    expect(age()).not.toBeDisabled()

    await act(async () => fireEvent.change(birthDate(), { target: { value: '1957-05-12' } }))
    expect(age()).toBeDisabled()
    expect(age()).toHaveValue(
      String(new Date().getFullYear() - 1957 - (isBeforeBirthday() ? 1 : 0)),
    )
    expect(screen.getByText('з дати народження')).toBeInTheDocument()

    // Cleared again: the age can be typed by hand.
    await act(async () => fireEvent.change(birthDate(), { target: { value: '' } }))
    expect(age()).not.toBeDisabled()
  })
})

function isBeforeBirthday(): boolean {
  const now = new Date()
  return now.getMonth() + 1 < 5 || (now.getMonth() + 1 === 5 && now.getDate() < 12)
}
