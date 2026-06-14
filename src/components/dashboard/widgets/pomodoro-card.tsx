'use client'

import { useState, useMemo, useEffect } from 'react'
import { CardWrapper, CardHeader, CardBody } from '../shared/card-wrapper'
import { usePomodoro } from '@/hooks/use-pomodoro'
import { useDashboard } from '@/contexts/dashboard-context'
import { DEEP_WORK_TIPS } from '@/lib/dashboard/data'
import { pad2 } from '@/lib/dashboard/utils'

function randomTip() {
  return DEEP_WORK_TIPS[Math.floor(Math.random() * DEEP_WORK_TIPS.length)]!
}

export function PomodoroCard() {
  const { showToast } = useDashboard()
  const [isMounted, setIsMounted] = useState(false)
  const [currentTip, setCurrentTip] = useState('')

  useEffect(() => {
    setCurrentTip(randomTip())
    setIsMounted(true)
  }, [])

  const { secs, running, sessions, start, pause, reset, total } = usePomodoro(() => {
    showToast('⏱ Pomodoro concluído! Descanse 5 minutos.')
    setCurrentTip(randomTip())
  })

  const label = useMemo(() => {
    if (running) return 'Em foco — sem distrações'
    if (secs === total) return 'Pronto para começar'
    return 'Pausado'
  }, [running, secs, total])

  const pct = (secs / total) * 100

  const btnClass =
    'px-4 py-2 rounded-[8px] text-[13px] font-medium font-sans cursor-pointer transition-all duration-150 border'
  const primaryBtn = `${btnClass} bg-dash-accent text-white border-dash-accent hover:bg-dash-accent2`
  const secondaryBtn = `${btnClass} bg-dash-surface text-dash-text border-black/[0.14] hover:bg-dash-surface2`

  return (
    <CardWrapper>
      <CardHeader icon="⏱" iconBg="#E8EEF5" title="Pomodoro" />
      <CardBody>
        <div className="text-center pt-[18px] pb-3">
          {/* Timer */}
          <div className="font-mono text-[46px] font-normal text-dash-text tracking-[-0.02em] leading-none mb-[5px]">
            {pad2(Math.floor(secs / 60))}:{pad2(secs % 60)}
          </div>
          <div className="text-[12px] text-dash-text2 mb-3.5">{label}</div>

          {/* Progress */}
          <div className="h-1 bg-dash-surface2 rounded-full mb-3.5 overflow-hidden">
            <div
              className="h-full bg-dash-accent2 rounded-full transition-all duration-500 ease-linear"
              style={{ width: `${pct}%` }}
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-2 justify-center">
            {!running ? (
              <button className={primaryBtn} onClick={start}>▶ Iniciar</button>
            ) : (
              <button className={secondaryBtn} onClick={pause}>⏸ Pausar</button>
            )}
            <button className={secondaryBtn} onClick={reset}>↺</button>
          </div>

          {/* Sessions */}
          <div className="flex gap-[5px] justify-center mt-2.5">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full"
                style={{ background: i < sessions ? '#2D6148' : '#F0EDE6' }}
              />
            ))}
          </div>
        </div>

        <div className="text-[11px] text-dash-text3 uppercase tracking-[0.06em] font-medium mb-2">
          Dica Deep Work
        </div>
        {isMounted && <p className="text-[12px] text-dash-text2 leading-[1.6]">{currentTip}</p>}
      </CardBody>
    </CardWrapper>
  )
}
