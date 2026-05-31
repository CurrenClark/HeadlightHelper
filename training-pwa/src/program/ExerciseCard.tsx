import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { AnimatePresence, motion } from 'framer-motion'
import { format, parseISO } from 'date-fns'
import type { ProgramExercise } from './types'
import { parseScheme } from './scheme'
import { db, type SetEntry } from '../db'
import { lastPerformance, setId } from '../lib/history'
import { exerciseInfo } from './exerciseInfo'
import { Tag } from '../ui/primitives'

const TAG_TONE: Record<string, 'accent' | 'success' | 'warning' | 'neutral'> = {
  'For Rounds': 'accent',
  'For Time': 'warning',
  'For Completion': 'success',
  'For Meters': 'accent',
  'For Calories': 'warning',
  'For Yards': 'accent',
  'For Reps': 'warning',
  'For Weight': 'accent',
}

export function ExerciseCard({
  dateISO,
  exercise,
}: {
  dateISO: string
  exercise: ProgramExercise
}) {
  const [open, setOpen] = useState(false)
  const { setCount, reps } = parseScheme(exercise.scheme)
  const info = exerciseInfo(exercise.name)

  const sets = useLiveQuery(
    () => db.setEntries.where('date').equals(dateISO).toArray(),
    [dateISO],
  )
  const mySets = (sets ?? []).filter((s) => s.letter === exercise.letter)

  const last = useLiveQuery(
    () => lastPerformance(exercise.name, dateISO),
    [exercise.name, dateISO],
  )

  const doneCount = mySets.filter((s) => s.done).length
  const allDone = exercise.trackWeight ? doneCount >= setCount : doneCount > 0

  const getSet = (i: number): SetEntry | undefined =>
    mySets.find((s) => s.setIndex === i)

  const update = (i: number, patch: Partial<SetEntry>) => {
    const existing = getSet(i)
    const entry: SetEntry = {
      id: setId(dateISO, exercise.letter, i),
      date: dateISO,
      exerciseName: exercise.name,
      letter: exercise.letter,
      setIndex: i,
      ...existing,
      ...patch,
    }
    void db.setEntries.put(entry)
  }

  const toggleNonWeightDone = () => {
    const existing = getSet(0)
    update(0, { done: !existing?.done })
  }

  // index of first not-done set (for the glance-able highlight)
  const nextSetIndex = (() => {
    for (let i = 0; i < setCount; i++) {
      if (!getSet(i)?.done) return i
    }
    return -1
  })()

  return (
    <div
      className={`glass-card rounded-2xl transition-colors ${
        allDone ? 'bg-success/10 border-success/30' : ''
      }`}
    >
      <button
        type="button"
        onClick={() => (exercise.trackWeight ? setOpen((o) => !o) : toggleNonWeightDone())}
        className="w-full flex items-center gap-3 p-3 text-left"
      >
        <span
          className={`flex items-center justify-center w-9 h-9 rounded-xl text-sm font-bold shrink-0 ${
            allDone ? 'bg-success text-white' : 'bg-accent-primary/12 text-accent-primary'
          }`}
        >
          {allDone ? '✓' : exercise.letter}
        </span>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-base font-semibold leading-tight">{exercise.name}</span>
            {exercise.tag && <Tag tone={TAG_TONE[exercise.tag] ?? 'neutral'}>{exercise.tag}</Tag>}
          </div>
          <div className="mt-0.5 text-xl font-mono tnum text-accent-primary leading-tight">
            {exercise.scheme}
          </div>
          {info?.description && (
            <p className="mt-1 text-xs text-text-tertiary leading-snug">{info.description}</p>
          )}
          {exercise.trackWeight && last && (
            <div className="mt-1 text-xs text-text-tertiary tnum">
              Last · {format(parseISO(last.date), 'MMM d')} ·{' '}
              {last.sets
                .map((s) => `${s.weightLb ?? '—'}×${s.reps ?? '—'}`)
                .join('  ')}
            </div>
          )}
        </div>

        {exercise.trackWeight && (
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            className="text-text-tertiary text-sm shrink-0"
          >
            ▾
          </motion.span>
        )}
      </button>

      {exercise.detail && (
        <pre className="px-4 -mt-1 pb-3 whitespace-pre-wrap font-sans text-sm text-text-secondary leading-relaxed">
          {exercise.detail}
        </pre>
      )}

      <AnimatePresence initial={false}>
        {exercise.trackWeight && open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 240, damping: 30 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 flex flex-col gap-2">
              <div className="grid grid-cols-[28px_1fr_1fr_44px] gap-2 items-center text-[11px] text-text-tertiary uppercase tracking-wide px-1">
                <span>Set</span>
                <span className="text-center">Weight</span>
                <span className="text-center">Reps</span>
                <span />
              </div>
              {Array.from({ length: setCount }, (_, i) => {
                const s = getSet(i)
                const isNext = i === nextSetIndex
                return (
                  <div
                    key={i}
                    className={`grid grid-cols-[28px_1fr_1fr_44px] gap-2 items-center rounded-xl ${
                      isNext ? 'ring-2 ring-warning/60 bg-warning/10 p-1' : ''
                    }`}
                  >
                    <span className="text-center text-sm tnum text-text-secondary">
                      {i + 1}
                      <span className="block text-[10px] text-text-tertiary leading-none">
                        {reps[i]}
                      </span>
                    </span>
                    <BigInput
                      value={s?.weightLb}
                      onChange={(v) => update(i, { weightLb: v })}
                      step={5}
                      suffix="lb"
                    />
                    <BigInput
                      value={s?.reps}
                      onChange={(v) => update(i, { reps: v })}
                      step={1}
                    />
                    <button
                      type="button"
                      onClick={() => update(i, { done: !s?.done })}
                      className={`h-12 rounded-xl text-lg font-bold transition-colors ${
                        s?.done
                          ? 'bg-success text-white'
                          : 'bg-white/[0.05] border border-white/10 text-text-tertiary'
                      }`}
                      aria-label={`Mark set ${i + 1} done`}
                    >
                      ✓
                    </button>
                  </div>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function BigInput({
  value,
  onChange,
  step = 1,
  suffix,
}: {
  value: number | undefined
  onChange: (v: number | undefined) => void
  step?: number
  suffix?: string
}) {
  return (
    <div className="relative">
      <input
        type="number"
        inputMode="decimal"
        value={value ?? ''}
        step={step}
        onChange={(e) => {
          const v = e.target.value
          onChange(v === '' ? undefined : Number(v))
        }}
        className="h-12 w-full px-2 rounded-xl glass-input tnum text-center text-xl font-mono"
      />
      {suffix && value != null && (
        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-text-tertiary pointer-events-none">
          {suffix}
        </span>
      )}
    </div>
  )
}
