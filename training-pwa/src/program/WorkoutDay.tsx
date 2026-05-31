import { useMemo } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { motion } from 'framer-motion'
import { db } from '../db'
import { programDayForDate } from '../lib/schedule'
import { withWarmup } from './data'
import { getSetsForDay, totalVolume } from '../lib/history'
import { ExerciseCard } from './ExerciseCard'
import { Card, Tag } from '../ui/primitives'

const FEELINGS = ['😵', '😕', '😐', '🙂', '🔥']

// Full interactive workout for a single date — shared by the Today tab and the
// Calendar's day view so both have identical logging behavior.
export function WorkoutDay({ date }: { date: string }) {
  const rawDay = useMemo(() => programDayForDate(date), [date])
  const day = rawDay ? withWarmup(rawDay) : null

  const sets = useLiveQuery(() => getSetsForDay(date), [date])
  const dayEntry = useLiveQuery(() => db.dayEntries.get(date), [date])
  const volume = totalVolume(sets ?? [])

  if (!day) {
    return (
      <Card className="p-6 flex flex-col items-center gap-2 text-center">
        <span className="text-3xl">🌙</span>
        <h2 className="text-base font-medium">Rest day</h2>
        <p className="text-sm text-text-secondary">Sundays are off. Stretch, walk, eat, sleep.</p>
      </Card>
    )
  }

  return (
    <motion.div
      key={date}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col gap-3"
    >
      {day.title && (
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-2xl font-bold tracking-tight leading-tight">{day.title}</h1>
          {volume > 0 && (
            <div className="text-right shrink-0">
              <div className="text-xl font-mono tnum leading-none">
                {volume.toLocaleString()}
              </div>
              <div className="text-[10px] uppercase tracking-wide text-text-tertiary">lb moved</div>
            </div>
          )}
        </div>
      )}

      {day.coachInstructions && (
        <Card className="p-3 flex gap-2 items-start bg-accent-soft/5 border-accent-soft/20">
          <Tag tone="accent">i</Tag>
          <p className="text-sm text-text-secondary leading-relaxed">{day.coachInstructions}</p>
        </Card>
      )}

      {day.sections.map((section, si) => (
        <div key={si} className="flex flex-col gap-2">
          {section.header && (
            <h3 className="text-xs font-semibold uppercase tracking-wider text-text-tertiary px-1 pt-1">
              {section.header}
            </h3>
          )}
          {section.exercises.map((ex) => (
            <ExerciseCard key={ex.letter} dateISO={date} exercise={ex} />
          ))}
        </div>
      ))}

      <Card className="p-3 flex flex-col gap-2.5">
        <h3 className="text-sm font-medium">How did it feel?</h3>
        <div className="grid grid-cols-5 gap-2">
          {FEELINGS.map((emoji, i) => {
            const val = i + 1
            const active = dayEntry?.feeling === val
            return (
              <button
                key={val}
                onClick={() =>
                  void db.dayEntries.put({
                    date,
                    feeling: val,
                    notes: dayEntry?.notes,
                    completedAt: dayEntry?.completedAt,
                  })
                }
                className={`h-12 rounded-xl text-xl transition-colors ${
                  active
                    ? 'bg-accent-primary/20 ring-2 ring-accent-primary/50'
                    : 'bg-white/[0.05] border border-white/10'
                }`}
              >
                {emoji}
              </button>
            )
          })}
        </div>
        <textarea
          key={date + (dayEntry?.notes ?? '')}
          defaultValue={dayEntry?.notes ?? ''}
          placeholder="Notes for the day…"
          onBlur={(e) =>
            void db.dayEntries.put({
              date,
              feeling: dayEntry?.feeling,
              notes: e.target.value,
              completedAt: dayEntry?.completedAt,
            })
          }
          className="min-h-[60px] px-3 py-2 rounded-xl glass-input text-sm resize-y"
        />
      </Card>
    </motion.div>
  )
}
