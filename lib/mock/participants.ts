import type { Participant } from '@/types'

export const MARTINA: Participant = {
  id: 'mr',
  name: 'Martina R.',
  initials: 'MR',
  role: 'PM',
  gradientFrom: '#2DD4BF',
  gradientTo: '#14B8A6',
}

export const SOFIA: Participant = {
  id: 'sg',
  name: 'Sofía G.',
  initials: 'SG',
  gradientFrom: '#F97316',
  gradientTo: '#EA580C',
}

export const JUAN: Participant = {
  id: 'jp',
  name: 'Juan P.',
  initials: 'JP',
  gradientFrom: '#2DD4BF',
  gradientTo: '#F97316',
}

export const AGUSTIN: Participant = {
  id: 'al',
  name: 'Agustín L.',
  initials: 'AL',
  gradientFrom: '#FACC15',
  gradientTo: '#EAB308',
}

export const ALL_PARTICIPANTS = [MARTINA, SOFIA, JUAN, AGUSTIN]
