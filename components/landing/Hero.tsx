import Link from 'next/link'

const INTEGRATIONS = [
  { label: 'Jira',        color: '#0052CC', icon: 'J' },
  { label: 'Asana',       color: '#F06A35', icon: 'A' },
  { label: 'Monday',      color: '#00C4B3', icon: 'M' },
  { label: 'Slack',       color: '#4A154B', icon: 'S' },
  { label: 'WhatsApp',    color: '#25D366', icon: 'W' },
  { label: 'Zoom',        color: '#2D8CFF', icon: 'Z' },
  { label: 'Google Meet', color: '#00897B', icon: 'G' },
  { label: 'Teams',       color: '#464EB8', icon: 'T' },
]

export function Hero() {
  return (
    <div style={{ minHeight: '100vh', padding: '90px 2.5rem 60px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      <div className="orb orb1" />
      <div className="orb orb2" />
      <div className="orb orb3" />

      <div className="hero-badge" style={{ animation: 'fadeUp .5s ease both' }}>
        <span className="bdot" style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--teal)', boxShadow: '0 0 8px var(--teal)', animation: 'blink 2s infinite', display: 'inline-block' }} />
        IA de reuniones · En tiempo real
      </div>

      <h1 style={{ fontSize: 'clamp(44px,7vw,84px)', fontWeight: 900, lineHeight: 1.0, letterSpacing: -3, color: 'var(--w100)', maxWidth: 860, animation: 'fadeUp .5s .1s ease both', marginBottom: '1.25rem', animationFillMode: 'both' }}>
        Tu reunión termina.<br />
        <span className="gt">El trabajo empieza.</span>
      </h1>

      <p style={{ fontSize: 'clamp(15px,1.8vw,19px)', color: 'var(--w60)', maxWidth: 540, fontWeight: 400, lineHeight: 1.7, animation: 'fadeUp .5s .2s ease both', animationFillMode: 'both' }}>
        Reveal escucha tus reuniones, detecta decisiones y genera proyectos estructurados automáticamente en las herramientas que ya usás.
      </p>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap', justifyContent: 'center', animation: 'fadeUp .5s .3s ease both', animationFillMode: 'both' }}>
        <Link href="/demo" className="btn-g">Ver el producto ↓</Link>
        <Link href="/demo" className="btn-o">Empezar gratis →</Link>
      </div>

      {/* Integrations bar */}
      <div style={{ marginTop: '3.5rem', width: '100%', maxWidth: 860, animation: 'fadeUp .5s .4s ease both', animationFillMode: 'both' }}>
        <div className="ll-label">Se integra con las herramientas que ya usás</div>
        <div className="ints">
          {INTEGRATIONS.map(i => (
            <div key={i.label} className="int-pill">
              <div className="int-ic" style={{ background: i.color }}>{i.icon}</div>
              {i.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
