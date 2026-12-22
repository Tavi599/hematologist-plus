import {
  ActionIcon,
  Button,
  Group,
  Highlight,
  SegmentedControl,
  Text,
  TextInput,
  Title,
  UnstyledButton,
} from '@mantine/core'
import { useElementSize, useWindowScroll } from '@mantine/hooks'
import { memo, useDeferredValue, useMemo, useState, type CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'

import type { DynamicTranslate } from '../../lib/i18n'
import type { EmergencyArticleSection } from '../../schemas/common'
import classes from './Article.module.css'
import {
  countItems,
  countMatches,
  isDiscrepancy,
  plainText,
  splitArticle,
  type ArticlePart,
} from './article-split'
import { Markdown } from './Markdown'

/** The introduction folds like a section; no heading can produce this id. */
const INTRO = 'article:intro'
/** A single letter matches half the article. */
const MIN_QUERY = 2
/** Height of the application header, and of the padding and border of the article's own bar. */
const HEADER = 48
const BAR_PADDING = 13

/**
 * One article, folded to the list of its sections. The bar with the sources, the search and
 * «expand all» stays in sight, and so does the heading of the section being read: a click on it
 * folds the section from any place in it.
 */
export function ArticleReader<Section extends EmergencyArticleSection>({
  markdown,
  section,
  choices,
  onSelect,
  open,
  onToggle,
  onSetOpen,
}: {
  markdown: string
  section: Section
  /** Articles the disease or the emergency has, in the order of the buttons at the top of the page. */
  choices: readonly Section[]
  onSelect: (section: Section) => void
  open: readonly string[]
  onToggle: (id: string, opened: boolean) => void
  onSetOpen: (ids: readonly string[]) => void
}) {
  const { t } = useTranslation()
  const tu = t as unknown as DynamicTranslate
  const { ref: barRef, height: barHeight } = useElementSize()
  const [typed, setTyped] = useState('')
  const trimmed = useDeferredValue(typed.trim())
  const query = trimmed.length >= MIN_QUERY ? trimmed : ''

  const article = useMemo(() => splitArticle(markdown), [markdown])
  const about = t('diseaseDetail.aboutArticle')
  const parts = useMemo<ArticlePart[]>(
    () => [
      ...(article.intro === '' ? [] : [{ id: INTRO, title: about, body: article.intro }]),
      ...article.sections,
    ],
    [article, about],
  )
  const hits = useMemo(
    () =>
      new Map(
        parts.map((part) => [
          part.id,
          countMatches(plainText(part.body), query) + countMatches(part.title, query),
        ]),
      ),
    [parts, query],
  )
  const found = query === '' ? parts : parts.filter((part) => hits.get(part.id)! > 0)
  const allOpen = parts.every((part) => open.includes(part.id))
  const offset = HEADER + (barHeight > 0 ? barHeight + BAR_PADDING : 0)

  const go = (id: string) => {
    onToggle(id, true)
    // After the opened section has rendered, or the scroll stops short of where it now is.
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }))
  }

  return (
    <div style={{ '--article-offset': `${offset}px` } as CSSProperties}>
      <div className={classes.bar}>
        <Group gap="xs" ref={barRef}>
          {choices.length > 1 && (
            <SegmentedControl
              size="xs"
              aria-label={t('diseaseDetail.article')}
              value={section}
              onChange={(value) => onSelect(value as Section)}
              data={choices.map((choice) => ({
                value: choice,
                label:
                  choice === 'own'
                    ? t('diseaseDetail.sourceOwnShort')
                    : tu(`referenceName.${choice}`),
              }))}
            />
          )}
          <TextInput
            size="xs"
            className={classes.search}
            placeholder={t('diseaseDetail.find')}
            aria-label={t('diseaseDetail.find')}
            value={typed}
            onChange={(event) => setTyped(event.currentTarget.value)}
            rightSection={
              typed !== '' && (
                <ActionIcon
                  size="sm"
                  variant="subtle"
                  color="gray"
                  aria-label={t('diseaseDetail.searchClear')}
                  onClick={() => setTyped('')}
                >
                  ×
                </ActionIcon>
              )
            }
          />
          <Button
            size="xs"
            variant="default"
            disabled={query !== ''}
            onClick={() => onSetOpen(allOpen ? [] : parts.map((part) => part.id))}
          >
            {allOpen ? t('diseaseDetail.collapseAll') : t('diseaseDetail.expandAll')}
          </Button>
          {query !== '' && (
            <Text size="xs" c="dimmed" role="status">
              {found.length === 0
                ? t('diseaseDetail.foundNone')
                : t('diseaseDetail.found', {
                    hits: found.reduce((sum, part) => sum + hits.get(part.id)!, 0),
                    sections: found.length,
                  })}
            </Text>
          )}
        </Group>
      </div>
      <div className={classes.columns}>
        <ArticleToc
          parts={found.filter((part) => part.id !== INTRO)}
          offset={offset}
          onSelect={go}
        />
        <div>
          {article.title !== null && (
            <Title order={2} size="h3" mb="sm">
              {article.title}
            </Title>
          )}
          {found.map((part) => (
            <FoldingSection
              key={part.id}
              part={part}
              query={query}
              opened={query !== '' || open.includes(part.id)}
              onToggle={onToggle}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

const FoldingSection = memo(
  function FoldingSection({
    part,
    query,
    opened,
    onToggle,
  }: {
    part: ArticlePart
    query: string
    opened: boolean
    onToggle: (id: string, opened: boolean) => void
  }) {
    const { t } = useTranslation()
    const items = countItems(part.body)
    const searching = query !== ''

    const fold = (details: HTMLElement | null) => {
      onToggle(part.id, false)
      // Folded from deep inside, the section would leave the reader somewhere below it.
      if (details !== null && details.getBoundingClientRect().top < HEADER)
        requestAnimationFrame(() => details.scrollIntoView({ block: 'start' }))
    }

    return (
      <details
        id={part.id}
        open={opened}
        className={classes.section}
        data-discrepancy={isDiscrepancy(part.title) || undefined}
        // The browser's own «find in page» opens a folded section by itself: keep it open.
        onToggle={(event) => {
          if (!searching) onToggle(part.id, event.currentTarget.open)
        }}
      >
        <summary
          className={classes.summary}
          onClick={(event) => {
            event.preventDefault()
            if (searching) return
            if (opened) fold(event.currentTarget.parentElement)
            else onToggle(part.id, true)
          }}
        >
          <Highlight component="span" fw={600} highlight={query}>
            {part.title}
          </Highlight>
          {items > 0 && (
            <span className={classes.count}>{t('diseaseDetail.itemCount', { count: items })}</span>
          )}
        </summary>
        <div className={classes.body}>
          <Markdown highlight={query} idPrefix={part.id}>
            {part.body}
          </Markdown>
          {!searching && (
            <UnstyledButton
              className={classes.fold}
              onClick={(event) => fold(event.currentTarget.closest('details'))}
            >
              ▴ {t('diseaseDetail.foldSection')}
            </UnstyledButton>
          )}
        </div>
      </details>
    )
  },
  // The handlers are rebuilt on every render and always do the same: they are not compared.
  (before, after) =>
    before.part === after.part && before.query === after.query && before.opened === after.opened,
)

/** The sections by name, with the one being read marked. Scrolls rather than navigates: the site
 *  runs on a hash router, where an ordinary `#section` link would be read as a change of page. */
function ArticleToc({
  parts,
  offset,
  onSelect,
}: {
  parts: readonly ArticlePart[]
  offset: number
  onSelect: (id: string) => void
}) {
  const { t } = useTranslation()
  // Rendering on scroll is what keeps the mark current; only this list renders, not the article.
  useWindowScroll()
  if (parts.length < 2) return null

  let active: string | undefined
  for (const part of parts) {
    const element = document.getElementById(part.id)
    if (element && element.getBoundingClientRect().top <= offset + 40) active = part.id
  }

  return (
    <nav aria-label={t('diseaseDetail.contents')} className={classes.toc}>
      <Text size="sm" fw={600} mb={4}>
        {t('diseaseDetail.contents')}
      </Text>
      {parts.map((part) => (
        <UnstyledButton
          key={part.id}
          className={classes.tocItem}
          data-discrepancy={isDiscrepancy(part.title) || undefined}
          data-active={part.id === active || undefined}
          aria-current={part.id === active ? 'location' : undefined}
          onClick={() => onSelect(part.id)}
        >
          <span>{part.title}</span>
          <span className={classes.count} aria-hidden>
            {countItems(part.body) || ''}
          </span>
        </UnstyledButton>
      ))}
    </nav>
  )
}
