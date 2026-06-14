'use client'

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react'
import { useLocalStorage } from '@/hooks/use-local-storage'
import { DEFAULT_RITUALS } from '@/lib/dashboard/data'
import { todayKey, getWeekKey } from '@/lib/dashboard/utils'
import type {
  Task,
  Ritual,
  Client,
  Prospect,
  RitualChecks,
  ScoreChecks,
  ActiveSection,
  TaskCategory,
  TaskPriority,
} from '@/types/dashboard'

const DEFAULT_TASKS: Task[] = [
  { id: 1, text: 'Responder Vagas.com — enviar contrapartida', cat: 'neg', pri: 'high', focus: true, done: false },
  { id: 2, text: 'Retornar ARIA Group (Fernando Vallinari)', cat: 'neg', pri: 'high', focus: true, done: false },
  { id: 3, text: 'Aprovar post quarta-feira (calendário vazio)', cat: 'mkt', pri: 'high', focus: true, done: false },
  { id: 4, text: 'Políticas de Remuneração e Benefícios — finalizar', cat: 'rh', pri: 'high', focus: false, done: false },
  { id: 5, text: 'Revisar modelo de bonificação da equipe', cat: 'rh', pri: 'high', focus: false, done: false },
  { id: 6, text: 'FUP Aegea + Berkley (Monday)', cat: 'neg', pri: 'high', focus: false, done: false },
  { id: 7, text: 'Regularizar Sônia, Rui, Yohanna e Vânia (PF→PJ)', cat: 'rh', pri: 'high', focus: false, done: false },
  { id: 8, text: 'Negociar contrato Recrutei', cat: 'acc', pri: 'high', focus: false, done: false },
  { id: 9, text: 'Post sexta 22/05: recap APAS Show', cat: 'mkt', pri: 'high', focus: false, done: false },
  { id: 10, text: 'Proposta Ogea — acompanhar aceite', cat: 'neg', pri: 'high', focus: false, done: false },
  { id: 11, text: 'Estruturar Programa de Partnership', cat: 'acc', pri: 'mid', focus: false, done: false },
  { id: 12, text: 'Agendar TownHall + conteúdo KPIs', cat: 'rh', pri: 'mid', focus: false, done: false },
  { id: 13, text: 'Implementar réguas de nutrição de leads', cat: 'mkt', pri: 'mid', focus: false, done: false },
  { id: 14, text: 'Contratar SDR comercial', cat: 'neg', pri: 'mid', focus: false, done: false },
  { id: 15, text: 'Automatizações prioritárias no Monday', cat: 'acc', pri: 'mid', focus: false, done: false },
  { id: 16, text: 'IRPF 2026 — verificar pendências', cat: 'pes', pri: 'mid', focus: false, done: false },
]

interface DashboardContextType {
  tasks: Task[]
  rituals: Ritual[]
  ritualChecks: RitualChecks
  scoreChecks: ScoreChecks
  clients: Client[]
  prospects: Prospect[]
  activeSection: ActiveSection
  insightIdx: number
  toastMessage: string | null
  modalOpen: { task: boolean; ritual: boolean }
  lastUpdate: string

  setActiveSection: (s: ActiveSection) => void
  setInsightIdx: (i: number) => void
  toggleTask: (id: number) => void
  addFocusTask: (text: string, cat: TaskCategory) => void
  makeFocus: (id: number) => void
  saveTask: (data: { text: string; cat: TaskCategory; pri: TaskPriority; focus: boolean }) => void
  toggleRitual: (rid: string, dk: string) => void
  saveRitual: (data: { name: string; icon: string; desc: string }) => void
  toggleScore: (cid: string, aid: string) => void
  addClient: (name: string) => void
  toggleClient: (id: string) => void
  removeClient: (id: string) => void
  clearDoneClients: () => void
  addProspect: (name: string) => void
  toggleProspect: (id: string) => void
  removeProspect: (id: string) => void
  clearDoneProspects: () => void
  showToast: (msg: string) => void
  openModal: (type: 'task' | 'ritual') => void
  closeModal: (type: 'task' | 'ritual') => void
}

const DashboardContext = createContext<DashboardContextType | null>(null)

