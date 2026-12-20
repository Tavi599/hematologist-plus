import {
  Alert,
  Badge,
  Button,
  Card,
  Collapse,
  FileInput,
  Group,
  SegmentedControl,
  Stack,
  Table,
  Text,
  Textarea,
  TextInput,
  Title,
} from '@mantine/core'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'

import { routes } from '../../app/routes'
import { SignInPanel } from '../../features/auth/SignInPanel'
import { formatDays } from '../../features/calculator/parse-days'
import { useSessionUser, type SessionUser } from '../../lib/auth'
import { personalInDraft } from '../../lib/course-draft'
import { formatDate } from '../../lib/format'
import { initialFreeSheet, loadFreeSheet, saveFreeSheet } from '../../lib/free-sheet-draft'
import { currentLanguage, type DynamicTranslate } from '../../lib/i18n'
import { useIsAdmin } from '../../lib/proposals'
import { exampleText, exampleToManualRows } from '../../lib/sheet-example-parse'
import {
  downloadSheetExample,
  fetchGoogleSheet,
  SheetExampleError,
  useCreateSheetExample,
  useDeleteSheetExample,
  useSheetExamples,
} from '../../lib/sheet-examples'
import { clockOfHour } from '../../lib/row-plan'
import { sheetExampleDraftSchema, type SheetExample } from '../../schemas/sheet-examples'

/**
 * The department's library of finished sheets: an .xlsx corrected by hand, or a Google Sheets
 * document, kept with the course it is for. Every colleague who is signed in sees the whole
 * library; the file is downloaded as it was uploaded, and its orders can be opened as a free
 * sheet to be changed and printed again.
 */
export function LibraryPage() {
  const { t } = useTranslation()
  const { user, loading } = useSessionUser()

  return (
    <Stack>
      <Title order={1}>{t('library.title')}</Title>
      <Text c="dimmed">{t('library.intro')}</Text>
      {user === null ? (
        loading ? null : (
          <SignInPanel reason={t('library.signInReason')} />
        )
      ) : (
        <SignedIn user={user} />
      )}
    </Stack>
  )
}

function SignedIn({ user }: { user: SessionUser }) {
  const { t } = useTranslation()
  const examples = useSheetExamples(user)
  const isAdmin = useIsAdmin(user).data ?? false
  const [query, setQuery] = useState('')

  const shown = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    if (words.length === 0) return examples.data ?? []
    return (examples.data ?? []).filter((example) => {
      const haystack = [
        example.course_name,
        example.patient_name ?? '',
        example.note ?? '',
        example.author_email,
        example.file_name,
        exampleText(example.parsed),
      ]
        .join('\n')
        .toLowerCase()
      return words.every((word) => haystack.includes(word))
    })
  }, [examples.data, query])

  return (
    <>
      <UploadForm user={user} />
      <Stack gap="sm">
        <Group justify="space-between" align="flex-end" wrap="wrap">
          <Title order={2} size="h4">
            {t('library.list')}
          </Title>
          <TextInput
            w={320}
            placeholder={t('library.search')}
            aria-label={t('library.search')}
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
          />
        </Group>
        {examples.isError && <Alert color="red">{(examples.error as Error).message}</Alert>}
        {examples.data && shown.length === 0 && (
          <Text c="dimmed">{t(query ? 'library.nothingFound' : 'library.empty')}</Text>
        )}
        {shown.map((example) => (
          <ExampleCard
            key={example.id}
            example={example}
            canDelete={isAdmin || example.author_id === user.id}
          />
        ))}
      </Stack>
    </>
  )
}

type Source = 'file' | 'google'

