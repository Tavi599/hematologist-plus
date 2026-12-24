import {
  Alert,
  Anchor,
  Badge,
  Card,
  Group,
  List,
  Loader,
  MultiSelect,
  Spoiler,
  Stack,
  Text,
  Title,
} from '@mantine/core'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router'

import { INTERACTIONS } from '../../features/antibacterials/interactions'
import { useSessionUser } from '../../lib/auth'
import { searchKey } from '../../lib/drug-options'
import { currentLanguage } from '../../lib/i18n'
import {
  checkInteractions,
  type CheckResult,
  type Finding,
  type PairResult,
} from '../../lib/interaction-check'
import { useInteractionAccess, useInteractionRecords } from '../../lib/interaction-records'
import { localize } from '../../lib/localized'
import { useCatalog } from '../../lib/use-catalog'
import type { Drug, DrugInteractionRow } from '../../schemas/catalog'
import type { CheckerLevel } from '../../schemas/common'
import { NotFoundPage } from '../NotFoundPage/NotFoundPage'

const COLOR: Record<CheckerLevel, string> = {
  contraindicated: 'red',
  avoid: 'red',
  dose_adjust: 'orange',
  caution: 'yellow',
  no_action: 'gray',
}

/**
 * The interaction checker. While it is being polished only the readers named in the database see
 * it; for anyone else the address leads nowhere, as if there were no such page.
 */
export function InteractionsPage() {
  const { t } = useTranslation()
  const { user, loading } = useSessionUser()
  const access = useInteractionAccess(user)
  const allowed = access.data === true
  const records = useInteractionRecords(allowed ? user : null)
  const catalog = useCatalog()
  const drugs = useMemo(() => [...(catalog.data?.drugs.values() ?? [])], [catalog.data])

  if (loading || access.isLoading) return <Loader />
  if (!allowed) return <NotFoundPage />
  return (
    <Stack>
      <Title order={1}>{t('interactions.title')}</Title>
      <Text c="dimmed">{t('interactions.lead')}</Text>
      {/* Without every record the answer "no data" would be a lie, so there is no answer. */}
      {records.isError || catalog.isError ? (
        <Alert color="red" title={t('interactions.loadError')}>
          {(records.error ?? catalog.error)?.message}
        </Alert>
      ) : records.data === undefined || catalog.data === undefined ? (
        <Loader />
      ) : records.data.length === 0 ? (
        <Alert color="red">{t('interactions.empty')}</Alert>
      ) : (
        <Checker drugs={drugs} records={records.data} />
      )}
    </Stack>
  )
}

function Checker({ drugs, records }: { drugs: Drug[]; records: DrugInteractionRow[] }) {
  const { t } = useTranslation()
  const language = currentLanguage()
  // The choice lives in the address: it survives a reload and holds nothing about a patient.
  const [params, setParams] = useSearchParams()
  const chosen = useMemo(() => {
    const byId = new Map(drugs.map((drug) => [drug.id, drug]))
    const ids = (params.get('drugs') ?? '').split(',')
    return ids.flatMap((id) => byId.get(id) ?? [])
  }, [drugs, params])
  const options = useMemo(
    () =>
      drugs
        .map((drug) => ({ value: drug.id, label: localize(drug.name, language) }))
        .sort((a, b) => a.label.localeCompare(b.label, language)),
    [drugs, language],
  )
  const search = useMemo(
    () =>
      new Map(
        drugs.map((drug) => [
          drug.id,
          searchKey([drug.name.uk, drug.name.en, ...drug.trade_names].join(' ')),
        ]),
      ),
    [drugs],
  )
  const result = useMemo(() => checkInteractions(chosen, records, INTERACTIONS), [chosen, records])

  return (
    <>
      <MultiSelect
        label={t('interactions.drugs')}
        placeholder={chosen.length === 0 ? t('interactions.placeholder') : undefined}
        data={options}
        value={chosen.map((drug) => drug.id)}
        onChange={(ids) =>
          setParams(ids.length === 0 ? {} : { drugs: ids.join(',') }, { replace: true })
        }
        filter={({ options: all, search: query }) =>
          all.filter(
            (option) =>
              'value' in option && (search.get(option.value) ?? '').includes(searchKey(query)),
          )
        }
        nothingFoundMessage={t('interactions.nothingFound')}
        searchable
        clearable
        hidePickedOptions
      />
      {chosen.length < 2 ? (
        <Text c="dimmed">{t('interactions.chooseTwo')}</Text>
      ) : (
        <Results result={result} />
      )}
      <Text size="xs" c="dimmed">
        {t('interactions.attribution')}
      </Text>
    </>
  )
}

