import { Anchor, Table, Text, Title } from '@mantine/core'
import type { ComponentProps } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import { highlightPlugin } from './highlight'
import { headingIds, headingText } from './headings'

type TableNode = Parameters<
  Extract<
    NonNullable<NonNullable<ComponentProps<typeof ReactMarkdown>['components']>['table']>,
    (props: never) => unknown
  >
>[0]['node']

/** Columns of a table, counted in its header row, which Markdown always has. */
function columnCount(table: TableNode): number {
  const child = (parent: TableNode, tag: string) =>
    parent?.children.find((node) => node.type === 'element' && node.tagName === tag) as TableNode
  const row = child(child(table, 'thead'), 'tr')
  return row?.children.filter((node) => node.type === 'element').length ?? 0
}

/**
 * Article Markdown. Tables and lists are what the articles use most, so they get Mantine styling;
 * raw HTML stays disabled (react-markdown does not render it by default).
 */
export function Markdown({
  children,
  highlight = '',
  idPrefix,
}: {
  children: string
  highlight?: string
  /** Set when the text is one part of a page, so its heading ids do not repeat another part's. */
  idPrefix?: string
}) {
  // A fresh count on every render: react-markdown renders the headings in the order written, so
  // a repeated heading gets the same `-2` the contents gives it.
  const nextId = headingIds()
  const id = (text: unknown) => {
    const own = nextId(headingText(text))
    return idPrefix === undefined ? own : `${idPrefix}-${own}`
  }
  return (
    <div>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={highlight === '' ? [] : [highlightPlugin(highlight)]}
        components={{
          // The id is what the contents scrolls to; it is derived from the heading itself,
          // exactly as the contents derives it, and stays unique on the page.
          h1: ({ children: text }) => (
            <Title order={2} size="h3" id={id(text)}>
              {text}
            </Title>
          ),
          h2: ({ children: text }) => (
            <Title order={3} size="h4" id={id(text)}>
              {text}
            </Title>
          ),
          h3: ({ children: text }) => (
            <Title order={4} size="h5" id={id(text)}>
              {text}
            </Title>
          ),
          p: ({ children: text }) => <Text>{text}</Text>,
          a: ({ href, children: text }) => (
            <Anchor href={href} target="_blank" rel="noreferrer">
              {text}
            </Anchor>
          ),
          // Two columns fit a phone. Scrolled sideways, the second one, often the score or the dose,
          // would be out of sight with nothing to say it is there.
          table: ({ node, children: content }) => (
            <Table.ScrollContainer minWidth={columnCount(node) <= 2 ? 0 : 420}>
              <Table withTableBorder withColumnBorders>
                {content}
              </Table>
            </Table.ScrollContainer>
          ),
          thead: ({ children: content }) => <Table.Thead>{content}</Table.Thead>,
          tbody: ({ children: content }) => <Table.Tbody>{content}</Table.Tbody>,
          tr: ({ children: content }) => <Table.Tr>{content}</Table.Tr>,
          th: ({ children: content }) => <Table.Th>{content}</Table.Th>,
          td: ({ children: content }) => <Table.Td>{content}</Table.Td>,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}
