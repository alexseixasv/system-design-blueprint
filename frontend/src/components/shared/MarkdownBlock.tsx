import { cn } from '@/utils/cn'

/** Lightweight markdown-ish renderer for educational content (no HTML injection). */
export function MarkdownBlock({
  content,
  className,
}: {
  content: string
  className?: string
}) {
  const blocks = content.trim().split(/\n\n+/)

  return (
    <div className={cn('space-y-4 text-sm leading-relaxed text-text-muted md:text-base', className)}>
      {blocks.map((block, index) => {
        const lines = block.split('\n')
        if (lines.every((l) => l.trim().startsWith('- ') || l.trim().startsWith('* '))) {
          return (
            <ul key={index} className="list-disc space-y-1 pl-5">
              {lines.map((line) => (
                <li key={line}>{formatInline(line.replace(/^[-*]\s+/, ''))}</li>
              ))}
            </ul>
          )
        }
        if (lines[0]?.startsWith('## ')) {
          return (
            <h3 key={index} className="font-display text-lg font-semibold text-text">
              {lines[0].replace(/^##\s+/, '')}
            </h3>
          )
        }
        if (lines[0]?.startsWith('# ')) {
          return (
            <h2 key={index} className="font-display text-xl font-semibold text-text">
              {lines[0].replace(/^#\s+/, '')}
            </h2>
          )
        }
        if (block.startsWith('```') && block.endsWith('```')) {
          const code = block.replace(/^```[a-z]*\n?/, '').replace(/```$/, '')
          return (
            <pre
              key={index}
              className="overflow-x-auto rounded-[var(--radius-sm)] border border-border bg-black/40 p-3 font-mono text-xs text-text"
            >
              {code}
            </pre>
          )
        }
        return (
          <p key={index} className="text-pretty">
            {formatInline(block)}
          </p>
        )
      })}
    </div>
  )
}

function formatInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-text">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="rounded bg-white/5 px-1 py-0.5 font-mono text-[0.85em] text-primary"
        >
          {part.slice(1, -1)}
        </code>
      )
    }
    return <span key={i}>{part}</span>
  })
}
