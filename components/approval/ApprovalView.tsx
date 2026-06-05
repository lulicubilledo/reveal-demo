'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AppShell } from '@/components/layout/AppShell'
import { PriorityTag } from '@/components/ui-reveal/PriorityTag'
import { Avatar } from '@/components/ui-reveal/Avatar'
import { GENERATED_TICKETS } from '@/lib/mock/tickets'
import type { Ticket } from '@/types'

type Filter = 'all' | 'urgent' | 'unassigned'

interface ApprovalViewProps {
  onApprove: (approvedIds: string[]) => void
}

export function ApprovalView({ onApprove }: ApprovalViewProps) {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [selectedId, setSelectedId] = useState<string>('')
  const [filter, setFilter] = useState<Filter>('all')
  const [showToast, setShowToast] = useState(false)
  const [toastMsg, setToastMsg] = useState('')

  // Los tickets aparecen uno a uno para simular que la IA los fue generando
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []
    GENERATED_TICKETS.forEach((t, i) => {
      const timer = setTimeout(() => {
        setTickets(prev => {
          const updated = [...prev, t]
          if (i === 0) setSelectedId(t.id)
          return updated
        })
      }, 400 + i * 600)
      timers.push(timer)
    })
    return () => timers.forEach(clearTimeout)
  }, [])

  const pending  = tickets.filter(t => t.status === 'pending')
  const selected = tickets.find(t => t.id === selectedId)

  const filtered = tickets.filter(t => {
    if (filter === 'urgent')     return t.priority === 'urgent'
    if (filter === 'unassigned') return !t.assignee
    return true
  })

  function approveOne(id: string) {
    setTickets(prev => prev.map(t => t.id === id ? { ...t, status: 'approved' } : t))
    flash(`✓ Ticket aprobado — enviado a Jira`)
    const next = tickets.find(t => t.id !== id && t.status === 'pending')
    if (next) setSelectedId(next.id)
  }

  function rejectOne(id: string) {
    setTickets(prev => prev.map(t => t.id === id ? { ...t, status: 'rejected' } : t))
    const next = tickets.find(t => t.id !== id && t.status === 'pending')
    if (next) setSelectedId(next.id)
  }

  function approveAll() {
    const count = pending.length
    setTickets(prev => prev.map(t => t.status === 'pending' ? { ...t, status: 'approved' } : t))
    flash(`✓ ${count} tickets aprobados — enviados a Jira · Sprint Q2`)
    setTimeout(() => {
      onApprove(tickets.filter(t => t.status !== 'rejected').map(t => t.id))
    }, 1800)
  }

  function flash(msg: string) {
    setToastMsg(msg)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 2200)
  }

  const nav = (
    <div className="app-nav">
      <div className="nav-tab">🎙 Reuniones</div>
      <div className="nav-tab act">✅ Aprobar tickets</div>
      <div className="nav-tab">🌿 Proyectos</div>
      <div className="nav-right">
        <div style={{ fontSize: 10, padding: '4px 12px', borderRadius: 6, background: 'var(--dark4)', border: '1px solid var(--w15)', color: 'var(--w60)', fontWeight: 600 }}>
          {pending.length > 0 ? `${pending.length} pendiente${pending.length > 1 ? 's' : ''}` : '✓ Todo aprobado'}
        </div>
        <div className="av-sm" style={{ background: 'var(--dark5)', border: '1px solid var(--w15)', color: 'var(--w60)', fontSize: 9, fontWeight: 700 }}>MR</div>
      </div>
    </div>
  )

  return (
    <div style={{ position: 'relative' }}>
      {/* Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: .95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: .97 }}
            style={{
              position: 'absolute', top: -52, left: '50%', transform: 'translateX(-50%)',
              background: 'var(--dark3)', border: '1px solid rgba(74,222,128,.35)',
              borderRadius: 10, padding: '10px 20px',
              fontSize: 12, fontWeight: 700, color: '#4ADE80',
              zIndex: 50, whiteSpace: 'nowrap',
              boxShadow: '0 8px 30px rgba(0,0,0,.5)',
            }}
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      <AppShell title="Reveal · Revisión de tickets — Sprint planning Q2" nav={nav}>
        <div className="review-layout">

          {/* ── Lista ── */}
          <div className="review-list">
            <div className="rev-title">Generados de: Sprint planning Q2</div>
            <div className="rev-sub">hace 1 min · Zoom · 4 participantes · <span style={{ color: 'var(--teal)' }}>🤖 Reveal IA</span></div>

            <div className="rfil-row">
              {(['all', 'urgent', 'unassigned'] as Filter[]).map(f => (
                <div
                  key={f}
                  className={`rfil ${filter === f ? 'act' : ''}`}
                  onClick={() => setFilter(f)}
                  style={{ cursor: 'pointer' }}
                >
                  {f === 'all' ? `Todos (${tickets.length})` : f === 'urgent' ? `Urgentes (${tickets.filter(t => t.priority === 'urgent').length})` : `Sin asignar (${tickets.filter(t => !t.assignee).length})`}
                </div>
              ))}
            </div>

            <AnimatePresence>
              {filtered.map(t => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: t.status === 'rejected' ? .35 : 1, x: 0 }}
                  exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                  transition={{ duration: .25 }}
                  className={`trow ${selectedId === t.id ? 'sel' : ''}`}
                  onClick={() => t.status !== 'rejected' && setSelectedId(t.id)}
                  style={{ cursor: t.status === 'rejected' ? 'default' : 'pointer' }}
                >
                  <div className={`tr-check ${t.status === 'approved' ? 'ok' : ''}`}>
                    {t.status === 'approved' ? '✓' : ''}
                  </div>
                  <div className="tr-txt">
                    <div className="tr-title" style={{ textDecoration: t.status === 'rejected' ? 'line-through' : undefined }}>
                      {t.title}
                    </div>
                    <div className="tr-sub">
                      {t.assignee ? t.assignee.name : <span style={{ color: 'var(--orange)' }}>Sin asignar</span>}
                      {' · '}{t.destination}{t.deadline ? ` · ${t.deadline}` : ''}
                      {t.aiGenerated && <span style={{ color: 'var(--teal)' }}> · IA</span>}
                    </div>
                  </div>
                  <PriorityTag priority={t.priority} />
                  {t.status === 'pending' && (
                    <div style={{ display: 'flex', gap: 4 }}>
                      <div className="btn-ap" onClick={e => { e.stopPropagation(); approveOne(t.id) }}>✓</div>
                      <div className="btn-ed" onClick={e => e.stopPropagation()}>✎</div>
                      <div className="btn-rej" onClick={e => { e.stopPropagation(); rejectOne(t.id) }}>✕</div>
                    </div>
                  )}
                  {t.status === 'approved' && <span style={{ fontSize: 10, color: '#4ADE80', fontWeight: 700, flexShrink: 0 }}>✓ Jira</span>}
                </motion.div>
              ))}
            </AnimatePresence>

            {tickets.length < GENERATED_TICKETS.length && (
              <motion.div
                animate={{ opacity: [.4, 1, .4] }}
                transition={{ repeat: Infinity, duration: 1.2 }}
                style={{ fontSize: 11, color: 'var(--teal)', display: 'flex', alignItems: 'center', gap: 6, padding: '6px 2px' }}
              >
                <span>🤖</span> Reveal está generando más tickets...
              </motion.div>
            )}

            {pending.length > 0 && tickets.length === GENERATED_TICKETS.length && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ display: 'flex', gap: 8, marginTop: 4 }}
              >
                <div
                  onClick={approveAll}
                  style={{ flex: 1, background: 'var(--grad)', color: 'var(--dark)', fontSize: 12, fontWeight: 700, padding: 10, borderRadius: 8, textAlign: 'center', cursor: 'pointer', boxShadow: '0 4px 16px rgba(249,115,22,.25)' }}
                >
                  ✓ Aprobar todos ({pending.length})
                </div>
                <div style={{ padding: '10px 14px', borderRadius: 8, border: '1px solid var(--w15)', background: 'var(--dark4)', fontSize: 12, fontWeight: 600, color: 'var(--w60)', cursor: 'pointer' }}>
                  Jira →
                </div>
              </motion.div>
            )}
          </div>

          {/* ── Detalle ── */}
          <AnimatePresence mode="wait">
            {selected && (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: .2 }}
                className="review-detail"
              >
                <div className="rd-lbl">Ticket seleccionado</div>
                <div className="rd-title">{selected.title}</div>

                {selected.status === 'approved' && (
                  <div style={{ background: 'rgba(74,222,128,.08)', border: '1px solid rgba(74,222,128,.2)', borderRadius: 8, padding: '8px 12px', fontSize: 11, fontWeight: 700, color: '#4ADE80' }}>
                    ✓ Aprobado — creado en {selected.destination}
                  </div>
                )}

                <div className="rd-field">
                  <div className="rd-fl">Contexto de la reunión</div>
                  {selected.conversationExcerpt}
                </div>
                <div className="rd-field">
                  <div className="rd-fl">Descripción generada por IA</div>
                  {selected.description}
                </div>

                <div className="meta-grid">
                  <div className="meta-item">
                    <div className="ml">Responsable</div>
                    <div className="mv" style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 4 }}>
                      {selected.assignee && <Avatar participant={selected.assignee} size="xs" />}
                      {selected.assignee?.name ?? '—'}
                    </div>
                  </div>
                  <div className="meta-item">
                    <div className="ml">Deadline</div>
                    <div className="mv" style={{ color: selected.priority === 'urgent' ? '#F87171' : undefined }}>
                      {selected.deadline ?? '—'}
                    </div>
                  </div>
                  <div className="meta-item">
                    <div className="ml">Prioridad</div>
                    <div className="mv" style={{ marginTop: 4 }}><PriorityTag priority={selected.priority} /></div>
                  </div>
                  <div className="meta-item">
                    <div className="ml">Destino</div>
                    <div className="mv">{selected.destination}</div>
                  </div>
                </div>

                <div style={{ background: 'var(--dark4)', border: '1px solid var(--w15)', borderRadius: 8, padding: '9px 11px', fontSize: 10, color: 'var(--w60)', lineHeight: 1.5 }}>
                  🧠 Reveal sugirió esta asignación basándose en historial del equipo y carga actual.
                </div>

                {selected.status === 'pending' && (
                  <div className="rd-actions">
                    <div className="btn-ap-big" onClick={() => approveOne(selected.id)}>✓ Aprobar y crear en Jira</div>
                    <div className="btn-rej-big" onClick={() => rejectOne(selected.id)}>✕ Rechazar</div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </AppShell>
    </div>
  )
}
