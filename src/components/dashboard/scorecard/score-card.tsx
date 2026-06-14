'use client'

import { CircleProgress } from '../shared/circle-progress'
import { useDashboard } from '@/contexts/dashboard-context'
import { todayKey, monthKey } from '@/lib/dashboard/utils'
import type { ScoreCardData } from '@/types/dashboard'

interface ScoreCardProps {
  card: ScoreCardData
}

function calDotColor(ratio: number): string {
  if (ratio === 0) return '#F0EDE6'
  if (ratio < 0.5) return '#F5EED8'
  if (ratio < 1) return '#C0DD97'
  return '#1D9E75'
}

export function ScoreCard({ card }: ScoreCardProps) {
  const { scoreChecks, toggleScore } = useDashboard()
  const tod = todayKey()
  const mk = monthKey()

  const doneToday = card.actions.filter((a) => scoreChecks[`${card.id}_${a.id}_${tod}`]).length
  const pct = Math.round((doneToday / card.actions.length) * 100)

  const n = new Date()
  const daysInMonth = new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate()

  return (
    <div className="bg-dash-surface border border-black/[0.08] rounded-[12px] p-[14px_16px] shadow-dash">
      {/* Header */}
      <div className="flex items-center gap-2 mb-2">
        <span className="text-[18px]">{card.icon}</span>
        <span className="text-[12px] font-semibold text-dash-text">{card.name}</span>
      </div>
      <p className="text-[11px] text-dash-text3 mb-2.5 leading-[1.4]">{card.desc}</p>

      {/* Actions */}
      <div className="flex flex-col gap-[5px] mb-2.5">
        {card.actions.map((action) => {
          const k = `${card.id}_${action.id}_${tod}`
          const done = !!scoreChecks[k]
          return (
            <div
              key={action.id}
              onClick={() => toggleScore(card.id, action.id)}
              className="flex items-center gap-2 px-2 py-1.5 bg-dash-bg rounded-[6px] cursor-pointer hover:bg-dash-surface2 transition-colors"
            >
              <div
                className="w-3.5 h-3.5 rounded-[3px] border-[1.5px] flex-shrink-0 flex items-center justify-center transition-all duration-[0.12s]"
                style={{
                  background: done ? '#2D6148' : 'transparent',
                  borderColor: done ? '#2D6148' : 'rgba(0,0,0,0.14)',
                }}
              >
                {done && (
                  <svg className="w-[7px] h-[4px]" viewBox="0 0 7 4" fill="none">
                    <path d="M0.5 2L2.5 3.5L6.5 0.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              <span
                className="text-[12px] flex-1"
                style={{
                  color: done ? '#A8A49E' : '#1A1A18',
                  textDecoration: done ? 'line-through' : 'none',
                }}
              >
                {action.text}
              </span>
            </div>
          )
        })}
      </div>

      {/* Ring + label */}
      <div className="flex items-center gap-2.5 mt-2.5 pt-2.5 border-t border-black/[0.08]">
        <CircleProgress pct={pct} />
        <div className="text-[11px] text-dash-text2 leading-[1.4]">
          <strong className="text-[13px] text-dash-text block">
            {doneToday}/{card.actions.length} hoje
          </strong>
          Clique em cada ação ao completar
        </div>
      </div>

      {/* Monthly calendar mini */}
      <div className="flex flex-wrap gap-[2px] mt-3">
        {Array.from({ length: daysInMonth }).map((_, idx) => {
          const d = idx + 1
          const dk = `${mk}-${String(d).padStart(2, '0')}`
          const dayScore = card.actions.filter((a) => scoreChecks[`${card.id}_${a.id}_${dk}`]).length
          const ratio = dayScore / card.actions.length
          return (
            <div
              key={d}
              className="w-[14px] h-[14px] rounded-[3px]"
              style={{ background: calDotColor(ratio) }}
              title={`${card.name} dia ${d}: ${dayScore}/${card.actions.length}`}
            />
          )
        })}
      </div>
    </div>
  )
}
