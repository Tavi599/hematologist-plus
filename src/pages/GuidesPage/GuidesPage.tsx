import { Card, SimpleGrid, Stack, Text, Title } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { routes } from '../../app/routes'
import { GUIDES } from '../../features/guides/registry'
import { currentLanguage } from '../../lib/i18n'

/** Supportive care and complications outside the emergencies. In the app itself, so it opens offline. */
export function GuidesPage() {
  const { t } = useTranslation()
  const language = currentLanguage()
  const guides = [...GUIDES].sort((a, b) =>
    a.title[language].localeCompare(b.title[language], language),
  )
  return (
    <Stack gap="sm">
      <Title order={1}>{t('guides.title')}</Title>
      <Text size="sm" c="dimmed">
        {t('guides.lead')}
      </Text>
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm">
        {guides.map((guide) => (
          <Card key={guide.id} withBorder component={Link} to={routes.guide(guide.id)} padding="sm">
            <Text fw={600}>{guide.title[language]}</Text>
            <Text size="sm" c="dimmed">
              {guide.summary[language]}
            </Text>
          </Card>
        ))}
      </SimpleGrid>
    </Stack>
  )
}
