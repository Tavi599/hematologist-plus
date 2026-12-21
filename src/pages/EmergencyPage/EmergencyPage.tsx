import { Alert, Anchor, Stack, Text } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router'

import { routes } from '../../app/routes'
import { EmergencyView } from '../../features/emergencies/EmergencyView'
import { emergencyById } from '../../features/emergencies/registry'

export function EmergencyPage() {
  const { t } = useTranslation()
  const { id = '' } = useParams()
  const entry = emergencyById(id)

  return (
    <Stack gap="sm">
      <Anchor component={Link} to={routes.emergencies} size="sm">
        ← {t('emergencies.title')}
      </Anchor>
      {entry === undefined ? (
        <Alert color="yellow" variant="light">
          <Text size="sm">{t('emergencies.unknown')}</Text>
        </Alert>
      ) : (
        <EmergencyView entry={entry} />
      )}
    </Stack>
  )
}
