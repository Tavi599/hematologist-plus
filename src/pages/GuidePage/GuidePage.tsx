import { Alert, Anchor, Stack, Text } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router'

import { routes } from '../../app/routes'
import { GuideView } from '../../features/guides/GuideView'
import { guideById } from '../../features/guides/registry'

export function GuidePage() {
  const { t } = useTranslation()
  const { id = '' } = useParams()
  const guide = guideById(id)

  return (
    <Stack gap="sm">
      <Anchor component={Link} to={routes.guides} size="sm">
        ← {t('guides.title')}
      </Anchor>
      {guide === undefined ? (
        <Alert color="yellow" variant="light">
          <Text size="sm">{t('guides.unknown')}</Text>
        </Alert>
      ) : (
        <GuideView guide={guide} />
      )}
    </Stack>
  )
}
