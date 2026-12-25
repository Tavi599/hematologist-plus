import { Anchor, Badge, Card, Group, List, SimpleGrid, Stack, Text, Title } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { routes } from '../../app/routes'
import { readableUrl } from '../../lib/label-url'
import { currentLanguage } from '../../lib/i18n'
import classes from './EmergencyView.module.css'
import type { AlgorithmStep, Emergency, EmergencyDrug, EmergencySource, Point } from './types'

const sourceAnchor = (id: string) => `source-${id}`
const stepAnchor = (id: string) => `step-${id}`

/** HashRouter owns the hash, so a jump inside the page scrolls instead of changing the address. */
function jumpTo(id: string) {
  const target = document.getElementById(id)
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  target?.focus({ preventScroll: true })
}

/** Numbers of the sources a point rests on, as they stand in the list at the end of the page. */
export function SourceMarks({
  ids,
  all,
}: {
  ids: readonly string[]
  all: readonly EmergencySource[]
}) {
  const numbers = ids.flatMap((id) => {
    const index = all.findIndex((source) => source.id === id)
    return index < 0 ? [] : [{ id, number: index + 1, name: all[index]?.name ?? '' }]
  })
  return (
    <>
      {numbers.map(({ id, number, name }) => (
        <Anchor
          key={id}
          component="button"
          type="button"
          size="xs"
          c="dimmed"
          title={name}
          onClick={() => jumpTo(sourceAnchor(id))}
        >
          [{number}]
        </Anchor>
      ))}
    </>
  )
}

export function Points({
  points,
  all,
}: {
  points: readonly Point[]
  all: readonly EmergencySource[]
}) {
  const language = currentLanguage()
  if (points.length === 0) return null
  return (
    <List size="sm" spacing={4}>
      {points.map((point) => (
        <List.Item key={point.text.en}>
          {point.text[language]}{' '}
          {point.grade !== undefined && (
            <Badge size="xs" variant="light" color="gray" tt="none">
              {point.grade}
            </Badge>
          )}{' '}
          <SourceMarks ids={point.sources} all={all} />
        </List.Item>
      ))}
    </List>
  )
}

function Section({
  title,
  points,
  all,
  tone,
}: {
  title: string
  points: readonly Point[] | undefined
  all: readonly EmergencySource[]
  tone?: 'danger'
}) {
  if (points === undefined || points.length === 0) return null
  return (
    <Card withBorder component="section" className={tone === 'danger' ? classes.danger : undefined}>
      <Title order={2} size="h4" mb={6}>
        {title}
      </Title>
      <Points points={points} all={all} />
    </Card>
  )
}

function StepCard({
  step,
  number,
  entry,
}: {
  step: AlgorithmStep
  number: number
  entry: Emergency
}) {
  const { t } = useTranslation()
  const language = currentLanguage()
  const numberOf = (id: string) => entry.algorithm.findIndex((other) => other.id === id) + 1

  return (
    <li id={stepAnchor(step.id)} tabIndex={-1} className={classes.step}>
      <Card withBorder>
        <Group gap="xs" mb={6} wrap="wrap">
          <Badge circle size="lg" color="red">
            {number}
          </Badge>
          <Title order={3} size="h5">
            {step.title[language]}
          </Title>
          {step.timing !== undefined && (
            <Badge variant="light" color="red" tt="none">
              {step.timing[language]}
            </Badge>
          )}
        </Group>
        {step.actions.length > 0 && <Points points={step.actions} all={entry.sources} />}
        {step.branches !== undefined && step.branches.length > 0 && (
          <SimpleGrid
            cols={{ base: 1, sm: Math.min(step.branches.length, 3) }}
            spacing="xs"
            mt="xs"
          >
            {step.branches.map((branch) => {
              const next = branch.next
              return (
                <div key={branch.condition.en} className={classes.branch}>
                  <Text size="sm" fw={600} mb={4}>
                    {branch.condition[language]}
                  </Text>
                  <Points points={branch.actions} all={entry.sources} />
                  {next !== undefined && (
                    <Anchor
                      component="button"
                      type="button"
                      size="sm"
                      onClick={() => jumpTo(stepAnchor(next))}
                    >
                      → {t('emergencies.step', { number: numberOf(next) })}
                    </Anchor>
                  )}
                </div>
              )
            })}
          </SimpleGrid>
        )}
      </Card>
    </li>
  )
}

