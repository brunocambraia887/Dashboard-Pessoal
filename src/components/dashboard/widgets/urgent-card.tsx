'use client'

import { CardWrapper, CardHeader, CardBody, BadgeCount } from '../shared/card-wrapper'
import { TaskItem } from '../shared/task-item'
import { useDashboard } from '@/contexts/dashboard-context'

export function UrgentCard() {
  const { tasks, toggleTask, makeFocus } = useDashboard()
  const urgent = tasks.filter((t) => t.pri === 'high' && !t.focus && !t.done)

  return (
    <CardWrapper>
      <CardHeader
        icon="🔴"
        iconBg="#F5E8E8"
        title="Urgente — essa semana"
        badge={<BadgeCount>{urgent.length} itens</BadgeCount>}
      />
      <CardBody>
        {urgent.length === 0 ? (
          <p className="text-[13px] text-dash-text3 py-1.5">Tudo em dia!</p>
        ) : (
          urgent.map((t) => (
            <TaskItem
              key={t.id}
              task={t}
              onToggle={toggleTask}
              action={
                <button
                  onClick={() => makeFocus(t.id)}
                  className="text-[11px] px-2 py-[3px] rounded-[6px] border border-black/[0.14] bg-transparent cursor-pointer text-dash-text2 flex-shrink-0 hover:bg-dash-surface2 transition-colors"
                >
                  → Foco
                </button>
              }
            />
          ))
        )}
      </CardBody>
    </CardWrapper>
  )
}
