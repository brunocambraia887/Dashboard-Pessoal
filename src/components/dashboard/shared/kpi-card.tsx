import type { KPI } from '@/types/dashboard'

export function KpiCard({ kpi }: { kpi: KPI }) {
  return (
    <div className="bg-dash-surface border border-black/[0.08] rounded-[12px] p-[14px_16px] shadow-dash">
      <div className="text-[11px] text-dash-text3 uppercase tracking-[0.04em] mb-1.5 font-medium">
        {kpi.label}
      </div>
      <div className="text-[26px] font-light text-dash-text leading-none mb-1 font-serif">
        {kpi.val}
      </div>
      <div className="text-[11px] text-dash-text2">{kpi.sub}</div>
      <div className="h-[3px] bg-dash-surface2 rounded-full mt-2.5 overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{ width: `${kpi.pct}%`, background: kpi.fill }}
        />
      </div>
    </div>
  )
}
