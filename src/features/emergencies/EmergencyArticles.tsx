import { Alert, Card, Loader, Stack, Text, Title } from '@mantine/core'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useEmergencyArticles } from '../../lib/articles'
import { useSessionUser } from '../../lib/auth'
import { currentLanguage } from '../../lib/i18n'
import { resolveLocalized } from '../../lib/localized'
import { ArticleReader } from '../../pages/DiseaseDetailPage/ArticleReader'
import type { EmergencyArticle } from '../../schemas/catalog'
import { EMERGENCY_ARTICLE_SECTIONS, type EmergencyArticleSection } from '../../schemas/common'
import { SignInPanel } from '../auth/SignInPanel'

/**
 * Official documents and longer texts behind an emergency, for the department only. The algorithm
 * above stays open: it must work at night without a password and without a connection.
 */
export function EmergencyArticles({ emergencyId }: { emergencyId: string }) {
  const { t } = useTranslation()
  const { user, loading } = useSessionUser()
  const { data, error } = useEmergencyArticles(emergencyId, user !== null)

  if (user !== null && data !== undefined) {
    return data.length === 0 ? (
      <Text c="dimmed">{t('auth.articleEmpty')}</Text>
    ) : (
      <EmergencyArticleReader rows={data} />
    )
  }
  return (
    <Card withBorder>
      <Stack gap="sm">
        <Title order={2} size="h4">
          {t('emergencies.articles.title')}
        </Title>
        {user === null && !loading && (
          <>
            <Text c="dimmed" size="sm">
              {t('emergencies.articles.locked')}
            </Text>
            <SignInPanel />
          </>
        )}
        {user !== null && error !== null && <Alert color="red">{error.message}</Alert>}
        {(loading || (user !== null && error === null)) && <Loader size="sm" />}
      </Stack>
    </Card>
  )
}

export function EmergencyArticleReader({ rows }: { rows: readonly EmergencyArticle[] }) {
  const { t } = useTranslation()
  const choices = EMERGENCY_ARTICLE_SECTIONS.filter((name) =>
    rows.some((row) => row.section === name),
  )
  const [picked, setPicked] = useState<EmergencyArticleSection | null>(null)
  const [open, setOpen] = useState<readonly string[]>([])
  const section = picked ?? choices[0]!
  const { text, isFallback } = resolveLocalized(
    Object.fromEntries(
      rows.filter((row) => row.section === section).map((row) => [row.language, row.body]),
    ),
    currentLanguage(),
  )

  return (
    <section>
      {isFallback && (
        <Alert color="gray" variant="light" mb="sm">
          {t('diseaseDetail.otherLanguage')}
        </Alert>
      )}
      <ArticleReader
        markdown={text}
        section={section}
        choices={choices}
        onSelect={(next) => {
          setPicked(next)
          setOpen([])
        }}
        open={open}
        onToggle={(id, opened) =>
          setOpen((ids) => (opened ? [...new Set([...ids, id])] : ids.filter((x) => x !== id)))
        }
        onSetOpen={setOpen}
      />
    </section>
  )
}
