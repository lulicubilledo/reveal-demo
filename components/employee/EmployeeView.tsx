'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AppShell } from '@/components/layout/AppShell'
import { Avatar } from '@/components/ui-reveal/Avatar'
import { PriorityTag } from '@/components/ui-reveal/PriorityTag'
import { ProgressBar } from '@/components/ui-reveal/ProgressBar'
import { GENERATED_TICKETS } from '@/lib/mock/tickets'
import { JUAN } from '@/lib/mock/participants'
import type { Ticket } from '@/types'

type TaskState = 'new' | 'started' | 'done' | 'blocked'

interface TaskStatus {
  id: string
  state: TaskState
  progress: number
}

const WA_MESSAGES_INITIAL = [
  { id: 'w1', from: 'reveal', text: '🔔 Nueva tarea asignada: Setup entorno staging para QA\n\nPrioridad: 🔴 Urgente\nDeadline: Miércoles\nProyecto: Sprint Q2\n\nContexto: EU-West-2, compliance requerido.' },
  { id: 'w2', from: 'reveal', text: 'Responde con:\n✅ *listo* — cuando lo termines\n🚀 *inicio* — cuando empieces\n⛔ *bloqueo* — si algo te detiene' },
]

export function EmployeeView() {
  const myTickets = GENERATED_TICKETS.filter(t => t.assignee?.id === 'jp')
  const [statuses, setStatuses] = useState<TaskStatus[]>(
    myTickets.map(t => ({ id: t.id, state: 'new' as TaskState, progress: 0 }))
  )
  const [waMessages, setWaMessages] = useState(WA_MESSAGES_INITIAL)
  const [waInput, setWaInput] = useState('')
  const [showNotif, setShowNotif] = useState(false)
  const [activeTab, setActiveTab] = useState<'tasks' | 'whatsapp'>('tasks')

  // Notificación push al montar
  useEffect(() => {
    const t = setTimeout(() => setShowNotif(true), 600)
    const t2 = setTimeout(() => setShowNotif(false), 4000)
    return () => { clearTimeout(t); clearTimeout(t2) }
  }, [])

  function getStatus(id: string) {
    return statuses.find(s => s.id === id) ?? { id, state: 'new' as TaskState, progress: 0 }
  }

  function updateStatus(id: string, state: TaskState, progress: number) {
    setStatuses(prev => prev.map(s => s.id === id ? { ...s, state, progress } : s))
  }

  function handleStart(ticket: Ticket) {
    updateStatus(ticket.id, 'started', 10)
    addWaMessage('Juan', '🚀 inicio')
    setTimeout(() => addWaMessage('reveal', `✅ Tarea iniciada: *${ticket.title}*\nReveal notificó a Martina R. (PM)`), 800)
  }

  function handleDone(ticket: Ticket) {
    updateStatus(ticket.id, 'done', 100)
    addWaMessage('Juan', '✅ listo')
    setTimeout(() => addWaMessage('reveal', `🎉 ¡Completaste: *${ticket.title}*!\nTicket cerrado en Jira · Sprint Q2`), 800)
  }

  function handleBlock(ticket: Ticket) {
    updateStatus(ticket.id, 'blocked', getStatus(ticket.id).progress)
    addWaMessage('Juan', '⛔ bloqueo: falta acceso al servidor')
    setTimeout(() => addWaMessage('reveal', `🚨 Bloqueante registrado en: *${ticket.title}*\nMartina R. fue notificada para resolver.`), 800)
  }

  function addWaMessage(from: 'reveal' | 'Juan', text: string) {
    setWaMessages(prev => [...prev, { id: `m${Date.now()}`, from, text }])
  }

  function sendWa() {
    if (!waInput.trim()) return
    const txt = waInput.trim().toLowerCase()
    addWaMessage('Juan', waInput)
    setWaInput('')
    setTimeout(() => {
      if (txt.includes('inicio') || txt.includes('start')) {
        addWaMessage('reveal', '✅ Tarea marcada como *en progreso*. ¡Adelante!')
      } else if (txt.includes('listo') || txt.includes('done')) {
        addWaMessage('reveal', '🎉 ¡Completado! Ticket cerrado en Jira.')
      } else if (txt.includes('bloqueo') || txt.includes('block')) {
        addWaMessage('reveal', '🚨 Bloqueante registrado. El PM fue notificado.')
      } else {
        addWaMessage('reveal', '👍 Mensaje recibido. Recordá que podés responder: *inicio*, *listo* o *bloqueo*.')
      }
    }, 700)
  }

  const nav = (
    <div className="app-nav">
      <div className="nav-tab act" onClick={() => setActiveTab('tasks')} style={{ cursor: 'pointer', borderBottomColor: activeTab === 'tasks' ? 'var(--teal)' : 'transparent', color: activeTab === 'tasks' ? 'var(--w100)' : 'var(--w30)' }}>
        ✓ Mis tareas
      </div>
      <div className="nav-tab" onClick={() => setActiveTab('whatsapp')} style={{ cursor: 'pointer', borderBottomColor: activeTab === 'whatsapp' ? '#25D366' : 'transparent', color: activeTab === 'whatsapp' ? 'var(--w100)' : 'var(--w30)' }}>
        💬 WhatsApp
      </div>
      <div className="nav-right">
        <div style={{ fontSize: 10, padding: '4px 10px', borderRadius: 6, background: 'rgba(45,212,191,.1)', border: '1px solid rgba(45,212,191,.2)', color: 'var(--teal)', fontWeight: 600 }}>
          {myTickets.length} tarea{myTickets.length > 1 ? 's' : ''} nueva{myTickets.length > 1 ? 's' : ''}
        </div>
        <div className="av-sm" style={{ background: `linear-gradient(135deg,${JUAN.gradientFrom},${JUAN.gradientTo})` }}>JP</div>
      </div>
    </div>
  )

  return (
    <div style={{ position: 'relative' }}>
      {/* Notificación push */}
      <AnimatePresence>
        {showNotif && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '50%' }}
            animate={{ opacity: 1, y: 0, x: '50%' }}
            exit={{ opacity: 0, y: -12, x: '50%' }}
            style={{
              position: 'absolute', top: -64, right: '50%',
              background: 'var(--dark3)', border: '1px solid rgba(45,212,191,.3)',
              borderRadius: 12, padding: '12px 18px',
              display: 'flex', alignItems: 'center', gap: 10,
              zIndex: 50, minWidth: 320,
              boxShadow: '0 12px 40px rgba(0,0,0,.6)',
            }}
          >
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--grad)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>🔔</div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--w100)' }}>Reveal · Nueva tarea asignada</div>
              <div style={{ fontSize: 10, color: 'var(--w60)', marginTop: 2 }}>Setup entorno staging para QA — Urgente · Miércoles</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AppShell title={`Reveal · Panel de Juan P. — ${new Date().toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'short' })}`} nav={nav}>
        {activeTab === 'tasks' ? (
          <TasksTab myTickets={myTickets} getStatus={getStatus} onStart={handleStart} onDone={handleDone} onBlock={handleBlock} />
        ) : (
          <WhatsAppTab messages={waMessages} input={waInput} setInput={setWaInput} onSend={sendWa} />
        )}
      </AppShell>
    </div>
  )
}