function UploadForm({ user }: { user: SessionUser }) {
  const { t } = useTranslation()
  const tu = t as unknown as DynamicTranslate
  const create = useCreateSheetExample(user)
  const [source, setSource] = useState<Source>('file')
  const [file, setFile] = useState<File | null>(null)
  const [link, setLink] = useState('')
  const [courseName, setCourseName] = useState('')
  const [patientName, setPatientName] = useState('')
  const [note, setNote] = useState('')
  const [problem, setProblem] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [saved, setSaved] = useState(false)

  const draft = sheetExampleDraftSchema.safeParse({ courseName, patientName, note })
  const ready = draft.success && (source === 'file' ? file !== null : link.trim() !== '')

  const submit = async () => {
    if (!draft.success) return
    setBusy(true)
    setProblem(null)
    setSaved(false)
    try {
      const bytes =
        source === 'file' ? new Uint8Array(await file!.arrayBuffer()) : await fetchGoogleSheet(link)
      const fileName =
        source === 'file'
          ? file!.name
          : `${draft.data.courseName.replace(/[\\/:*?"<>|]/g, ' ')}.xlsx`
      await create.mutateAsync({
        ...draft.data,
        bytes,
        fileName,
        sourceUrl: source === 'google' ? link.trim() : null,
      })
      setFile(null)
      setLink('')
      setCourseName('')
      setPatientName('')
      setNote('')
      setSaved(true)
    } catch (cause) {
      setProblem(
        cause instanceof SheetExampleError
          ? tu(`library.errors.${cause.code}`)
          : (cause as Error).message,
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card withBorder component="section">
      <Stack gap="sm">
        <Title order={2} size="h4">
          {t('library.addTitle')}
        </Title>
        <Text size="xs" c="dimmed">
          {t('library.authorHint', { email: user.email })}
        </Text>
        <SegmentedControl
          w="fit-content"
          value={source}
          onChange={(value) => setSource(value as Source)}
          data={[
            { value: 'file', label: t('library.fromFile') },
            { value: 'google', label: t('library.fromGoogle') },
          ]}
          aria-label={t('library.source')}
        />
        {source === 'file' ? (
          <FileInput
            label={t('library.file')}
            accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            value={file}
            onChange={(next) => {
              setFile(next)
              // The course is usually named in the file name: offered, not forced.
              if (next && courseName === '') setCourseName(next.name.replace(/\.xlsx$/i, ''))
            }}
            clearable
          />
        ) : (
          <TextInput
            label={t('library.googleLink')}
            description={t('library.googleHint')}
            placeholder="https://docs.google.com/spreadsheets/d/…"
            value={link}
            onChange={(event) => setLink(event.currentTarget.value)}
          />
        )}
        <TextInput
          label={t('library.courseName')}
          required
          maxLength={200}
          value={courseName}
          onChange={(event) => setCourseName(event.currentTarget.value)}
        />
        <TextInput
          label={t('library.patientName')}
          maxLength={200}
          value={patientName}
          onChange={(event) => setPatientName(event.currentTarget.value)}
        />
        <Textarea
          label={t('library.note')}
          rows={2}
          maxLength={5000}
          value={note}
          onChange={(event) => setNote(event.currentTarget.value)}
        />
        {problem && <Alert color="red">{problem}</Alert>}
        {saved && <Alert color="green">{t('library.saved')}</Alert>}
        <Group>
          <Button onClick={() => void submit()} disabled={!ready} loading={busy}>
            {t('library.add')}
          </Button>
        </Group>
      </Stack>
    </Card>
  )
}

function ExampleCard({ example, canDelete }: { example: SheetExample; canDelete: boolean }) {
  const { t } = useTranslation()
  const language = currentLanguage()
  const navigate = useNavigate()
  const remove = useDeleteSheetExample()
  const [open, setOpen] = useState(false)
  const [problem, setProblem] = useState<string | null>(null)
  const parsed = example.parsed
  const orders = parsed?.sheets.reduce((sum, sheet) => sum + sheet.orders.length, 0) ?? 0

  const openAsFreeSheet = () => {
    if (!parsed) return
    if (loadFreeSheet() !== null && !window.confirm(t('library.replaceFreeSheet'))) return
    saveFreeSheet(
      {
        ...initialFreeSheet(),
        fullName: example.patient_name ?? '',
        startDate: parsed.startDate ?? initialFreeSheet().startDate,
        rows: exampleToManualRows(parsed),
      },
      personalInDraft(),
    )
    void navigate(routes.freeSheet)
  }

  return (
    <Card withBorder>
      <Stack gap="xs">
        <Group justify="space-between" wrap="wrap" gap="xs">
          <Text fw={600}>{example.course_name}</Text>
          {parsed && (
            <Group gap={4}>
              <Badge variant="light">{t('library.tabs', { count: parsed.sheets.length })}</Badge>
              <Badge variant="light" color="gray">
                {t('library.orders', { count: orders })}
              </Badge>
            </Group>
          )}
        </Group>
        {example.patient_name && (
          <Text size="sm">
            {t('library.patientName')}: {example.patient_name}
          </Text>
        )}
        {example.note && (
          <Text size="sm" style={{ whiteSpace: 'pre-wrap' }}>
            {example.note}
          </Text>
        )}
        <Text size="xs" c="dimmed">
          {t('library.author')}: {example.author_email} ·{' '}
          {formatDate(example.created_at.slice(0, 10), language)} · {example.file_name}
        </Text>
        {problem && <Alert color="red">{problem}</Alert>}
        <Group gap="xs">
          <Button
            size="xs"
            variant="light"
            onClick={() =>
              void downloadSheetExample(example).catch((cause: unknown) =>
                setProblem((cause as Error).message),
              )
            }
          >
            {t('library.download')}
          </Button>
          <Button size="xs" variant="light" disabled={orders === 0} onClick={openAsFreeSheet}>
            {t('library.openFreeSheet')}
          </Button>
          {parsed && (
            <Button size="xs" variant="subtle" onClick={() => setOpen((value) => !value)}>
              {t(open ? 'library.hidePreview' : 'library.preview')}
            </Button>
          )}
          {canDelete && (
            <Button
              size="xs"
              variant="subtle"
              color="red"
              loading={remove.isPending}
              onClick={() => {
                if (window.confirm(t('library.confirmDelete', { name: example.course_name }))) {
                  remove.mutate(example)
                }
              }}
            >
              {t('library.delete')}
            </Button>
          )}
        </Group>
        {parsed && (
          <Collapse expanded={open}>
            <Stack gap="sm">
              {parsed.sheets.map((sheet, index) => (
                <Stack key={index} gap={4}>
                  <Text size="sm" fw={500}>
                    {sheet.name}
                    {sheet.date ? ` · ${formatDate(sheet.date, language)}` : ''}
                  </Text>
                  {sheet.orders.length === 0 ? (
                    <Text size="xs" c="dimmed">
                      {t('library.noOrders')}
                    </Text>
                  ) : (
                    <Table.ScrollContainer minWidth={480}>
                      <Table withTableBorder striped fz="xs">
                        <Table.Tbody>
                          {sheet.orders.map((order, row) => (
                            <Table.Tr key={row}>
                              <Table.Td style={{ whiteSpace: 'pre-wrap' }}>{order.what}</Table.Td>
                              <Table.Td>{order.how}</Table.Td>
                              <Table.Td>
                                {sheet.kind === 'infusion'
                                  ? order.hours.map(clockOfHour).join(', ')
                                  : `${t('calculator.plan.daysShort')} ${formatDays(order.days)}`}
                              </Table.Td>
                            </Table.Tr>
                          ))}
                        </Table.Tbody>
                      </Table>
                    </Table.ScrollContainer>
                  )}
                </Stack>
              ))}
            </Stack>
          </Collapse>
        )}
      </Stack>
    </Card>
  )
}
