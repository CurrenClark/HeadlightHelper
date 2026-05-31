import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ALL_EXERCISE_INFO, CAT_LABEL, type InfoCat } from '../program/exerciseInfo'
import { ExerciseFigure } from '../program/ExerciseFigure'
import { Card, Tag, Input } from '../ui/primitives'

const CAT_ORDER: InfoCat[] = [
  'push', 'pull', 'squat', 'hinge', 'arms', 'core', 'carry', 'conditioning', 'recovery', 'warmup',
]

export function Library() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState<InfoCat | 'all'>('all')

  const filtered = useMemo(() => {
    return ALL_EXERCISE_INFO.filter(({ name, info }) => {
      if (cat !== 'all' && info.cat !== cat) return false
      if (q && !name.toLowerCase().includes(q.toLowerCase())) return false
      return true
    })
  }, [q, cat])

  return (
    <div className="flex flex-col gap-4 pb-28">
      <header className="flex items-center gap-2 pt-2">
        <Link
          to="/body"
          className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 text-text-secondary flex items-center justify-center hover:bg-white/[0.1]"
          aria-label="Back to Body"
        >
          ‹
        </Link>
        <h1 className="text-xl font-semibold">Exercise Library</h1>
      </header>

      <Input placeholder="Search movements…" value={q} onChange={(e) => setQ(e.target.value)} />

      <div className="flex flex-wrap gap-1.5">
        <FilterChip active={cat === 'all'} onClick={() => setCat('all')}>
          All
        </FilterChip>
        {CAT_ORDER.map((c) => (
          <FilterChip key={c} active={cat === c} onClick={() => setCat(c)}>
            {CAT_LABEL[c]}
          </FilterChip>
        ))}
      </div>

      <Card className="p-1">
        <ul className="flex flex-col">
          {filtered.map(({ name, info }, i) => (
            <li key={name}>
              {i > 0 && <div className="h-px bg-white/[0.06] mx-3" />}
              <div className="px-3 py-3 flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{name}</p>
                  <p className="text-xs text-text-secondary mt-0.5 leading-snug">
                    {info.description}
                  </p>
                  <div className="mt-1.5">
                    <Tag tone="neutral">{CAT_LABEL[info.cat]}</Tag>
                  </div>
                </div>
                <ExerciseFigure
                  cat={info.cat}
                  className="shrink-0 w-9 h-14 text-text-secondary/70"
                />
              </div>
            </li>
          ))}
          {filtered.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-text-tertiary">No matches.</li>
          )}
        </ul>
      </Card>
    </div>
  )
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={`h-7 px-2.5 text-xs rounded-md transition-colors ${
        active
          ? 'bg-accent-primary text-white'
          : 'bg-white/[0.06] border border-white/10 text-text-secondary hover:text-text-primary'
      }`}
    >
      {children}
    </button>
  )
}
