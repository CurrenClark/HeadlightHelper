import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { format, parseISO, subDays, subMonths } from 'date-fns'
import { Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { db, getSettings } from '../db'
import { Card, Button, NumberInput, Divider, Tag } from '../ui/primitives'
import { todayISO } from '../lib/format'
import { MOVEMENTS_BY_ID } from '../data/movements'

type Range = '4w' | '12w' | '6m' | 'all'
const RANGE_LABELS: Record<Range, string> = { '4w': '4w', '12w': '12w', '6m': '6m', all: 'all' }

export function Body() {
  const [range, setRange] = useState<Range>('12w')
  const [weight, setWeight] = useState<number | undefined>(undefined)

  const entries = useLiveQuery(
    () => db.bodyweightEntries.orderBy('date').toArray(),
    [],
  )
  const settings = useLiveQuery(() => getSettings(), [])
  const oneRMs = useLiveQuery(() => db.oneRepMaxes.toArray(), [])

  const filtered = useMemo(() => {
    if (!entries) return []
    const now = new Date()
    const cutoff = (() => {
      switch (range) {
        case '4w': return subDays(now, 28)
        case '12w': return subDays(now, 84)
        case '6m': return subMonths(now, 6)
        default: return new Date(0)
      }
    })()
    return entries.filter((e) => parseISO(e.date) >= cutoff)
  }, [entries, range])

  const trendNudge = useMemo(() => {
    if (!entries || entries.length < 2) return null
    const last14 = entries.filter((e) => parseISO(e.date) >= subDays(new Date(), 14))
    if (last14.length < 3) return null
    const first = last14[0]!.weightLb
    const last = last14[last14.length - 1]!.weightLb
    const delta = last - first
    if (Math.abs(delta) < 0.5) {
      return 'Bodyweight has been flat ~14 days. A surplus of ~250 kcal/day supports the lean-gain target.'
    }
    return null
  }, [entries])

  const addEntry = async () => {
    if (!weight || weight <= 0) return
    const date = todayISO()
    await db.bodyweightEntries.put({ id: date, date, weightLb: weight })
    setWeight(undefined)
  }

  const data = filtered.map((e) => ({ date: e.date, weight: e.weightLb }))
  const target = settings?.targetWeightLb

  return (
    <div className="flex flex-col gap-3 pb-24">
      <h1 className="text-xl font-semibold pt-1">Body</h1>

      <Link to="/library">
        <Card className="p-4 flex items-center justify-between hover:bg-white/[0.06] transition-colors">
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-accent-primary/15 text-accent-primary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M4 4h6v16H4zM14 8h6v12h-6z" />
              </svg>
            </span>
            <div>
              <div className="font-medium">Exercise Library</div>
              <div className="text-xs text-text-secondary">Every movement with a form cue</div>
            </div>
          </div>
          <span className="text-text-tertiary">›</span>
        </Card>
      </Link>

      {trendNudge && (
        <Card className="p-3 border-warning/30 bg-warning/5">
          <p className="text-sm text-text-secondary">{trendNudge}</p>
        </Card>
      )}

      <Card className="p-4 flex flex-col gap-3">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs text-text-secondary uppercase tracking-wide">Current</span>
            <p className="text-3xl tnum font-mono mt-1">
              {entries?.length ? entries[entries.length - 1]!.weightLb : '—'}
              <span className="text-base text-text-tertiary ml-1">lb</span>
            </p>
          </div>
          {settings && (
            <div className="text-right">
              <span className="text-xs text-text-secondary uppercase tracking-wide">Target</span>
              <p className="text-lg tnum mt-1">
                {settings.targetWeightLb}{' '}
                <span className="text-xs text-text-tertiary">lb</span>
              </p>
            </div>
          )}
        </div>

        <div className="h-44">
          {data.length > 1 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 10, fill: 'rgb(154 149 140)' }}
                  tickFormatter={(d) => format(parseISO(d), 'MMM d')}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={['dataMin - 2', 'dataMax + 2']}
                  tick={{ fontSize: 10, fill: 'rgb(154 149 140)' }}
                  axisLine={false}
                  tickLine={false}
                  width={30}
                />
                <Tooltip
                  contentStyle={{
                    background: 'rgb(var(--bg-card))',
                    border: '1px solid rgb(var(--divider))',
                    borderRadius: 12,
                    fontSize: 12,
                  }}
                  labelFormatter={(d) => format(parseISO(d as string), 'MMM d')}
                />
                {target && (
                  <ReferenceLine
                    y={target}
                    stroke="rgb(var(--accent-primary))"
                    strokeDasharray="4 4"
                    label={{ value: 'target', fontSize: 10, fill: 'rgb(var(--accent-primary))', position: 'right' }}
                  />
                )}
                <Line
                  type="monotone"
                  dataKey="weight"
                  stroke="rgb(var(--accent-primary))"
                  strokeWidth={2}
                  dot={{ r: 2, fill: 'rgb(var(--accent-primary))' }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-sm text-text-tertiary">
              Log a few entries to see your trend.
            </div>
          )}
        </div>

        <div className="flex gap-1">
          {(['4w', '12w', '6m', 'all'] as Range[]).map((r) => (
            <Button
              key={r}
              size="sm"
              variant={range === r ? 'primary' : 'ghost'}
              onClick={() => setRange(r)}
            >
              {RANGE_LABELS[r]}
            </Button>
          ))}
        </div>
      </Card>

      <Card className="p-4 flex flex-col gap-3">
        <h3 className="text-sm font-medium">Log today</h3>
        <div className="grid grid-cols-[1fr_auto] gap-2">
          <NumberInput value={weight} onChange={setWeight} step={0.1} min={0} placeholder="180.4" />
          <Button variant="primary" onClick={() => void addEntry()}>Save</Button>
        </div>
      </Card>

      <Card className="p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium">Estimated 1RMs</h3>
          <Tag tone="neutral">Epley</Tag>
        </div>
        <Divider />
        {!oneRMs || oneRMs.length === 0 ? (
          <p className="text-sm text-text-tertiary">
            Log working sets on compound lifts — the system fills these in.
          </p>
        ) : (
          <ul className="flex flex-col">
            {oneRMs
              .sort((a, b) => b.estimatedLb - a.estimatedLb)
              .map((r) => (
                <li key={r.movementId} className="flex items-baseline justify-between py-1.5">
                  <span className="text-sm">
                    {MOVEMENTS_BY_ID[r.movementId]?.name ?? r.movementId}
                  </span>
                  <span className="tnum text-sm">
                    {r.estimatedLb} <span className="text-text-tertiary">lb</span>
                  </span>
                </li>
              ))}
          </ul>
        )}
      </Card>
    </div>
  )
}
