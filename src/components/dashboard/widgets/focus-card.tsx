'use client'

import { useState } from 'react'
import { CardWrapper, CardHeader, CardBody, BadgeCount } from '../shared/card-wrapper'
import { TaskItem } from '../shared/task-item'
import { ProgressBar } from '../shared/progress-bar'
import { useDashboard } from '@/contexts/dashboard-context'
import type { TaskCategory } from '@/types/dashboard'

const catOptions: { value: TaskCategory; label: string }[] = [
  { value: 'neg', label: 'Negócio' },
  { value: 'rh', label: 'RH' },
  { value: 'mkt', label: 'Marketing' },
  { value: 'acc', label: 'Acelera RH' },
  { value: 'pes', label: 'Pessoal' },
]

const inputClass =
  'flex-1 px-3 py-2 rounded-[8px] border border-black/[0.14] text-[13px] font-sans text-dash-text bg-dash-bg outline-none focus:border-dash-accent2 transition-[border-color]'

const selectClass =
  'px-2.5 py-2 text-[12px] text-dash-text2 bg-dash-bg border border-black/[0.14] rounded-[8px] cursor-pointer outline-none focus:border-dash-accent2 font-sans'

export function FocusCard() {
  const { tasks, toggleTask, addFocusTask } = useDashboard()
  const [text, setText] = useState('')
  const [cat, setCat] = useState<TaskCategory>('neg')

  const focused = tasks.filter((t) => t.focus)
  const done = focused.filter((t) => t.done).length
  const total = focused.length
  const pending = focused.filter((t) => !t.done)
  const pct = total ? Math.round((done / total) * 100) : 0

  const handleAdd = () => {
    if (!text.trim()) return
    addFocusTask(text.trim(), cat)
    setText('')
  }

  return (
    <CardWrapper>
      <CardHeader
        icon="🎯"
        iconBg="#E8F0EB"
        title="Foco do dia — top 3"
        badge={<BadgeCount>{done}/{total}</BadgeCount>}
      />
      <CardBody>
        {total === 0 ? (
          <p className="text-[13px] text-dash-text3 py-1.5">
            Nenhuma tarefa no foco de hoje. Adicione abaixo.
          </p>
        ) : pending.length === 0 ? (
          <p className="text-[13px] text-dash-accent2 py-1.5 font-medium">
            ✓ Todas as tarefas do foco concluídas!
          </p>
        ) : (
          <>
            {pending.map((t) => (
              <TaskItem key={t.id} task={t} onToggle={toggleTask} />
            ))}
            {done > 0 && (
              <p className="text-[11px] text-dash-text3 pt-1.5 mt-1 border-t border-black/[0.08]">
                {done} {done === 1 ? 'tarefa concluída' : 'tarefas concluídas'} hoje ✓
              </p>
            )}
          </>
        )}

        {/* Add task row */}
        <div className="flex gap-2 mt-3 pt-3 border-t border-black/[0.08]">
          <input
            className={inputClass}
            placeholder="Adicionar ao foco de hoje…"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          />
          <select
            className={selectClass}
            value={cat}
            onChange={(e) => setCat(e.target.value as TaskCategory)}
          >
            {catOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <button
            onClick={handleAdd}
            className="px-3 py-2 bg-dash-accent text-white rounded-[8px] text-[13px] font-medium cursor-pointer hover:bg-dash-accent2 transition-colors border border-dash-accent"
          >
            +
          </button>
        </div>

        {/* Progress */}
        <div className="mt-3 pt-3 border-t border-black/[0.08]">
          <div className="flex justify-between text-[11px] text-dash-text2 mb-[5px]">
            <span>Progresso</span>
            <span>{pct}%</span>
          </div>
          <ProgressBar pct={pct} />
        </div>
      </CardBody>
    </CardWrapper>
  )
}
