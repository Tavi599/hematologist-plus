import {
  Alert,
  Badge,
  Card,
  Group,
  Loader,
  SegmentedControl,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useSearchParams } from 'react-router'

import { routes } from '../../app/routes'
import { drugOptions, findDrugOptions, matchedBrand } from '../../lib/drug-options'
import { formatDate } from '../../lib/format'
import { currentLanguage } from '../../lib/i18n'
import { useRegister } from '../../lib/register'
import type { RegisterIndex } from '../../schemas/register'

const SHOWN = 100

/** Every medicine registered in Ukraine, searched by substance or by brand. */
export function DrugsPage() {
  const { t } = useTranslation()
  const register = useRegister()

  return (
    <Stack>
      <Title order={1}>{t('register.title')}</Title>
      <Text c="dimmed">{t('register.lead')}</Text>
      {register.data ? (
        <RegisterList register={register.data} />
      ) : register.isError ? (
        <Alert color="yellow">{t('register.loadError')}</Alert>
      ) : (
        <Loader />
      )}
    </Stack>
  )
}

function RegisterList({ register }: { register: RegisterIndex }) {
  const { t } = useTranslation()
  const language = currentLanguage()
  // The query lives in the address, so coming back from a medicine finds the list as it was.
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const national = params.get('list') === 'national'
  const patch = (name: string, value: string) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (value === '') next.delete(name)
        else next.set(name, value)
        return next
      },
      { replace: true },
    )

  const byId = useMemo(
    () => new Map(register.drugs.map((drug) => [drug.id, drug])),
    [register.drugs],
  )
  const options = useMemo(
    () =>
      drugOptions(
        [],
        language,
        register.drugs.filter((drug) => !national || drug.national === true),
      ),
    [register.drugs, language, national],
  )
  const found = useMemo(() => findDrugOptions(options, query, Infinity), [options, query])

  return (
    <Stack gap="sm">
      <TextInput
        label={t('register.field')}
        placeholder={t('register.placeholder')}
        value={query}
        onChange={(event) => patch('q', event.currentTarget.value)}
      />
      <SegmentedControl
        aria-label={t('register.filter')}
        value={national ? 'national' : 'all'}
        onChange={(value) => patch('list', value === 'national' ? 'national' : '')}
        data={[
          { value: 'all', label: t('register.all') },
          { value: 'national', label: t('register.national') },
        ]}
        style={{ alignSelf: 'flex-start' }}
      />
      <Text size="sm" c="dimmed">
        {found.length === 0 ? t('register.nothing') : t('register.found', { count: found.length })}
      </Text>
      {found.slice(0, SHOWN).map((option) => {
        const drug = byId.get(option.value)!
        const brand = matchedBrand(drug.brands, query)
        const others = drug.brands.filter((name) => name !== brand).slice(0, 6)
        return (
          <Card key={drug.id} withBorder padding="xs" component={Link} to={routes.drug(drug.id)}>
            <Group justify="space-between" gap="xs">
              <Text fw={600}>{option.label}</Text>
              <Group gap={4}>
                {drug.national && (
                  <Badge size="sm" variant="light">
                    {t('register.nationalBadge')}
                  </Badge>
                )}
                {drug.homeopathic && (
                  <Badge size="sm" variant="light" color="gray">
                    {t('register.homeopathicBadge')}
                  </Badge>
                )}
              </Group>
            </Group>
            <Text size="xs" c="dimmed">
              {drug.en !== undefined && drug.en !== option.label ? drug.en : ''}
              {drug.atc !== undefined ? ` ${drug.atc}` : ''}
            </Text>
            {drug.brands.length > 0 && (
              <Text size="sm">
                {brand !== null && (
                  <Text span fw={600} size="sm">
                    {brand}
                    {others.length > 0 ? ', ' : ''}
                  </Text>
                )}
                {others.join(', ')}
                {drug.brands.length > others.length + (brand === null ? 0 : 1) ? '…' : ''}
              </Text>
            )}
          </Card>
        )
      })}
      {found.length > SHOWN && (
        <Text size="sm" c="dimmed">
          {t('register.showing', { count: SHOWN })}
        </Text>
      )}
      <Text size="xs" c="dimmed">
        {t('register.updated', {
          date: formatDate(register.updated, language),
          products: register.products,
        })}{' '}
        {t('register.source')}
      </Text>
    </Stack>
  )
}
