import { cn } from '@/lib/utils'
import { Checkbox } from './checkbox'
import { Tag } from './tag'
import type { Task, TaskPriority } from '@/types/dashboard'

const priorityDot: Record<TaskPriority, string> = {
  high: 'bg-[#CC3333]',
  mid: 'bg-[#CC8800]',
  low: 'bg-[#55AA77]',
}

interface TaskItemProps {
  task: Task
  onToggle: (id: number) => void
  action?: React.ReactNode
  showPriority?: boolean
}

export function TaskItem({ task, onToggle, action, showPriority }: TaskItemProps) {
  return (
    <div
      className={cn(
        'flex items-start gap-2.5 py-[7px] border-b border-black/[0.08]',
        'last:border-b-0 last:pb-0 first:pt-0'
      )}
    >
      <Checkbox checked={task.done} onChange={() => onToggle(task.id)} />
      <div className="flex-1 min-w-0">
        <div
          className={cn(
            'text-[13px] text-dash-text leading-[1.4]',
            task.done && 'line-through text-dash-text3'
          )}
        >
          {task.text}
        </div>
        <div className="flex gap-1.5 mt-[3px] items-center flex-wrap">
          <Tag cat={task.cat} />
          {showPriority && (
            <>
              <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', priorityDot[task.pri])} />
              <span className="text-[11px] text-dash-text3">
                {task.pri === 'high' ? 'Alta' : task.pri === 'mid' ? 'Média' : 'Baixa'}
              </span>
            </>
          )}
          {!showPriority && (
            <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0 mt-[2px]', priorityDot[task.pri])} />
          )}
        </div>
      </div>
      {action}
    </div>
  )
}
