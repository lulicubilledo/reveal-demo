'use client'
import { useState, useEffect, useRef } from 'react'
import type { TranscriptLine } from '@/types'

export interface VisibleLine extends TranscriptLine {
  displayText: string  // texto ya "escrito" (puede ser parcial)
  isTyping: boolean
}

export function useTranscript(lines: TranscriptLine[]) {
  const [visible, setVisible] = useState<VisibleLine[]>([])
  const [isComplete, setIsComplete] = useState(false)
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => {
    const timers = timersRef.current

    lines.forEach((line, idx) => {
      // Momento en que aparece la burbuja (vacía, empezando a "escribir")
      const t1 = setTimeout(() => {
        setVisible(prev => [...prev, { ...line, displayText: '', isTyping: true }])
      }, line.delayMs)
      timers.push(t1)

      // Caracteres que se van escribiendo
      const chars = line.text.split('')
      const msPerChar = Math.min(28, 2200 / chars.length) // velocidad adaptativa
      chars.forEach((_, ci) => {
        const t2 = setTimeout(() => {
          setVisible(prev =>
            prev.map(l =>
              l.id === line.id
                ? { ...l, displayText: line.text.slice(0, ci + 1) }
                : l
            )
          )
        }, line.delayMs + 80 + ci * msPerChar)
        timers.push(t2)
      })

      // Línea completa — quita cursor
      const doneAt = line.delayMs + 80 + chars.length * msPerChar + 100
      const t3 = setTimeout(() => {
        setVisible(prev =>
          prev.map(l => l.id === line.id ? { ...l, isTyping: false } : l)
        )
        if (idx === lines.length - 1) {
          setTimeout(() => setIsComplete(true), 600)
        }
      }, doneAt)
      timers.push(t3)
    })

    return () => timers.forEach(clearTimeout)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return { visible, isComplete }
}
