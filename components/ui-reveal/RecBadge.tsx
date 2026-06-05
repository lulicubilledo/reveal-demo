'use client'
import { useEffect, useState } from 'react'

export function RecBadge() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setSeconds(s => s + 1), 1000)
    return () => clearInterval(t)
  }, [])

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0')
  const ss = String(seconds % 60).padStart(2, '0')

  return (
    <div className="rec-btn">
      <span className="rec-dot" />
      REC · 00:{mm}:{ss}
    </div>
  )
}
