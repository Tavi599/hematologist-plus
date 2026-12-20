import {
  Alert,
  Badge,
  Button,
  Card,
  Collapse,
  CloseButton,
  Group,
  SegmentedControl,
  Select,
  Stack,
  Table,
  Text,
  Textarea,
  TextInput,
  Title,
} from '@mantine/core'
import { useMemo, useRef, useState, type DragEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'

import { routes } from '../../app/routes'
import { SignInPanel } from '../../features/auth/SignInPanel'
import { formatDays } from '../../features/calculator/parse-days'
import { useSessionUser, type SessionUser } from '../../lib/auth'
import { personalInDraft } from '../../lib/course-draft'
import { formatDate } from '../../lib/format'
import { initialFreeSheet, loadFreeSheet, handFreeSheet } from '../../lib/free-sheet-draft'
import { currentLanguage, type DynamicTranslate } from '../../lib/i18n'
import { useIsAdmin } from '../../lib/proposals'
import { diffVersions, exampleText, exampleToManualRows } from '../../lib/sheet-example-parse'
import {
  downloadSheetExample,
  fetchGoogleSheet,
  SheetExampleError,
  useCreateSheetExample,
  useDeleteSheetExample,
  useSheetExamples,
  useUpdateSheetExampleDetails,
  useDeleteSheetExampleVersion,
} from '../../lib/sheet-examples'
import { clockOfHour } from '../../lib/row-plan'
import {
  groupVersions,
  sheetExampleDraftSchema,
  type ParsedOrder,
  type ParsedSheet,
  type SheetExample,
  type SheetExampleHistory,
} from '../../schemas/sheet-examples'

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
  // The example the form is set to update, when «Оновити» was pressed on its card.
  const [updating, setUpdating] = useState<string | null>(null)
  const form = useRef<HTMLDivElement>(null)

  const histories = useMemo(() => groupVersions(examples.data ?? []), [examples.data])
  const shown = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    if (words.length === 0) return histories
    return histories.filter((history) => {
      const haystack = history.versions
        .flatMap((example) => [
          example.course_name,
          example.patient_name ?? '',
          example.note ?? '',
          example.author_email,
          example.file_name,
          exampleText(example.parsed),
        ])
        .join('\n')
        .toLowerCase()
      return words.every((word) => haystack.includes(word))
    })
  }, [histories, query])

  return (
    <>
      <div ref={form}>
        <UploadForm
          user={user}
          histories={histories}
          updating={updating}
          onUpdating={setUpdating}
        />
      </div>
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
        {shown.map((history) => (
          <ExampleCard
            key={history.exampleId}
            history={history}
            canDelete={isAdmin || starter(history) === user.id}
            canEdit={(example) =>
              isAdmin || example.author_id === user.id || starter(history) === user.id
            }
            onUpdate={() => {
              setUpdating(history.exampleId)
              form.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}
          />
        ))}
      </Stack>
    </>
  )
}

/**
 * Who looks after an example: the author of its earliest version that remains (version 1 until
 * that is removed). The database grants the same.
 */
function starter(history: SheetExampleHistory): string | undefined {
  return history.versions.at(-1)?.author_id
}

type Source = 'file' | 'google'

type Mode = 'new' | 'update'

