'use client'

import { BOOK } from '@/lib/dashboard/data'
import { useDashboard } from '@/contexts/dashboard-context'

export function BookCard() {
  const { insightIdx, setInsightIdx } = useDashboard()
  const insight = BOOK.insights[insightIdx]!

  const next = () => setInsightIdx((insightIdx + 1) % BOOK.insights.length)

  return (
    <div className="bg-white/[0.08] border border-white/[0.12] rounded-[12px] p-3.5 mb-[18px]">
      <div className="text-[10px] uppercase tracking-[0.08em] text-white/45 mb-1.5 font-medium">
        📖 Livro de {BOOK.month}
      </div>
      <div className="font-serif text-[13px] text-white leading-[1.4] mb-[3px]">
        Deep Work
      </div>
      <div className="text-[11px] text-white/45 mb-2.5">Cal Newport</div>

      <div
        className="bg-white/[0.06] border-l-2 border-white/30 px-2.5 py-2 mb-2 cursor-pointer transition-colors duration-150 hover:bg-white/[0.10]"
        onClick={next}
      >
        <div className="text-[10px] uppercase tracking-[0.05em] text-white/35 mb-[3px] font-medium">
          {insight.label}
        </div>
        <div className="text-[11px] italic text-white/80 leading-[1.5]">{insight.text}</div>
      </div>

      <div className="flex gap-[5px]">
        {BOOK.insights.map((_, i) => (
          <button
            key={i}
            onClick={() => setInsightIdx(i)}
            className="w-[5px] h-[5px] rounded-full transition-colors duration-150"
            style={{ background: i === insightIdx ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.25)' }}
          />
        ))}
      </div>
    </div>
  )
}