/** The numbered list the marks point to. */
export function SourceList({ sources }: { sources: readonly EmergencySource[] }) {
  const { t } = useTranslation()
  return (
    <section>
      <Title order={2} size="h5" mb={4}>
        {t('emergencies.section.sources')}
      </Title>
      <ol className={classes.sources}>
        {sources.map((source) => (
          <li key={source.id} id={sourceAnchor(source.id)} tabIndex={-1}>
            <Anchor href={readableUrl(source.url)} target="_blank" rel="noreferrer" size="xs">
              {source.name}
            </Anchor>
            <Text span size="xs" c="dimmed">
              {source.updatedOn !== undefined &&
                ` · ${t('emergencies.updatedOn', { date: source.updatedOn })}`}
              {` · ${t('emergencies.checkedOn', { date: source.checkedOn })}`}
            </Text>
          </li>
        ))}
      </ol>
    </section>
  )
}

function DrugRow({ drug, all }: { drug: EmergencyDrug; all: readonly EmergencySource[] }) {
  const { t } = useTranslation()
  const language = currentLanguage()
  return (
    <div className={classes.drug}>
      <Text component="dt" size="sm" fw={600}>
        {drug.name[language]}
      </Text>
      <dd>
        {drug.dose === null ? (
          <Text size="sm" c="dimmed">
            {t('emergencies.noDose')}
          </Text>
        ) : (
          <Text size="sm">{drug.dose[language]}</Text>
        )}
        {drug.note !== undefined && (
          <Text size="xs" c="dimmed">
            {drug.note[language]}
          </Text>
        )}
        <Group gap={6}>
          <SourceMarks ids={drug.sources} all={all} />
          {drug.regimenId !== undefined && (
            <Anchor
              component={Link}
              to={`${routes.calculator}?regimen=${drug.regimenId}`}
              size="xs"
              fw={600}
            >
              {t('febrileNeutropenia.calculate')} →
            </Anchor>
          )}
        </Group>
      </dd>
    </div>
  )
}

/**
 * One emergency on one page, nothing folded away: at the bedside there is no time to open cards.
 * The algorithm comes first, right after what it is; the explanations follow it.
 */
export function EmergencyView({ entry }: { entry: Emergency }) {
  const { t } = useTranslation()
  const language = currentLanguage()
  const all = entry.sources

  return (
    <Stack gap="sm">
      <div>
        <Title order={1}>{entry.title[language]}</Title>
        <Text size="sm">{entry.summary[language]}</Text>
      </div>

      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="sm">
        <Section title={t('emergencies.section.suspect')} points={entry.suspect} all={all} />
        <Section title={t('emergencies.section.workup')} points={entry.workup} all={all} />
      </SimpleGrid>

      <section>
        <Title order={2} size="h4" mb={6}>
          {t('emergencies.section.algorithm')}
        </Title>
        <ol className={classes.steps}>
          {entry.algorithm.map((step, index) => (
            <StepCard key={step.id} step={step} number={index + 1} entry={entry} />
          ))}
        </ol>
      </section>

      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="sm">
        <Section
          title={t('emergencies.section.escalate')}
          points={entry.escalate}
          all={all}
          tone="danger"
        />
        <Section
          title={t('emergencies.section.avoid')}
          points={entry.avoid}
          all={all}
          tone="danger"
        />
      </SimpleGrid>

      {entry.drugs.length > 0 && (
        <Card withBorder component="section">
          <Title order={2} size="h4" mb={6}>
            {t('emergencies.section.drugs')}
          </Title>
          {/* Not a table: on a phone the dose goes under the name instead of off the screen. */}
          <dl className={classes.drugs}>
            {entry.drugs.map((drug) => (
              <DrugRow key={drug.name.en} drug={drug} all={all} />
            ))}
          </dl>
        </Card>
      )}

      <Section title={t('emergencies.section.criteria')} points={entry.criteria} all={all} />
      <Section title={t('emergencies.section.monitoring')} points={entry.monitoring} all={all} />
      <Section title={t('emergencies.section.prevention')} points={entry.prevention} all={all} />
      <Section title={t('emergencies.section.remarks')} points={entry.remarks} all={all} />

      {entry.links !== undefined && entry.links.length > 0 && (
        <Group gap="md">
          {entry.links.map((link) => (
            <Anchor key={link.to} component={Link} to={link.to} size="sm">
              {link.label[language]} →
            </Anchor>
          ))}
        </Group>
      )}

      <SourceList sources={all} />
    </Stack>
  )
}
