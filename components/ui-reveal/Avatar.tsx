import type { Participant } from '@/types'

interface AvatarProps {
  participant: Participant
  size?: 'sm' | 'xs'
}

export function Avatar({ participant, size = 'sm' }: AvatarProps) {
  const cls = size === 'sm' ? 'av-sm' : 'av-xs'
  return (
    <div
      className={cls}
      style={{
        background: `linear-gradient(135deg, ${participant.gradientFrom}, ${participant.gradientTo})`,
      }}
    >
      {participant.initials}
    </div>
  )
}
