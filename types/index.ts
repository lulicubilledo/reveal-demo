export type Priority = 'urgent' | 'medium' | 'low'
export type TicketStatus = 'pending' | 'approved' | 'rejected'
export type KanbanStatus = 'backlog' | 'todo' | 'in_progress' | 'done'
export type DetectionType = 'task' | 'blocker' | 'completed' | 'waiting'

export interface Participant {
  id: string
  name: string
  initials: string
  gradientFrom: string
  gradientTo: string
  role?: string
}

export interface TranscriptLine {
  id: string
  speaker: Participant
  text: string
  delayMs: number
}

export interface Detection {
  id: string
  type: DetectionType
  icon: string
  text: string
  meta?: string
  delayMs: number
  ticketId?: string
}

export interface Ticket {
  id: string
  title: string
  description: string
  conversationExcerpt: string
  assignee?: Participant
  suggestedAssignee?: Participant
  deadline?: string
  priority: Priority
  status: TicketStatus
  kanbanStatus: KanbanStatus
  aiGenerated: boolean
  aiGeneratedAt?: string
  destination: string
  progress?: number
}

export interface TreeNode {
  id: string
  label: string
  level: 'root' | 'subproblem' | 'solution' | 'ticket'
  progress: number
  meta?: string
  children?: TreeNode[]
  ticketId?: string
  expanded?: boolean
}

export interface DemoState {
  step: number
  approvedTicketIds: string[]
  rejectedTicketIds: string[]
  meetingFinished: boolean
}
