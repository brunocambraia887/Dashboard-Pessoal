'use client'

import { useDashboard } from '@/contexts/dashboard-context'
import { RitualCard } from '../rituals/ritual-card'

export function RitualsSection() {
  const { rituals, openModal } = useDashboard()

  const n = new Date()
  const months = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
  ]

  return (
    <main className="p-[28px_32px] bg-dash-bg min-h-screen">
      <div className="flex items-start justify-between mb-[22px] gap-4 flex-wrap">
        <div>
          <h1 className="font-serif text-[26px] font-normal text-dash-text leading-[1.2]">
            Rituais pessoais
          </h1>
          <p className="text-[13px] text-dash-text2 mt-1">
            {months[n.getMonth()]} {n.getFullYear()} — marque cada dia que realizou o ritual
          </p>
        </div>
        <button
          onClick={() => openModal('ritual')}
          className="px-4 py-2 rounded-[8px] text-[13px] font-medium font-sans cursor-pointer transition-all duration-150 border border-black/[0.14] bg-dash-surface text-dash-text hover:bg-dash-surface2 flex-shrink-0"
        >
          + Novo ritual
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {rituals.map((ritual) => (
          <RitualCard key={ritual.id} ritual={ritual} />
        ))}
      </div>
    </main>
  )
}
