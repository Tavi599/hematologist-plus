import {
  Alert,
  Anchor,
  Badge,
  Group,
  List,
  NumberInput,
  SimpleGrid,
  Stack,
  Text,
} from '@mantine/core'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import type { CatalogIndex } from '../../lib/catalog-index'
import type { CourseItem } from '../../lib/course-input'
import { regimenCautions } from '../../lib/cautions'
import { decimalInput } from '../../lib/decimal-input'
import { currentLanguage } from '../../lib/i18n'
import { localize } from '../../lib/localized'
import { CollapsibleCard } from '../calculator/CollapsibleCard'
import { baselineTests, type BaselineTest, type TestSource } from './baseline-tests'
import { checkCycle, cycleRule, fullDoseFrom, type CycleVerdict } from './check'
import type { CountBand } from './thresholds'

const COLOR: Record<CycleVerdict, string> = {
  start: 'green',
  caution: 'yellow',
  reduce: 'orange',
  delay: 'red',
}

const asCount = (value: string | number): number | null =>
  typeof value === 'number' && Number.isFinite(value) ? value : null

/**
 * May the cycle start today: the counts against the protocol's own thresholds, and what the
 * labels say of kidneys and liver. It changes no dose — the physician does, seeing why.
 */
export function CycleCheckCard({
  catalog,
  regimenId,
  cycleNumber,
}: {
  catalog: CatalogIndex
  regimenId: string | null
  cycleNumber: number
}) {
  const { t } = useTranslation()
  const language = currentLanguage()
  const [anc, setAnc] = useState<string | number>('')
  const [platelets, setPlatelets] = useState<string | number>('')
  if (regimenId === null) return null

  const rule = cycleRule(regimenId, cycleNumber)
  const organs = regimenCautions(catalog, regimenId, ['renal', 'hepatic'])
  if (rule === null && organs.length === 0) return null

  const result =
    rule === null
      ? null
      : checkCycle(rule, cycleNumber, { anc: asCount(anc), platelets: asCount(platelets) })
  const firstCycle = rule?.firstCycleAnyCounts === true && cycleNumber === 1

  /** «≥ 75» or, where the protocol writes it strictly, «> 75». */
  const limit = (bands: readonly CountBand[]) => {
    const band = fullDoseFrom(bands)
    if (band === null) return t('cycleCheck.noThreshold')
    return t('cycleCheck.fullDose', { count: `${band.orEqual ? '>' : '≥'} ${band.below}` })
  }
  const line = (key: 'anc' | 'platelets') => {
    const band = result?.[key] ?? null
    return band === null ? null : (
      <Text size="sm">
        <b>{t(`cycleCheck.${key}`)}:</b> {band.text[language]}
      </Text>
    )
  }

  return (
    <CollapsibleCard title={t('cycleCheck.title')} hint={t('cycleCheck.hint')}>
      <Stack gap="xs">
        {rule === null || result === null ? (
          <Text size="sm" c="dimmed">
            {t('cycleCheck.noRule')}
          </Text>
        ) : (
          <>
            {firstCycle ? (
              <Text size="sm">{t('cycleCheck.firstCycle')}</Text>
            ) : (
              <SimpleGrid cols={{ base: 1, xs: 2 }} spacing="xs">
                <NumberInput
                  label={t('cycleCheck.ancLabel')}
                  description={limit(rule.anc)}
                  value={anc}
                  onChange={setAnc}
                  min={0}
                  max={200}
                  {...decimalInput()}
                  decimalScale={2}
                />
                <NumberInput
                  label={t('cycleCheck.plateletsLabel')}
                  description={limit(rule.platelets)}
                  value={platelets}
                  onChange={setPlatelets}
                  min={0}
                  max={3000}
                  {...decimalInput()}
                  decimalScale={0}
                />
              </SimpleGrid>
            )}
            {!firstCycle && result.verdict !== null && (
              <Alert
                color={COLOR[result.verdict]}
                title={t(`cycleCheck.verdict.${result.verdict}`)}
                role="status"
              >
                {line('anc')}
                {line('platelets')}
                {result.verdict === 'start' && <Text size="sm">{t('cycleCheck.startNote')}</Text>}
              </Alert>
            )}
            {(rule.notes || rule.marrowException) && (
              <List size="sm" spacing={4}>
                {rule.marrowException && <List.Item>{t('cycleCheck.marrow')}</List.Item>}
                {rule.notes?.map((note) => (
                  <List.Item key={note.en}>{note[language]}</List.Item>
                ))}
              </List>
            )}
            <Text size="xs" c="dimmed">
              {t('cycleCheck.source')}{' '}
              <Anchor href={rule.source.url} target="_blank" rel="noreferrer" size="xs">
                {rule.source.name}
              </Anchor>
              . {t('cycleCheck.noDoseChange')}
            </Text>
          </>
        )}
        {organs.length > 0 && (
          <Stack gap={4}>
            <Text size="sm" fw={600}>
              {t('cycleCheck.organs')}
            </Text>
            <List size="sm" spacing={4}>
              {organs.flatMap((entry) =>
                entry.cautions.map((caution, index) => (
                  <List.Item key={`${entry.drugId}-${index}`}>
                    <Badge size="xs" variant="light" mr={6} tt="none">
                      {t(`cycleCheck.organ.${caution.condition as 'renal' | 'hepatic'}`)}
                    </Badge>
                    <b>{localize(catalog.drugs.get(entry.drugId)!.name, language)}:</b>{' '}
                    <Text
                      span
                      inherit
                      fw={600}
                      c={caution.level === 'contraindicated' ? 'red' : undefined}
                    >
                      {t(`cautionLevel.${caution.level}`)}
                    </Text>
                    {'. '}
                    {localize(caution.notes, language)}{' '}
                    <Anchor href={caution.source.url} target="_blank" rel="noreferrer" size="xs">
                      {caution.source.name}
                    </Anchor>
                  </List.Item>
                )),
              )}
            </List>
          </Stack>
        )}
      </Stack>
    </CollapsibleCard>
  )
}

