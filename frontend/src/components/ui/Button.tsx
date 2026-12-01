import { cn } from '@/utils/cn'
import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'

const variants: Record<Variant, string> = {
  primary:
    'bg-primary text-[#0b0b0b] hover:brightness-110 font-semibold shadow-[0_0_20px_rgba(68,214,44,0.2)]',
  secondary:
    'bg-transparent border border-border-strong text-text hover:bg-bg-surface',
  ghost: 'bg-transparent text-text-muted hover:text-text hover:bg-white/5',
  danger: 'bg-danger/15 text-danger border border-danger/30 hover:bg-danger/25',
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: 'sm' | 'md' | 'lg'
}

export function Button({
  className,
  variant = 'secondary',
  size = 'md',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] transition disabled:opacity-50 disabled:pointer-events-none',
        size === 'sm' && 'px-2.5 py-1.5 text-sm',
        size === 'md' && 'px-3.5 py-2 text-sm',
        size === 'lg' && 'px-5 py-2.5 text-base',
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}
