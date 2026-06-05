'use client'
import { useState, useEffect } from 'react'
import type { Detection } from '@/types'

export function useDetections(detections: Detection[]) {
  const [visible, setVisible] = useState<Detection[]>([])

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []

    detections.forEach((det) => {
      const t = setTimeout(() => {
        setVisible(prev => [...prev, det])
      }, det.delayMs)
      timers.push(t)
    })

    return () => timers.forEach(clearTimeout)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return { visible }
}
