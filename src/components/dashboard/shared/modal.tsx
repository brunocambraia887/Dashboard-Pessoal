'use client'

import { useEffect } from 'react'
import { cn } from '@/lib/utils'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 bg-black/35 z-[100] flex items-center justify-center"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-dash-surface rounded-[12px] w-[480px] max-w-[95vw] p-6 shadow-dash-lg">
        <h3 className="text-[16px] font-semibold mb-4 text-dash-text">{title}</h3>
        {children}
      </div>
    </div>
  )
}

interface ModalFieldProps {
  label: string
  children: React.ReactNode
}

export function ModalField({ label, children }: ModalFieldProps) {
  return (
    <div>
      <label className="text-[12px] text-dash-text2 block mb-1 mt-3 font-medium">{label}</label>
      {children}
    </div>
  )
}

const inputClass = [
  'w-full px-3 py-2 rounded-[8px] border border-black/[0.14] text-[13px]',
  'font-sans text-dash-text bg-dash-bg outline-none transition-[border-color]',
  'focus:border-dash-accent2',
].join(' ')

export function ModalInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(inputClass, props.className)} {...props} />
}

export function ModalSelect(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(inputClass, 'cursor-pointer', props.className)}
      {...props}
    />
  )
}

export function ModalTextarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(inputClass, 'resize-y min-h-[70px]', props.className)}
      {...props}
    />
  )
}

export function ModalActions({ children }: { children: React.ReactNode }) {
  return <div className="flex gap-2 mt-5 justify-end">{children}</div>
}
