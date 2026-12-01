import { cn } from '@/utils/cn'
import type { HTMLAttributes } from 'react'

export function Badge({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[var(--radius-sm)] bg-primary px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-[#0b0b0b]',
        className,
      )}
      {...props}
    />
  )
}
