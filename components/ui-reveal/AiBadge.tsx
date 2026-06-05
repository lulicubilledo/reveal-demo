export function AiBadge({ time = 'hace 1 min' }: { time?: string }) {
  return (
    <div style={{ fontSize: 9, fontWeight: 700, color: 'var(--teal)', marginBottom: 2 }}>
      🤖 IA generó · {time}
    </div>
  )
}