function Results({ result }: { result: CheckResult }) {
  const { t } = useTranslation()
  const language = currentLanguage()
  return (
    <Stack>
      {result.pairs.map((pair) => (
        <PairCard key={`${pair.a.id}+${pair.b.id}`} pair={pair} />
      ))}
      {result.noData.length > 0 && (
        <Alert
          color="blue"
          variant="light"
          title={t('interactions.noData', { count: result.noData.length })}
        >
          <Text size="sm">{t('interactions.noDataHint')}</Text>
          <List size="sm" mt="xs">
            {result.noData.map(([a, b]) => (
              <List.Item key={`${a.id}+${b.id}`}>
                {localize(a.name, language)} + {localize(b.name, language)}
              </List.Item>
            ))}
          </List>
        </Alert>
      )}
    </Stack>
  )
}

function LevelBadge({ level }: { level: CheckerLevel | null }) {
  const { t } = useTranslation()
  return (
    <Badge color={level === null ? 'grape' : COLOR[level]} variant="light">
      {level === null ? t('interactions.ungraded') : t(`interactions.level.${level}`)}
    </Badge>
  )
}

function PairCard({ pair }: { pair: PairResult }) {
  const { t } = useTranslation()
  const language = currentLanguage()
  return (
    <Card withBorder component="section">
      <Stack gap="sm">
        <Group gap="xs">
          <LevelBadge level={pair.level} />
          <Title order={2} size="h5">
            {localize(pair.a.name, language)} + {localize(pair.b.name, language)}
          </Title>
        </Group>
        {pair.disagree && (
          <Text size="sm" c="orange">
            {t('interactions.disagree')}
          </Text>
        )}
        {pair.findings.map((finding) => (
          <FindingBlock key={finding.key} finding={finding} withLevel={pair.findings.length > 1} />
        ))}
      </Stack>
    </Card>
  )
}

function FindingBlock({ finding, withLevel }: { finding: Finding; withLevel: boolean }) {
  const { t } = useTranslation()
  const language = currentLanguage()
  const line = (label: string, text: Finding['action']) =>
    text !== null && (
      <Text size="sm" style={{ whiteSpace: 'pre-line' }}>
        <Text span fw={600}>
          {label}:{' '}
        </Text>
        {localize(text, language)}
      </Text>
    )
  const { original } = finding
  return (
    <Stack gap={4}>
      {withLevel && (
        <Group gap="xs">
          <LevelBadge level={finding.level} />
        </Group>
      )}
      {line(t('interactions.effect'), finding.effect)}
      {line(t('interactions.action'), finding.action)}
      {line(t('interactions.mechanism'), finding.mechanism)}
      {finding.evidence !== null && (
        <Text size="xs" c="dimmed">
          {t('interactions.evidence')}: {t(`interactions.evidenceKind.${finding.evidence}`)}
        </Text>
      )}
      {finding.sources.map((source) => (
        <Text key={source.name} size="xs" c="dimmed">
          {source.url === undefined ? (
            source.name
          ) : (
            <Anchor href={source.url} target="_blank" rel="noreferrer" size="xs">
              {source.name}
            </Anchor>
          )}
          {source.version !== undefined && `, ${source.version}`}
        </Text>
      ))}
      {!finding.textChecked && (
        <Text size="xs" c="orange">
          {t('interactions.unchecked')}
        </Text>
      )}
      {original !== null && (
        <Spoiler
          maxHeight={0}
          showLabel={t('interactions.showOriginal')}
          hideLabel={t('interactions.hideOriginal')}
          styles={{ control: { fontSize: 'var(--mantine-font-size-xs)' } }}
        >
          <Text size="xs" lang="no" style={{ whiteSpace: 'pre-line' }}>
            {[original.effect, original.action, original.mechanism]
              .filter((text) => text !== undefined)
              .join('\n')}
          </Text>
        </Spoiler>
      )}
    </Stack>
  )
}
