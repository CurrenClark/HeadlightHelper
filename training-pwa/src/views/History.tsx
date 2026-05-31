import { useEffect, useMemo, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { AnimatePresence, motion } from 'framer-motion'
import {
  format,
  parseISO,
  addDays,
  addMonths,
  addYears,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  startOfYear,
  eachDayOfInterval,
  isSameMonth,
  isToday as dfIsToday,
} from 'date-fns'
import { db } from '../db'
import { programDayForDate } from '../lib/schedule'
import { todayISO } from '../lib/format'
import { WorkoutDay } from '../program/WorkoutDay'
import { Card, Tag } from '../ui/primitives'

type Level = 'day' | 'week' | 'month' | 'year'
const LEVELS: Level[] = ['day', 'week', 'month', 'year']
const iso = (d: Date) => format(d, 'yyyy-MM-dd')
const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

export function History() {
  // Persist where the user last was in the calendar (cheap UI pref).
  const [level, setLevel] = useState<Level>(() => {
    const v = localStorage.getItem('cal.level') as Level | null
    return v && LEVELS.includes(v) ? v : 'month'
  })
  const [cursor, setCursor] = useState<Date>(() => {
    const v = localStorage.getItem('cal.cursor')
    const d = v ? parseISO(v) : parseISO(todayISO())
    return Number.isNaN(d.getTime()) ? parseISO(todayISO()) : d
  })

  useEffect(() => {
    localStorage.setItem('cal.level', level)
  }, [level])
  useEffect(() => {
    localStorage.setItem('cal.cursor', iso(cursor))
  }, [cursor])

  const dayEntries = useLiveQuery(() => db.dayEntries.toArray(), [])
  const logged = useMemo(
    () => new Set((dayEntries ?? []).map((d) => d.date)),
    [dayEntries],
  )

  const step = (dir: 1 | -1) => {
    setCursor((c) => {
      switch (level) {
        case 'day': return addDays(c, dir)
        case 'week': return addDays(c, dir * 7)
        case 'month': return addMonths(c, dir)
        case 'year': return addYears(c, dir)
      }
    })
  }

  const title = useMemo(() => {
    switch (level) {
      case 'day': return format(cursor, 'EEEE, MMM d')
      case 'week': {
        const s = startOfWeek(cursor, { weekStartsOn: 1 })
        const e = endOfWeek(cursor, { weekStartsOn: 1 })
        return `${format(s, 'MMM d')} – ${format(e, isSameMonth(s, e) ? 'd' : 'MMM d')}`
      }
      case 'month': return format(cursor, 'MMMM yyyy')
      case 'year': return format(cursor, 'yyyy')
    }
  }, [level, cursor])

  const openDay = (d: Date) => {
    setCursor(d)
    setLevel('day')
  }
  const openMonth = (d: Date) => {
    setCursor(d)
    setLevel('month')
  }

  return (
    <div className="flex flex-col gap-3 pb-28">
      {/* Zoom segmented control */}
      <div className="flex bg-white/[0.04] border border-white/10 p-0.5 rounded-xl mt-2">
        {LEVELS.map((l) => (
          <button
            key={l}
            onClick={() => setLevel(l)}
            className={`flex-1 h-9 text-sm rounded-lg capitalize transition-colors ${
              level === l ? 'bg-white/[0.12] text-text-primary font-medium' : 'text-text-secondary'
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      {/* Nav row */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => step(-1)}
          className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 text-text-secondary flex items-center justify-center hover:bg-white/[0.1]"
          aria-label="Previous"
        >
          ‹
        </button>
        <button onClick={() => setCursor(parseISO(todayISO()))} className="text-center">
          <div className="text-lg font-semibold leading-tight">{title}</div>
          <div className="text-[11px] text-accent-primary">Today</div>
        </button>
        <button
          onClick={() => step(1)}
          className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 text-text-secondary flex items-center justify-center hover:bg-white/[0.1]"
          aria-label="Next"
        >
          ›
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={level + iso(cursor)}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.15 }}
        >
          {level === 'day' && <WorkoutDay date={iso(cursor)} />}
          {level === 'week' && <WeekView cursor={cursor} logged={logged} onOpenDay={openDay} />}
          {level === 'month' && (
            <MonthGrid month={cursor} logged={logged} onOpenDay={openDay} />
          )}
          {level === 'year' && <YearView year={cursor} onOpenMonth={openMonth} />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

// ── Week ─────────────────────────────────────────────────────
function WeekView({
  cursor,
  logged,
  onOpenDay,
}: {
  cursor: Date
  logged: Set<string>
  onOpenDay: (d: Date) => void
}) {
  const start = startOfWeek(cursor, { weekStartsOn: 1 })
  const days = eachDayOfInterval({ start, end: endOfWeek(cursor, { weekStartsOn: 1 }) })
  return (
    <div className="flex flex-col gap-2">
      {days.map((d) => {
        const day = programDayForDate(iso(d))
        const isCurrent = dfIsToday(d)
        return (
          <Card
            key={iso(d)}
            className={`overflow-hidden ${isCurrent ? 'border-accent-primary/40' : ''}`}
          >
            <button
              onClick={() => day && onOpenDay(d)}
              className="w-full flex items-center gap-3 p-3 text-left"
              disabled={!day}
            >
              <div className="w-12 text-center shrink-0">
                <div className="text-[10px] uppercase text-text-tertiary">{format(d, 'EEE')}</div>
                <div className="text-xl font-bold tnum leading-none">{format(d, 'd')}</div>
              </div>
              <div className="flex-1 min-w-0">
                {day ? (
                  <>
                    <div className="font-medium truncate">{day.title ?? 'Workout'}</div>
                    <div className="text-xs text-text-tertiary">
                      {day.sections.flatMap((s) => s.exercises).length} movements
                    </div>
                  </>
                ) : (
                  <span className="text-text-tertiary">Rest</span>
                )}
              </div>
              {isCurrent && <Tag tone="accent">Today</Tag>}
              {logged.has(iso(d)) && !isCurrent && <Tag tone="success">✓</Tag>}
            </button>
          </Card>
        )
      })}
    </div>
  )
}

// ── Month ────────────────────────────────────────────────────
function MonthGrid({
  month,
  logged,
  onOpenDay,
}: {
  month: Date
  logged: Set<string>
  onOpenDay: (d: Date) => void
}) {
  const gridStart = startOfWeek(startOfMonth(month), { weekStartsOn: 1 })
  const gridEnd = endOfWeek(endOfMonth(month), { weekStartsOn: 1 })
  const days = eachDayOfInterval({ start: gridStart, end: gridEnd })

  return (
    <Card className="p-3">
      <div className="grid grid-cols-7 gap-1 text-center text-[11px] text-text-tertiary pb-2">
        {WEEKDAYS.map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map((d) => {
          const inMonth = isSameMonth(d, month)
          const hasWorkout = !!programDayForDate(iso(d))
          const isCurrent = dfIsToday(d)
          return (
            <button
              key={iso(d)}
              onClick={() => hasWorkout && onOpenDay(d)}
              className={`aspect-square rounded-lg flex flex-col items-center justify-center gap-1 text-sm transition-colors ${
                isCurrent
                  ? 'bg-accent-primary text-white font-semibold'
                  : inMonth
                    ? 'text-text-primary hover:bg-white/[0.06]'
                    : 'text-text-tertiary/40'
              }`}
            >
              <span className="tnum leading-none">{format(d, 'd')}</span>
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  !inMonth
                    ? 'bg-transparent'
                    : logged.has(iso(d))
                      ? 'bg-success'
                      : hasWorkout
                        ? isCurrent
                          ? 'bg-white/70'
                          : 'bg-accent-primary/40'
                        : 'bg-transparent'
                }`}
              />
            </button>
          )
        })}
      </div>
    </Card>
  )
}

