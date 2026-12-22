import { Alert, Anchor, Group, Stack, Text } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router'

import { routes } from '../../app/routes'
import { EmergencyArticles } from '../../features/emergencies/EmergencyArticles'
import { EmergencyView } from '../../features/emergencies/EmergencyView'
import { emergencyById } from '../../features/emergencies/registry'
import { isAuthConfigured } from '../../lib/auth'

const ARTICLES_ANCHOR = 'emergency-articles'

export function EmergencyPage() {
  const { t } = useTranslation()
  const { id = '' } = useParams()
  const entry = emergencyById(id)
  const hasArticles = isAuthConfigured && (entry?.articles ?? []).length > 0

  return (
    <Stack gap="sm">
      <Group justify="space-between" gap="xs">
        <Anchor component={Link} to={routes.emergencies} size="sm">
          ← {t('emergencies.title')}
        </Anchor>
        {hasArticles && (
          // A button: on a hash router an ordinary `#` link would be read as a change of page.
          <Anchor
            component="button"
            type="button"
            size="sm"
            onClick={() =>
              document.getElementById(ARTICLES_ANCHOR)?.scrollIntoView({ block: 'start' })
            }
          >
            {t('emergencies.articles.title')} ↓
          </Anchor>
        )}
      </Group>
      {entry === undefined ? (
        <Alert color="yellow" variant="light">
          <Text size="sm">{t('emergencies.unknown')}</Text>
        </Alert>
      ) : (
        <EmergencyView entry={entry} />
      )}
      {hasArticles && (
        <div id={ARTICLES_ANCHOR} style={{ scrollMarginTop: 60 }}>
          <EmergencyArticles key={id} emergencyId={id} />
        </div>
      )}
    </Stack>
  )
}