function UploadForm({
  user,
  histories,
  updating,
  onUpdating,
}: {
  user: SessionUser
  histories: SheetExampleHistory[]
  /** The example a new version is made of; null for a new example. */
  updating: string | null
  onUpdating: (exampleId: string | null) => void
}) {
  const { t } = useTranslation()
  const tu = t as unknown as DynamicTranslate
  const create = useCreateSheetExample(user)
  const mode: Mode = updating === null ? 'new' : 'update'
  const target = histories.find((history) => history.exampleId === updating)
  const [source, setSource] = useState<Source>('file')
  const [file, setFile] = useState<File | null>(null)
  const [link, setLink] = useState('')
  const [courseName, setCourseName] = useState('')
  const [patientName, setPatientName] = useState('')
  const [note, setNote] = useState('')
  const [problem, setProblem] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [saved, setSaved] = useState(false)
  const [dragging, setDragging] = useState(false)

  // An update starts from what the example says now; every field can still be changed.
  const [filledFrom, setFilledFrom] = useState<string | null>(null)
  if (target && filledFrom !== target.latest.id) {
    setFilledFrom(target.latest.id)
    setCourseName(target.latest.course_name)
    setPatientName(target.latest.patient_name ?? '')
    setNote(target.latest.note ?? '')
  }
  const chooseMode = (next: Mode) => {
    setSaved(false)
    if (next === 'new') {
      onUpdating(null)
      setFilledFrom(null)
      setCourseName('')
      setPatientName('')
      setNote('')
    } else if (histories[0]) {
      onUpdating(histories[0].exampleId)
    }
  }

  const pick = (next: File) => {
    setProblem(null)
    setSaved(false)
    if (!/\.xlsx$/i.test(next.name)) {
      setProblem(t('library.errors.notXlsx'))
      return
    }
    setSource('file')
    setFile(next)
    // The course is usually named in the file name: offered, not forced.
    if (courseName === '') setCourseName(next.name.replace(/\.xlsx$/i, ''))
  }

  // A file dropped anywhere on the form is taken, so the target need not be aimed at.
  const dragProps = {
    onDragOver: (event: DragEvent) => {
      if (!event.dataTransfer.types.includes('Files')) return
      event.preventDefault()
      event.dataTransfer.dropEffect = 'copy'
      setDragging(true)
    },
    onDragLeave: (event: DragEvent) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false)
    },
    onDrop: (event: DragEvent) => {
      event.preventDefault()
      setDragging(false)
      const dropped = event.dataTransfer.files[0]
      if (dropped) pick(dropped)
    },
  }

  const draft = sheetExampleDraftSchema.safeParse({ courseName, patientName, note })
  const ready =
    draft.success &&
    (mode === 'new' || target !== undefined) &&
    (source === 'file' ? file !== null : link.trim() !== '')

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
        ...(mode === 'update' && target ? { update: target } : {}),
      })
      onUpdating(null)
      setFilledFrom(null)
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
    <Card withBorder component="section" {...dragProps}>
      <Stack gap="sm">
        <Title order={2} size="h4">
          {t('library.addTitle')}
        </Title>
        <Text size="xs" c="dimmed">
          {t('library.authorHint', { email: user.email })}
        </Text>
        <SegmentedControl
          w="fit-content"
          value={mode}
          onChange={(value) => chooseMode(value as Mode)}
          data={[
            { value: 'new', label: t('library.modeNew') },
            { value: 'update', label: t('library.modeUpdate'), disabled: histories.length === 0 },
          ]}
          aria-label={t('library.mode')}
        />
        {mode === 'update' && (
          <Select
            label={t('library.updateWhich')}
            description={t('library.updateHint')}
            searchable
            allowDeselect={false}
            data={histories.map((history) => ({
              value: history.exampleId,
              label: [
                history.latest.course_name,
                history.latest.patient_name,
                t('library.versionShort', { version: history.latest.version }),
              ]
                .filter(Boolean)
                .join(' · '),
            }))}
            value={updating}
            onChange={(value) => onUpdating(value)}
          />
        )}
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
          <DropZone file={file} dragging={dragging} onFile={pick} onClear={() => setFile(null)} />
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
            {t(mode === 'update' ? 'library.addVersion' : 'library.add')}
          </Button>
        </Group>
      </Stack>
    </Card>
  )
}

/**
 * Where a file is dropped from the folder it lies in, or picked with the system dialog on a click
 * (or Enter) — the folder need not be looked for again.
 */
function DropZone({
  file,
  dragging,
  onFile,
  onClear,
}: {
  file: File | null
  dragging: boolean
  onFile: (file: File) => void
  onClear: () => void
}) {
  const { t } = useTranslation()
  const input = useRef<HTMLInputElement>(null)
  const browse = () => input.current?.click()
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={t('library.dropHint')}
      onClick={browse}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          browse()
        }
      }}
      style={{
        border: `2px dashed var(--mantine-color-${dragging ? 'blue-5' : 'default-border'})`,
        borderRadius: 'var(--mantine-radius-md)',
        background: dragging ? 'var(--mantine-color-blue-light)' : undefined,
        padding: 'var(--mantine-spacing-lg)',
        textAlign: 'center',
        cursor: 'pointer',
      }}
    >
      <input
        ref={input}
        type="file"
        hidden
        accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        onChange={(event) => {
          const chosen = event.currentTarget.files?.[0]
          if (chosen) onFile(chosen)
          event.currentTarget.value = ''
        }}
      />
      {file ? (
        <Group justify="center" gap="xs" wrap="nowrap">
          <Text fw={500}>{file.name}</Text>
          <CloseButton
            size="sm"
            aria-label={t('library.clearFile')}
            onClick={(event) => {
              event.stopPropagation()
              onClear()
            }}
          />
        </Group>
      ) : (
        <Text>{t(dragging ? 'library.dropNow' : 'library.dropHint')}</Text>
      )}
      <Text size="xs" c="dimmed" mt={4}>
        {t('library.dropSub')}
      </Text>
    </div>
  )
}

