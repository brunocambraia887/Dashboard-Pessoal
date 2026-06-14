'use client'

import { cn } from '@/lib/utils'
import { useDashboard } from '@/contexts/dashboard-context'

export function Toast() {
  const { toastMessage } = useDashboard()

  return (
    <div
      className={cn(
        'fixed bottom-6 right-6 z-[200] bg-dash-text text-white px-4 py-2.5',
        'rounded-[8px] text-[13px] pointer-events-none transition-all duration-300',
        toastMessage ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
      )}
    >
      {toastMessage ?? ''}
    </div>
  )
}
