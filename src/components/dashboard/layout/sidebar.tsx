'use client'

import { cn } from '@/lib/utils'
import { useDashboard } from '@/contexts/dashboard-context'
import { BookCard } from './book-card'
import type { ActiveSection } from '@/types/dashboard'

const navItems: { id: ActiveSection; icon: string; label: string; hasBadge?: boolean }[] = [
  { id: 'dashboard', icon: '⚡', label: 'Dia a dia' },
  { id: 'rituals', icon: '🌿', label: 'Rituais pessoais' },
  { id: 'scorecard', icon: '🏆', label: 'Scorecard profissional' },
  { id: 'backlog', icon: '📋', label: 'Backlog completo', hasBadge: true },
]

export function Sidebar() {
  const { activeSection, setActiveSection, tasks, lastUpdate } = useDashboard()
  const backlogCount = tasks.filter((t) => !t.focus && !t.done).length

  return (
    <aside className="bg-dash-accent text-white p-[28px_20px] flex flex-col sticky top-0 h-screen overflow-y-auto">
      {/* Logo */}
      <div className="flex items-center gap-2.5 mb-6">
        <div className="w-9 h-9 rounded-[8px] bg-white/[0.15] flex items-center justify-center font-serif text-[18px] text-white">
          A
        </div>
        <div>
          <div className="text-[13px] font-medium text-white/90 leading-[1.3]">Bruno Coutinho</div>
          <div className="text-[11px] text-white/50">Sócio · Acelera RH</div>
        </div>
      </div>

      <BookCard />

      {/* Navigation */}
      <div className="mb-4">
        <div className="text-[10px] uppercase tracking-[0.08em] text-white/35 mb-1.5 font-medium px-1">
          Painel
        </div>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            className={cn(
              'w-full flex items-center gap-2.5 px-2.5 py-2 rounded-[8px] text-[13px] cursor-pointer transition-all duration-150 mb-0.5',
              activeSection === item.id
                ? 'bg-white/[0.12] text-white'
                : 'text-white/65 hover:bg-white/[0.08] hover:text-white'
            )}
          >
            <span className="text-[14px] w-[18px] text-center flex-shrink-0">{item.icon}</span>
            {item.label}
            {item.hasBadge && (
              <span className="ml-auto bg-white/[0.15] rounded-full text-[10px] px-1.5 py-[1px] text-white/80">
                {backlogCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-auto pt-3.5 border-t border-white/[0.08] text-[11px] text-white/30 text-center leading-[1.6]">
        Acelera RH · Dashboard v2.0
        <br />
        Atualizado: {lastUpdate}
      </div>
    </aside>
  )
}
