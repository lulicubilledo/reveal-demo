interface ProgressBarProps {
  value: number  // 0–100
  color?: string
  height?: number
}

export function ProgressBar({ value, color = 'var(--teal)', height = 2 }: ProgressBarProps) {
  return (
    <div style={{ height, background: 'var(--dark5)', borderRadius: 2, overflow: 'hidden' }}>
      <div style={{ width: `${value}%`, height: '100%', background: color, borderRadius: 2, opacity: .85 }} />
    </div>
  )
}
