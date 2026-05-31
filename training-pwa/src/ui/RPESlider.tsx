import { motion } from 'framer-motion'

export function RPESlider({
  value,
  onChange,
  label = 'Effort (RPE)',
}: {
  value: number | undefined
  onChange: (v: number) => void
  label?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between">
        <span className="text-xs text-text-secondary font-medium uppercase tracking-wide">
          {label}
        </span>
        <span className="text-2xl tnum font-mono">{value ?? '—'}</span>
      </div>
      <div className="grid grid-cols-10 gap-1.5">
        {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => {
          const active = value === n
          return (
            <motion.button
              key={n}
              type="button"
              onClick={() => onChange(n)}
              className={`h-10 rounded-lg text-sm tnum font-medium transition-colors ${
                active
                  ? 'bg-accent-primary text-white'
                  : 'bg-bg-secondary text-text-secondary hover:text-text-primary'
              }`}
              whileTap={{ scale: 0.95 }}
            >
              {n}
            </motion.button>
          )
        })}
      </div>
      <p className="text-[11px] text-text-tertiary leading-relaxed">
        ≤ 7 nudges load up next time · 8–9 holds · 10 or missed reps backs off
      </p>
    </div>
  )
}
