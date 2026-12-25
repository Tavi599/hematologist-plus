import { Card, Stack, Text } from '@mantine/core'
import { useTranslation } from 'react-i18next'

import { MODERATE_AZOLES, STRONG_AZOLES, type AzoleInteraction } from './azole-interactions'
import { Fold } from './Fold'
import { SourceLine } from './SourceLine'

function Row({ row }: { row: AzoleInteraction }) {
  const { t } = useTranslation()
  return (
    <Card withBorder padding="sm" component="article">
      <Stack gap={4}>
        <Text size="sm" fw={700}>
          {row.partner}
        </Text>
        <Text size="sm">{row.effect}</Text>
        <Text size="sm">
          <Text span size="sm" fw={600}>
            {t('afav.azoles.strong')} ({STRONG_AZOLES}):
          </Text>{' '}
          {row.strong}
        </Text>
        <Text size="sm">
          <Text span size="sm" fw={600}>
            {t('afav.azoles.moderate')} ({MODERATE_AZOLES}):
          </Text>{' '}
          {row.moderate}
        </Text>
        <SourceLine ids={row.sources} />
      </Stack>
    </Card>
  )
}

/** Azoles against haematological drugs, folded; a query leaves only the matching rows, opened. */
export function AzoleInteractionsBlock({
  rows,
  forceOpen,
}: {
  rows: AzoleInteraction[]
  forceOpen: boolean
}) {
  const { t } = useTranslation()
  if (rows.length === 0) return null
  return (
    <Fold title={t('afav.azoles.title')} defaultOpen={forceOpen}>
      <Text size="xs" c="dimmed">
        {t('afav.azoles.hint')}
      </Text>
      {rows.map((row) => (
        <Row row={row} key={row.id} />
      ))}
    </Fold>
  )
}
