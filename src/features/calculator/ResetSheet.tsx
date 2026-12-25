import { Button, Group, Modal, Stack, Text } from '@mantine/core'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

/** The red button that empties the sheet. It asks first: what is cleared cannot be brought back. */
export function ResetSheet({ warning, onReset }: { warning: string; onReset: () => void }) {
  const { t } = useTranslation()
  const [asking, setAsking] = useState(false)

  return (
    <>
      <Button size="xs" color="red" onClick={() => setAsking(true)}>
        {t('resetSheet.button')}
      </Button>
      <Modal opened={asking} onClose={() => setAsking(false)} title={t('resetSheet.title')}>
        <Stack gap="sm">
          <Text size="sm">{warning}</Text>
          <Group justify="flex-end" gap="xs">
            <Button variant="default" onClick={() => setAsking(false)} data-autofocus>
              {t('resetSheet.cancel')}
            </Button>
            <Button
              color="red"
              onClick={() => {
                setAsking(false)
                onReset()
              }}
            >
              {t('resetSheet.confirm')}
            </Button>
          </Group>
        </Stack>
      </Modal>
    </>
  )
}
