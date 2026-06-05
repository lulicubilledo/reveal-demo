import type { Priority } from '@/types'

const MAP: Record<Priority, { cls: string; label: string }> = {
  urgent: { cls: 'tag tag-high', label: 'urgente' },
  medium: { cls: 'tag tag-med',  label: 'media' },
  low:    { cls: 'tag tag-low',  label: 'baja' },
}

export function PriorityTag({ priority }: { priority: Priority }) {
  const { cls, label } = MAP[priority]
  return <span className={cls}>{label}</span>
}
