import { act, fireEvent, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'

import i18n from '../../lib/i18n'
import type { EmergencyArticle } from '../../schemas/catalog'
import { renderWithProviders } from '../../test/render'
import { EmergencyArticleReader } from './EmergencyArticles'

const row = (section: EmergencyArticle['section'], body: string): EmergencyArticle => ({
  id: `x.${section}.uk`,
  emergency_id: 'x',
  language: 'uk',
  section,
  body,
  sort_order: 0,
})

describe('EmergencyArticleReader', () => {
  beforeEach(async () => {
    await act(() => i18n.changeLanguage('uk'))
  })

  it('opens on the decree and switches to another source', () => {
    renderWithProviders(
      <EmergencyArticleReader
        rows={[row('uptodate', '# Виклад\n\n## Другий'), row('moz', '# Наказ\n\n## Перший')]}
      />,
    )
    expect(screen.getByRole('heading', { name: 'Наказ' })).toBeInTheDocument()
    fireEvent.click(screen.getByText('UpToDate'))
    expect(screen.getByRole('heading', { name: 'Виклад' })).toBeInTheDocument()
  })

  it('says when the text is in the other language only', async () => {
    await act(() => i18n.changeLanguage('en'))
    renderWithProviders(<EmergencyArticleReader rows={[row('moz', '# Наказ\n\n## Перший')]} />)
    expect(screen.getByRole('heading', { name: 'Наказ' })).toBeInTheDocument()
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })
})
