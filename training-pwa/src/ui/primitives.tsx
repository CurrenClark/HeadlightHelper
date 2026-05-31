import { forwardRef, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
}

const buttonBase =
  'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors duration-200 active:scale-[0.98] disabled:opacity-40 disabled:active:scale-100'

const buttonVariants: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'bg-accent-primary text-white shadow-glow hover:brightness-110',
  secondary:
    'bg-white/[0.06] text-text-primary border border-white/10 hover:bg-white/[0.1]',
  ghost: 'text-text-secondary hover:text-text-primary hover:bg-white/[0.06]',
  danger: 'bg-danger text-white hover:brightness-110',
}

const buttonSizes: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-5 text-base',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'secondary', size = 'md', className = '', ...rest }, ref) => (
    <button
      ref={ref}
      className={`${buttonBase} ${buttonVariants[variant]} ${buttonSizes[size]} ${className}`}
      {...rest}
    />
  ),
)
Button.displayName = 'Button'

export function Card({
  children,
  className = '',
  ...rest
}: { children: ReactNode; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`glass-card rounded-2xl ${className}`} {...rest}>
      {children}
    </div>
  )
}

export function Tag({
  children,
  tone = 'neutral',
}: {
  children: ReactNode
  tone?: 'neutral' | 'accent' | 'success' | 'warning'
}) {
  const toneClass = {
    neutral: 'bg-white/[0.08] text-text-secondary border border-white/[0.06]',
    accent: 'bg-accent-primary/20 text-accent-primary border border-accent-primary/20',
    success: 'bg-success/20 text-success border border-success/20',
    warning: 'bg-warning/20 text-warning border border-warning/20',
  }[tone]
  return (
    <span
      className={`inline-flex items-center px-2 h-6 text-xs font-medium rounded-md tnum ${toneClass}`}
    >
      {children}
    </span>
  )
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & { label?: string }

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, className = '', id, ...rest }, ref) => {
    const inputId = id || rest.name
    return (
      <label className="flex flex-col gap-1 text-sm" htmlFor={inputId}>
        {label && <span className="text-text-secondary text-xs font-medium">{label}</span>}
        <input
          ref={ref}
          id={inputId}
          className={`h-10 px-3 rounded-xl glass-input tnum ${className}`}
          {...rest}
        />
      </label>
    )
  },
)
Input.displayName = 'Input'

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, className = '', id, ...rest }, ref) => {
    const tid = id || rest.name
    return (
      <label className="flex flex-col gap-1 text-sm" htmlFor={tid}>
        {label && <span className="text-text-secondary text-xs font-medium">{label}</span>}
        <textarea
          ref={ref}
          id={tid}
          className={`min-h-[72px] px-3 py-2 rounded-xl glass-input resize-y ${className}`}
          {...rest}
        />
      </label>
    )
  },
)
Textarea.displayName = 'Textarea'

export function NumberInput({
  value,
  onChange,
  step = 1,
  min,
  max,
  className = '',
  ...rest
}: {
  value: number | undefined
  onChange: (v: number | undefined) => void
  step?: number
  min?: number
  max?: number
  className?: string
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'>) {
  return (
    <input
      type="number"
      inputMode="decimal"
      value={value ?? ''}
      step={step}
      min={min}
      max={max}
      onChange={(e) => {
        const v = e.target.value
        if (v === '') onChange(undefined)
        else {
          const n = Number(v)
          if (!Number.isNaN(n)) onChange(n)
        }
      }}
      className={`h-10 w-full px-3 rounded-xl glass-input tnum text-center ${className}`}
      {...rest}
    />
  )
}

export function StatusDot({
  status,
}: {
  status: 'idle' | 'in-progress' | 'complete'
}) {
  const cls =
    status === 'complete'
      ? 'bg-success'
      : status === 'in-progress'
        ? 'bg-warning animate-pulse'
        : 'bg-text-tertiary/40'
  return <span aria-hidden className={`block w-2 h-2 rounded-full ${cls}`} />
}

export function Divider({ className = '' }: { className?: string }) {
  return <div className={`h-px bg-divider ${className}`} />
}
