import { useRef, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, getSettings, patchSettings } from '../db'
import { Card, Button, Divider, Input } from '../ui/primitives'

const PKG_VERSION = '0.1.0'

export function Settings() {
  const settings = useLiveQuery(() => getSettings(), [])
  const fileRef = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)

  if (!settings) return null

  const exportJson = async () => {
    setBusy(true)
    const payload = {
      version: PKG_VERSION,
      exportedAt: new Date().toISOString(),
      workouts: await db.workouts.toArray(),
      bodyweightEntries: await db.bodyweightEntries.toArray(),
      oneRepMaxes: await db.oneRepMaxes.toArray(),
      settings: await db.settings.toArray(),
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `training-export-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    setBusy(false)
  }

  const importJson = async (file: File) => {
    setBusy(true)
    try {
      const text = await file.text()
      const data = JSON.parse(text)
      await db.transaction(
        'rw',
        [db.workouts, db.bodyweightEntries, db.oneRepMaxes, db.settings],
        async () => {
          if (data.workouts) await db.workouts.bulkPut(data.workouts)
          if (data.bodyweightEntries) await db.bodyweightEntries.bulkPut(data.bodyweightEntries)
          if (data.oneRepMaxes) await db.oneRepMaxes.bulkPut(data.oneRepMaxes)
          if (data.settings) await db.settings.bulkPut(data.settings)
        },
      )
    } finally {
      setBusy(false)
    }
  }

  const wipe = async () => {
    await db.transaction(
      'rw',
      [db.workouts, db.bodyweightEntries, db.oneRepMaxes, db.settings],
      async () => {
        await db.workouts.clear()
        await db.bodyweightEntries.clear()
        await db.oneRepMaxes.clear()
        await db.settings.clear()
      },
    )
    setConfirmReset(false)
    window.location.reload()
  }

  return (
    <div className="flex flex-col gap-4 pb-24">
      <h1 className="text-xl font-semibold pt-2">Settings</h1>

      <Card className="p-4 flex flex-col gap-4">
        <Row label="Units">
          <SegmentedGroup
            value={settings.units}
            onChange={(v) => void patchSettings({ units: v as 'lb' | 'kg' })}
            options={[{ label: 'lb', value: 'lb' }, { label: 'kg', value: 'kg' }]}
          />
        </Row>
        <Divider />
        <Row label="Theme">
          <SegmentedGroup
            value={settings.darkMode}
            onChange={(v) => void patchSettings({ darkMode: v as any })}
            options={[
              { label: 'System', value: 'system' },
              { label: 'Light', value: 'light' },
              { label: 'Dark', value: 'dark' },
            ]}
          />
        </Row>
      </Card>

      <Card className="p-4 flex flex-col gap-4">
        <h2 className="text-sm font-medium">Cycle</h2>
        <Divider />
        <Row label="Cycle start (Mon)">
          <Input
            type="date"
            defaultValue={settings.cycleStartDate}
            onBlur={(e) => void patchSettings({ cycleStartDate: e.target.value })}
            className="w-44"
          />
        </Row>
        <Row label="Starting weight (lb)">
          <Input
            type="number"
            inputMode="decimal"
            defaultValue={settings.startingWeightLb}
            onBlur={(e) => void patchSettings({ startingWeightLb: Number(e.target.value) })}
            className="w-28 text-right"
          />
        </Row>
        <Row label="Target weight (lb)">
          <Input
            type="number"
            inputMode="decimal"
            defaultValue={settings.targetWeightLb}
            onBlur={(e) => void patchSettings({ targetWeightLb: Number(e.target.value) })}
            className="w-28 text-right"
          />
        </Row>
      </Card>

      <Card className="p-4 flex flex-col gap-3">
        <h2 className="text-sm font-medium">Data</h2>
        <Divider />
        <div className="flex gap-2 flex-wrap">
          <Button onClick={() => void exportJson()} disabled={busy}>Export JSON</Button>
          <Button onClick={() => fileRef.current?.click()} disabled={busy}>Import JSON</Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) void importJson(f)
              e.target.value = ''
            }}
          />
        </div>
        {!confirmReset ? (
          <Button variant="ghost" onClick={() => setConfirmReset(true)}>
            Reset all data…
          </Button>
        ) : (
          <div className="flex gap-2 items-center">
            <span className="text-xs text-warning">Erase everything?</span>
            <Button variant="danger" size="sm" onClick={() => void wipe()}>Yes, erase</Button>
            <Button variant="ghost" size="sm" onClick={() => setConfirmReset(false)}>Cancel</Button>
          </div>
        )}
      </Card>

      <p className="text-xs text-text-tertiary text-center">v{PKG_VERSION}</p>
    </div>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-text-secondary">{label}</span>
      <div>{children}</div>
    </div>
  )
}

function SegmentedGroup<V extends string>({
  value,
  onChange,
  options,
}: {
  value: V
  onChange: (v: V) => void
  options: { label: string; value: V }[]
}) {
  return (
    <div className="inline-flex bg-white/[0.04] border border-white/10 p-0.5 rounded-lg">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={`px-3 h-8 text-xs rounded-md transition-colors ${
            value === o.value ? 'bg-white/[0.12] text-text-primary' : 'text-text-secondary'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
