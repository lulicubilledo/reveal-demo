'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MeetingView }    from '@/components/meeting/MeetingView'
import { ProcessingView } from '@/components/processing/ProcessingView'
import { ApprovalView }   from '@/components/approval/ApprovalView'
import { KanbanView }     from '@/components/kanban/KanbanView'
import { EmployeeView }   from '@/components/employee/EmployeeView'

const STEPS = [
  { label: 'Reunión',    icon: '🎙', desc: 'Transcripción en vivo' },
  { label: 'Analizando', icon: '🤖', desc: 'Reveal IA procesa' },
  { label: 'Revisión',   icon: '✅', desc: 'PM aprueba tickets' },
  { label: 'Kanban',     icon: '📋', desc: 'Equipo ejecuta' },
  { label: 'Empleado',   icon: '👤', desc: 'Vista del equipo' },
]

export default function DemoPage() {
  const [step, setStep] = useState(0)
  const [approvedIds, setApprovedIds] = useState<string[]>([])

  function go(n: number) { setStep(n) }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--dark)', padding: '20px 2.5rem 60px' }}>

      {/* ── Top bar ── */}
      <div style={{ maxWidth: 1160, margin: '0 auto 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <a href="/" style={{ fontSize: 13, fontWeight: 700, color: 'var(--teal)', textDecoration: 'none', flexShrink: 0 }}>
          ← Reveal
        </a>

        {/* Stepper */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, flex: 1, justifyContent: 'center' }}>
          {STEPS.map((s, i) => {
            const isPast    = i < step
            const isActive  = i === step
            const isFuture  = i > step
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <button
                  onClick={() => isPast && go(i)}
                  title={s.desc}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    background: isActive
                      ? 'var(--grad)'
                      : isPast ? 'rgba(45,212,191,.12)' : 'var(--dark4)',
                    color: isActive ? 'var(--dark)' : isPast ? 'var(--teal)' : 'var(--w30)',
                    border: isPast ? '1px solid rgba(45,212,191,.3)' : isActive ? 'none' : '1px solid var(--w15)',
                    borderRadius: 100,
                    padding: '5px 12px 5px 8px',
                    fontSize: 11, fontWeight: 700,
                    cursor: isPast ? 'pointer' : 'default',
                    fontFamily: 'var(--font)',
                    transition: 'all .3s',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span style={{
                    width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
                    background: isActive ? 'rgba(0,0,0,.2)' : isPast ? 'rgba(45,212,191,.25)' : 'var(--dark5)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 9, fontWeight: 900,
                    color: isActive ? 'var(--dark)' : isPast ? 'var(--teal)' : 'var(--w30)',
                  }}>
                    {isPast ? '✓' : s.icon}
                  </span>
                  {s.label}
                </button>
                {i < STEPS.length - 1 && (
                  <div style={{ width: 16, height: 1, background: isPast ? 'rgba(45,212,191,.4)' : 'var(--w15)', flexShrink: 0 }} />
                )}
              </div>
            )
          })}
        </div>

        <div style={{ fontSize: 11, color: 'var(--w30)', flexShrink: 0 }}>
          {step + 1} / {STEPS.length}
        </div>
      </div>

      {/* ── Contenido animado ── */}
      <div style={{ maxWidth: 1160, margin: '0 auto' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: .25, ease: 'easeOut' }}
          >
            {step === 0 && (
              <MeetingView onFinish={() => go(1)} />
            )}

            {step === 1 && (
              <ProcessingView onDone={() => go(2)} />
            )}

            {step === 2 && (
              <ApprovalView onApprove={(ids) => { setApprovedIds(ids); go(3) }} />
            )}

            {step === 3 && (
              <div>
                <KanbanView approvedTicketIds={approvedIds} />
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 20 }}>
                  <button
                    onClick={() => go(4)}
                    style={{
                      background: 'var(--grad)', color: 'var(--dark)',
                      border: 'none', borderRadius: 9, padding: '11px 24px',
                      fontSize: 13, fontWeight: 700, cursor: 'pointer',
                      fontFamily: 'var(--font)',
                      boxShadow: '0 4px 16px rgba(249,115,22,.25)',
                    }}
                  >
                    Ver dashboard del empleado →
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <EmployeeView />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
