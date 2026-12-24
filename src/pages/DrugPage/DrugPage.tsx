import {
  Alert,
  Anchor,
  Badge,
  Card,
  Group,
  List,
  Loader,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router'

import { routes } from '../../app/routes'
import { searchKey } from '../../lib/drug-options'
import { formatDate } from '../../lib/format'
import { currentLanguage } from '../../lib/i18n'
import { likiControlUrl } from '../../lib/label-url'
import { localize } from '../../lib/localized'
import {
  registerLabelUrl,
  registerName,
  useRegister,
  useRegisterDetails,
  useRegisterNotes,
} from '../../lib/register'
import type { RegisterDrug, RegisterNote, RegisterProduct } from '../../schemas/register'

/** One substance of the State Register: its brands, every registered product and their labels. */
export function DrugPage() {
  const { t } = useTranslation()
  const { id } = useParams()
  const register = useRegister()
  const drug = register.data?.drugs.find((entry) => entry.id === id)

  return (
    <Stack>
      <Anchor component={Link} to={routes.drugs} size="sm">
        ← {t('register.back')}
      </Anchor>
      {drug ? (
        <RegisterEntry key={drug.id} drug={drug} />
      ) : register.data ? (
        <Alert color="gray">{t('register.unknown')}</Alert>
      ) : register.isError ? (
        <Alert color="yellow">{t('register.loadError')}</Alert>
      ) : (
        <Loader />
      )}
    </Stack>
  )
}

/** With more products than this a field to narrow them is worth its place. */
const MANY = 8

function RegisterEntry({ drug }: { drug: RegisterDrug }) {
  const { t } = useTranslation()
  const details = useRegisterDetails(drug.file)
  const note = useRegisterNotes().data?.find((entry) => entry.id === drug.id)
  const [query, setQuery] = useState('')
  const language = currentLanguage()
  const title = localize(registerName(drug), language)
  const entry = details.data?.[drug.id]
  const q = searchKey(query)
  const shown = (entry?.products ?? []).filter((product) =>
    searchKey(`${product.trade} ${product.form} ${product.maker}`).includes(q),
  )

  return (
    <Stack>
      <div>
        <Title order={1}>{title}</Title>
        <Text c="dimmed">
          {[drug.en === title ? undefined : drug.en, drug.atc].filter(Boolean).join(' · ')}
        </Text>
      </div>
      <Group gap="xs">
        {drug.national && <Badge variant="light">{t('register.nationalBadge')}</Badge>}
        {drug.card !== undefined && (
          <Badge variant="light" color="teal">
            {t('register.cardBadge')}
          </Badge>
        )}
        {drug.homeopathic && (
          <Badge variant="light" color="gray">
            {t('register.homeopathicBadge')}
          </Badge>
        )}
      </Group>

      {note && <LabelNote note={note} />}

      {drug.brands.length > 0 && (
        <section>
          <Title order={2} size="h4">
            {t('register.brands')}
          </Title>
          <Text>{drug.brands.join(', ')}</Text>
        </section>
      )}

      {details.isError && !entry && <Alert color="yellow">{t('register.loadError')}</Alert>}
      {details.isPending && <Loader />}

      {entry?.national && (
        <section>
          <Title order={2} size="h4">
            {t('register.nationalForms')}
          </Title>
          {entry.national.map((form) => (
            <Text key={form} size="sm">
              {form}
            </Text>
          ))}
        </section>
      )}

      {entry && (
        <Stack gap="xs">
          <Title order={2} size="h4">
            {t('register.products')}
            {entry.products.length > 0 ? ` (${entry.products.length})` : ''}
          </Title>
          {entry.products.length === 0 && <Text>{t('register.noProducts')}</Text>}
          {entry.products.length > MANY && (
            <TextInput
              aria-label={t('register.filterProducts')}
              placeholder={t('register.filterProducts')}
              value={query}
              onChange={(event) => setQuery(event.currentTarget.value)}
            />
          )}
          {shown.map((product, index) => (
            // One certificate may stand on several rows, so the number alone is no key.
            <ProductCard key={`${product.number}-${index}`} product={product} />
          ))}
        </Stack>
      )}
      <Text size="xs" c="dimmed">
        {t('register.source')}
      </Text>
    </Stack>
  )
}

function LabelNote({ note }: { note: RegisterNote }) {
  const { t } = useTranslation()
  const { source } = note
  return (
    <Card withBorder component="section">
      <Stack gap="xs">
        <Title order={2} size="h4">
          {t('register.note.title')}
        </Title>
        <Text size="sm" c="dimmed">
          {t('register.note.notice')}
        </Text>
        <List lang="uk">
          {note.adult.map((line) => (
            <List.Item key={line}>{line}</List.Item>
          ))}
        </List>
        {note.giving !== undefined && (
          <Text>
            <b>{t('register.note.giving')}:</b> <span lang="uk">{note.giving}</span>
          </Text>
        )}
        {note.organ !== undefined && (
          <Text>
            <b>{t('register.note.organ')}:</b> <span lang="uk">{note.organ}</span>
          </Text>
        )}
        {note.warning !== undefined && (
          <Alert color="yellow" lang="uk">
            {note.warning}
          </Alert>
        )}
        <Text size="sm">
          {t('register.note.source')}:{' '}
          <Anchor href={registerLabelUrl(source.label)} target="_blank" rel="noreferrer" inherit>
            {source.trade}, {source.number}
          </Anchor>{' '}
          ({formatDate(source.checked, currentLanguage())})
        </Text>
      </Stack>
    </Card>
  )
}

function ProductCard({ product }: { product: RegisterProduct }) {
  const { t } = useTranslation()
  const language = currentLanguage()
  return (
    <Card withBorder padding="xs">
      <Group justify="space-between" gap="xs" align="baseline">
        <Text fw={600}>{product.trade}</Text>
        <Group gap="md">
          {product.label !== undefined && (
            <Anchor
              href={registerLabelUrl(product.label)}
              target="_blank"
              rel="noreferrer"
              size="sm"
              aria-label={`${t('register.label')}: ${product.trade}`}
            >
              {t('register.label')}
            </Anchor>
          )}
          <Anchor
            href={likiControlUrl(product.trade)}
            target="_blank"
            rel="noreferrer"
            size="sm"
            title={t('register.likiControlHint')}
            aria-label={`${t('register.likiControl')}: ${product.trade}`}
          >
            {t('register.likiControl')}
          </Anchor>
        </Group>
      </Group>
      <Text size="sm">{product.form}</Text>
      {product.contents !== undefined && (
        <Text size="xs">
          {t('register.contents')}: {product.contents}
        </Text>
      )}
      <Text size="xs" c="dimmed">
        {[
          [product.maker, product.country].filter(Boolean).join(', '),
          product.number,
          product.until === undefined
            ? undefined
            : t('register.until', { date: formatDate(product.until, language) }),
          product.dispensing,
        ]
          .filter(Boolean)
          .join(' · ')}
      </Text>
    </Card>
  )
}
