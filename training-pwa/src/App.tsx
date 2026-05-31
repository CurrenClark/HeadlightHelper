import { NavLink, Route, Routes } from 'react-router-dom'
import { Today } from './views/Today'
import { History } from './views/History'
import { Library } from './views/Library'
import { Body } from './views/Body'
import { Settings } from './views/Settings'

const TABS = [
  { to: '/', label: 'Today', icon: TodayIcon },
  { to: '/history', label: 'Calendar', icon: HistoryIcon },
  { to: '/body', label: 'Body', icon: BodyIcon },
  { to: '/settings', label: 'Settings', icon: SettingsIcon },
] as const

export default function App() {
  return (
    <div className="flex flex-col bg-bg-primary" style={{ minHeight: '100dvh' }}>
      <main
        className="flex-1 w-full max-w-[480px] md:max-w-[720px] mx-auto px-4"
        style={{
          paddingTop: 'max(0.5rem, env(safe-area-inset-top))',
        }}
      >
        <Routes>
          <Route path="/" element={<Today />} />
          <Route path="/history" element={<History />} />
          <Route path="/library" element={<Library />} />
          <Route path="/body" element={<Body />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
      <BottomTabBar />
    </div>
  )
}

function BottomTabBar() {
  return (
    <nav
      className="fixed bottom-0 inset-x-0 glass-bar z-30"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="max-w-[480px] md:max-w-[720px] mx-auto grid grid-cols-4 px-2 py-1">
        {TABS.map((t) => {
          const Icon = t.icon
          return (
            <li key={t.to}>
              <NavLink
                to={t.to}
                end={t.to === '/'}
                aria-label={t.label}
                className={({ isActive }) =>
                  `flex items-center justify-center py-2.5 rounded-lg ${
                    isActive ? 'text-accent-primary' : 'text-text-tertiary'
                  }`
                }
              >
                <Icon />
              </NavLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function TodayIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}
function HistoryIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="4" width="18" height="17" rx="3" />
      <path d="M3 9h18M8 2v4M16 2v4" />
    </svg>
  )
}
function BodyIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 17l5-5 4 4 9-9" />
      <path d="M14 7h7v7" />
    </svg>
  )
}
function SettingsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h0a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v0a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    </svg>
  )
}
