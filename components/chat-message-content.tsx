import { Fragment, type ReactNode } from 'react'
import Link from 'next/link'

function isSafeHref(href: string) {
  return href.startsWith('/') || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:')
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = []
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g
  let lastIndex = 0
  let match: RegExpExecArray | null
  let key = 0

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index))
    const token = match[0]
    const tokenKey = `${keyPrefix}-${key++}`

    if (token.startsWith('**')) {
      nodes.push(<strong key={tokenKey}>{token.slice(2, -2)}</strong>)
    } else if (token.startsWith('`')) {
      nodes.push(
        <code className="chat-code" key={tokenKey}>
          {token.slice(1, -1)}
        </code>,
      )
    } else {
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token)
      if (link && isSafeHref(link[2])) {
        const [, label, href] = link
        if (href.startsWith('/')) {
          nodes.push(
            <Link className="chat-link" href={href} key={tokenKey}>
              {label}
            </Link>,
          )
        } else {
          nodes.push(
            <a
              className="chat-link"
              href={href}
              key={tokenKey}
              target={href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noreferrer"
            >
              {label}
            </a>,
          )
        }
      } else {
        nodes.push(token)
      }
    }
    lastIndex = pattern.lastIndex
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex))
  return nodes
}

export function ChatMessageContent({ content }: { content: string }) {
  const lines = content.replace(/\r\n/g, '\n').split('\n')
  const blocks: ReactNode[] = []
  let paragraph: string[] = []
  let list: { ordered: boolean; items: string[] } | null = null
  let blockIndex = 0

  const flushParagraph = () => {
    if (paragraph.length === 0) return
    const key = `p${blockIndex++}`
    blocks.push(
      <p key={key}>
        {paragraph.map((line, lineIndex) => (
          <Fragment key={lineIndex}>
            {lineIndex > 0 && <br />}
            {renderInline(line, `${key}-${lineIndex}`)}
          </Fragment>
        ))}
      </p>,
    )
    paragraph = []
  }

  const flushList = () => {
    if (!list) return
    const key = `l${blockIndex++}`
    const items = list.items.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item, `${key}-${itemIndex}`)}</li>)
    blocks.push(list.ordered ? <ol key={key}>{items}</ol> : <ul key={key}>{items}</ul>)
    list = null
  }

  for (const rawLine of lines) {
    const line = rawLine.trimEnd()
    if (!line.trim()) {
      flushParagraph()
      flushList()
      continue
    }

    const unordered = /^\s*[-*•]\s+(.+)$/.exec(line)
    const ordered = /^\s*\d+[.)]\s+(.+)$/.exec(line)
    const heading = /^\s*#{1,6}\s+(.+)$/.exec(line)

    if (unordered || ordered) {
      flushParagraph()
      const isOrdered = Boolean(ordered)
      if (list && list.ordered !== isOrdered) flushList()
      if (!list) list = { ordered: isOrdered, items: [] }
      list.items.push((unordered?.[1] ?? ordered?.[1]) as string)
      continue
    }

    if (heading) {
      flushParagraph()
      flushList()
      paragraph.push(`**${heading[1]}**`)
      flushParagraph()
      continue
    }

    flushList()
    paragraph.push(line)
  }

  flushParagraph()
  flushList()

  return <>{blocks}</>
}
