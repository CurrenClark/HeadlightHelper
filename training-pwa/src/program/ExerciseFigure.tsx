import type { InfoCat } from './exerciseInfo'

// Bathroom-sign style pictograms — solid head + thick rounded limbs, one color.
// One figure per movement category (every exercise carries a category).

const HEAD = (cx: number, cy: number, r = 7) => (
  <circle cx={cx} cy={cy} r={r} fill="currentColor" stroke="none" />
)

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 48 72"
      width="100%"
      height="100%"
      fill="none"
      stroke="currentColor"
      strokeWidth={6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  )
}

const FIGURES: Record<InfoCat, React.ReactNode> = {
  squat: (
    <Frame>
      {HEAD(26, 12)}
      <path d="M26 19 L30 38" />
      <path d="M28 25 L42 24" />
      <path d="M30 38 L16 40 L16 58" />
    </Frame>
  ),
  hinge: (
    <Frame>
      {HEAD(15, 16, 6)}
      <path d="M18 21 L34 29" />
      <path d="M31 27 L31 50" />
      <path d="M22 50 L40 50" />
      <path d="M34 29 L35 58" />
    </Frame>
  ),
  push: (
    <Frame>
      {HEAD(24, 15)}
      <path d="M24 22 L24 45" />
      <path d="M24 25 L11 9" />
      <path d="M24 25 L37 9" />
      <path d="M24 45 L16 65" />
      <path d="M24 45 L32 65" />
    </Frame>
  ),
  pull: (
    <Frame>
      {HEAD(24, 20)}
      <path d="M7 5 L41 5" />
      <path d="M24 24 L14 5" />
      <path d="M24 24 L34 5" />
      <path d="M24 27 L24 47" />
      <path d="M24 47 L18 65" />
      <path d="M24 47 L30 65" />
    </Frame>
  ),
  arms: (
    <Frame>
      {HEAD(24, 13)}
      <path d="M24 20 L24 45" />
      <path d="M24 25 L33 31 L28 18" />
      <path d="M24 25 L15 41" />
      <path d="M24 45 L18 65" />
      <path d="M24 45 L30 65" />
    </Frame>
  ),
  carry: (
    <Frame>
      {HEAD(24, 12)}
      <path d="M24 19 L24 44" />
      <path d="M24 23 L14 43" />
      <path d="M24 23 L34 43" />
      <path d="M24 44 L18 65" />
      <path d="M24 44 L30 65" />
      <rect x="9" y="43" width="9" height="9" rx="2" fill="currentColor" stroke="none" />
      <rect x="30" y="43" width="9" height="9" rx="2" fill="currentColor" stroke="none" />
    </Frame>
  ),
  core: (
    <Frame>
      {HEAD(11, 30, 6)}
      <path d="M16 33 L44 41" />
      <path d="M17 33 L14 47" />
      <path d="M44 41 L47 55" />
    </Frame>
  ),
  conditioning: (
    <Frame>
      {HEAD(27, 12)}
      <path d="M27 18 L24 38" />
      <path d="M25 24 L36 19" />
      <path d="M25 24 L15 31" />
      <path d="M24 38 L37 52" />
      <path d="M24 38 L13 55" />
    </Frame>
  ),
  recovery: (
    <Frame>
      {HEAD(13, 21, 6)}
      <path d="M16 26 L31 34" />
      <path d="M29 32 L45 41" />
      <path d="M31 34 L46 34" />
    </Frame>
  ),
  warmup: (
    <Frame>
      {HEAD(24, 13)}
      <path d="M24 24 L10 10" />
      <path d="M24 24 L38 10" />
      <path d="M24 24 L24 41" />
      <path d="M24 41 L12 62" />
      <path d="M24 41 L36 62" />
    </Frame>
  ),
}

export function ExerciseFigure({ cat, className = '' }: { cat: InfoCat; className?: string }) {
  return <div className={className}>{FIGURES[cat]}</div>
}
