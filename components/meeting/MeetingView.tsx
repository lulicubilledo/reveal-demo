'use client'
import { AppShell } from '@/components/layout/AppShell'
import { RecBadge } from '@/components/ui-reveal/RecBadge'
import { Waveform } from '@/components/ui-reveal/Waveform'
import { useTranscript } from '@/lib/hooks/useTranscript'
import { useDetections } from '@/lib/hooks/useDetections'
import { TRANSCRIPT_LINES, DETECTIONS } from '@/lib/mock/meeting'
import type { DetectionType } from '@/types'

const DETECTION_COLORS: Record<DetectionType, string> = {
  task:      'var(--orange)',
  blocker:   '#F87171',
  completed: '#4ADE80',
  waiting:   'var(--w30)',
}

const DETECTION_LABELS: Record<DetectionType, string> = {
  task:      'Tarea nueva',
  blocker:   'Bloqueante',
  completed: 'Completada',
  waiting:   'Esperando info',
}

interface MeetingViewProps {
  onFinish: () => void
}

export function MeetingView({ onFinish }: MeetingViewProps) {
  const { visible: lines, isComplete } = useTranscript(TRANSCRIPT_LINES)
  const { visible: detections } = useDetections(DETECTIONS)

  const nav = (
    <div className="app-nav">
      <div className="nav-tab act">🎙 Reunión activa</div>
      <div className="nav-tab">📋 Borrador tickets</div>
      <div className="nav-tab">✓ Acciones</div>
      <div className="nav-right">
        <RecBadge />
        <div className="av-sm" style={{ background: 'var(--dark5)', border: '1px solid var(--w15)', color: 'var(--w60)', fontSize: 9, fontWeight: 700 }}>MR</div>
      </div>
    </div>
  )

  return (
    <AppShell title="Reveal · Reunión activa — Sprint planning Q2 · Zoom" nav={nav}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 290px', minHeight: 500 }}>

        {/* ── Col 1: Transcripción ── */}
        <div style={{ padding: '14px 16px', borderRight: '1px solid var(--w15)', display: 'flex', flexDirection: 'column', gap: 10, overflowY: 'auto', maxHeight: 500 }}>
          <div style={{ background: 'var(--dark4)', border: '1px solid var(--w15)', borderRadius: 10, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            <span style={{ fontSize: 16 }}>🎙</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--w100)' }}>Sprint planning Q2 · Zoom</div>
              <div style={{ fontSize: 10, color: 'var(--w30)' }}>4 participantes · Transcripción activa</div>
            </div>
            <Waveform />
          </div>

          <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: 'var(--w30)', flexShrink: 0 }}>Transcripción en vivo</div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {lines.map(line => {
              const isPM = line.speaker.role === 'PM'
              return (
                <div
                  key={line.id}
                  className={`bub ${isPM ? 'bub-b' : 'bub-a'}`}
                  style={{ animation: 'fadeUp .25s ease both' }}
                >
                  <div className="bub-sp">{line.speaker.name}:</div>
                  {line.displayText}
                  {line.isTyping && (
                    <span style={{ display: 'inline-block', width: 6, height: 12, background: isPM ? 'var(--orange)' : 'var(--teal)', borderRadius: 1, verticalAlign: 'middle', marginLeft: 2, animation: 'blink .7s infinite' }} />
                  )}
                </div>
              )
            })}
            {lines.length === 0 && (
              <div style={{ fontSize: 11, color: 'var(--w30)', textAlign: 'center', padding: '20px 0' }}>
                Conectando con Zoom...
              </div>
            )}
          </div>
        </div>

        {/* ── Col 2: Notas del PM ── */}
        <div style={{ borderRight: '1px solid var(--w15)', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--w15)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--w80)' }}>✏️ Mis anotaciones</div>
            <div style={{ fontSize: 9, color: 'var(--w30)' }}>Visibles solo para vos · La IA las considera</div>
          </div>
          <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 8, flex: 1, overflowY: 'auto' }}>

            <div style={{ background: 'var(--dark4)', border: '1px solid var(--w15)', borderLeft: '2px solid var(--teal)', borderRadius: '0 8px 8px 0', padding: '9px 12px', animation: 'fadeUp .3s .5s ease both', animationFillMode: 'both' }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: 'var(--teal)', textTransform: 'uppercase', letterSpacing: .5, marginBottom: 4 }}>Contexto para IA</div>
              <div style={{ fontSize: 11, color: 'var(--w80)', lineHeight: 1.5 }}>Staging tiene que quedar en servidor EU-West-2, no el de default. Importante para compliance.</div>
              <div style={{ fontSize: 9, color: 'var(--w30)', marginTop: 4 }}>Hace 3 min · vinculado al ticket: Staging QA</div>
            </div>

            <div style={{ background: 'var(--dark4)', border: '1px solid var(--w15)', borderLeft: '2px solid var(--orange)', borderRadius: '0 8px 8px 0', padding: '9px 12px', animation: 'fadeUp .3s 4s ease both', animationFillMode: 'both' }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: 'var(--orange)', textTransform: 'uppercase', letterSpacing: .5, marginBottom: 4 }}>Bloqueante detectado</div>
              <div style={{ fontSize: 11, color: 'var(--w80)', lineHeight: 1.5 }}>Juan necesita acceso a producción — gestionar con DevOps hoy antes de las 18hs.</div>
              <div style={{ fontSize: 9, color: 'var(--w30)', marginTop: 4 }}>Ahora · tarea adicional generada</div>
            </div>

            <div style={{ background: 'var(--dark4)', border: '1px solid var(--w15)', borderLeft: '2px solid var(--w15)', borderRadius: '0 8px 8px 0', padding: '9px 12px', animation: 'fadeUp .3s 8s ease both', animationFillMode: 'both' }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: 'var(--w30)', textTransform: 'uppercase', letterSpacing: .5, marginBottom: 4 }}>Nota de prioridad</div>
              <div style={{ fontSize: 11, color: 'var(--w60)', lineHeight: 1.5 }}>PR de Sofía tiene prioridad alta — revisar antes del jueves, afecta el deploy.</div>
              <div style={{ fontSize: 9, color: 'var(--w30)', marginTop: 4 }}>Hace 8 min</div>
            </div>

            {/* Input */}
            <div style={{ marginTop: 'auto', background: 'var(--dark4)', border: '1px solid var(--w15)', borderRadius: 10, overflow: 'hidden' }}>
              <div style={{ padding: '9px 12px', fontSize: 11, color: 'var(--w30)', borderBottom: '1px solid var(--w15)', minHeight: 44 }}>Agregar anotación para esta reunión...</div>
              <div style={{ padding: '7px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: 6 }}>
                  {['Contexto IA', 'Bloqueante', 'Prioridad'].map(t => (
                    <div key={t} style={{ fontSize: 9, padding: '3px 8px', borderRadius: 4, border: '1px solid var(--w15)', color: 'var(--w30)', cursor: 'pointer' }}>{t}</div>
                  ))}
                </div>
                <div style={{ fontSize: 10, fontWeight: 700, padding: '5px 12px', borderRadius: 6, background: 'var(--grad)', color: 'var(--dark)', cursor: 'pointer' }}>Agregar</div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Col 3: Detecciones IA ── */}
        <div style={{ background: 'var(--dark3)', padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2, flexShrink: 0 }}>
            <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: 'var(--w30)' }}>Detectado por IA</div>
            {detections.length > 0 && (
              <div style={{ fontSize: 9, fontWeight: 700, background: 'rgba(45,212,191,.12)', color: 'var(--teal)', border: '1px solid rgba(45,212,191,.2)', borderRadius: 100, padding: '2px 7px' }}>
                {detections.length} detección{detections.length > 1 ? 'es' : ''}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 7, flex: 1, overflowY: 'auto' }}>
            {detections.map(det => (
              <div
                key={det.id}
                className="det-item"
                style={{
                  borderColor: det.type === 'blocker' ? 'rgba(248,113,113,.2)' : det.type === 'task' ? 'rgba(249,115,22,.2)' : det.type === 'completed' ? 'rgba(74,222,128,.15)' : undefined,
                  animation: 'fadeUp .3s ease both',
                }}
              >
                <div className="det-icon">{det.icon}</div>
                <div style={{ flex: 1 }}>
                  <div className="det-type" style={{ color: DETECTION_COLORS[det.type] }}>
                    {DETECTION_LABELS[det.type]}
                  </div>
                  <div className="det-text">{det.text}</div>
                  {det.meta && <div className="det-meta">{det.meta}</div>}
                </div>
                {det.ticketId && (
                  <div className="det-new">+ Ticket</div>
                )}
              </div>
            ))}

            {detections.length === 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '20px 0', color: 'var(--w30)' }}>
                <div style={{ fontSize: 20 }}>👂</div>
                <div style={{ fontSize: 11 }}>Escuchando la reunión...</div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ background: 'var(--dark4)', border: '1px solid var(--w15)', borderRadius: 8, padding: '8px 10px', fontSize: 10, color: 'var(--w30)', lineHeight: 1.5 }}>
              💡 Las anotaciones del PM se fusionan con la transcripción al generar los tickets
            </div>
            <button
              onClick={onFinish}
              disabled={!isComplete}
              style={{
                width: '100%',
                background: isComplete ? 'var(--grad)' : 'var(--dark5)',
                color: isComplete ? 'var(--dark)' : 'var(--w30)',
                border: 'none',
                borderRadius: 8,
                padding: '11px 0',
                fontSize: 12,
                fontWeight: 700,
                cursor: isComplete ? 'pointer' : 'default',
                fontFamily: 'var(--font)',
                transition: 'all .3s',
                boxShadow: isComplete ? '0 4px 16px rgba(249,115,22,.25)' : 'none',
              }}
            >
              {isComplete ? 'Terminar reunión →' : `Transcribiendo... (${lines.length}/${TRANSCRIPT_LINES.length})`}
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
