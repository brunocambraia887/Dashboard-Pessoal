import type { TaskCategory } from '@/types/dashboard'

export function todayKey(): string {
  const n = new Date()
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`
}

export function monthKey(): string {
  const n = new Date()
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}`
}

export function getWeekKey(date?: Date): string {
  const d = date ?? new Date()
  const day = d.getDay() || 7
  const mon = new Date(d)
  mon.setDate(d.getDate() - day + 1)
  return `${mon.getFullYear()}-W${String(mon.getMonth() + 1).padStart(2, '0')}-${String(mon.getDate()).padStart(2, '0')}`
}

export const catLabel: Record<TaskCategory, string> = {
  neg: 'Negócio',
  rh: 'RH',
  mkt: 'Marketing',
  acc: 'Acelera RH',
  pes: 'Pessoal',
}

export const catTagClass: Record<TaskCategory, string> = {
  neg: 'bg-dash-bl text-dash-blue',
  rh: 'bg-dash-rl text-dash-red',
  mkt: 'bg-dash-gl text-dash-gold',
  acc: 'bg-dash-al text-dash-accent',
  pes: 'bg-dash-surface2 text-dash-text2',
}

export function pad2(n: number): string {
  return String(n).padStart(2, '0')
}

export function formatWeekRange(): string {
  const n = new Date()
  const day = n.getDay() || 7
  const mon = new Date(n)
  mon.setDate(n.getDate() - day + 1)
  const sun = new Date(mon)
  sun.setDate(mon.getDate() + 6)
  const fmt = (d: Date) => d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
  return `Semana ${fmt(mon)} – ${fmt(sun)}`
}
