'use client'

import { Checkbox } from '../shared/checkbox'
import { useDashboard } from '@/contexts/dashboard-context'
import { todayKey, monthKey } from '@/lib/dashboard/utils'
import type { Ritual } from '@/types/dashboard'

interface RitualCardProps {
  ritual: Ritual
}

export function RitualCard({ ritual }: RitualCardProps) {
  const { ritualChecks, toggleRitual } = useDashboard()

  const checks = ritualChecks[ritual.id] ?? {}
  const mk = monthKey()
  const tod = todayKey()

  const n = new Date()
  const daysInMonth = new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate()
  const todayD = n.getDate()

  const doneThisMonth = Object.keys(checks).filter((k) => k.startsWith(mk)).length
  const consistencyPct = Math.round((doneThisMonth / daysInMonth) * 100)
  const todayDone = !!checks[tod]

  let streak = 0
  for (let d = todayD; d >= 1; d--) {
    const dk = `${mk}-${String(d).padStart(2, '0')}`
    if (checks[dk]) streak++
    else break
  }

  return (
    <div className="bg-dash-surface border border-black/[0.08] rounded-[12px] p-[14px_16px] shadow-dash">
      <div className="text-[22px] mb-1.5">{ritual.icon}</div>
      <div className="text-[13px] font-semibold text-dash-text mb-[2px]">{ritual.name}</div>
      <div className="text-[11px] text-dash-text3 mb-2.5">{ritual.desc}</div>

      {/* Today toggle */}
      <div className="flex items-center gap-2 mb-2.5">
        <Checkbox
          checked={todayDone}
          onChange={() => toggleRitual(ritual.id, tod)}
          size="lg"
        />
        <div className="text-[12px] text-dash-text2">
          {todayDone ? 'Feito hoje ✓' : 'Marcar hoje'}
        </div>
      </div>

      {/* Month grid */}
      <div className="flex flex-wrap gap-[3px]">
        {Array.from({ length: daysInMonth }).map((_, idx) => {
          const d = idx + 1
          const dk = `${mk}-${String(d).padStart(2, '0')}`
          const isDone = !!checks[dk]
          const isToday = d === todayD

          return (
            <div
              key={d}
              onClick={() => toggleRitual(ritual.id, dk)}
              title={`Dia ${d}`}
              className="w-[22px] h-[22px] rounded-[4px] border flex items-center justify-center text-[9px] cursor-pointer transition-all duration-[0.12s] select-none hover:border-dash-accent2"
              style={{
                background: isDone ? '#2D6148' : 'transparent',
                borderColor: isDone ? '#2D6148' : isToday && !isDone ? '#8B6914' : 'rgba(0,0,0,0.08)',
                color: isDone ? '#fff' : isToday && !isDone ? '#8B6914' : '#A8A49E',
                fontWeight: isToday && !isDone ? 600 : undefined,
              }}
            >
              {d}
            </div>
          )
        })}
      </div>

      {/* Stats */}
      <div className="flex justify-between items-center mt-2.5 pt-2.5 border-t border-black/[0.08]">
        <div>
          <div className="font-serif text-[20px] text-dash-accent2">{doneThisMonth}</div>
          <div className="text-[10px] text-dash-text3 uppercase tracking-[0.04em]">dias este mês</div>
        </div>
        <div>
          <div className="font-serif text-[20px] text-dash-accent2">{consistencyPct}%</div>
          <div className="text-[10px] text-dash-text3 uppercase tracking-[0.04em]">consistência</div>
        </div>
        {streak > 1 && (
          <div className="text-[11px] text-dash-gold font-medium">🔥 {streak} dias seguidos</div>
        )}
      </div>
    </div>
  )
}
