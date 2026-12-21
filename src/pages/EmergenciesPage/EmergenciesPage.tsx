import { Card, SimpleGrid, Stack, Text, TextInput, Title } from '@mantine/core'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { routes } from '../../app/routes'
import { EMERGENCIES, emergenciesByGroup } from '../../features/emergencies/registry'
import { EMERGENCY_GROUPS } from '../../features/emergencies/types'
import { currentLanguage } from '../../lib/i18n'

interface Tile {
  key: string
  to: string
  title: string
  summary: string
  haystack: string
}

/**
 * The emergencies of the department, by what goes wrong. Everything is in the app itself, not in
 * the database, so the page opens offline and without signing in.
 */
export function EmergenciesPage() {
  const { t } = useTranslation()
  const language = currentLanguage()
  const [query, setQuery] = useState('')
  const wanted = query.trim().toLowerCase()

  // Febrile neutropenia has had its own algorithm since before this page: it is linked, not copied.
  const febrile: Tile = {
    key: 'febrile-neutropenia',
    to: `${routes.diseases}?section=febrile-neutropenia`,
    title: t('febrileNeutropenia.title'),
    summary: t('emergencies.febrileHint'),
    haystack: 'febrile neutropenia fn mascc фебрильна нейтропенія',
  }
  const written = emergenciesByGroup(EMERGENCIES, language)
  const groups = EMERGENCY_GROUPS.map((group) => ({
    group,
    tiles: [
      ...(group === 'infection' ? [febrile] : []),
      ...(written.find((found) => found.group === group)?.entries ?? []).map((entry) => ({
        key: entry.id,
        to: routes.emergency(entry.id),
        title: entry.title[language],
        summary: entry.summary[language],
        haystack: [entry.title.uk, entry.title.en, ...entry.keywords].join(' '),
      })),
    ].filter(
      (tile) => wanted === '' || `${tile.title} ${tile.haystack}`.toLowerCase().includes(wanted),
    ),
  })).filter(({ tiles }) => tiles.length > 0)

  return (
    <Stack gap="sm">
      <Title order={1}>{t('emergencies.title')}</Title>
      <Text size="sm" c="dimmed">
        {t('emergencies.lead')}
      </Text>
      <TextInput
        aria-label={t('emergencies.search')}
        placeholder={t('emergencies.search')}
        value={query}
        onChange={(event) => setQuery(event.currentTarget.value)}
        maw={420}
      />
      {groups.length === 0 && <Text c="dimmed">{t('emergencies.none')}</Text>}
      {groups.map(({ group, tiles }) => (
        <Stack key={group} gap={6} component="section">
          <Title order={2} size="h4">
            {t(`emergencies.group.${group}`)}
          </Title>
          <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="sm">
            {tiles.map((tile) => (
              <Card key={tile.key} withBorder component={Link} to={tile.to} padding="sm">
                <Text fw={600}>{tile.title}</Text>
                <Text size="sm" c="dimmed" lineClamp={3}>
                  {tile.summary}
                </Text>
              </Card>
            ))}
          </SimpleGrid>
        </Stack>
      ))}
    </Stack>
  )
}
