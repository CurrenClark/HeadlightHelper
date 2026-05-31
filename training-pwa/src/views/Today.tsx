import { useState } from 'react'
import { format, parseISO } from 'date-fns'
import { todayISO } from '../lib/format'
import { isoOffset } from '../lib/schedule'
import { WorkoutDay } from '../program/WorkoutDay'

export function Today() {
  const [date, setDate] = useState<string>(() => todayISO())
  const isToday = date === todayISO()

  return (
    <div className="flex flex-col gap-4 pb-28">
      <header className="flex items-center justify-between pt-2">
        <button
          onClick={() => setDate((d) => isoOffset(d, -1))}
          className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 text-text-secondary flex items-center justify-center hover:bg-white/[0.1]"
          aria-label="Previous day"
        >
          ‹
        </button>
        <div className="text-center">
          <div className="text-xs uppercase tracking-wide text-text-tertiary">
            {isToday ? 'Today' : format(parseISO(date), 'EEE')}
          </div>
          <div className="text-lg font-semibold leading-tight">
            {format(parseISO(date), 'EEEE, MMM d')}
          </div>
        </div>
        <button
          onClick={() => setDate((d) => isoOffset(d, +1))}
          className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 text-text-secondary flex items-center justify-center hover:bg-white/[0.1]"
          aria-label="Next day"
        >
          ›
        </button>
      </header>

      {!isToday && (
        <button
          onClick={() => setDate(todayISO())}
          className="self-center text-xs text-accent-primary -mt-2"
        >
          Jump to today
        </button>
      )}

      <WorkoutDay date={date} />
    </div>
  )
}
