import type { TranscriptLine, Detection } from '@/types'
import { MARTINA, SOFIA, JUAN, AGUSTIN } from './participants'

export const TRANSCRIPT_LINES: TranscriptLine[] = [
  {
    id: 't1',
    speaker: SOFIA,
    text: '"Terminé el módulo de autenticación, el PR está listo para review."',
    delayMs: 400,
  },
  {
    id: 't2',
    speaker: MARTINA,
    text: '"Perfecto. Juan, ¿cómo está el entorno de staging?"',
    delayMs: 1800,
  },
  {
    id: 't3',
    speaker: JUAN,
    text: '"Todavía no lo empecé, pero puedo tenerlo para el jueves."',
    delayMs: 3400,
  },
  {
    id: 't4',
    speaker: MARTINA,
    text: '"Necesitamos que sea para el miércoles, QA tiene que arrancar ese día."',
    delayMs: 5200,
  },
  {
    id: 't5',
    speaker: JUAN,
    text: '"Dale, lo puedo hacer, pero voy a necesitar acceso al servidor de producción."',
    delayMs: 7000,
  },
  {
    id: 't6',
    speaker: MARTINA,
    text: '"Yo te lo consigo hoy. Agustín, ¿los mockups del onboarding para cuándo?"',
    delayMs: 9000,
  },
  {
    id: 't7',
    speaker: AGUSTIN,
    text: '"Para el lunes 17 los tengo listos, son 3 pantallas."',
    delayMs: 11000,
  },
]

export const DETECTIONS: Detection[] = [
  {
    id: 'd1',
    type: 'completed',
    icon: '✓',
    text: 'Módulo de autenticación — PR listo para review',
    meta: 'Responsable: Sofía G.',
    delayMs: 1200,
    ticketId: undefined,
  },
  {
    id: 'd2',
    type: 'task',
    icon: '📋',
    text: 'Setup entorno staging · Deadline: miércoles',
    meta: 'Responsable: Juan P.',
    delayMs: 5800,
    ticketId: 'ticket-1',
  },
  {
    id: 'd3',
    type: 'blocker',
    icon: '🔑',
    text: 'Acceso a servidor de producción requerido',
    meta: 'Martina gestiona hoy',
    delayMs: 7800,
    ticketId: 'ticket-2',
  },
  {
    id: 'd4',
    type: 'task',
    icon: '🎨',
    text: 'Diseño onboarding mobile · 3 pantallas',
    meta: 'Responsable: Agustín L. · Lunes 17',
    delayMs: 11600,
    ticketId: 'ticket-3',
  },
]
