export type TaskCategory = 'neg' | 'rh' | 'mkt' | 'acc' | 'pes'
export type TaskPriority = 'high' | 'mid' | 'low'
export type ActiveSection = 'dashboard' | 'rituals' | 'scorecard' | 'backlog'

export interface Task {
  id: number
  text: string
  cat: TaskCategory
  pri: TaskPriority
  focus: boolean
  done: boolean
}

export interface Ritual {
  id: string
  icon: string
  name: string
  desc: string
}

export interface Client {
  id: string
  name: string
  addedDate: string
  weekKey: string
  done: boolean
  doneDate: string | null
}

export interface Prospect {
  id: string
  name: string
  weekKey: string
  done: boolean
  doneDate: string | null
}

export interface BookInsight {
  label: string
  text: string
}

export interface Book {
  month: string
  insights: BookInsight[]
}

export interface ScoreAction {
  id: string
  text: string
}

export interface ScoreCardData {
  id: string
  icon: string
  name: string
  desc: string
  actions: ScoreAction[]
}

export type RitualChecks = Record<string, Record<string, boolean>>
export type ScoreChecks = Record<string, boolean>

export interface KPI {
  label: string
  val: string
  sub: string
  fill: string
  pct: number
}
