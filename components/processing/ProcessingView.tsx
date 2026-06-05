'use client'
import { useEffect, useState } from 'react'
import { AppShell } from '@/components/layout/AppShell'

const STEPS = [
  { label: 'Transcripción completa',         done: true,  ms: 0 },
  { label: 'Identificando decisiones...',    done: false, ms: 300 },
  { label: 'Detectando responsables...',     done: false, ms: 900 },
  { label: 'Analizando deadlines...',        done: false, ms: 1500 },
  { label: 'Generando tickets...',           done: false, ms: 2100 },
  { label: 'Optimizando prioridades...',     done: false, ms: 2600 },
  { label: 'Tickets listos para revisión',   done: false, ms: 3200 },
]

const STATS = [
  { value: '3',  label: 'Tickets generados' },
  { value: '2',  label: 'Responsables asignados' },
  { value: '1',  label: 'Bloqueante detectado' },
  { value: '18m', label: 'Duración reunión' },
]

interface ProcessingViewProps {
  onDone: () => void
}

export function ProcessingView({ onDone }: ProcessingViewProps) {
  const [doneCount, setDoneCount] = useState(1) // el primero ya está done
  const [progress, setProgress] = useState(14)

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []

    STEPS.forEach((s, i) => {
      if (i === 0) return
      const t = setTimeout(() => {
        setDoneCount(i + 1)
        setProgress(Math.round(((i + 1) / STEPS.length) * 100))
      }, s.ms)
      timers.push(t)
    })

    // Avanza automáticamente después del último paso
    const done = setTimeout(onDone, 3800)
    timers.push(done)

    return () => timers.forEach(clearTimeout)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const nav = (
    <div className="app-nav">
      <div className="nav-tab act">🤖 Reveal IA</div>
      <div className="nav-right">
        <div style={{ fontSize: 10, padding: '4px 12px', borderRadius: 6, background: 'rgba(45,212,191,.1)', border: '1px solid rgba(45,212,191,.2)', color: 'var(--teal)', fontWeight: 700 }}>
          Procesando reunión...
        </div>
      </div>
    </div>
  )

  return (
    <AppShell title="Reveal · Analizando — Sprint planning Q2" nav={nav}>
      <div style={{ minHeight: 460, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 60px', gap: 40 }}>

        {/* Orb animado */}
        <div style={{ position: 'relative', width: 100, height: 100 }}>
          <div style={{
            position: 'absolute', inset: 0, borderRadius: '50%',
            background: 'var(--grad)',
            opacity: .15,
            animation: 'pulse 1.5s ease-in-out infinite',
          }} />
          <div style={{
            position: 'absolute', inset: 8, borderRadius: '50%',
            background: 'var(--grad)',
            opacity: .25,
            animation: 'pulse 1.5s .3s ease-in-out infinite',
          }} />
          <div style={{
            position: 'absolute', inset: 20, borderRadius: '50%',
            background: 'var(--grad)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 28,
          }}>
            🤖
          </div>
        </div>

        {/* Barra de progreso */}
        <div style={{ width: '100%', maxWidth: 480 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 11, color: 'var(--w60)' }}>
            <span style={{ fontWeight: 700 }}>Reveal está analizando tu reunión</span>
            <span style={{ color: 'var(--teal)', fontWeight: 700 }}>{progress}%</span>
          </div>
          <div style={{ height: 6, background: 'var(--dark5)', borderRadius: 3, overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              width: `${progress}%`,
              background: 'var(--grad)',
              borderRadius: 3,
              transition: 'width .5s ease',
            }} />
          </div>
        </div>

        {/* Pasos */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%', maxWidth: 480 }}>
          {STEPS.map((s, i) => {
            const isDone = i < doneCount
            const isActive = i === doneCount - 1
            return (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '8px 12px', borderRadius: 8,
                background: isActive ? 'linear-gradient(135deg,rgba(45,212,191,.08),rgba(249,115,22,.06))' : 'transparent',
                border: isActive ? '1px solid rgba(45,212,191,.2)' : '1px solid transparent',
                transition: 'all .3s',
                opacity: isDone ? 1 : .3,
              }}>
                <div style={{
                  width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 9, fontWeight: 900,
                  background: isDone ? 'rgba(74,222,128,.15)' : 'var(--dark5)',
                  border: isDone ? '1px solid rgba(74,222,128,.3)' : '1px solid var(--w15)',
                  color: isDone ? '#4ADE80' : 'var(--w30)',
                }}>
                  {isDone ? '✓' : '·'}
                </div>
                <span style={{ fontSize: 12, color: isDone ? 'var(--w80)' : 'var(--w30)', fontWeight: isActive ? 700 : 400 }}>
                  {s.label}
                </span>
                {isActive && (
                  <div style={{ marginLeft: 'auto', display: 'flex', gap: 3 }}>
                    {[0, 1, 2].map(j => (
                      <div key={j} style={{
                        width: 4, height: 4, borderRadius: '50%',
                        background: 'var(--teal)',
                        animation: `blink 1s ${j * .25}s infinite`,
                      }} />
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, width: '100%', maxWidth: 480, opacity: progress > 70 ? 1 : 0, transition: 'opacity .5s' }}>
          {STATS.map(s => (
            <div key={s.label} style={{ background: 'var(--dark4)', border: '1px solid var(--w15)', borderRadius: 10, padding: '12px 10px', textAlign: 'center' }}>
              <div style={{ fontSize: 22, fontWeight: 900, background: 'var(--grad)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', letterSpacing: -1 }}>{s.value}</div>
              <div style={{ fontSize: 9, color: 'var(--w30)', marginTop: 3, lineHeight: 1.3 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: .15; }
          50% { transform: scale(1.15); opacity: .3; }
        }
      `}</style>
    </AppShell>
  )
}
