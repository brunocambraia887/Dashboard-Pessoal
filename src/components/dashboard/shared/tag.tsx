import { cn } from '@/lib/utils'
import { catTagClass, catLabel } from '@/lib/dashboard/utils'
import type { TaskCategory } from '@/types/dashboard'

interface TagProps {
  cat: TaskCategory
  className?: string
}

export function Tag({ cat, className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-block text-[10px] px-[7px] py-[1px] rounded-full font-medium',
        catTagClass[cat],
        className
      )}
    >
      {catLabel[cat]}
    </span>
  )
}
