'use client'
import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AppShell } from '@/components/layout/AppShell'
import { AppSidebar } from '@/components/layout/AppSidebar'
import { Avatar } from '@/components/ui-reveal/Avatar'
import { AiBadge } from '@/components/ui-reveal/AiBadge'
import { PriorityTag } from '@/components/ui-reveal/PriorityTag'
import { ProgressBar } from '@/components/ui-reveal/ProgressBar'
import { GENERATED_TICKETS, EXISTING_KANBAN_TICKETS } from '@/lib/mock/tickets'
import type { Ticket, KanbanStatus } from '@/types'

const COLUMNS: { id: KanbanStatus; label: string; color?: string; accent?: string }[] = [
  { id: 'backlog',     label: '📋 Backlog',       accent: 'var(--w60)' },
  { id: 'todo',        label: '🔵 To do',          accent: '#94A3B8' },
  { id: 'in_progress', label: '⚡ En progreso',    accent: 'var(--yellow)' },
  { id: 'done',        label: '✓ Listo',           accent: '#4ADE80' },
]

interface KanbanViewProps {
  approvedTicketIds: string[]
}

export function KanbanView({ approvedTicketIds }: KanbanViewProps) {
  const [selected, setSelected] = useState<string | null>(null)

  const allTickets = useMemo(() => {
    const approved = GENERATED_TICKETS.filter(t => approvedTicketIds.includes(t.id))
    return [...EXISTING_KANBAN_TICKETS, ...approved]
  }, [approvedTicketIds])

  const newCount = GENERATED_TICKETS.filter(t => approvedTicketIds.includes(t.id)).length

  const nav = (
    <div className="app-nav">
      <div className="nav-tab">🎙 Reuniones</div>
      <div className="nav-tab act">📋 Tablero</div>
      <div className="nav-tab">🌿 Proyectos</div>
      <div className="nav-tab">📊 Analytics</div>
      <div className="nav-right">
        {newCount > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: .8 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ fontSize: 10, padding: '4px 10px', borderRadius: 6, background: 'rgba(45,212,191,.1)', border: '1px solid rgba(45,212,191,.25)', color: 'var(--teal)', fontWeight: 700 }}
          >
            🤖 {newCount} ticket{newCount > 1 ? 's' : ''} IA añadido{newCount > 1 ? 's' : ''}
          </motion.div>
        )}
        <div className="av-sm" style={{ background: 'var(--dark5)', border: '1px solid var(--w15)', color: 'var(--w60)', fontSize: 9, fontWeight: 700 }}>MR</div>
      </div>
    </div>
  )

  return (
    <AppShell title="Reveal · Tablero Kanban — Sprint Q2" nav={nav}>
      <div className="app-body with-sidebar">
        <AppSidebar activeItem="tareas" />
        <div>
          <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--w15)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <div className="rfil act">Todos</div>
            <div className="rfil">Mis tareas</div>
            <div className="rfil">Urgentes</div>
            <div style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--w30)' }}>
              Actualizado hace 1 min por Reveal IA
            </div>
          </div>
          <div className="kanban-wrap">
            {COLUMNS.map(col => {
              const cards = allTickets.filter(t => t.kanbanStatus === col.id)
              return (
                <div key={col.id} className="kboard">
                  <div className="kboard-header">
                    <span className="kboard-title" style={{ color: col.accent }}>{col.label}</span>
                    <span className="kboard-count">{cards.length}</span>
                  </div>
                  <AnimatePresence>
                    {cards.map(ticket => (
                      <motion.div
                        key={ticket.id}
                        layout
                        initial={ticket.aiGenerated ? { opacity: 0, y: -20, scale: .95 } : false}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                      >
                        <KanbanCard
                          ticket={ticket}
                          isSelected={selected === ticket.id}
                          onClick={() => setSelected(selected === ticket.id ? null : ticket.id)}
                        />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  <div className="add-btn">+ Agregar tarea</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </AppShell>
  )
}

function KanbanCard({ ticket, isSelected, onClick }: { ticket: Ticket; isSelected: boolean; onClick: () => void }) {
  const isDone = ticket.kanbanStatus === 'done'
  const isInProgress = ticket.kanbanStatus === 'in_progress'

  return (
    <div
      className="kcard"
      onClick={onClick}
      style={{
        opacity: isDone ? .55 : 1,
        borderColor: isSelected
          ? 'rgba(45,212,191,.5)'
          : isInProgress ? 'rgba(250,204,21,.15)'
          : ticket.aiGenerated ? 'rgba(45,212,191,.2)'
          : undefined,
        cursor: 'pointer',
        boxShadow: isSelected ? '0 0 0 1px rgba(45,212,191,.2)' : undefined,
        transition: 'border-color .2s, box-shadow .2s',
      }}
    >
      {ticket.aiGenerated && <AiBadge time={ticket.aiGeneratedAt} />}
      <div className="kcard-title" style={{
        textDecoration: isDone ? 'line-through' : undefined,
        color: isDone ? 'var(--w30)' : undefined,
      }}>
        {ticket.title}
      </div>
      <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
        <PriorityTag priority={ticket.priority} />
        {ticket.aiGenerated && ticket.kanbanStatus === 'backlog' && (
          <span className="tag tag-pend">pendiente IA</span>
        )}
      </div>
      {ticket.progress !== undefined && (
        <ProgressBar value={ticket.progress} />
      )}
      <div className="kcard-footer">
        {ticket.assignee ? (
          <div className="av-stack">
            <Avatar participant={ticket.assignee} size="xs" />
          </div>
        ) : (
          <span className="kcard-time" style={{ color: 'var(--orange)' }}>Sin asignar</span>
        )}
        {isDone
          ? <span style={{ fontSize: 10, color: '#4ADE80' }}>✓ Completado</span>
          : ticket.progress !== undefined
          ? <span className="kcard-time">{ticket.progress}%</span>
          : <span className="kcard-time">{ticket.deadline ?? ''}</span>
        }
      </div>
    </div>
  )
}
