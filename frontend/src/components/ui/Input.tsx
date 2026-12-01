import { cn } from '@/utils/cn'
import type { InputHTMLAttributes } from 'react'

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'w-full rounded-[var(--radius-sm)] border border-border bg-bg-elevated px-3 py-2 text-sm text-text placeholder:text-text-subtle',
        'focus-visible:border-primary focus-visible:outline-none',
        className,
      )}
      {...props}
    />
  )
}