export function useDashboard() {
  const ctx = useContext(DashboardContext)
  if (!ctx) throw new Error('useDashboard must be used inside DashboardProvider')
  return ctx
}

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useLocalStorage<Task[]>('ark2_tasks', DEFAULT_TASKS)
  const [rituals, setRituals] = useLocalStorage<Ritual[]>('ark2_rituals', DEFAULT_RITUALS)
  const [ritualChecks, setRitualChecks] = useLocalStorage<RitualChecks>('ark2_rchecks', {})
  const [scoreChecks, setScoreChecks] = useLocalStorage<ScoreChecks>('ark2_schecks', {})
  const [clients, setClients] = useLocalStorage<Client[]>('ark2_clients', [])
  const [prospects, setProspects] = useLocalStorage<Prospect[]>('ark2_prospects', [])

  const [activeSection, setActiveSection] = useState<ActiveSection>('dashboard')
  const [insightIdx, setInsightIdx] = useState(0)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [modalOpen, setModalOpen] = useState({ task: false, ritual: false })
  const [lastUpdate, setLastUpdate] = useState('')

  const nextTaskId = tasks.reduce((m, t) => Math.max(m, t.id), 0) + 1

  // Update "last updated" timestamp on any state change
  const bumpUpdate = useCallback(() => {
    const n = new Date()
    setLastUpdate(n.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }))
  }, [])

  // Schedule re-render at midnight (for date-derived state to refresh)
  useEffect(() => {
    const now = new Date()
    const ms = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() - now.getTime()
    const t = setTimeout(() => setLastUpdate(todayKey()), ms)
    return () => clearTimeout(t)
  }, [lastUpdate])

  useEffect(() => {
    bumpUpdate()
  }, [tasks, rituals, ritualChecks, scoreChecks, clients, prospects, bumpUpdate])

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 2500)
  }, [])

  const openModal = useCallback((type: 'task' | 'ritual') => {
    setModalOpen((prev) => ({ ...prev, [type]: true }))
  }, [])

  const closeModal = useCallback((type: 'task' | 'ritual') => {
    setModalOpen((prev) => ({ ...prev, [type]: false }))
  }, [])

  const toggleTask = useCallback(
    (id: number) => {
      setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
    },
    [tasks, setTasks]
  )

  const addFocusTask = useCallback(
    (text: string, cat: TaskCategory) => {
      setTasks([...tasks, { id: nextTaskId, text, cat, pri: 'high', focus: true, done: false }])
    },
    [tasks, setTasks, nextTaskId]
  )

  const makeFocus = useCallback(
    (id: number) => {
      setTasks(tasks.map((t) => (t.id === id ? { ...t, focus: true } : t)))
      showToast('Tarefa adicionada ao foco do dia!')
    },
    [tasks, setTasks, showToast]
  )

  const saveTask = useCallback(
    (data: { text: string; cat: TaskCategory; pri: TaskPriority; focus: boolean }) => {
      setTasks([...tasks, { id: nextTaskId, ...data, done: false }])
      showToast('Tarefa salva!')
    },
    [tasks, setTasks, nextTaskId, showToast]
  )

  const toggleRitual = useCallback(
    (rid: string, dk: string) => {
      const updated = { ...ritualChecks }
      if (!updated[rid]) updated[rid] = {}
      if (updated[rid]![dk]) {
        const { [dk]: _, ...rest } = updated[rid]!
        updated[rid] = rest
      } else {
        updated[rid] = { ...updated[rid], [dk]: true }
      }
      setRitualChecks(updated)
    },
    [ritualChecks, setRitualChecks]
  )

  const saveRitual = useCallback(
    (data: { name: string; icon: string; desc: string }) => {
      const id = 'r' + Date.now()
      setRituals([...rituals, { id, ...data }])
      showToast('Ritual adicionado!')
    },
    [rituals, setRituals, showToast]
  )

  const toggleScore = useCallback(
    (cid: string, aid: string) => {
      const k = `${cid}_${aid}_${todayKey()}`
      const updated = { ...scoreChecks }
      if (updated[k]) delete updated[k]
      else updated[k] = true
      setScoreChecks(updated)
    },
    [scoreChecks, setScoreChecks]
  )

  const addClient = useCallback(
    (name: string) => {
      const wk = getWeekKey()
      setClients([
        ...clients,
        { id: 'c' + Date.now(), name, addedDate: todayKey(), weekKey: wk, done: false, doneDate: null },
      ])
      showToast('Cliente adicionado!')
    },
    [clients, setClients, showToast]
  )

  const toggleClient = useCallback(
    (id: string) => {
      setClients(
        clients.map((c) =>
          c.id === id ? { ...c, done: !c.done, doneDate: !c.done ? todayKey() : null } : c
        )
      )
    },
    [clients, setClients]
  )

  const removeClient = useCallback(
    (id: string) => setClients(clients.filter((c) => c.id !== id)),
    [clients, setClients]
  )

  const clearDoneClients = useCallback(() => {
    setClients(clients.filter((c) => !c.done))
    showToast('Concluídos removidos!')
  }, [clients, setClients, showToast])

  const addProspect = useCallback(
    (name: string) => {
      setProspects([
        ...prospects,
        { id: 'p' + Date.now(), name, weekKey: getWeekKey(), done: false, doneDate: null },
      ])
      showToast('Cliente adicionado à lista!')
    },
    [prospects, setProspects, showToast]
  )

  const toggleProspect = useCallback(
    (id: string) => {
      setProspects(
        prospects.map((p) =>
          p.id === id ? { ...p, done: !p.done, doneDate: !p.done ? todayKey() : null } : p
        )
      )
    },
    [prospects, setProspects]
  )

  const removeProspect = useCallback(
    (id: string) => setProspects(prospects.filter((p) => p.id !== id)),
    [prospects, setProspects]
  )

  const clearDoneProspects = useCallback(() => {
    setProspects(prospects.filter((p) => !p.done))
    showToast('Contatados removidos!')
  }, [prospects, setProspects, showToast])

  return (
    <DashboardContext.Provider
      value={{
        tasks,
        rituals,
        ritualChecks,
        scoreChecks,
        clients,
        prospects,
        activeSection,
        insightIdx,
        toastMessage,
        modalOpen,
        lastUpdate,
        setActiveSection,
        setInsightIdx,
        toggleTask,
        addFocusTask,
        makeFocus,
        saveTask,
        toggleRitual,
        saveRitual,
        toggleScore,
        addClient,
        toggleClient,
        removeClient,
        clearDoneClients,
        addProspect,
        toggleProspect,
        removeProspect,
        clearDoneProspects,
        showToast,
        openModal,
        closeModal,
      }}
    >
      {children}
    </DashboardContext.Provider>
  )
}
