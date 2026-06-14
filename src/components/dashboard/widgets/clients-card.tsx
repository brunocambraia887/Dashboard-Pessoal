'use client'

import { useState } from 'react'
import { CardWrapper, CardHeader, CardBody, BadgeCount } from '../shared/card-wrapper'
import { Checkbox } from '../shared/checkbox'
import { useDashboard } from '@/contexts/dashboard-context'
import { todayKey, formatWeekRange } from '@/lib/dashboard/utils'
import { getWeekKey } from '@/lib/dashboard/utils'

const inputClass =
  'flex-1 px-3 py-2 rounded-[8px] border border-black/[0.14] text-[13px] font-sans text-dash-text bg-dash-bg outline-none focus:border-dash-accent2 transition-[border-color]'

export function ClientsCard() {
  const { clients, addClient, toggleClient, removeClient, clearDoneClients } = useDashboard()
  const [text, setText] = useState('')

  const wk = getWeekKey()
  const tod = todayKey()
  const todayDone = clients.filter((c) => c.done && c.doneDate === tod).length
  const weekDone = clients.filter((c) => c.done && c.weekKey === wk).length
  const show = clients.filter((c) => c.weekKey === wk || !c.weekKey)
  const sorted = [...show].sort((a, b) => Number(a.done) - Number(b.done))

  const handleAdd = () => {
    if (!text.trim()) return
    addClient(text.trim())
    setText('')
  }

  return (
    <CardWrapper>
      <CardHeader
        icon="📞"
        iconBg="#E8EEF5"
        title="Contatos do dia"
        badge={<BadgeCount>{todayDone} hoje</BadgeCount>}
      />
      <CardBody>
        {/* Counters */}
        <div className="grid grid-cols-2 gap-2 mb-3.5">
          <div className="bg-dash-bg rounded-[8px] p-2.5 text-center">
            <div className="font-serif text-[28px] font-light text-dash-blue leading-none">
              {todayDone}
            </div>
            <div className="text-[10px] uppercase tracking-[0.05em] text-dash-text3 mt-[3px]">Hoje</div>
          </div>
          <div className="bg-dash-bg rounded-[8px] p-2.5 text-center">
            <div className="font-serif text-[28px] font-light text-dash-accent2 leading-none">
              {weekDone}
            </div>
            <div className="text-[10px] uppercase tracking-[0.05em] text-dash-text3 mt-[3px]">Esta semana</div>
          </div>
        </div>

        {/* List */}
        {sorted.length === 0 ? (
          <p className="text-[13px] text-dash-text3 py-1.5">Nenhum cliente na lista. Adicione abaixo.</p>
        ) : (
          sorted.map((c) => (
            <div
              key={c.id}
              className="flex items-center gap-2.5 py-[7px] border-b border-black/[0.08] last:border-b-0"
            >
              <Checkbox checked={c.done} onChange={() => toggleClient(c.id)} />
              <div className="flex-1 min-w-0">
                <div
                  className="text-[13px]"
                  style={{
                    color: c.done ? '#A8A49E' : '#1A1A18',
                    textDecoration: c.done ? 'line-through' : 'none',
                  }}
                >
                  {c.name}
                </div>
                <div className="text-[10px] text-dash-text3">
                  {c.done
                    ? `Falado em ${c.doneDate === tod ? 'hoje' : c.doneDate}`
                    : `Adicionado ${c.addedDate === tod ? 'hoje' : c.addedDate}`}
                </div>
              </div>
              <button
                onClick={() => removeClient(c.id)}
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

        <div className="mt-2.5 pt-2.5 border-t border-black/[0.08] text-[11px] text-dash-text3 flex items-center gap-1.5">
          <span>{formatWeekRange()}</span>
          <button
            onClick={clearDoneClients}
            className="ml-auto cursor-pointer text-dash-text3 underline text-[11px]"
          >
            Limpar concluídos
          </button>
        </div>
      </CardBody>
    </CardWrapper>
  )
}
