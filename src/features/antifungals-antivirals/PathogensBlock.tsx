import { Card, List, Stack, Text } from '@mantine/core'
import { useTranslation } from 'react-i18next'

import { CLASSES, SOURCES, type SourceId } from './agents'
import { Fold } from './Fold'
import { PATHOGEN_TOPICS, type PathogenSection } from './pathogens'
import { SourceLine } from './SourceLine'

function Section({ section }: { section: PathogenSection }) {
  const { t } = useTranslation()
  const classes = CLASSES.filter((cls) => section.classIds.includes(cls.id))
  const sources: SourceId[] = [...new Set(section.points.map((point) => point.src))]
  return (
    <Card withBorder padding="sm" component="article">
      <Stack gap={6}>
        <Text size="sm" fw={700}>
          {section.title}
        </Text>
        {PATHOGEN_TOPICS.map((topic) => {
          const own = section.points.filter((point) => point.topic === topic)
          if (own.length === 0) return null
          return (
            <Stack gap={2} key={topic}>
              <Text
                size="xs"
                fw={700}
                c={topic === 'discrepancy' || topic === 'avoid' ? 'orange' : 'dimmed'}
                tt="uppercase"
              >
                {t(`afav.pathogens.topic.${topic}`)}
              </Text>
              <List size="sm" spacing={2}>
                {own.map((point) => (
                  <List.Item key={point.text}>
                    {point.text}
                    {sources.length > 1 && (
                      <Text span size="xs" c="dimmed">
                        {' '}
                        [{SOURCES[point.src].tag}]
                      </Text>
                    )}
                  </List.Item>
                ))}
              </List>
            </Stack>
          )
        })}
        {classes.length > 0 && (
          <Text size="xs" c="dimmed">
            {t('afav.pathogens.seeClass')} {classes.map((cls) => `«${cls.title}»`).join(', ')}
          </Text>
        )}
        <SourceLine ids={sources} />
      </Stack>
    </Card>
  )
}

/** Treatment by pathogen, folded; a query leaves only the matching points, opened. */
export function PathogensBlock({
  sections,
  forceOpen,
}: {
  sections: PathogenSection[]
  forceOpen: boolean
}) {
  const { t } = useTranslation()
  if (sections.length === 0) return null
  return (
    <Fold title={t('afav.pathogens.title')} defaultOpen={forceOpen}>
      <Text size="xs" c="dimmed">
        {t('afav.pathogens.hint')}
      </Text>
      {sections.map((section) => (
        <Section section={section} key={section.id} />
      ))}
    </Fold>
  )
}
