'use client'

import { useState } from 'react'
import { Modal, ModalField, ModalInput, ModalSelect, ModalActions } from '../shared/modal'
import { useDashboard } from '@/contexts/dashboard-context'
import type { TaskCategory, TaskPriority } from '@/types/dashboard'

const btnClass = 'px-4 py-2 rounded-[8px] text-[13px] font-medium font-sans cursor-pointer transition-all duration-150 border'
const primaryBtn = `${btnClass} bg-dash-accent text-white border-dash-accent hover:bg-dash-accent2`
const secondaryBtn = `${btnClass} bg-dash-surface text-dash-text border-black/[0.14] hover:bg-dash-surface2`

export function TaskModal() {
  const { modalOpen, closeModal, saveTask } = useDashboard()
  const [text, setText] = useState('')
  const [cat, setCat] = useState<TaskCategory>('neg')
  const [pri, setPri] = useState<TaskPriority>('high')
  const [focus, setFocus] = useState(false)

  const handleSave = () => {
    if (!text.trim()) return
    saveTask({ text: text.trim(), cat, pri, focus })
    setText('')
    setCat('neg')
    setPri('high')
    setFocus(false)
    closeModal('task')
  }

  return (
    <Modal open={modalOpen.task} onClose={() => closeModal('task')} title="Nova tarefa">
      <ModalField label="Descrição">
        <ModalInput
          placeholder="Ex: Responder proposta Ogea…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          autoFocus
        />
      </ModalField>

      <ModalField label="Categoria">
        <ModalSelect value={cat} onChange={(e) => setCat(e.target.value as TaskCategory)}>
          <option value="neg">Negócio</option>
          <option value="rh">RH</option>
          <option value="mkt">Marketing</option>
          <option value="acc">Acelera RH</option>
          <option value="pes">Pessoal</option>
        </ModalSelect>
      </ModalField>

      <ModalField label="Prioridade">
        <ModalSelect value={pri} onChange={(e) => setPri(e.target.value as TaskPriority)}>
          <option value="high">Alta — urgente esta semana</option>
          <option value="mid">Média — próximas 2 semanas</option>
          <option value="low">Baixa — backlog</option>
        </ModalSelect>
      </ModalField>

      <ModalField label="Adicionar ao foco do dia?">
        <ModalSelect
          value={focus ? 'yes' : 'no'}
          onChange={(e) => setFocus(e.target.value === 'yes')}
        >
          <option value="no">Não — vai para backlog</option>
          <option value="yes">Sim — foco de hoje</option>
        </ModalSelect>
      </ModalField>

      <ModalActions>
        <button className={secondaryBtn} onClick={() => closeModal('task')}>Cancelar</button>
        <button className={primaryBtn} onClick={handleSave}>Salvar</button>
      </ModalActions>
    </Modal>
  )
}
