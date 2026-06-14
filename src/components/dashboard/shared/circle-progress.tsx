interface CircleProgressProps {
  pct: number
}

export function CircleProgress({ pct }: CircleProgressProps) {
  const r = 18
  const circ = 2 * Math.PI * r
  const strokeColor = pct === 100 ? '#1D9E75' : '#2D6148'

  return (
    <div className="relative w-11 h-11 flex-shrink-0">
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        style={{ transform: 'rotate(-90deg)' }}
      >
        <circle cx="22" cy="22" r={r} fill="none" stroke="#F0EDE6" strokeWidth="4" />
        <circle
          cx="22"
          cy="22"
          r={r}
          fill="none"
          stroke={strokeColor}
          strokeWidth="4"
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - pct / 100)}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-[11px] font-semibold text-dash-accent2">
        {pct}%
      </div>
    </div>
  )
}
