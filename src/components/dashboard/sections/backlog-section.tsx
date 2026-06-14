'use client'

import { useDashboard } from '@/contexts/dashboard-context'
import { CardWrapper, CardBody } from '../shared/card-wrapper'
import { Checkbox } from '../shared/checkbox'
import { Tag } from '../shared/tag'
import { catLabel } from '@/lib/dashboard/utils'
import { cn } from '@/lib/utils'
import type { TaskCategory, TaskPriority } from '@/types/dashboard'

const CATEGORIES: TaskCategory[] = ['neg', 'rh', 'mkt', 'acc', 'pes']

const priorityDotClass: Record<TaskPriority, string> = {
  high: 'bg-[#CC3333]',
  mid: 'bg-[#CC8800]',
  low: 'bg-[#55AA77]',
}

const priorityLabel: Record<TaskPriority, string> = {
  high: 'Alta',
  mid: 'Média',
  low: 'Baixa',
}

export function BacklogSection() {
  const { tasks, toggleTask, makeFocus, openModal } = useDashboard()
  const backlog = tasks.filter((t) => !t.focus && !t.done)

  return (
    <main className="p-[28px_32px] bg-dash-bg min-h-screen">
      <div className="flex items-start justify-between mb-[22px] gap-4 flex-wrap">
        <div>
          <h1 className="font-serif text-[26px] font-normal text-dash-text leading-[1.2]">
            Backlog completo
          </h1>
          <p className="text-[13px] text-dash-text2 mt-1">
            Todas as tarefas organizadas por categoria
          </p>
        </div>
        <button
          onClick={() => openModal('task')}
          className="px-4 py-2 rounded-[8px] text-[13px] font-medium font-sans cursor-pointer transition-all duration-150 border bg-dash-accent text-white border-dash-accent hover:bg-dash-accent2 flex-shrink-0"
        >
          + Nova tarefa
        </button>
      </div>

      {CATEGORIES.map((cat) => {
        const items = backlog.filter((t) => t.cat === cat)
        if (!items.length) return null

        return (
          <div key={cat} className="mb-4">
            <div className="text-[11px] uppercase tracking-[0.06em] text-dash-text3 font-medium mb-2 mt-1">
              {catLabel[cat]}
            </div>
            <CardWrapper>
              <CardBody>
                {items.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-start gap-2.5 py-[7px] border-b border-black/[0.08] last:border-b-0 last:pb-0 first:pt-0"
                  >
                    <Checkbox
                      checked={t.done}
                      onChange={() => toggleTask(t.id)}
                    />
                    <div className="flex-1 min-w-0">
                      <div
                        className={cn(
                          'text-[13px] text-dash-text leading-[1.4]',
                          t.done && 'line-through text-dash-text3'
                        )}
                      >
                        {t.text}
                      </div>
                      <div className="flex gap-1.5 mt-[3px] items-center">
                        <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', priorityDotClass[t.pri])} />
                        <span className="text-[11px] text-dash-text3">{priorityLabel[t.pri]}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => makeFocus(t.id)}
                      className="text-[11px] px-2 py-[3px] rounded-[6px] border border-black/[0.14] bg-transparent cursor-pointer text-dash-text2 flex-shrink-0 hover:bg-dash-surface2 transition-colors"
                    >
                      → Foco
                    </button>
                  </div>
                ))}
              </CardBody>
            </CardWrapper>
          </div>
        )
      })}
    </main>
  )
}
