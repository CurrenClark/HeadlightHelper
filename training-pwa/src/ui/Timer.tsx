import { useEffect, useRef, useState } from 'react'

export function formatTime(totalSeconds: number) {
  const s = Math.max(0, Math.floor(totalSeconds))
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
}

export function useStopwatch(initialSeconds = 0) {
  const [running, setRunning] = useState(false)
  const [seconds, setSeconds] = useState(initialSeconds)
  const startRef = useRef<number | null>(null)
  const baseRef = useRef<number>(initialSeconds)

  useEffect(() => {
    if (!running) return
    startRef.current = performance.now()
    let raf = 0
    const tick = () => {
      if (startRef.current != null) {
        const elapsed = (performance.now() - startRef.current) / 1000
        setSeconds(baseRef.current + elapsed)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [running])

  const start = () => {
    baseRef.current = seconds
    setRunning(true)
  }
  const pause = () => {
    setRunning(false)
  }
  const reset = () => {
    setRunning(false)
    baseRef.current = 0
    setSeconds(0)
  }

  return { running, seconds, start, pause, reset, setSeconds }
}

export function TimerDisplay({ seconds, large = false }: { seconds: number; large?: boolean }) {
  return (
    <span
      className={`tnum font-mono ${large ? 'text-5xl' : 'text-2xl'} font-medium tracking-tight`}
    >
      {formatTime(seconds)}
    </span>
  )
}
