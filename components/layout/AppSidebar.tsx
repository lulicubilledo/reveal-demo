import { Avatar } from '@/components/ui-reveal/Avatar'
import { ALL_PARTICIPANTS } from '@/lib/mock/participants'

interface AppSidebarProps {
  activeItem?: string
}

export function AppSidebar({ activeItem = 'reuniones' }: AppSidebarProps) {
  return (
    <div className="app-sidebar">
      <div className="sbl">Workspace</div>
      <div className={`si ${activeItem === 'reuniones' ? 'act' : ''}`}>
        🎙 Reuniones <span className="si-badge">2</span>
      </div>
      <div className={`si ${activeItem === 'tareas' ? 'act' : ''}`}>✓ Mis tareas</div>
      <div className={`si ${activeItem === 'proyectos' ? 'act' : ''}`}>🌿 Proyectos</div>
      <div className={`si ${activeItem === 'analytics' ? 'act' : ''}`}>📊 Analytics</div>

      <div className="sbl" style={{ marginTop: 10 }}>Equipo</div>
      {ALL_PARTICIPANTS.map(p => (
        <div key={p.id} className="si" style={{ gap: 6 }}>
          <Avatar participant={p} size="xs" />
          {p.name}
        </div>
      ))}

      <div className="sbl" style={{ marginTop: 10 }}>Integraciones</div>
      <div className="si">
        <span style={{ fontWeight: 900, fontSize: 11 }}>J</span> Jira
      </div>
      <div className="si">
        <span style={{ fontWeight: 900, fontSize: 11 }}>S</span> Slack
      </div>
    </div>
  )
}