/* ── Tasks tab ── */
function TasksTab({ myTickets, getStatus, onStart, onDone, onBlock }: {
  myTickets: Ticket[]
  getStatus: (id: string) => TaskStatus
  onStart: (t: Ticket) => void
  onDone: (t: Ticket) => void
  onBlock: (t: Ticket) => void
}) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', minHeight: 460 }}>
      {/* Tareas */}
      <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>

        {/* Header de usuario */}
        <div style={{ background: 'linear-gradient(135deg,rgba(45,212,191,.06),rgba(249,115,22,.04))', border: '1px solid var(--w15)', borderRadius: 12, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14, marginBottom: 4 }}>
          <div style={{ width: 48, height: 48, borderRadius: '50%', background: `linear-gradient(135deg,${JUAN.gradientFrom},${JUAN.gradientTo})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 900, color: 'var(--dark)', flexShrink: 0, boxShadow: '0 0 0 3px var(--dark3),0 0 0 4px rgba(45,212,191,.3)' }}>JP</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--w100)' }}>Juan P. — Backend Engineer</div>
            <div style={{ fontSize: 11, color: 'var(--w30)', marginTop: 2 }}>Sprint Q2 · {myTickets.length} tareas asignadas hoy por Reveal IA</div>
          </div>
          <div style={{ display: 'flex', gap: 16 }}>
            {[
              { v: myTickets.length, l: 'Nuevas' },
              { v: myTickets.filter(t => getStatus(t.id).state === 'done').length, l: 'Completadas' },
              { v: myTickets.filter(t => getStatus(t.id).state === 'blocked').length, l: 'Bloqueadas' },
            ].map(s => (
              <div key={s.l} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 900, background: 'var(--grad-r)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', letterSpacing: -1 }}>{s.v}</div>
                <div style={{ fontSize: 9, color: 'var(--w30)', textTransform: 'uppercase', letterSpacing: .5 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: 'var(--w30)' }}>Tareas asignadas por Reveal IA hoy</div>

        <AnimatePresence>
          {myTickets.map((ticket, i) => {
            const st = getStatus(ticket.id)
            return (
              <motion.div
                key={ticket.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * .15 }}
                style={{
                  background: 'var(--dark4)',
                  border: `1px solid ${st.state === 'done' ? 'rgba(74,222,128,.2)' : st.state === 'blocked' ? 'rgba(248,113,113,.2)' : st.state === 'started' ? 'rgba(45,212,191,.2)' : 'var(--w15)'}`,
                  borderLeft: `3px solid ${st.state === 'done' ? '#4ADE80' : st.state === 'blocked' ? '#F87171' : st.state === 'started' ? 'var(--teal)' : 'var(--w15)'}`,
                  borderRadius: '0 10px 10px 0',
                  padding: '12px 16px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                }}
              >
                {/* Checkbox */}
                <div style={{
                  width: 20, height: 20, borderRadius: 6, flexShrink: 0, marginTop: 1,
                  background: st.state === 'done' ? 'var(--grad)' : 'var(--dark5)',
                  border: st.state === 'done' ? 'none' : '1.5px solid var(--w30)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 10, color: 'var(--dark)', fontWeight: 900,
                  cursor: 'pointer',
                }}
                  onClick={() => st.state !== 'done' && onDone(ticket)}
                >
                  {st.state === 'done' ? '✓' : ''}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: st.state === 'done' ? 'var(--w30)' : 'var(--w100)', textDecoration: st.state === 'done' ? 'line-through' : undefined, marginBottom: 5 }}>
                    {ticket.title}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--w60)', lineHeight: 1.5, marginBottom: 8 }}>
                    {ticket.description.slice(0, 120)}...
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
                    <PriorityTag priority={ticket.priority} />
                    <span style={{ fontSize: 10, color: 'var(--w30)', background: 'var(--dark5)', padding: '2px 8px', borderRadius: 4 }}>{ticket.destination}</span>
                    {ticket.deadline && <span style={{ fontSize: 10, color: ticket.priority === 'urgent' ? '#F87171' : 'var(--w30)', background: 'var(--dark5)', padding: '2px 8px', borderRadius: 4 }}>⏰ {ticket.deadline}</span>}
                    <span style={{ fontSize: 10, color: 'var(--teal)', background: 'rgba(45,212,191,.08)', padding: '2px 8px', borderRadius: 4 }}>🤖 IA generó</span>
                  </div>

                  {st.state === 'started' && (
                    <div style={{ marginBottom: 8 }}>
                      <ProgressBar value={st.progress} />
                      <div style={{ fontSize: 9, color: 'var(--w30)', marginTop: 3 }}>En progreso · {st.progress}%</div>
                    </div>
                  )}

                  {st.state !== 'done' && (
                    <div style={{ display: 'flex', gap: 6 }}>
                      {st.state === 'new' && (
                        <div
                          className="btn-start"
                          onClick={() => onStart(ticket)}
                          style={{ cursor: 'pointer', padding: '5px 14px', borderRadius: 6 }}
                        >🚀 Iniciar</div>
                      )}
                      {st.state === 'started' && (
                        <div
                          style={{ background: 'rgba(74,222,128,.1)', border: '1px solid rgba(74,222,128,.25)', color: '#4ADE80', fontSize: 11, fontWeight: 700, padding: '5px 14px', borderRadius: 6, cursor: 'pointer' }}
                          onClick={() => onDone(ticket)}
                        >✅ Marcar como listo</div>
                      )}
                      <div
                        className="btn-block"
                        onClick={() => onBlock(ticket)}
                        style={{ cursor: 'pointer', padding: '5px 14px', borderRadius: 6 }}
                      >⛔ Bloqueo</div>
                    </div>
                  )}

                  {st.state === 'done' && (
                    <div style={{ fontSize: 11, color: '#4ADE80', fontWeight: 700 }}>✓ Completado · Jira actualizado automáticamente</div>
                  )}
                  {st.state === 'blocked' && (
                    <div style={{ fontSize: 11, color: '#F87171', fontWeight: 700 }}>⛔ Bloqueado · PM notificado por Reveal</div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {/* Panel derecho — contexto y actividad */}
      <div style={{ background: 'var(--dark3)', borderLeft: '1px solid var(--w15)', padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: 'var(--w30)' }}>Contexto del sprint</div>

        <div style={{ background: 'var(--dark4)', border: '1px solid var(--w15)', borderRadius: 10, padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--w80)' }}>Sprint Q2 · En progreso</div>
          <ProgressBar value={38} height={4} />
          <div style={{ fontSize: 10, color: 'var(--w30)' }}>38% completado · 12 días restantes</div>
        </div>

        <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: 'var(--w30)' }}>Actividad reciente</div>

        {[
          { icon: '🤖', msg: 'Reveal asignó 1 tarea nueva', time: 'Ahora', color: 'var(--teal)' },
          { icon: '✅', msg: 'Sofía completó: módulo auth', time: '5 min', color: '#4ADE80' },
          { icon: '📋', msg: 'Martina aprobó 3 tickets', time: '8 min', color: 'var(--w60)' },
          { icon: '🎙', msg: 'Sprint planning Q2 finalizado', time: '10 min', color: 'var(--w30)' },
        ].map((a, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '7px 10px', background: 'var(--dark4)', border: '1px solid var(--w15)', borderRadius: 8 }}>
            <span style={{ fontSize: 14, flexShrink: 0 }}>{a.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: a.color, lineHeight: 1.4 }}>{a.msg}</div>
              <div style={{ fontSize: 9, color: 'var(--w30)', marginTop: 2 }}>hace {a.time}</div>
            </div>
          </div>
        ))}

        <div style={{ marginTop: 'auto', background: 'linear-gradient(135deg,rgba(45,212,191,.06),rgba(249,115,22,.04))', border: '1px solid rgba(45,212,191,.15)', borderRadius: 10, padding: '12px 14px', fontSize: 11, color: 'var(--w60)', lineHeight: 1.6 }}>
          💡 También podés gestionar estas tareas desde <strong style={{ color: 'var(--teal)' }}>WhatsApp</strong> sin abrir la app.
        </div>
      </div>
    </div>
  )
}

/* ── WhatsApp tab ── */
function WhatsAppTab({ messages, input, setInput, onSend }: {
  messages: { id: string; from: string; text: string }[]
  input: string
  setInput: (v: string) => void
  onSend: () => void
}) {
  return (
    <div style={{ minHeight: 460, display: 'flex', flexDirection: 'column' }}>
      {/* Header WA */}
      <div style={{ background: '#075E54', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🤖</div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'white' }}>Reveal IA</div>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,.6)' }}>Bot · en línea</div>
        </div>
      </div>

      {/* Mensajes */}
      <div style={{ flex: 1, background: '#0A0A0E', padding: 12, display: 'flex', flexDirection: 'column', gap: 8, overflowY: 'auto', maxHeight: 340 }}>
        <AnimatePresence>
          {messages.map(m => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .2 }}
              style={{
                padding: '8px 12px',
                borderRadius: m.from === 'Juan' ? '8px 2px 8px 8px' : '2px 8px 8px 8px',
                fontSize: 11, lineHeight: 1.6,
                maxWidth: '82%',
                alignSelf: m.from === 'Juan' ? 'flex-end' : 'flex-start',
                background: m.from === 'Juan' ? '#005C4B' : '#1E2429',
                color: 'rgba(255,255,255,.9)',
                whiteSpace: 'pre-line',
              }}
            >
              {m.text}
              <div style={{ fontSize: 8, color: 'rgba(255,255,255,.35)', marginTop: 3, textAlign: 'right' }}>
                {new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Input WA */}
      <div style={{ background: '#1A1A1F', borderTop: '1px solid var(--w15)', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && onSend()}
          placeholder='Escribí "inicio", "listo" o "bloqueo"...'
          style={{
            flex: 1, background: 'var(--dark3)', border: '1px solid var(--w15)',
            borderRadius: 100, padding: '8px 14px', fontSize: 11,
            color: 'var(--w80)', fontFamily: 'var(--font)', outline: 'none',
          }}
        />
        <div
          onClick={onSend}
          style={{
            width: 34, height: 34, borderRadius: '50%',
            background: '#25D366', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: 16, cursor: 'pointer', flexShrink: 0,
          }}
        >
          ➤
        </div>
      </div>
    </div>
  )
}