function Sources({ sources }: { sources: readonly TestSource[] }) {
  return (
    <Group gap={8} wrap="wrap">
      {sources.map((source) => (
        <Anchor key={source.url} href={source.url} target="_blank" rel="noreferrer" size="xs">
          {source.name}
        </Anchor>
      ))}
    </Group>
  )
}

function Tests({ title, tests }: { title: string; tests: readonly BaselineTest[] }) {
  const language = currentLanguage()
  if (tests.length === 0) return null
  return (
    <Stack gap={4}>
      <Text size="sm" fw={600}>
        {title}
      </Text>
      <List size="sm" spacing={6}>
        {tests.map((entry) => (
          <List.Item key={entry.id}>
            <Text size="sm" fw={500}>
              {entry.test[language]}
            </Text>
            <Text size="sm">{entry.why[language]}</Text>
            <Sources sources={entry.sources} />
          </List.Item>
        ))}
      </List>
    </Stack>
  )
}

/** What to check before the first dose, by the main drugs of the course. */
export function BaselineTestsCard({ items }: { items: readonly CourseItem[] }) {
  const { t } = useTranslation()
  const { byDrug, common } = baselineTests(
    items
      .filter((entry) => entry.item.role === 'main')
      .map((entry) => ({
        drugId: entry.item.drug_id,
        route: entry.item.route,
        doseValue: entry.item.dose_value,
        doseUnit: entry.item.dose_unit,
      })),
  )
  if (common.length === 0) return null
  return (
    <CollapsibleCard title={t('cycleCheck.tests.title')} hint={t('cycleCheck.tests.hint')}>
      <Stack gap="sm">
        <Tests title={t('cycleCheck.tests.byDrug')} tests={byDrug} />
        <Tests title={t('cycleCheck.tests.common')} tests={common} />
      </Stack>
    </CollapsibleCard>
  )
}
