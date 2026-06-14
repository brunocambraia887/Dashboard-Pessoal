'use client'

import { useDashboard } from '@/contexts/dashboard-context'
import { KpiCard } from '../shared/kpi-card'
import { FocusCard } from '../widgets/focus-card'
import { UrgentCard } from '../widgets/urgent-card'
import { ClientsCard } from '../widgets/clients-card'
import { PomodoroCard } from '../widgets/pomodoro-card'
import { AlertsCard } from '../widgets/alerts-card'
import { ProspectsCard } from '../widgets/prospects-card'
import { SCORE_CARDS } from '@/lib/dashboard/data'
import { todayKey, getWeekKey } from '@/lib/dashboard/utils'
import type { KPI } from '@/types/dashboard'

function useGreeting() {
  const h = new Date().getHours()
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'
}

function useDateDisplay() {
  const n = new Date()
  const days = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado']
  const months = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
  return `${days[n.getDay()]}, ${n.getDate()} de ${months[n.getMonth()]} de ${n.getFullYear()}`
}

export function DashboardSection() {
  const { tasks, rituals, ritualChecks, scoreChecks, clients, prospects, openModal } = useDashboard()
  const greeting = useGreeting()
  const dateDisplay = useDateDisplay()

  const tod = todayKey()
  const wk = getWeekKey()

  const focused = tasks.filter((t) => t.focus)
  const focusDone = focused.filter((t) => t.done).length
  const clientsTod = clients.filter((c) => c.done && c.doneDate === tod).length
  const clientsWk = clients.filter((c) => c.done && c.weekKey === wk).length
  const ritTod = rituals.filter((r) => (ritualChecks[r.id] ?? {})[tod]).length
  const scoreTod = SCORE_CARDS.reduce(
    (acc, c) => acc + c.actions.filter((a) => scoreChecks[`${c.id}_${a.id}_${tod}`]).length,
    0
  )
  const totalScore = SCORE_CARDS.reduce((a, c) => a + c.actions.length, 0)

  const kpis: KPI[] = [
    {
      label: 'Foco do dia',
      val: `${focusDone}/${focused.length}`,
      sub: 'tarefas concluídas',
      fill: focusDone === focused.length && focused.length > 0 ? '#1D9E75' : '#CC3333',
      pct: focused.length ? Math.round((focusDone / focused.length) * 100) : 0,
    },
    {
      label: 'Visitas na semana',
      val: `${clientsWk}/10`,
      sub: `${clientsTod} hoje · meta: 10`,
      fill: clientsWk >= 10 ? '#1D9E75' : clientsWk >= 5 ? '#CC8800' : '#185FA5',
      pct: Math.min(100, clientsWk * 10),
    },
    {
      label: 'Rituais hoje',
      val: `${ritTod}/${rituals.length}`,
      sub: 'hábitos pessoais',
      fill: '#534AB7',
      pct: rituals.length ? Math.round((ritTod / rituals.length) * 100) : 0,
    },
    {
      label: 'Scorecard',
      val: `${scoreTod}/${totalScore}`,
      sub: 'ações profissionais',
      fill: '#1D9E75',
      pct: totalScore ? Math.round((scoreTod / totalScore) * 100) : 0,
    },
  ]

  return (
    <main className="p-[28px_32px] bg-dash-bg min-h-screen overflow-x-hidden">
      {/* Header */}
      <div className="flex items-start justify-between mb-[22px] gap-4 flex-wrap">
        <div>
          <h1 className="font-serif text-[26px] font-normal text-dash-text leading-[1.2]">
            {greeting}, Bruno.
          </h1>
          <p className="text-[13px] text-dash-text2 mt-1">{dateDisplay}</p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={() => openModal('task')}
            className="px-4 py-2 rounded-[8px] text-[13px] font-medium font-sans cursor-pointer transition-all duration-150 border border-black/[0.14] bg-dash-surface text-dash-text hover:bg-dash-surface2"
          >
            + Nova tarefa
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-2.5 mb-[22px]">
        {kpis.map((kpi) => (
          <KpiCard key={kpi.label} kpi={kpi} />
        ))}
      </div>

      {/* Main grid */}
      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 340px' }}>
        {/* Left column */}
        <div className="flex flex-col gap-4">
          <FocusCard />
          <UrgentCard />
          <ClientsCard />
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-4">
          <PomodoroCard />
          <AlertsCard />
          <ProspectsCard />
        </div>
      </div>
    </main>
  )
}
