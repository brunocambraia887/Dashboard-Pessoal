'use client'

import { useState } from 'react'
import { Modal, ModalField, ModalInput, ModalActions } from '../shared/modal'
import { useDashboard } from '@/contexts/dashboard-context'

const btnClass = 'px-4 py-2 rounded-[8px] text-[13px] font-medium font-sans cursor-pointer transition-all duration-150 border'
const primaryBtn = `${btnClass} bg-dash-accent text-white border-dash-accent hover:bg-dash-accent2`
const secondaryBtn = `${btnClass} bg-dash-surface text-dash-text border-black/[0.14] hover:bg-dash-surface2`

export function RitualModal() {
  const { modalOpen, closeModal, saveRitual } = useDashboard()
  const [name, setName] = useState('')
  const [icon, setIcon] = useState('')
  const [desc, setDesc] = useState('')

  const handleSave = () => {
    if (!name.trim()) return
    saveRitual({ name: name.trim(), icon: icon.trim() || '✅', desc: desc.trim() })
    setName('')
    setIcon('')
    setDesc('')
    closeModal('ritual')
  }

  return (
    <Modal open={modalOpen.ritual} onClose={() => closeModal('ritual')} title="Novo ritual pessoal">
      <ModalField label="Nome">
        <ModalInput
          placeholder="Ex: Meditação, Leitura…"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoFocus
        />
      </ModalField>

      <ModalField label="Ícone (emoji)">
        <ModalInput
          placeholder="🧘"
          maxLength={2}
          value={icon}
          onChange={(e) => setIcon(e.target.value)}
        />
      </ModalField>

      <ModalField label="Descrição curta">
        <ModalInput
          placeholder="Ex: 10 min pela manhã"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSave()}
        />
      </ModalField>

      <ModalActions>
        <button className={secondaryBtn} onClick={() => closeModal('ritual')}>Cancelar</button>
        <button className={primaryBtn} onClick={handleSave}>Adicionar</button>
      </ModalActions>
    </Modal>
  )
}
