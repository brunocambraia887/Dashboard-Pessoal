'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

const POMO_DURATION = 25 * 60

export function usePomodoro(onComplete?: () => void) {
  const [secs, setSecs] = useState(POMO_DURATION)
  const [running, setRunning] = useState(false)
  const [sessions, setSessions] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  const clear = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
  }, [])

  const start = useCallback(() => {
    if (running) return
    setRunning(true)
  }, [running])

  const pause = useCallback(() => {
    clear()
    setRunning(false)
  }, [clear])

  const reset = useCallback(() => {
    clear()
    setRunning(false)
    setSecs(POMO_DURATION)
  }, [clear])

  useEffect(() => {
    if (!running) return
    intervalRef.current = setInterval(() => {
      setSecs((prev) => {
        if (prev <= 1) {
          clear()
          setRunning(false)
          setSessions((s) => Math.min(4, s + 1))
          onCompleteRef.current?.()
          return POMO_DURATION
        }
        return prev - 1
      })
    }, 1000)
    return () => clear()
  }, [running, clear])

  return { secs, running, sessions, start, pause, reset, total: POMO_DURATION }
}
