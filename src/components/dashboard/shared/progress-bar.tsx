interface ProgressBarProps {
  pct: number
  color?: string
  height?: number
}

export function ProgressBar({ pct, color = '#2D6148', height = 5 }: ProgressBarProps) {
  return (
    <div
      className="w-full rounded-full overflow-hidden bg-dash-surface2"
      style={{ height }}
    >
      <div
        className="h-full rounded-full transition-all duration-300"
        style={{ width: `${pct}%`, background: color }}
      />
    </div>
  )
}