// ── Year ─────────────────────────────────────────────────────
function YearView({ year, onOpenMonth }: { year: Date; onOpenMonth: (d: Date) => void }) {
  const months = Array.from({ length: 12 }, (_, i) => addMonths(startOfYear(year), i))
  return (
    <div className="grid grid-cols-2 gap-3">
      {months.map((m) => (
        <button
          key={m.getMonth()}
          onClick={() => onOpenMonth(m)}
          className="text-left"
        >
          <Card className="p-2">
            <div className="text-xs font-medium mb-1 px-1">{format(m, 'MMM')}</div>
            <MiniMonth month={m} />
          </Card>
        </button>
      ))}
    </div>
  )
}

function MiniMonth({ month }: { month: Date }) {
  const gridStart = startOfWeek(startOfMonth(month), { weekStartsOn: 1 })
  const gridEnd = endOfWeek(endOfMonth(month), { weekStartsOn: 1 })
  const days = eachDayOfInterval({ start: gridStart, end: gridEnd })
  return (
    <div className="grid grid-cols-7 gap-px">
      {days.map((d) => {
        const inMonth = isSameMonth(d, month)
        const isCurrent = dfIsToday(d)
        return (
          <span
            key={iso(d)}
            className={`aspect-square flex items-center justify-center text-[8px] tnum rounded-sm ${
              isCurrent
                ? 'bg-accent-primary text-white'
                : inMonth
                  ? 'text-text-secondary'
                  : 'text-text-tertiary/30'
            }`}
          >
            {format(d, 'd')}
          </span>
        )
      })}
    </div>
  )
}