function ExampleCard({
  history,
  canDelete,
  canEdit,
  onUpdate,
}: {
  history: SheetExampleHistory
  canDelete: boolean
  /** Whether this user may correct the course name, patient and note of a version. */
  canEdit: (example: SheetExample) => boolean
  onUpdate: () => void
}) {
  const { t } = useTranslation()
  const tu = t as unknown as DynamicTranslate
  const language = currentLanguage()
  const navigate = useNavigate()
  const remove = useDeleteSheetExample()
  const removeVersion = useDeleteSheetExampleVersion()
  const [open, setOpen] = useState(false)
  const [changes, setChanges] = useState(false)
  const [problem, setProblem] = useState<string | null>(null)
  const [editing, setEditing] = useState(false)
  // Any version can be looked at, downloaded and opened: the latest unless another is picked.
  const [chosen, setChosen] = useState<string | null>(null)
  const example = history.versions.find((version) => version.id === chosen) ?? history.latest
  const previous = history.versions.find((version) => version.version === example.version - 1)
  const parsed = example.parsed
  const orders = parsed?.sheets.reduce((sum, sheet) => sum + sheet.orders.length, 0) ?? 0
  const isLatest = example.id === history.latest.id

  const openAsFreeSheet = () => {
    if (!parsed) return
    if (loadFreeSheet() !== null && !window.confirm(t('library.replaceFreeSheet'))) return
    handFreeSheet(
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
          <Group gap={4}>
            <Badge color={isLatest ? 'blue' : 'orange'}>
              {t(isLatest ? 'library.versionLatest' : 'library.versionOld', {
                version: example.version,
              })}
            </Badge>
            {parsed && (
              <>
                <Badge variant="light">{t('library.tabs', { count: parsed.sheets.length })}</Badge>
                <Badge variant="light" color="gray">
                  {t('library.orders', { count: orders })}
                </Badge>
              </>
            )}
          </Group>
        </Group>
        {history.versions.length > 1 && (
          <Select
            size="xs"
            w={420}
            maw="100%"
            label={t('library.versions', { count: history.versions.length })}
            allowDeselect={false}
            data={history.versions.map((version) => ({
              value: version.id,
              label: [
                t('library.versionShort', { version: version.version }),
                formatDate(version.created_at.slice(0, 10), language),
                version.author_email,
              ].join(' · '),
            }))}
            value={example.id}
            onChange={(value) => {
              setChosen(value)
              setChanges(false)
              setEditing(false)
            }}
          />
        )}
        {editing ? (
          <DetailsForm key={example.id} example={example} onDone={() => setEditing(false)} />
        ) : (
          <>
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
          </>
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
          {previous && (
            <Button size="xs" variant="subtle" onClick={() => setChanges((value) => !value)}>
              {t(changes ? 'library.hideChanges' : 'library.changes', {
                version: previous.version,
              })}
            </Button>
          )}
          {canEdit(example) && !editing && (
            <Button size="xs" variant="subtle" onClick={() => setEditing(true)}>
              {t('library.editDetails')}
            </Button>
          )}
          <Button size="xs" variant="subtle" onClick={onUpdate}>
            {t('library.update')}
          </Button>
          {history.versions.length > 1 && canEdit(example) && (
            <Button
              size="xs"
              variant="subtle"
              color="red"
              loading={removeVersion.isPending}
              onClick={() => {
                if (
                  window.confirm(
                    t('library.confirmDeleteVersion', {
                      version: example.version,
                      name: example.course_name,
                    }),
                  )
                ) {
                  setProblem(null)
                  removeVersion.mutate(example, {
                    onSuccess: () => {
                      setChosen(null)
                      setChanges(false)
                      setEditing(false)
                    },
                    onError: (cause) =>
                      setProblem(
                        cause instanceof SheetExampleError
                          ? tu(`library.errors.${cause.code}`)
                          : cause.message,
                      ),
                  })
                }
              }}
            >
              {t('library.deleteVersion', { version: example.version })}
            </Button>
          )}
          {canDelete && (
            <Button
              size="xs"
              variant="subtle"
              color="red"
              loading={remove.isPending}
              onClick={() => {
                if (
                  window.confirm(
                    t('library.confirmDelete', {
                      name: history.latest.course_name,
                      count: history.versions.length,
                    }),
                  )
                ) {
                  remove.mutate(history)
                }
              }}
            >
              {t(history.versions.length > 1 ? 'library.deleteAll' : 'library.delete')}
            </Button>
          )}
        </Group>
        {previous && (
          <Collapse expanded={changes}>
            <VersionChanges before={previous} after={example} />
          </Collapse>
        )}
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
                                {orderWhen(sheet.kind, order, t('calculator.plan.daysShort'))}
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

/** The hours of an hourly sheet's order, or the days of an inpatient one, after «Дні». */
function orderWhen(kind: ParsedSheet['kind'], order: ParsedOrder, daysLabel: string): string {
  return kind === 'infusion'
    ? order.hours.map(clockOfHour).join(', ')
    : `${daysLabel} ${formatDays(order.days)}`
}

/**
 * What one version changed against the one before it, line by line: the orders written only in
 * the earlier one, and those written only in the later one, with their sheet, day and hours.
 */
function VersionChanges({ before, after }: { before: SheetExample; after: SheetExample }) {
  const { t } = useTranslation()
  const { removed, added } = diffVersions(before.parsed, after.parsed)
  const fields = (
    [
      ['courseName', before.course_name, after.course_name],
      ['patientName', before.patient_name ?? '', after.patient_name ?? ''],
      ['note', before.note ?? '', after.note ?? ''],
    ] as const
  ).filter(([, was, now]) => was !== now)
  if (removed.length === 0 && added.length === 0 && fields.length === 0) {
    return (
      <Text size="xs" c="dimmed">
        {t('library.noChanges')}
      </Text>
    )
  }
  return (
    <Stack gap={4}>
      {fields.map(([field, was, now]) => (
        <Text key={field} size="xs">
          {t(`library.${field}`)}: <s>{was || '—'}</s> → <b>{now || '—'}</b>
        </Text>
      ))}
      {removed.map((line) => (
        <Text key={`-${line}`} size="xs" c="red.7" style={{ whiteSpace: 'pre-wrap' }}>
          − {line}
        </Text>
      ))}
      {added.map((line) => (
        <Text key={`+${line}`} size="xs" c="green.7" style={{ whiteSpace: 'pre-wrap' }}>
          + {line}
        </Text>
      ))}
    </Stack>
  )
}

/** Corrects the course name, patient and note of one version; its file stays as uploaded. */
function DetailsForm({ example, onDone }: { example: SheetExample; onDone: () => void }) {
  const { t } = useTranslation()
  const tu = t as unknown as DynamicTranslate
  const save = useUpdateSheetExampleDetails()
  const [courseName, setCourseName] = useState(example.course_name)
  const [patientName, setPatientName] = useState(example.patient_name ?? '')
  const [note, setNote] = useState(example.note ?? '')
  const [problem, setProblem] = useState<string | null>(null)
  const draft = sheetExampleDraftSchema.safeParse({ courseName, patientName, note })

  const submit = async () => {
    if (!draft.success) return
    setProblem(null)
    try {
      await save.mutateAsync({ id: example.id, draft: draft.data })
      onDone()
    } catch (cause) {
      setProblem(
        cause instanceof SheetExampleError
          ? tu(`library.errors.${cause.code}`)
          : (cause as Error).message,
      )
    }
  }

  return (
    <Stack gap="xs">
      <TextInput
        size="xs"
        label={t('library.courseName')}
        required
        maxLength={200}
        value={courseName}
        onChange={(event) => setCourseName(event.currentTarget.value)}
      />
      <TextInput
        size="xs"
        label={t('library.patientName')}
        maxLength={200}
        value={patientName}
        onChange={(event) => setPatientName(event.currentTarget.value)}
      />
      <Textarea
        size="xs"
        label={t('library.note')}
        rows={2}
        maxLength={5000}
        value={note}
        onChange={(event) => setNote(event.currentTarget.value)}
      />
      <Text size="xs" c="dimmed">
        {t('library.editHint')}
      </Text>
      {problem && <Alert color="red">{problem}</Alert>}
      <Group gap="xs">
        <Button
          size="xs"
          onClick={() => void submit()}
          disabled={!draft.success}
          loading={save.isPending}
        >
          {t('library.saveDetails')}
        </Button>
        <Button size="xs" variant="subtle" onClick={onDone}>
          {t('library.cancel')}
        </Button>
      </Group>
    </Stack>
  )
}
