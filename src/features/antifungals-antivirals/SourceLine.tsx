import { Anchor, Text } from '@mantine/core'
import { useTranslation } from 'react-i18next'

import { SOURCES, type SourceId } from './agents'

export function SourceLine({ ids }: { ids: SourceId[] }) {
  const { t } = useTranslation()
  return (
    <Text size="xs" c="dimmed">
      {t('afav.sources')}{' '}
      {ids.map((id, index) => (
        <span key={id}>
          {index > 0 && '; '}
          <Anchor href={SOURCES[id].url} target="_blank" rel="noreferrer" size="xs">
            {SOURCES[id].label}
          </Anchor>{' '}
          ({t('afav.checkedOn')} {SOURCES[id].checkedOn})
        </span>
      ))}
    </Text>
  )
}
