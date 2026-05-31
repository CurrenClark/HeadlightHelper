// Parse a scheme string into a set count + per-set rep targets.
//  "3 x 10"      -> 3 sets, ["10","10","10"]
//  "12, 10, 8"   -> 3 sets, ["12","10","8"]
//  "6, MAX, MAX" -> 3 sets, ["6","MAX","MAX"]
//  "1 x 2:00"    -> 1 set,  ["2:00"]
//  "MAX"         -> 1 set,  ["MAX"]
export function parseScheme(scheme: string): { setCount: number; reps: string[] } {
  const s = scheme.trim()

  const xMatch = s.match(/^(\d+)\s*[x×]\s*(.+)$/i)
  if (xMatch) {
    const n = Math.min(parseInt(xMatch[1]!, 10) || 1, 12)
    return { setCount: n, reps: Array(n).fill(xMatch[2]!.trim()) }
  }

  if (s.includes(',')) {
    const parts = s.split(',').map((p) => p.trim()).filter(Boolean)
    if (parts.length > 0) return { setCount: parts.length, reps: parts }
  }

  return { setCount: 1, reps: [s] }
}
