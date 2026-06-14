'use client'

import { useState } from 'react'
import { CardWrapper, CardHeader, CardBody, BadgeCount } from '../shared/card-wrapper'
import { Checkbox } from '../shared/checkbox'
import { ProgressBar } from '../shared/progress-bar'
import { useDashboard } from '@/contexts/dashboard-context'
import { getWeekKey, todayKey, formatWeekRange } from '@/lib/dashboard/utils'

const WEEK_GOAL = 10

const inputClass =
  'flex-1 px-3 py-2 rounded-[8px] border border-black/[0.14] text-[13px] font-sans text-dash-text bg-dash-bg outline-none focus:border-dash-accent2 transition-[border-color]'

export function ProspectsCard() {
  const { prospects, addProspect, toggleProspect, removeProspect, clearDoneProspects } = useDashboard()
  const [text, setText] = useState('')

  const wk = getWeekKey()
  const tod = todayKey()
  const thisWeek = prospects.filter((p) => p.weekKey === wk)
  const weekDone = thisWeek.filter((p) => p.done).length
  const pending = thisWeek.filter((p) => !p.done)
  const pct = Math.min(100, Math.round((weekDone / WEEK_GOAL) * 100))
  const barColor = weekDone >= WEEK_GOAL ? '#1D9E75' : weekDone >= 5 ? '#CC8800' : '#185FA5'
  const sorted = [...thisWeek].sort((a, b) => Number(a.done) - Number(b.done))

  const handleAdd = () => {
    if (!text.trim()) return
    addProspect(text.trim())
    setText('')
  }

  return (
    <CardWrapper>
      <CardHeader
        icon="🎯"
        iconBg="#E8F0EB"
        title="Clientes para contatar"
        badge={<BadgeCount>{pending.length} pendentes</BadgeCount>}
      />
      <CardBody>
        {/* Weekly meta */}
        <div className="mb-3">
          <div className="flex justify-between items-center mb-[5px]">
            <span className="text-[11px] text-dash-text2 font-medium">Meta semanal de visitas</span>
            <span className="text-[11px] text-dash-text2">{weekDone} / {WEEK_GOAL}</span>
          </div>
          <ProgressBar pct={pct} color={barColor} />
          <p className="text-[10px] text-dash-text3 mt-1">
            {formatWeekRange()} · zera toda segunda às 00:00
          </p>
        </div>

        {/* List */}
        {sorted.length === 0 ? (
          <p className="text-[13px] text-dash-text3 py-1.5">Nenhum cliente na lista. Adicione abaixo.</p>
        ) : (
          sorted.map((p) => (
            <div
              key={p.id}
              className="flex items-center gap-2.5 py-[7px] border-b border-black/[0.08] last:border-b-0"
            >
              <Checkbox checked={p.done} onChange={() => toggleProspect(p.id)} />
              <div className="flex-1 min-w-0">
                <div
                  className="text-[13px]"
                  style={{
                    color: p.done ? '#A8A49E' : '#1A1A18',
                    textDecoration: p.done ? 'line-through' : 'none',
                  }}
                >
                  {p.name}
                </div>
                {p.done && (
                  <div className="text-[10px] text-dash-accent2">
                    ✓ Contatado em {p.doneDate === tod ? 'hoje' : p.doneDate}
                  </div>
                )}
              </div>
              <button
                onClick={() => removeProspect(p.id)}
                className="text-dash-text3 text-[16px] px-1 leading-none cursor-pointer hover:text-dash-text2"
                title="Remover"
              >
                ×
              </button>
            </div>
          ))
        )}

        {/* Add */}
        <div className="flex gap-2 mt-2.5 pt-2.5 border-t border-black/[0.08]">
          <input
            className={inputClass}
            placeholder="Nome do cliente ou empresa…"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          />
          <button
            onClick={handleAdd}
            className="px-3 py-2 bg-dash-accent text-white rounded-[8px] text-[13px] font-medium cursor-pointer hover:bg-dash-accent2 transition-colors border border-dash-accent"
          >
            +
          </button>
        </div>

        <div className="mt-2 pt-2 border-t border-black/[0.08] flex justify-end">
          <button
            onClick={clearDoneProspects}
            className="text-[11px] text-dash-text3 underline cursor-pointer"
          >
            Limpar contatados
          </button>
        </div>
      </CardBody>
    </CardWrapper>
  )
}
