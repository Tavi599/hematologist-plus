import { Card, Collapse, Stack, Text, Title, UnstyledButton } from '@mantine/core'
import { useState, type ReactNode } from 'react'

/** A card whose heading folds and unfolds its content. */
export function Fold({
  title,
  children,
  defaultOpen = false,
  id,
}: {
  title: string
  children: ReactNode
  defaultOpen?: boolean
  id?: string
}) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <Card withBorder component="section" id={id} style={{ scrollMarginTop: 60 }}>
      <UnstyledButton
        onClick={() => setOpen((shown) => !shown)}
        aria-expanded={open}
        w="100%"
        style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}
      >
        <Title order={3} size="h4">
          {title}
        </Title>
        <Text c="dimmed" aria-hidden>
          {open ? '▴' : '▾'}
        </Text>
      </UnstyledButton>
      <Collapse expanded={open}>
        <Stack gap="xs" pt={6}>
          {children}
        </Stack>
      </Collapse>
    </Card>
  )
}
