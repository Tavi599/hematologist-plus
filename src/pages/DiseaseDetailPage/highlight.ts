/** The few fields of an HTML syntax tree this needs; react-markdown hands the tree to plugins. */
interface Node {
  type: string
  value?: string
  tagName?: string
  properties?: Record<string, unknown>
  children?: Node[]
}

/** A react-markdown plugin that marks every occurrence of the query in the text of an article. */
export function highlightPlugin(query: string) {
  const wanted = query.toLowerCase()
  return () => (tree: Node) => {
    if (wanted !== '') mark(tree, wanted)
  }
}

function mark(node: Node, wanted: string) {
  if (!node.children) return
  node.children = node.children.flatMap((child) => {
    if (child.type !== 'text' || child.value === undefined) {
      mark(child, wanted)
      return [child]
    }
    return split(child.value, wanted)
  })
}

function split(text: string, wanted: string): Node[] {
  const lower = text.toLowerCase()
  const nodes: Node[] = []
  let from = 0
  for (let at = lower.indexOf(wanted); at >= 0; at = lower.indexOf(wanted, from)) {
    if (at > from) nodes.push({ type: 'text', value: text.slice(from, at) })
    nodes.push({
      type: 'element',
      tagName: 'mark',
      properties: {},
      children: [{ type: 'text', value: text.slice(at, at + wanted.length) }],
    })
    from = at + wanted.length
  }
  if (from < text.length || nodes.length === 0)
    nodes.push({ type: 'text', value: text.slice(from) })
  return nodes
}
