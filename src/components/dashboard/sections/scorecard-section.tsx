'use client'

import { useDashboard } from '@/contexts/dashboard-context'
import { ScoreCard } from '../scorecard/score-card'
import { SCORE_CARDS } from '@/lib/dashboard/data'
import { monthKey } from '@/lib/dashboard/utils'

function calDotColor(ratio: number): string {
  if (ratio === 0) return '#F0EDE6'
  if (ratio < 0.5) return '#F5EED8'
  if (ratio < 1) return '#C0DD97'
  return '#1D9E75'
}

export function ScorecardSection() {
  const { scoreChecks } = useDashboard()
  const mk = monthKey()
  const n = new Date()
  const daysInMonth = new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate()

  return (
    <main className="p-[28px_32px] bg-dash-bg min-h-screen">
      <div className="mb-[22px]">
        <h1 className="font-serif text-[26px] font-normal text-dash-text leading-[1.2]">
          Scorecard profissional
        </h1>
        <p className="text-[13px] text-dash-text2 mt-1">
          Ações diárias que constroem resultado e produtividade ao longo do mês
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        {SCORE_CARDS.map((card) => (
          <ScoreCard key={card.id} card={card} />
        ))}
      </div>

      {/* Monthly calendar */}
      <div className="p-[14px_18px] bg-dash-surface border border-black/[0.08] rounded-[12px] shadow-dash max-w-[780px]">
        <div className="text-[11px] uppercase tracking-[0.06em] text-dash-text3 font-medium mb-2">
          Calendário do mês — execução diária
        </div>
        <div className="flex gap-4 flex-wrap">
          {SCORE_CARDS.map((card) => {
            const dots = Array.from({ length: daysInMonth }).map((_, idx) => {
              const d = idx + 1
              const dk = `${mk}-${String(d).padStart(2, '0')}`
              const dayScore = card.actions.filter(
                (a) => scoreChecks[`${card.id}_${a.id}_${dk}`]
              ).length
              const ratio = dayScore / card.actions.length
              return { d, dk, ratio, dayScore }
            })

            return (
              <div key={card.id} className="mb-2">
                <div className="text-[11px] text-dash-text2 font-medium mb-1">
                  {card.icon} {card.name}
                </div>
                <div className="flex flex-wrap">
                  {dots.map(({ d, ratio, dayScore }) => (
                    <div
                      key={d}
                      className="w-[13px] h-[13px] rounded-[3px] m-[1px]"
                      style={{ background: calDotColor(ratio) }}
                      title={`${card.name} dia ${d}: ${dayScore}/${card.actions.length}`}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Legend */}
        <div className="text-[11px] text-dash-text3 mt-2 flex gap-3 items-center flex-wrap">
          <span>Legenda:</span>
          {[
            { color: '#F0EDE6', label: '0%' },
            { color: '#F5EED8', label: '1–49%' },
            { color: '#C0DD97', label: '50–99%' },
            { color: '#1D9E75', label: '100%' },
          ].map((l) => (
            <span key={l.label} className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-[2px] inline-block" style={{ background: l.color }} />
              {l.label}
            </span>
          ))}
        </div>
      </div>
    </main>
  )
}
