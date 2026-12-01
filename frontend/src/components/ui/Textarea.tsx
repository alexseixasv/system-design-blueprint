import { cn } from '@/utils/cn'
import type { TextareaHTMLAttributes } from 'react'

export function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'w-full min-h-24 rounded-[var(--radius-sm)] border border-border bg-bg-elevated px-3 py-2 text-sm text-text placeholder:text-text-subtle',
        'focus-visible:border-primary focus-visible:outline-none',
        className,
      )}
      {...props}
    />
  )
}
