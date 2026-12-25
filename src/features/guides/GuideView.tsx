import { Anchor, Card, Group, Stack, Table, Text, Title } from '@mantine/core'
import { Link } from 'react-router'

import { currentLanguage } from '../../lib/i18n'
import { Points, SourceList, SourceMarks } from '../emergencies/EmergencyView'
import classes from '../emergencies/EmergencyView.module.css'
import type { Guide, GuideSection } from './types'

function SectionCard({ section, guide }: { section: GuideSection; guide: Guide }) {
  const language = currentLanguage()
  const { table } = section
  return (
    <Card
      withBorder
      component="section"
      className={section.tone === 'danger' ? classes.danger : undefined}
    >
      <Title order={2} size="h4" mb={6}>
        {section.title[language]}
      </Title>
      {table !== undefined && (
        <Table.ScrollContainer minWidth={table.columns.length > 2 ? 560 : 320}>
          <Table striped withTableBorder verticalSpacing={6} fz="sm">
            <Table.Thead>
              <Table.Tr>
                {table.columns.map((column) => (
                  <Table.Th key={column.en}>{column[language]}</Table.Th>
                ))}
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {table.rows.map((line) => (
                <Table.Tr key={line.cells.map((cell) => cell.en).join('|')}>
                  {line.cells.map((cell, index) => (
                    <Table.Td key={table.columns[index]?.en} fw={index === 0 ? 600 : undefined}>
                      {cell[language]}{' '}
                      {index === line.cells.length - 1 && (
                        <SourceMarks ids={line.sources} all={guide.sources} />
                      )}
                    </Table.Td>
                  ))}
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      )}
      {section.points !== undefined && <Points points={section.points} all={guide.sources} />}
    </Card>
  )
}

/** One guide on one page, nothing folded away. */
export function GuideView({ guide }: { guide: Guide }) {
  const language = currentLanguage()
  return (
    <Stack gap="sm">
      <div>
        <Title order={1}>{guide.title[language]}</Title>
        <Text size="sm">{guide.summary[language]}</Text>
      </div>
      {guide.sections.map((section) => (
        <SectionCard key={section.id} section={section} guide={guide} />
      ))}
      {guide.links !== undefined && (
        <Group gap="md">
          {guide.links.map((link) => (
            <Anchor key={link.to} component={Link} to={link.to} size="sm">
              {link.label[language]} →
            </Anchor>
          ))}
        </Group>
      )}
      <SourceList sources={guide.sources} />
    </Stack>
  )
}
