import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, getSettings } from '../db'

type Mode = 'system' | 'light' | 'dark'

const ThemeCtx = createContext<{ mode: Mode; resolved: 'light' | 'dark' }>({
  mode: 'system',
  resolved: 'light',
})

export function ThemeProvider({ children }: { children: ReactNode }) {
  const settings = useLiveQuery(() => getSettings(), [])
  const mode: Mode = settings?.darkMode ?? 'system'
  const [systemDark, setSystemDark] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches,
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const h = (e: MediaQueryListEvent) => setSystemDark(e.matches)
    mq.addEventListener('change', h)
    return () => mq.removeEventListener('change', h)
  }, [])

  const resolved: 'light' | 'dark' = mode === 'system' ? (systemDark ? 'dark' : 'light') : mode

  useEffect(() => {
    document.documentElement.classList.toggle('dark', resolved === 'dark')
  }, [resolved])

  // ensure settings row exists
  useEffect(() => {
    void db.settings.get('singleton').then((s) => {
      if (!s) void getSettings()
    })
  }, [])

  return <ThemeCtx.Provider value={{ mode, resolved }}>{children}</ThemeCtx.Provider>
}

export const useTheme = () => useContext(ThemeCtx)
